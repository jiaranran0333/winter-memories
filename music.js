(() => {
    const audio = document.getElementById('tree-music');
    const toggle = document.getElementById('music-toggle');
    const info = document.getElementById('music-info');
    const picker = document.getElementById('music-file');
    const data = document.getElementById('music-data');
    const raw = atob(data.textContent.trim());
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    data.remove();
    audio.src = URL.createObjectURL(new Blob([bytes], {type: 'audio/mpeg'}));
    audio.volume = 0.55;
    let started = false;

    function play() {
        info.textContent = '';
        audio.play().catch(error => {
            if (error.name === 'AbortError') return;
            toggle.textContent = '重试播放';
            info.textContent = error.name === 'NotAllowedError'
                ? '请直接点右下角播放按钮' : '播放失败，请用系统浏览器打开';
        });
    }
    audio.addEventListener('playing', () => {
        started = true;
        info.textContent = '';
        toggle.textContent = '暂停音乐';
    });
    audio.addEventListener('pause', () => { toggle.textContent = '播放音乐'; });
    audio.addEventListener('error', () => {
        info.textContent = '音频加载失败，请刷新或换歌';
    });
    toggle.addEventListener('click', () => {
        if (audio.paused) play();
        else audio.pause();
    });
    document.getElementById('onboarding-close').addEventListener('click', () => {
        if (!started) play();
    });
    document.getElementById('choose-track').addEventListener('click', () => picker.click());
    picker.addEventListener('change', () => {
        const file = picker.files[0];
        if (!file) return;
        URL.revokeObjectURL(audio.src);
        audio.src = URL.createObjectURL(file);
        picker.value = '';
        play();
    });
})();

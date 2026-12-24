if (!parent.photos) location.replace('./');
else {
    window.treePhotos = parent.photos;
    document.getElementById('music-data').textContent = parent.music;
    const album = document.createElement('dialog');
    album.style.cssText = 'width:92%;height:90%;background:#101923;color:white;border:0';
    const close = document.createElement('button');
    close.textContent = '返回圣诞树';
    close.style.cssText = 'position:sticky;top:0;padding:12px;background:#ffe5a8;color:#251908;cursor:pointer';
    close.onclick = () => album.close();
    album.append(close);
    for (const url of Object.values(parent.photos)) {
        const image = new Image();
        image.loading = 'lazy';
        image.src = url;
        image.style.cssText = 'display:block;width:100%;max-width:750px;margin:15px auto';
        album.append(image);
    }
    document.body.append(album);
    document.getElementById('album-link').onclick = event => {
        event.preventDefault();
        album.showModal();
    };
    import('./music.js');
    import('./main.js');
}

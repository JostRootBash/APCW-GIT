if (prepareLayout()) {
    const id = new URLSearchParams(location.search).get('id');
    const publicacion = pubs().find(p => p.id === id);
    if (!publicacion) {
        document.querySelector('main').innerHTML = '<h1>Publicación no encontrada</h1><a href="publicaciones.html">Volver</a>';
    } else {
        const campos = {
            detailId: `ARTÍCULO CIENTÍFICO · ${publicacion.id}`,
            detailTitle: publicacion.titulo,
            detailAuthors: publicacion.autores,
            detailSummary: publicacion.resumen,
            detailKeywords: publicacion.palabras,
            detailArea: publicacion.area,
            detailJournal: publicacion.revista || 'No especificada',
            detailDate: fmt(publicacion.fecha),
            detailDoi: publicacion.doi || 'No registrado',
            detailFile: publicacion.archivo || 'Sin PDF adjunto'
        };
        Object.entries(campos).forEach(([id, valor]) => $('#' + id).textContent = valor);
        $('#detailStatus').innerHTML = badge(publicacion.estado);
        $('#editDetail').href = `nueva-publicacion.html?id=${encodeURIComponent(publicacion.id)}`;
    }
}

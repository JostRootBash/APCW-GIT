if (prepareLayout()) {
    let tab = 'todos';
    function render() {
        const consulta = $('#q').value.toLowerCase();
        const area = $('#area').value;
        const articulos = pubs().filter(p => p.estado === 'Aprobada' &&
            (!area || p.area === area) &&
            (p.titulo + ' ' + p.autores + ' ' + p.resumen).toLowerCase().includes(consulta));
        const personas = researchers().filter(p => (!area || p.area === area) &&
            (p.nombre + ' ' + p.area).toLowerCase().includes(consulta));

        $('#articles').hidden = tab === 'investigadores';
        $('#people').hidden = tab === 'articulos';
        $('#articles').querySelector('h2').textContent = `Artículos · ${articulos.length}`;
        $('#people').querySelector('h2').textContent = `Investigadores · ${personas.length}`;
        $('#articleResults').innerHTML = articulos.map(p => `
            <div class="card" style="margin-bottom:12px">
                <p class="hint">Artículo · ${esc(p.area)} · ${fmt(p.fecha)}</p>
                <h2>${esc(p.titulo)}</h2><p class="hint">${esc(p.resumen)}</p>
                <p>${esc(p.autores)} <a style="float:right" href="detalle.html?id=${encodeURIComponent(p.id)}">Ver publicación →</a></p>
            </div>
        `).join('') || '<div class="card">No hay artículos aprobados que coincidan.</div>';
        $('#peopleResults').innerHTML = personas.map(p => `
            <div class="card" style="margin-bottom:12px"><b>${esc(p.nombre)}</b>
                <p class="hint">${esc(p.facultad)} · ${esc(p.area)}</p>
                <p class="hint">${esc(p.correo)}</p>
                <b style="color:var(--green)">${p.publicaciones} publicaciones</b>
            </div>
        `).join('');
        $$('[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    }
    $$('[data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; render(); }));
    ['q', 'area'].forEach(id => $('#' + id).addEventListener('input', render));
    render();
}

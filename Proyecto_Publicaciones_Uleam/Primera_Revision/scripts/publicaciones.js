if (prepareLayout()) {
    const inicial = new URLSearchParams(location.search).get('estado');
    if (inicial) $('#status').value = inicial;

    function render() {
        const lista = pubs();
        const consulta = $('#search').value.toLowerCase();
        const estado = $('#status').value;
        const area = $('#area').value;
        const anio = $('#year').value;
        const tabs = [['', 'Todas'], ['Aprobada', 'Aprobadas'], ['En revisión', 'En revisión'], ['Observada', 'Observadas']];

        $('#tabs').innerHTML = tabs.map(([valor, texto]) => `
            <button class="${estado === valor ? 'active' : ''}" data-status="${valor}">
                ${texto} · ${valor ? lista.filter(p => p.estado === valor).length : lista.length}
            </button>
        `).join('');

        const filtradas = lista.filter(p =>
            (p.titulo + ' ' + p.autores + ' ' + (p.doi || '')).toLowerCase().includes(consulta) &&
            (!estado || p.estado === estado) &&
            (!area || p.area === area) &&
            (!anio || p.fecha.startsWith(anio))
        );

        $('#rows').innerHTML = filtradas.map(p => `
            <tr>
                <td><b>${esc(p.titulo)}</b><small>${esc(p.id)}</small></td>
                <td>${esc(p.autores)}</td><td>${esc(p.area)}</td>
                <td>${fmt(p.fecha)}</td><td>${badge(p.estado)}</td>
                <td><div class="actions">
                    <a title="Ver" href="detalle.html?id=${encodeURIComponent(p.id)}">◉</a>
                    <a title="Editar" href="nueva-publicacion.html?id=${encodeURIComponent(p.id)}">✎</a>
                    <button title="Eliminar" data-delete="${esc(p.id)}">✕</button>
                </div></td>
            </tr>
        `).join('') || '<tr><td colspan="6" class="empty">No hay publicaciones que coincidan.</td></tr>';

        $('#count').textContent = `Mostrando ${filtradas.length} de ${lista.length} registros`;
        $$('[data-status]').forEach(boton => boton.addEventListener('click', () => {
            $('#status').value = boton.dataset.status;
            render();
        }));
        $$('[data-delete]').forEach(boton => boton.addEventListener('click', () => {
            if (confirm('¿Eliminar esta publicación?')) {
                DB.set('publicaciones', pubs().filter(p => p.id !== boton.dataset.delete));
                render();
                toast('Publicación eliminada');
            }
        }));
    }

    ['search', 'year', 'area', 'status'].forEach(id => $('#' + id).addEventListener('input', render));
    render();
}

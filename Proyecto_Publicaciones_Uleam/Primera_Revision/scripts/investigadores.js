if (prepareLayout()) {
    const facultades = [...new Set(researchers().map(p => p.facultad))];
    facultades.forEach(facultad => {
        const opcion = document.createElement('option');
        opcion.value = facultad;
        opcion.textContent = facultad;
        $('#fac').append(opcion);
    });
    function render() {
        const consulta = $('#q').value.toLowerCase();
        const facultad = $('#fac').value;
        const estado = $('#state').value;
        const filtrados = researchers().filter(p =>
            (p.nombre + ' ' + p.correo).toLowerCase().includes(consulta) &&
            (!facultad || p.facultad === facultad) &&
            (!estado || p.estado === estado)
        );
        $('#researchRows').innerHTML = filtrados.map(p => `
            <tr><td><b>${esc(p.nombre)}</b><small>${esc(p.correo)}</small></td>
            <td>${esc(p.facultad)}</td><td>${esc(p.area)}</td>
            <td>${p.publicaciones}</td><td>${badge(p.estado)}</td></tr>
        `).join('') || '<tr><td colspan="5">Sin resultados</td></tr>';
    }
    ['q', 'fac', 'state'].forEach(id => $('#' + id).addEventListener('input', render));
    render();
}

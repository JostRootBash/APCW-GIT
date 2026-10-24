if (prepareLayout()) {
    let filtradas = [];
    const areas = ['Tecnología', 'Salud', 'Educación', 'Ambiente'];
    function render() {
        const desde = Number($('#from').value);
        const hasta = Number($('#to').value);
        if (desde > hasta) { toast('El año inicial no puede superar al final'); return; }
        filtradas = pubs().filter(p =>
            Number(p.fecha.slice(0, 4)) >= desde &&
            Number(p.fecha.slice(0, 4)) <= hasta &&
            (!$('#area').value || p.area === $('#area').value)
        );
        const aprobadas = filtradas.filter(p => p.estado === 'Aprobada').length;
        $('#reportTotal').textContent = filtradas.length;
        $('#reportResearchers').textContent = researchers().length;
        $('#reportRate').textContent = filtradas.length ? Math.round(aprobadas / filtradas.length * 100) + ' %' : '0 %';
        $('#reportPending').textContent = filtradas.filter(p => p.estado === 'En revisión').length;
        $('#areaDistribution').innerHTML = areas.map(area => {
            const cantidad = filtradas.filter(p => p.area === area).length;
            const porcentaje = filtradas.length ? cantidad / filtradas.length * 100 : 0;
            return `<p>${area} <b style="float:right">${cantidad}</b></p><div class="progress"><div style="width:${porcentaje}%"></div></div>`;
        }).join('');
        const anios = Array.from({length: hasta - desde + 1}, (_, i) => desde + i);
        $('#reportBars').innerHTML = bars(anios.map(a => filtradas.filter(p => p.fecha.startsWith(a)).length), anios);
        $('#reportRows').innerHTML = areas.map(area => {
            const lista = filtradas.filter(p => p.area === area);
            return `<tr><td>${area}</td><td>${lista.length}</td>
                <td>${lista.filter(p => p.estado === 'Aprobada').length}</td>
                <td>${lista.filter(p => p.estado === 'En revisión').length}</td>
                <td>${lista.filter(p => p.estado === 'Observada').length}</td></tr>`;
        }).join('');
    }
    $('#apply').addEventListener('click', render);
    $('#export').addEventListener('click', () => {
        const columnas = ['id', 'titulo', 'autores', 'area', 'fecha', 'estado', 'doi'];
        const csv = [columnas.join(','), ...filtradas.map(p =>
            columnas.map(c => '"' + String(p[c] || '').replace(/"/g, '""') + '"').join(',')
        )].join('\r\n');
        const url = URL.createObjectURL(new Blob(['\ufeff' + csv], {type:'text/csv;charset=utf-8'}));
        const enlace = document.createElement('a');
        enlace.href = url;
        enlace.download = 'reporte_uleam.csv';
        enlace.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    render();
}

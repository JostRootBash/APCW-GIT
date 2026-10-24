if (prepareLayout()) {
    const lista = pubs();
    $('#totalPubs').textContent = lista.length;
    $('#totalResearchers').textContent = researchers().length;
    $('#pending').textContent = lista.filter(p => p.estado === 'En revisión').length;
    $('#approved').textContent = lista.filter(p => p.estado === 'Aprobada').length;
    $('#recent').innerHTML = lista.slice(0, 5).map(p => `
        <div class="rowitem"><div>
            <a href="detalle.html?id=${encodeURIComponent(p.id)}"><b>${esc(p.titulo)}</b></a>
            <p class="hint">${esc(p.autores)} · ${fmt(p.fecha)}</p>
        </div>${badge(p.estado)}</div>
    `).join('');
    $('#yearChart').innerHTML = bars([14, 18, 24, 32, 40], [2021, 2022, 2023, 2024, 2025]);
}

if (prepareLayout()) {
    const id = new URLSearchParams(location.search).get('id');
    const anterior = pubs().find(p => p.id === id);
    if (anterior) {
        document.querySelector('.heading h1').textContent = 'Editar publicación';
        Object.entries(anterior).forEach(([clave, valor]) => {
            const control = document.querySelector(`[name="${clave}"]`);
            if (control) control.value = valor;
        });
    } else {
        $('#fecha').value = new Date().toLocaleDateString('en-CA');
    }

    $('#pdf').addEventListener('change', () => {
        const archivo = $('#pdf').files[0];
        $('#fileinfo').textContent = archivo
            ? `${archivo.name} · ${(archivo.size / 1048576).toFixed(2)} MB`
            : 'No hay archivo seleccionado.';
    });

    $('#pubForm').addEventListener('submit', evento => {
        evento.preventDefault();
        const archivo = $('#pdf').files[0];
        if (archivo && ((!archivo.name.toLowerCase().endsWith('.pdf') && archivo.type !== 'application/pdf') || archivo.size > 20 * 1048576)) {
            toast('Adjunta un PDF válido de máximo 20 MB');
            return;
        }
        const datos = Object.fromEntries(new FormData(evento.target));
        if (datos.doi && !/^10\.\d{4,9}\/.+/.test(datos.doi)) {
            toast('El DOI debe tener un formato como 10.1234/ejemplo');
            return;
        }
        datos.id = anterior?.id || `PUB-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
        datos.estado = anterior?.estado || 'En revisión';
        datos.archivo = archivo?.name || anterior?.archivo || '';
        const lista = anterior ? pubs().map(p => p.id === anterior.id ? datos : p) : [datos, ...pubs()];
        DB.set('publicaciones', lista);
        toast('Publicación guardada correctamente');
        setTimeout(() => location.href = 'publicaciones.html', 600);
    });
}

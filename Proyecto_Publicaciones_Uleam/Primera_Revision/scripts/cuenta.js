if (prepareLayout()) {
    const sesion = user();
    $('#accountEmail').value = sesion.correo || '';
    Object.entries(sesion).forEach(([clave, valor]) => {
        const control = document.querySelector(`[name="${clave}"]`);
        if (control && control.type !== 'checkbox') control.value = valor || '';
    });
    const preferencias = DB.get('preferencias', {});
    ['notificaciones', 'visible', 'resumen'].forEach(clave => {
        document.querySelector(`[name="${clave}"]`).checked = !!preferencias[clave];
    });
    $('#accountForm').addEventListener('submit', evento => {
        evento.preventDefault();
        const datos = Object.fromEntries(new FormData(evento.target));
        DB.set('sesion', {...sesion, ...datos});
        DB.set('preferencias', Object.fromEntries(
            ['notificaciones', 'visible', 'resumen'].map(clave =>
                [clave, document.querySelector(`[name="${clave}"]`).checked])
        ));
        toast('Cambios guardados');
        setTimeout(() => location.reload(), 600);
    });
}

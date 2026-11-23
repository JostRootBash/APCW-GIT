// Componente hijo que recibe datos mediante Props
function VentanaModal({ mostrar, correcto, mensaje, cerrar, continuar }) {
  if (!mostrar) return null

  return (
    <div className="modal-fondo">
      <div className="modal-caja">
        <h3>{correcto ? '¡Todo correcto!' : 'Error de acceso'}</h3>
        <p>{mensaje}</p>
        {correcto ? (
          <button className="btn-verde" onClick={continuar}>
            Entrar al sistema
          </button>
        ) : (
          <button className="btn-rojo" onClick={cerrar}>
            Intentar de nuevo
          </button>
        )}
      </div>
    </div>
  )
}

export default VentanaModal
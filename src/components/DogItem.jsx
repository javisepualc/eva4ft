function DogItem({ perro, onEditar, onEliminar, esEditando }) {
  const getClaseEstadoSalud = (estado) => {
    switch (estado) {
      case 'Sano':
        return 'bg-success'
      case 'En tratamiento':
        return 'bg-warning text-dark'
      case 'Vacunado':
        return 'bg-info text-dark'
      default:
        return 'bg-secondary'
    }
  }

  const getClaseEstadoAdopcion = (estado) => {
    switch (estado) {
      case 'Disponible':
        return 'bg-success'
      case 'Reservado':
        return 'bg-warning text-dark'
      case 'Adoptado':
        return 'bg-danger'
      default:
        return 'bg-secondary'
    }
  }

  return (
    <div className={`card ${esEditando ? 'border-primary border-2' : ''}`}>
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-md-4">
            <h5 className="card-title mb-1">
              <i className="bi bi-heart-fill text-danger me-2"></i>
              {perro.nombre}
            </h5>
            <p className="text-muted mb-0">
              <i className="bi bi-tag me-1"></i>
              {perro.raza}
            </p>
          </div>

          <div className="col-md-3">
            <p className="mb-1">
              <i className="bi bi-calendar me-1"></i>
              <strong>Edad:</strong> {perro.edad} años
            </p>
            <p className="mb-0">
              <i className="bi bi-speedometer2 me-1"></i>
              <strong>Peso:</strong> {perro.peso} kg
            </p>
          </div>

          <div className="col-md-3">
            <div className="mb-2">
              <span className={`badge ${getClaseEstadoSalud(perro.estadoSalud)} me-1`}>
                {perro.estadoSalud}
              </span>
              {perro.estadoSalud === 'En tratamiento' && (
                <span className="text-warning">
                  <i className="bi bi-exclamation-triangle-fill"></i>
                </span>
              )}
            </div>
            <div>
              <span className={`badge ${getClaseEstadoAdopcion(perro.estadoAdopcion)}`}>
                {perro.estadoAdopcion}
              </span>
            </div>
          </div>

          <div className="col-md-2">
            <div className="d-flex gap-1 justify-content-end">
              <button
                className="btn btn-sm btn-outline-primary"
                onClick={() => onEditar(perro)}
                title="Editar"
              >
                <i className="bi bi-pencil-fill"></i>
              </button>
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => onEliminar(perro.id)}
                title="Eliminar"
              >
                <i className="bi bi-trash-fill"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DogItem

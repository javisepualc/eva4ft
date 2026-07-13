import { Fragment } from 'react'
import DogItem from './DogItem'

function DogList({ perros, onEditar, onEliminar, editando }) {
  if (perros.length === 0) {
    return null
  }

  return (
    <Fragment>
      <div className="d-flex align-items-center mb-3">
        <h5 className="mb-0">
          <i className="bi bi-list-check me-2"></i>
          Perros registrados
        </h5>
      </div>

      <div className="row">
        {perros.map((perro) => (
          <div key={perro.id} className="col-12 mb-3">
            <DogItem
              perro={perro}
              onEditar={onEditar}
              onEliminar={onEliminar}
              esEditando={editando && editando.id === perro.id}
            />
          </div>
        ))}
      </div>
    </Fragment>
  )
}

export default DogList

import { useState } from 'react'

const ESTADOS_SALUD = ['Sano', 'En tratamiento', 'Vacunado']
const ESTADOS_ADOPCION = ['Disponible', 'Reservado', 'Adoptado']

const inicial = {
  nombre: '',
  raza: '',
  edad: '',
  peso: '',
  estadoSalud: 'Sano',
  estadoAdopcion: 'Disponible',
}

function DogForm({ onAgregar, onEditar, editando, onCancelarEdicion }) {
  const obtenerInicial = () => {
    if (editando) {
      return {
        nombre: editando.nombre || '',
        raza: editando.raza || '',
        edad: editando.edad || '',
        peso: editando.peso || '',
        estadoSalud: editando.estadoSalud || 'Sano',
        estadoAdopcion: editando.estadoAdopcion || 'Disponible',
      }
    }
    return inicial
  }

  const [form, setForm] = useState(obtenerInicial)
  const [errores, setErrores] = useState({})

  const validar = () => {
    const nuevosErrores = {}

    if (!form.nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio'
    }
    if (!form.raza.trim()) {
      nuevosErrores.raza = 'La raza es obligatoria'
    }
    if (!form.edad || parseFloat(form.edad) <= 0) {
      nuevosErrores.edad = 'La edad debe ser mayor que 0'
    }
    if (!form.peso || parseFloat(form.peso) <= 0) {
      nuevosErrores.peso = 'El peso debe ser mayor que 0'
    }

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    if (errores[name]) {
      setErrores({ ...errores, [name]: '' })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validar()) return

    const perro = {
      ...form,
      edad: parseFloat(form.edad),
      peso: parseFloat(form.peso),
    }

    if (editando) {
      onEditar({ ...perro, id: editando.id })
    } else {
      onAgregar(perro)
    }

    setForm(inicial)
    setErrores({})
  }

  const handleCancelar = () => {
    setForm(inicial)
    setErrores({})
    onCancelarEdicion()
  }

  return (
    <div className="card shadow mb-4">
      <div className="card-header bg-primary text-white">
        <h4 className="mb-0">
          <i className={`bi ${editando ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
          {editando ? 'Editar Perro' : 'Agregar Perro'}
        </h4>
      </div>

      <div className="card-body">
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label">Nombre del perro</label>
            <input
              type="text"
              name="nombre"
              className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
              value={form.nombre}
              onChange={handleChange}
              placeholder="Ej: Max"
            />
            {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Raza</label>
            <input
              type="text"
              name="raza"
              className={`form-control ${errores.raza ? 'is-invalid' : ''}`}
              value={form.raza}
              onChange={handleChange}
              placeholder="Ej: Pastor Alemán"
            />
            {errores.raza && <div className="invalid-feedback">{errores.raza}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Edad (años)</label>
            <input
              type="number"
              name="edad"
              className={`form-control ${errores.edad ? 'is-invalid' : ''}`}
              value={form.edad}
              onChange={handleChange}
              placeholder="Ej: 3"
              min="0"
              step="0.1"
            />
            {errores.edad && <div className="invalid-feedback">{errores.edad}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Peso (kg)</label>
            <input
              type="number"
              name="peso"
              className={`form-control ${errores.peso ? 'is-invalid' : ''}`}
              value={form.peso}
              onChange={handleChange}
              placeholder="Ej: 25"
              min="0"
              step="0.1"
            />
            {errores.peso && <div className="invalid-feedback">{errores.peso}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Estado de salud</label>
            <select
              name="estadoSalud"
              className="form-select"
              value={form.estadoSalud}
              onChange={handleChange}
            >
              {ESTADOS_SALUD.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
            {form.estadoSalud === 'En tratamiento' && (
              <div className="alert alert-warning mt-2 py-2 mb-0">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                ¡Atención! Este animal requiere cuidados especiales.
              </div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Estado de adopción</label>
            <select
              name="estadoAdopcion"
              className="form-select"
              value={form.estadoAdopcion}
              onChange={handleChange}
            >
              {ESTADOS_ADOPCION.map((e) => (
                <option key={e} value={e}>
                  {e}
                </option>
              ))}
            </select>
          </div>

          <div className="d-flex gap-2">
            <button type="submit" className={`btn ${editando ? 'btn-success' : 'btn-primary'}`}>
              <i className={`bi ${editando ? 'bi-check-lg' : 'bi-plus-circle'} me-1`}></i>
              {editando ? 'Guardar cambios' : 'Agregar'}
            </button>
            {editando && (
              <button type="button" className="btn btn-secondary" onClick={handleCancelar}>
                <i className="bi bi-x-circle me-1"></i>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default DogForm

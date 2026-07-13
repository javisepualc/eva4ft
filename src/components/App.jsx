import { useState, useEffect } from 'react'
import DogForm from './DogForm'
import DogList from './DogList'
import SearchBar from './SearchBar'
import Pagination from './Pagination'

const PERROS_KEY = 'adopcion-perros-data'
const PERROS_POR_PAGINA = 5

function App() {
  const [perros, setPerros] = useState(() => {
    const data = localStorage.getItem(PERROS_KEY)
    return data ? JSON.parse(data) : []
  })

  const [editando, setEditando] = useState(null)
  const [paginaActual, setPaginaActual] = useState(1)
  const [busqueda, setBusqueda] = useState({ nombre: '', raza: '' })

  useEffect(() => {
    localStorage.setItem(PERROS_KEY, JSON.stringify(perros))
  }, [perros])

  const agregarPerro = (perro) => {
    const nuevo = { ...perro, id: Date.now() }
    setPerros([...perros, nuevo])
  }

  const editarPerro = (perroEditado) => {
    setPerros(perros.map((p) => (p.id === perroEditado.id ? perroEditado : p)))
    setEditando(null)
  }

  const eliminarPerro = (id) => {
    setPerros(perros.filter((p) => p.id !== id))
    if (editando && editando.id === id) {
      setEditando(null)
    }
  }

  const iniciarEdicion = (perro) => {
    setEditando(perro)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const cancelarEdicion = () => {
    setEditando(null)
  }

  const filtrarPerros = () => {
    return perros.filter((p) => {
      const matchNombre = p.nombre.toLowerCase().includes(busqueda.nombre.toLowerCase())
      const matchRaza = p.raza.toLowerCase().includes(busqueda.raza.toLowerCase())
      return matchNombre && matchRaza
    })
  }

  const perrosFiltrados = filtrarPerros()
  const totalPaginas = Math.ceil(perrosFiltrados.length / PERROS_POR_PAGINA) || 1
  const inicio = (paginaActual - 1) * PERROS_POR_PAGINA
  const perrosPaginados = perrosFiltrados.slice(inicio, inicio + PERROS_POR_PAGINA)

  const handleBusqueda = (nuevaBusqueda) => {
    setBusqueda(nuevaBusqueda)
    setPaginaActual(1)
  }

  return (
    <div className="container">
      <h1 className="display-4 text-center my-4">
        <i className="bi bi-heart-fill text-danger me-2"></i>
        Gestión de Adopción de Perros
        <i className="bi bi-heart-fill text-danger ms-2"></i>
      </h1>

      <div className="row">
        <div className="col-lg-4">
          <DogForm
            key={editando ? editando.id : 'nuevo'}
            onAgregar={agregarPerro}
            onEditar={editarPerro}
            editando={editando}
            onCancelarEdicion={cancelarEdicion}
          />
        </div>

        <div className="col-lg-8">
          <SearchBar busqueda={busqueda} onBusqueda={handleBusqueda} />

          <DogList
            perros={perrosPaginados}
            onEditar={iniciarEdicion}
            onEliminar={eliminarPerro}
            editando={editando}
          />

          <Pagination
            paginaActual={paginaActual}
            totalPaginas={totalPaginas}
            onCambiarPagina={setPaginaActual}
          />

          {perrosFiltrados.length === 0 && (
            <div className="alert alert-info text-center mt-3">
              {perros.length === 0
                ? 'No hay perros registrados. Agrega uno usando el formulario.'
                : 'No se encontraron perros con los criterios de búsqueda.'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

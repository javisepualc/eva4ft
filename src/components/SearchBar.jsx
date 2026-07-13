function SearchBar({ busqueda, onBusqueda }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    onBusqueda({ ...busqueda, [name]: value })
  }

  return (
    <div className="card shadow mb-4">
      <div className="card-header bg-info text-white">
        <h5 className="mb-0">
          <i className="bi bi-search me-2"></i>
          Buscar perros
        </h5>
      </div>
      <div className="card-body">
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              name="nombre"
              className="form-control"
              placeholder="Buscar por nombre..."
              value={busqueda.nombre}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Raza</label>
            <input
              type="text"
              name="raza"
              className="form-control"
              placeholder="Buscar por raza..."
              value={busqueda.raza}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchBar

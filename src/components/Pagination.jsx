function Pagination({ paginaActual, totalPaginas, onCambiarPagina }) {
  if (totalPaginas <= 1) return null

  const paginas = []
  for (let i = 1; i <= totalPaginas; i++) {
    paginas.push(i)
  }

  return (
    <nav aria-label="Paginación de perros">
      <ul className="pagination justify-content-center">
        <li className={`page-item ${paginaActual === 1 ? 'disabled' : ''}`}>
          <button
            className="page-link"
            onClick={() => onCambiarPagina(paginaActual - 1)}
            disabled={paginaActual === 1}
          >
            <i className="bi bi-chevron-left"></i> Anterior
          </button>
        </li>

        {paginas.map((p) => (
          <li key={p} className={`page-item ${p === paginaActual ? 'active' : ''}`}>
            <button className="page-link" onClick={() => onCambiarPagina(p)}>
              {p}
            </button>
          </li>
        ))}

        <li className={`page-item ${paginaActual === totalPaginas ? 'disabled' : ''}`}>
          <button
            className="page-link"
            onClick={() => onCambiarPagina(paginaActual + 1)}
            disabled={paginaActual === totalPaginas}
          >
            Siguiente <i className="bi bi-chevron-right"></i>
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default Pagination

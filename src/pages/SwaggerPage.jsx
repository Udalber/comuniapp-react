import { useEffect, useState } from 'react'
import SwaggerUI from 'swagger-ui-react'
import 'swagger-ui-react/swagger-ui.css'

export default function SwaggerPage() {
  const [specUrl, setSpecUrl] = useState(`${import.meta.env.BASE_URL}openapi.yaml`)

  useEffect(() => {
    setSpecUrl(new URL(`${import.meta.env.BASE_URL}openapi.yaml`, window.location.origin).href)
  }, [])

  return (
    <div className="container page-section">
      <header style={{ marginBottom: 16 }}>
        <h1 className="h2">REST con Swagger</h1>
        <p className="muted">
          Documentación OpenAPI 3 de la API mock de ComuniApp. El front consume estos
          endpoints con Axios.
        </p>
      </header>
      <div className="card" style={{ padding: 8, overflow: 'auto' }}>
        <SwaggerUI url={specUrl} docExpansion="list" defaultModelsExpandDepth={1} />
      </div>
    </div>
  )
}

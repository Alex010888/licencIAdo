import { Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/Layout'
import { HomePage } from '@/pages/HomePage'
import { ConsultaPage } from '@/pages/ConsultaPage'
import { ResultadosPage } from '@/pages/ResultadosPage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/consulta" element={<ConsultaPage />} />
        <Route path="/resultados" element={<ResultadosPage />} />
      </Routes>
    </Layout>
  )
}

export default App

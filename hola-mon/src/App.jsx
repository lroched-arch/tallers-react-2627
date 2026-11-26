import { Route, Routes } from 'react-router'
import PaginaInici from './pages/PaginaInici.jsx'
import PaginaTasques from './pages/PaginaTasques.jsx'
import PaginaSobre from './pages/PaginaSobre.jsx'
import Layout from './components/Layout.jsx'
import PaginaNoTrobada from './pages/PaginaNoTrobada.jsx'
import PaginaTasca from './pages/PaginaTasca.jsx'
import PaginaDescobreix from './pages/PaginaDescobreix.jsx'

function App() {

  return (
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<PaginaInici />} />
          <Route path="tasques" element={<PaginaTasques />} />
          <Route path="sobre-mi" element={<PaginaSobre />} />
          <Route path="tasques/:id" element={<PaginaTasca />} />
          <Route path="descobreix" element={<PaginaDescobreix />} />
          <Route path="*" element={<PaginaNoTrobada />} />
        </Route>
      </Routes>
  );
}



export default App



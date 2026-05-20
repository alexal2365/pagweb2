import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Metodologia } from './pages/Metodologia';
import { Servicios } from './pages/Servicios';
import { QuienesSomos } from './pages/QuienesSomos';
import { Contacto } from './pages/Contacto';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="metodologia" element={<Metodologia />} />
          <Route path="servicios" element={<Servicios />} />
          <Route path="quienes-somos" element={<QuienesSomos />} />
          <Route path="contacto" element={<Contacto />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

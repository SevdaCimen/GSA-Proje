import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Activities from './pages/Activities';
import ConstructionWorks from './pages/ConstructionWorks';
import ProjectWorks from './pages/ProjectWorks';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter basename="/GSA-Proje">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="faaliyet-alanlari" element={<Activities />} />
          <Route path="yapim-isleri" element={<ConstructionWorks />} />
          <Route path="proje-isleri" element={<ProjectWorks />} />
          <Route path="iletisim" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import FormPage from './pages/FormPage';
import Keputusan from './pages/Keputusan';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/form" element={<FormPage />} />
        <Route path="/keputusan" element={<Keputusan />} />
      </Routes>
    </div>
  );
}

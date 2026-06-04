import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import LeadForm from './components/LeadForm';
import LeadList from './components/LeadList';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="nav">
          <div className="nav-inner">
            <NavLink to="/" className="nav-logo" end>
              Lead Capture
            </NavLink>
            <div className="nav-links">
              <NavLink
                to="/"
                end
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Форма
              </NavLink>
              <NavLink
                to="/admin"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                Заявки
              </NavLink>
            </div>
          </div>
        </nav>

        <main className="main">
          <Routes>
            <Route path="/" element={<LeadForm />} />
            <Route path="/admin" element={<LeadList />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

import { Routes, Route } from "react-router-dom";
import { createContext, useState, useEffect } from "react";
import Home from "./pages/Home";
import LoginEstudiante from "./pages/LoginEstudiante";
import LoginEmpresa from "./pages/LoginEmpresa";
import DashboardEstudiante from "./pages/DashboardEstudiante";
import RegistroLogin from "./pages/RegistroLogin";
import DashboardEmpresa from "./pages/DashboardEmpresa";
import './App.css';

export const ThemeContext = createContext();

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login-estudiante" element={<LoginEstudiante />} />
        <Route path="/login-empresa" element={<LoginEmpresa />} />
        <Route path="/dashboard-estudiante" element={<DashboardEstudiante />} />
        <Route path="/dashboard-empresa" element={<DashboardEmpresa />} />
        <Route path="/registro" element={<RegistroLogin />} />
      </Routes>
    </ThemeContext.Provider>
  );
}

export default App;


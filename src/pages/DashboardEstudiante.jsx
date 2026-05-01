import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, estudiantesAPI } from '../services/api';
import { ThemeContext } from '../App';
import Navbar from '../components/Navbar';

function DashboardEstudiante() {
  const navigate = useNavigate();
  const { darkMode } = useContext(ThemeContext);
  const [activeTab, setActiveTab] = useState('oportunidades');
  const [usuario, setUsuario] = useState(null);
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuColor, setMenuColor] = useState('blue'); // Default color

  const handleColorChange = (color) => {
    setMenuColor(color);
  };
  
  // Estados para editar perfil
  const [editando, setEditando] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    universidad: '',
    carrera: '',
    semestre: '',
    resumen_profesional: '',
    habilidades: '',
    linkedin: '',
    github: '',
    portafolio: ''
  });

  // Cargar datos del usuario al montar
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const usuarioActual = auth.obtenerUsuario();
        
        if (!usuarioActual) {
          navigate('/login-estudiante');
          return;
        }

        setUsuario(usuarioActual);

        // Cargar perfil completo desde la BD
        const response = await estudiantesAPI.obtenerPerfil(usuarioActual.id);
        if (response.success) {
          setPerfil(response.estudiante);
          setFormData({
            nombre: response.estudiante.nombre || '',
            apellido: response.estudiante.apellido || '',
            email: response.estudiante.email || '',
            telefono: response.estudiante.telefono || '',
            universidad: response.estudiante.universidad || '',
            carrera: response.estudiante.carrera || '',
            semestre: response.estudiante.semestre || '',
            resumen_profesional: response.estudiante.resumen_profesional || '',
            habilidades: response.estudiante.habilidades || '',
            linkedin: response.estudiante.linkedin || '',
            github: response.estudiante.github || '',
            portafolio: response.estudiante.portafolio || ''
          });
        }
      } catch (error) {
        console.error('Error al cargar datos:', error);
      } finally {
        setLoading(false);
      }
    };

    cargarDatos();
  }, [navigate]);

  const handleLogout = () => {
    auth.cerrarSesion();
    navigate('/');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleGuardarPerfil = async () => {
    try {
      setLoading(true);
      // Aquí llamaremos a la API para actualizar el perfil
      console.log('Guardando perfil:', formData);
      alert('Perfil actualizado correctamente');
      setEditando(false);
    } catch (error) {
      console.error('Error al guardar:', error);
      alert('Error al guardar el perfil');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen ${darkMode ? 'dark' : ''} bg-gray-100 dark:bg-gray-900 flex items-center justify-center`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 dark:border-blue-400 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-300">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''} bg-gray-100 dark:bg-gray-900 relative`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <header className={`text-white shadow-lg pt-20 ${
        menuColor === 'blue' ? 'bg-gradient-to-r from-blue-600 to-teal-500 dark:from-blue-700 dark:to-teal-600' :
        menuColor === 'pink' ? 'bg-gradient-to-r from-pink-500 to-rose-500 dark:from-pink-600 dark:to-rose-600' :
        menuColor === 'yellow' ? 'bg-gradient-to-r from-yellow-500 to-orange-500 dark:from-yellow-600 dark:to-orange-600' :
        menuColor === 'green' ? 'bg-gradient-to-r from-green-500 to-emerald-500 dark:from-green-600 dark:to-emerald-600' :
        menuColor === 'purple' ? 'bg-gradient-to-r from-purple-500 to-violet-500 dark:from-purple-600 dark:to-violet-600' :
        'bg-gradient-to-r from-blue-600 to-teal-500 dark:from-blue-700 dark:to-teal-600'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex justify-between items-center">
            <div className="flex-1">
              <h1 className="text-4xl font-black mb-2">Dashboard Estudiante</h1>
              <p className="text-xl text-blue-100 dark:text-blue-200">¡Hola, {perfil?.nombre}!</p>
              <p className="text-lg text-blue-100 dark:text-blue-200 mt-1">Bienvenido a tu panel de control</p>
            </div>
            <div className="text-right flex-1">
              <div className="mb-4">
                <p className="text-3xl font-black">{perfil?.nombre} {perfil?.apellido}</p>
                <p className="text-lg text-blue-100 dark:text-blue-200">{perfil?.email}</p>
              </div>
              
              {/* Color Selector */}
              <div className="mb-4">
                <label className="block text-sm text-blue-100 dark:text-blue-200 mb-2">Personaliza tu tema:</label>
                <div className="flex gap-2">
                  {['blue', 'pink', 'yellow', 'green', 'purple'].map((color) => (
                    <button
                      key={color}
                      onClick={() => handleColorChange(color)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        menuColor === color 
                          ? 'border-white scale-110 shadow-lg' 
                          : 'border-white/50 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color === 'blue' ? '#3B82F6' : 
                                               color === 'pink' ? '#EC4899' : 
                                               color === 'yellow' ? '#F59E0B' : 
                                               color === 'green' ? '#10B981' : 
                                               '#8B5CF6' }}
                    />
                  ))}
                </div>
              </div>
              
              <button
                onClick={handleLogout}
                className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-xl transition font-semibold"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
        {/* Stats Cards - 3D Style */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Postulaciones Card */}
          <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-700 transform transition-all duration-300 hover:scale-105 hover:-rotate-1 hover:shadow-3xl overflow-hidden">
            {/* 3D Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl transform -rotate-2 group-hover:-rotate-3 transition-transform duration-300"></div>
            
            {/* Background Image */}
            <div className="absolute inset-0 bg-cover bg-center opacity-10 rounded-2xl" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)'}}></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-2xl shadow-lg">
                  <svg className="w-10 h-10 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-black text-blue-600 dark:text-blue-400">0</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Postulaciones</p>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/50 rounded-xl p-4">
                <p className="text-blue-800 dark:text-blue-200 text-sm font-semibold">Tus aplicaciones activas</p>
                <p className="text-blue-600 dark:text-blue-300 text-xs mt-1">¡Empieza a postular!</p>
              </div>
            </div>
          </div>

          {/* Proyectos Card */}
          <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-700 transform transition-all duration-300 hover:scale-105 hover:rotate-1 hover:shadow-3xl overflow-hidden">
            {/* 3D Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-2xl transform -rotate-3 group-hover:-rotate-6 transition-transform duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl transform rotate-2 group-hover:rotate-3 transition-transform duration-300"></div>
            
            {/* Background Image */}
            <div className="absolute inset-0 bg-cover bg-center opacity-10 rounded-2xl" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)'}}></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-green-100 dark:bg-green-900 p-4 rounded-2xl shadow-lg">
                  <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-black text-green-600 dark:text-green-400">0</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Proyectos</p>
                </div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/50 rounded-xl p-4">
                <p className="text-green-800 dark:text-green-200 text-sm font-semibold">Tus proyectos destacados</p>
                <p className="text-green-600 dark:text-green-300 text-xs mt-1">¡Muestra tu trabajo!</p>
              </div>
            </div>
          </div>

          {/* Perfil Completo Card */}
          <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-700 transform transition-all duration-300 hover:scale-105 hover:-rotate-1 hover:shadow-3xl overflow-hidden">
            {/* 3D Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-2xl transform -rotate-2 group-hover:-rotate-3 transition-transform duration-300"></div>
            
            {/* Background Image */}
            <div className="absolute inset-0 bg-cover bg-center opacity-10 rounded-2xl" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)'}}></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-yellow-100 dark:bg-yellow-900 p-4 rounded-2xl shadow-lg">
                  <svg className="w-10 h-10 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-black text-yellow-600 dark:text-yellow-400">60%</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Perfil Completo</p>
                </div>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/50 rounded-xl p-4">
                <p className="text-yellow-800 dark:text-yellow-200 text-sm font-semibold">Completa tu perfil</p>
                <p className="text-yellow-600 dark:text-yellow-300 text-xs mt-1">¡Más oportunidades!</p>
              </div>
            </div>
          </div>

          {/* Vistas Card */}
          <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-gray-700 transform transition-all duration-300 hover:scale-105 hover:rotate-1 hover:shadow-3xl overflow-hidden">
            {/* 3D Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-2xl transform -rotate-3 group-hover:-rotate-6 transition-transform duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl transform rotate-2 group-hover:rotate-3 transition-transform duration-300"></div>
            
            {/* Background Image */}
            <div className="absolute inset-0 bg-cover bg-center opacity-10 rounded-2xl" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)'}}></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-purple-100 dark:bg-purple-900 p-4 rounded-2xl shadow-lg">
                  <svg className="w-10 h-10 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-black text-purple-600 dark:text-purple-400">0</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Vistas</p>
                </div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/50 rounded-xl p-4">
                <p className="text-purple-800 dark:text-purple-200 text-sm font-semibold">Visitas a tu perfil</p>
                <p className="text-purple-600 dark:text-purple-300 text-xs mt-1">¡Estás siendo visto!</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg mb-6 border border-gray-200 dark:border-gray-700">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex">
              <button
                onClick={() => setActiveTab('oportunidades')}
                className={`px-8 py-5 font-bold text-lg transition-all duration-300 ${
                  activeTab === 'oportunidades'
                    ? `border-b-4 bg-gray-50 dark:bg-gray-700 ${
                        menuColor === 'blue' ? 'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400' :
                        menuColor === 'pink' ? 'border-pink-500 dark:border-pink-400 text-pink-500 dark:text-pink-400' :
                        menuColor === 'yellow' ? 'border-yellow-500 dark:border-yellow-400 text-yellow-500 dark:text-yellow-400' :
                        menuColor === 'green' ? 'border-green-500 dark:border-green-400 text-green-500 dark:text-green-400' :
                        menuColor === 'purple' ? 'border-purple-500 dark:border-purple-400 text-purple-500 dark:text-purple-400' :
                        'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400'
                      }`
                    : `text-gray-600 dark:text-gray-300 ${
                        menuColor === 'blue' ? 'hover:text-blue-600 dark:hover:text-blue-400' :
                        menuColor === 'pink' ? 'hover:text-pink-500 dark:hover:text-pink-400' :
                        menuColor === 'yellow' ? 'hover:text-yellow-500 dark:hover:text-yellow-400' :
                        menuColor === 'green' ? 'hover:text-green-500 dark:hover:text-green-400' :
                        menuColor === 'purple' ? 'hover:text-purple-500 dark:hover:text-purple-400' :
                        'hover:text-blue-600 dark:hover:text-blue-400'
                      }`
                }`}
              >
                Oportunidades
              </button>
              <button
                onClick={() => setActiveTab('perfil')}
                className={`px-8 py-5 font-bold text-lg transition-all duration-300 ${
                  activeTab === 'perfil'
                    ? `border-b-4 bg-gray-50 dark:bg-gray-700 ${
                        menuColor === 'blue' ? 'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400' :
                        menuColor === 'pink' ? 'border-pink-500 dark:border-pink-400 text-pink-500 dark:text-pink-400' :
                        menuColor === 'yellow' ? 'border-yellow-500 dark:border-yellow-400 text-yellow-500 dark:text-yellow-400' :
                        menuColor === 'green' ? 'border-green-500 dark:border-green-400 text-green-500 dark:text-green-400' :
                        menuColor === 'purple' ? 'border-purple-500 dark:border-purple-400 text-purple-500 dark:text-purple-400' :
                        'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400'
                      }`
                    : `text-gray-600 dark:text-gray-300 ${
                        menuColor === 'blue' ? 'hover:text-blue-600 dark:hover:text-blue-400' :
                        menuColor === 'pink' ? 'hover:text-pink-500 dark:hover:text-pink-400' :
                        menuColor === 'yellow' ? 'hover:text-yellow-500 dark:hover:text-yellow-400' :
                        menuColor === 'green' ? 'hover:text-green-500 dark:hover:text-green-400' :
                        menuColor === 'purple' ? 'hover:text-purple-500 dark:hover:text-purple-400' :
                        'hover:text-blue-600 dark:hover:text-blue-400'
                      }`
                }`}
              >
                Mi Perfil
              </button>
              <button
                onClick={() => setActiveTab('proyectos')}
                className={`px-8 py-5 font-bold text-lg transition-all duration-300 ${
                  activeTab === 'proyectos'
                    ? `border-b-4 bg-gray-50 dark:bg-gray-700 ${
                        menuColor === 'blue' ? 'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400' :
                        menuColor === 'pink' ? 'border-pink-500 dark:border-pink-400 text-pink-500 dark:text-pink-400' :
                        menuColor === 'yellow' ? 'border-yellow-500 dark:border-yellow-400 text-yellow-500 dark:text-yellow-400' :
                        menuColor === 'green' ? 'border-green-500 dark:border-green-400 text-green-500 dark:text-green-400' :
                        menuColor === 'purple' ? 'border-purple-500 dark:border-purple-400 text-purple-500 dark:text-purple-400' :
                        'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400'
                      }`
                    : `text-gray-600 dark:text-gray-300 ${
                        menuColor === 'blue' ? 'hover:text-blue-600 dark:hover:text-blue-400' :
                        menuColor === 'pink' ? 'hover:text-pink-500 dark:hover:text-pink-400' :
                        menuColor === 'yellow' ? 'hover:text-yellow-500 dark:hover:text-yellow-400' :
                        menuColor === 'green' ? 'hover:text-green-500 dark:hover:text-green-400' :
                        menuColor === 'purple' ? 'hover:text-purple-500 dark:hover:text-purple-400' :
                        'hover:text-blue-600 dark:hover:text-blue-400'
                      }`
                }`}
              >
                Mis Proyectos
              </button>
              <button
                onClick={() => setActiveTab('postulaciones')}
                className={`px-8 py-5 font-bold text-lg transition-all duration-300 ${
                  activeTab === 'postulaciones'
                    ? `border-b-4 bg-gray-50 dark:bg-gray-700 ${
                        menuColor === 'blue' ? 'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400' :
                        menuColor === 'pink' ? 'border-pink-500 dark:border-pink-400 text-pink-500 dark:text-pink-400' :
                        menuColor === 'yellow' ? 'border-yellow-500 dark:border-yellow-400 text-yellow-500 dark:text-yellow-400' :
                        menuColor === 'green' ? 'border-green-500 dark:border-green-400 text-green-500 dark:text-green-400' :
                        menuColor === 'purple' ? 'border-purple-500 dark:border-purple-400 text-purple-500 dark:text-purple-400' :
                        'border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400'
                      }`
                    : `text-gray-600 dark:text-gray-300 ${
                        menuColor === 'blue' ? 'hover:text-blue-600 dark:hover:text-blue-400' :
                        menuColor === 'pink' ? 'hover:text-pink-500 dark:hover:text-pink-400' :
                        menuColor === 'yellow' ? 'hover:text-yellow-500 dark:hover:text-yellow-400' :
                        menuColor === 'green' ? 'hover:text-green-500 dark:hover:text-green-400' :
                        menuColor === 'purple' ? 'hover:text-purple-500 dark:hover:text-purple-400' :
                        'hover:text-blue-600 dark:hover:text-blue-400'
                      }`
                }`}
              >
                Postulaciones
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Tab Oportunidades */}
            {activeTab === 'oportunidades' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Oportunidades Disponibles</h2>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                  <p className="text-yellow-700">
                    <strong>Próximamente:</strong> Aquí verás todas las ofertas de trabajo, pasantías y proyectos disponibles.
                  </p>
                </div>
                <p className="text-gray-600">No hay ofertas disponibles en este momento.</p>
              </div>
            )}

            {/* Tab Perfil */}
            {activeTab === 'perfil' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Mi Perfil</h2>
                  {!editando ? (
                    <button
                      onClick={() => setEditando(true)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      Editar Perfil
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={handleGuardarPerfil}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                      >
                        Guardar
                      </button>
                      <button
                        onClick={() => setEditando(false)}
                        className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition"
                      >
                        Cancelar
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Información Personal */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Información Personal</h3>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Nombre</label>
                      <input
                        type="text"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        disabled={!editando}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Apellido</label>
                      <input
                        type="text"
                        name="apellido"
                        value={formData.apellido}
                        onChange={handleChange}
                        disabled={!editando}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        disabled
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100"
                      />
                      <p className="text-xs text-gray-500 mt-1">El email no se puede cambiar</p>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Teléfono</label>
                      <input
                        type="tel"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                        disabled={!editando}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                        placeholder="Ej: 71234567"
                      />
                    </div>
                  </div>

                  {/* Información Académica */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Información Académica</h3>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Universidad</label>
                      <input
                        type="text"
                        name="universidad"
                        value={formData.universidad}
                        onChange={handleChange}
                        disabled={!editando}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Carrera</label>
                      <input
                        type="text"
                        name="carrera"
                        value={formData.carrera}
                        onChange={handleChange}
                        disabled={!editando}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Semestre</label>
                      <input
                        type="number"
                        name="semestre"
                        value={formData.semestre}
                        onChange={handleChange}
                        disabled={!editando}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                        placeholder="Ej: 8"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Habilidades</label>
                      <input
                        type="text"
                        name="habilidades"
                        value={formData.habilidades}
                        onChange={handleChange}
                        disabled={!editando}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                        placeholder="Ej: JavaScript, React, Node.js"
                      />
                    </div>
                  </div>

                  {/* Resumen Profesional */}
                  <div className="md:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4">Sobre mí</h3>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Resumen Profesional</label>
                      <textarea
                        name="resumen_profesional"
                        value={formData.resumen_profesional}
                        onChange={handleChange}
                        disabled={!editando}
                        rows="4"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                        placeholder="Cuéntanos sobre ti, tus objetivos profesionales y qué te apasiona..."
                      />
                    </div>
                  </div>

                  {/* Redes Sociales */}
                  <div className="md:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4">Redes y Enlaces</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">LinkedIn</label>
                        <input
                          type="url"
                          name="linkedin"
                          value={formData.linkedin}
                          onChange={handleChange}
                          disabled={!editando}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                          placeholder="https://linkedin.com/in/tu-perfil"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">GitHub</label>
                        <input
                          type="url"
                          name="github"
                          value={formData.github}
                          onChange={handleChange}
                          disabled={!editando}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                          placeholder="https://github.com/tu-usuario"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Portafolio</label>
                        <input
                          type="url"
                          name="portafolio"
                          value={formData.portafolio}
                          onChange={handleChange}
                          disabled={!editando}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                          placeholder="https://tu-portafolio.com"
                        />
                      </div>
                    </div>
                  </div>

                  {/* CV y Foto */}
                  <div className="md:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4">Documentos</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <p className="text-gray-600 mb-2">Sube tu CV (PDF)</p>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                          Seleccionar Archivo
                        </button>
                      </div>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <p className="text-gray-600 mb-2">Foto de Perfil</p>
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                          Subir Foto
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab Proyectos */}
            {activeTab === 'proyectos' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Mis Proyectos</h2>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    Agregar Proyecto
                  </button>
                </div>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                  <p className="text-blue-700">
                    <strong>Próximamente:</strong> Aquí podrás agregar y mostrar tus proyectos académicos y personales.
                  </p>
                </div>
              </div>
            )}

            {/* Tab Postulaciones */}
            {activeTab === 'postulaciones' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Mis Postulaciones</h2>
                <div className="bg-green-50 border-l-4 border-green-400 p-4">
                  <p className="text-green-700">
                    <strong>Próximamente:</strong> Aquí verás el estado de todas tus postulaciones.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardEstudiante;
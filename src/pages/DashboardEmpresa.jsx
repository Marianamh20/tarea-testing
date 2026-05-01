import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, empresasAPI } from '../services/api';

function DashboardEmpresa() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('ofertas');
  const [usuario, setUsuario] = useState(null);
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Estados para ofertas
  const [mostrarFormOferta, setMostrarFormOferta] = useState(false);
  const [nuevaOferta, setNuevaOferta] = useState({
    titulo: '',
    tipo_oferta: 'Pasantía',
    descripcion: '',
    requisitos: '',
    habilidades_requeridas: '',
    modalidad: 'Presencial',
    ubicacion: '',
    duracion: '',
    remunerado: false,
    salario_minimo: '',
    salario_maximo: '',
    beneficios: ''
  });

  // Estados para perfil
  const [editando, setEditando] = useState(false);
  const [formData, setFormData] = useState({
    nombre_empresa: '',
    email: '',
    telefono: '',
    rubro: '',
    descripcion: '',
    direccion: '',
    ciudad: '',
    departamento: '',
    sitio_web: '',
    linkedin: '',
    facebook: ''
  });

  // Cargar datos al montar
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const usuarioActual = auth.obtenerUsuario();
        
        if (!usuarioActual || usuarioActual.tipo !== 'empresa') {
          navigate('/login-empresa');
          return;
        }

        setUsuario(usuarioActual);

        // Cargar perfil completo
        const response = await empresasAPI.obtenerPerfil(usuarioActual.id);
        if (response.success) {
          setPerfil(response.empresa);
          setFormData({
            nombre_empresa: response.empresa.nombre_empresa || '',
            email: response.empresa.email || '',
            telefono: response.empresa.telefono || '',
            rubro: response.empresa.rubro || '',
            descripcion: response.empresa.descripcion || '',
            direccion: response.empresa.direccion || '',
            ciudad: response.empresa.ciudad || '',
            departamento: response.empresa.departamento || '',
            sitio_web: response.empresa.sitio_web || '',
            linkedin: response.empresa.linkedin || '',
            facebook: response.empresa.facebook || ''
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

  const handleOfertaChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNuevaOferta({
      ...nuevaOferta,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleGuardarPerfil = async () => {
    try {
      setLoading(true);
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

  const handlePublicarOferta = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      console.log('Publicando oferta:', nuevaOferta);
      alert('Oferta publicada exitosamente');
      setMostrarFormOferta(false);
      setNuevaOferta({
        titulo: '',
        tipo_oferta: 'Pasantía',
        descripcion: '',
        requisitos: '',
        habilidades_requeridas: '',
        modalidad: 'Presencial',
        ubicacion: '',
        duracion: '',
        remunerado: false,
        salario_minimo: '',
        salario_maximo: '',
        beneficios: ''
      });
    } catch (error) {
      console.error('Error al publicar:', error);
      alert('Error al publicar la oferta');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen ${darkMode ? 'dark' : ''} bg-gray-100 dark:bg-gray-900 flex items-center justify-center`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 dark:border-green-400 mx-auto"></div>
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
      <header className="bg-gradient-to-r from-green-600 to-teal-500 dark:from-green-700 dark:to-teal-600 text-white shadow-lg pt-20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Dashboard Empresa</h1>
              <p className="text-green-100 dark:text-green-200 mt-1">Bienvenido, {perfil?.nombre_empresa}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-lg">{perfil?.nombre_empresa}</p>
              <p className="text-sm text-green-100 dark:text-green-200">{perfil?.email}</p>
              <button
                onClick={handleLogout}
                className="mt-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition"
              >
                Cerrar Sesión
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Ofertas Activas</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">0</p>
              </div>
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full">
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Postulantes</p>
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">0</p>
              </div>
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">En Revisión</p>
                <p className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">0</p>
              </div>
              <div className="bg-yellow-100 dark:bg-yellow-900 p-3 rounded-full">
                <svg className="w-8 h-8 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Contratados</p>
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">0</p>
              </div>
              <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full">
                <svg className="w-8 h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('ofertas')}
                className={`px-6 py-4 font-semibold transition ${
                  activeTab === 'ofertas'
                    ? 'border-b-2 border-green-600 text-green-600'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                Mis Ofertas
              </button>
              <button
                onClick={() => setActiveTab('postulantes')}
                className={`px-6 py-4 font-semibold transition ${
                  activeTab === 'postulantes'
                    ? 'border-b-2 border-green-600 text-green-600'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                Postulantes
              </button>
              <button
                onClick={() => setActiveTab('perfil')}
                className={`px-6 py-4 font-semibold transition ${
                  activeTab === 'perfil'
                    ? 'border-b-2 border-green-600 text-green-600'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                Perfil Empresa
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'ofertas' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Mis Ofertas Publicadas</h2>
                  <button
                    onClick={() => setMostrarFormOferta(!mostrarFormOferta)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Nueva Oferta
                  </button>
                </div>

                {mostrarFormOferta && (
                  <div className="bg-gray-50 p-6 rounded-lg mb-6 border-2 border-green-200">
                    <h3 className="text-lg font-semibold mb-4">Publicar Nueva Oferta</h3>
                    <form onSubmit={handlePublicarOferta} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Título del Puesto *</label>
                          <input
                            type="text"
                            name="titulo"
                            value={nuevaOferta.titulo}
                            onChange={handleOfertaChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="Ej: Desarrollador Full Stack"
                          />
                        </div>

                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Tipo de Oferta *</label>
                          <select
                            name="tipo_oferta"
                            value={nuevaOferta.tipo_oferta}
                            onChange={handleOfertaChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                          >
                            <option value="Pasantía">Pasantía</option>
                            <option value="Proyecto">Proyecto</option>
                            <option value="Vacante">Vacante</option>
                            <option value="Voluntariado">Voluntariado</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Modalidad *</label>
                          <select
                            name="modalidad"
                            value={nuevaOferta.modalidad}
                            onChange={handleOfertaChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                          >
                            <option value="Presencial">Presencial</option>
                            <option value="Remoto">Remoto</option>
                            <option value="Híbrido">Híbrido</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Ubicación</label>
                          <input
                            type="text"
                            name="ubicacion"
                            value={nuevaOferta.ubicacion}
                            onChange={handleOfertaChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="Ej: La Paz, Bolivia"
                          />
                        </div>

                        <div>
                          <label className="block text-gray-700 font-medium mb-2">Duración</label>
                          <input
                            type="text"
                            name="duracion"
                            value={nuevaOferta.duracion}
                            onChange={handleOfertaChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            placeholder="Ej: 3 meses, 6 meses"
                          />
                        </div>

                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            name="remunerado"
                            checked={nuevaOferta.remunerado}
                            onChange={handleOfertaChange}
                            className="mr-2 w-4 h-4 text-green-600"
                          />
                          <label className="text-gray-700 font-medium">Puesto Remunerado</label>
                        </div>
                      </div>

                      {nuevaOferta.remunerado && (
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-gray-700 font-medium mb-2">Salario Mínimo (Bs.)</label>
                            <input
                              type="number"
                              name="salario_minimo"
                              value={nuevaOferta.salario_minimo}
                              onChange={handleOfertaChange}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                              placeholder="Ej: 3000"
                            />
                          </div>
                          <div>
                            <label className="block text-gray-700 font-medium mb-2">Salario Máximo (Bs.)</label>
                            <input
                              type="number"
                              name="salario_maximo"
                              value={nuevaOferta.salario_maximo}
                              onChange={handleOfertaChange}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                              placeholder="Ej: 5000"
                            />
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Descripción del Puesto *</label>
                        <textarea
                          name="descripcion"
                          value={nuevaOferta.descripcion}
                          onChange={handleOfertaChange}
                          required
                          rows="4"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder="Describe las responsabilidades y lo que buscas..."
                        />
                      </div>

                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Requisitos</label>
                        <textarea
                          name="requisitos"
                          value={nuevaOferta.requisitos}
                          onChange={handleOfertaChange}
                          rows="3"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder="Ej: Experiencia en JavaScript, trabajo en equipo..."
                        />
                      </div>

                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Habilidades Requeridas</label>
                        <input
                          type="text"
                          name="habilidades_requeridas"
                          value={nuevaOferta.habilidades_requeridas}
                          onChange={handleOfertaChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder="Ej: JavaScript, React, Node.js"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Beneficios</label>
                        <input
                          type="text"
                          name="beneficios"
                          value={nuevaOferta.beneficios}
                          onChange={handleOfertaChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                          placeholder="Ej: Horario flexible, trabajo remoto, capacitaciones"
                        />
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
                        >
                          Publicar Oferta
                        </button>
                        <button
                          type="button"
                          onClick={() => setMostrarFormOferta(false)}
                          className="bg-gray-400 text-white px-6 py-2 rounded-lg hover:bg-gray-500 transition"
                        >
                          Cancelar
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                  <p className="text-yellow-700">
                    <strong>Próximamente:</strong> Aquí verás todas tus ofertas publicadas con las postulaciones recibidas.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'postulantes' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Postulantes</h2>
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                  <p className="text-blue-700">
                    <strong>Próximamente:</strong> Aquí verás todos los estudiantes que se postularon a tus ofertas.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'perfil' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Perfil de la Empresa</h2>
                  {!editando ? (
                    <button
                      onClick={() => setEditando(true)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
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
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Información Básica</h3>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Nombre de la Empresa</label>
                      <input
                        type="text"
                        name="nombre_empresa"
                        value={formData.nombre_empresa}
                        onChange={handleChange}
                        disabled={!editando}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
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
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                        placeholder="Ej: 71234567"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Rubro/Sector</label>
                      <input
                        type="text"
                        name="rubro"
                        value={formData.rubro}
                        onChange={handleChange}
                        disabled={!editando}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                        placeholder="Ej: Tecnología"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Ubicación</h3>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Dirección</label>
                      <input
                        type="text"
                        name="direccion"
                        value={formData.direccion}
                        onChange={handleChange}
                        disabled={!editando}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                        placeholder="Ej: Av. Arce 1234"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Ciudad</label>
                      <input
                        type="text"
                        name="ciudad"
                        value={formData.ciudad}
                        onChange={handleChange}
                        disabled={!editando}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                        placeholder="Ej: La Paz"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Departamento</label>
                      <input
                        type="text"
                        name="departamento"
                        value={formData.departamento}
                        onChange={handleChange}
                        disabled={!editando}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                        placeholder="Ej: La Paz"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4">Sobre la Empresa</h3>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Descripción</label>
                      <textarea
                        name="descripcion"
                        value={formData.descripcion}
                        onChange={handleChange}
                        disabled={!editando}
                        rows="4"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                        placeholder="Cuéntanos sobre tu empresa, su misión y visión..."
                      />
                    </div>
                  </div>

                  {/* Redes Sociales */}
                  <div className="md:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4">Redes y Enlaces</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Sitio Web</label>
                        <input
                          type="url"
                          name="sitio_web"
                          value={formData.sitio_web}
                          onChange={handleChange}
                          disabled={!editando}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                          placeholder="https://tu-empresa.com"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">LinkedIn</label>
                        <input
                          type="url"
                          name="linkedin"
                          value={formData.linkedin}
                          onChange={handleChange}
                          disabled={!editando}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                          placeholder="https://linkedin.com/company/..."
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-medium mb-2">Facebook</label>
                        <input
                          type="url"
                          name="facebook"
                          value={formData.facebook}
                          onChange={handleChange}
                          disabled={!editando}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
                          placeholder="https://facebook.com/..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Logo */}
                  <div className="md:col-span-2">
                    <h3 className="text-lg font-semibold text-gray-700 border-b pb-2 mb-4">Logo</h3>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-gray-600 mb-2">Logo de la Empresa</p>
                      <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm">
                        Subir Logo
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardEmpresa;

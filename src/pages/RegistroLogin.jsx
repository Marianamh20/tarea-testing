import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ThemeContext } from '../App';
import { estudiantesAPI, empresasAPI, auth } from '../services/api';

function RegistroLogin() {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState('estudiante');
  const navigate = useNavigate();
  const { darkMode } = useContext(ThemeContext);

  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    password: '',
    confirmPassword: '',
    telefono: '',
    universidad: '',
    carrera: '',
    nombreEmpresa: '',
    sector: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'El email es requerido';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (!isLogin) {
      if (userType === 'estudiante') {
        if (!formData.nombre) newErrors.nombre = 'El nombre es requerido';
        if (!formData.apellido) newErrors.apellido = 'El apellido es requerido';
        if (!formData.universidad) newErrors.universidad = 'La universidad es requerida';
        if (!formData.carrera) newErrors.carrera = 'La carrera es requerida';
      } else {
        if (!formData.nombreEmpresa) newErrors.nombreEmpresa = 'El nombre de la empresa es requerido';
        if (!formData.sector) newErrors.sector = 'El sector es requerido';
      }
      
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Confirma tu contraseña';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Las contraseñas no coinciden';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    
    console.log('🚀 INICIANDO SUBMIT');
    console.log('📋 isLogin:', isLogin);
    console.log('👤 userType:', userType);
    
    if (!validateForm()) {
      console.log('❌ Validación falló');
      return;
    }

    console.log('✅ Validación pasó');
    setLoading(true);

    try {
      if (isLogin) {
        console.log('🔑 Intentando LOGIN');
        let response;
        if (userType === 'estudiante') {
          response = await estudiantesAPI.login(formData.email, formData.password);
        } else {
          response = await empresasAPI.login(formData.email, formData.password);
        }

        if (response.success) {
          auth.guardarSesion(response.token, response.usuario);
          console.log('✅ Login exitoso:', response.usuario);
          navigate(userType === 'estudiante' ? '/dashboard-estudiante' : '/dashboard-empresa');
        }
      } else {
        console.log('📝 Intentando REGISTRO');
        let response;
        if (userType === 'estudiante') {
          const datos = {
            nombre: formData.nombre,
            apellido: formData.apellido,
            email: formData.email,
            password: formData.password,
            universidad: formData.universidad,
            carrera: formData.carrera,
            telefono: formData.telefono
          };
          console.log('📤 Enviando datos de estudiante:', datos);
          response = await estudiantesAPI.registro(datos);
        } else {
          const datos = {
            nombreEmpresa: formData.nombreEmpresa,
            email: formData.email,
            password: formData.password,
            sector: formData.sector,
            telefono: formData.telefono
          };
          console.log('📤 Enviando datos de empresa:', datos);
          console.log('🔗 URL del backend:', 'http://localhost:5000/api/empresas/registro');
          response = await empresasAPI.registro(datos);
          console.log('✅ Respuesta recibida:', response);
        }

        if (response && response.success) {
          auth.guardarSesion(response.token, response.usuario);
          console.log('✅ Registro exitoso:', response.usuario);
          navigate(userType === 'estudiante' ? '/dashboard-estudiante' : '/dashboard-empresa');
        } else {
          console.log('⚠️ Response no tiene success:', response);
        }
      }
    } catch (error) {
      console.error('❌ ERROR CAPTURADO:', error);
      console.error('❌ Error completo:', JSON.stringify(error, null, 2));
      setServerError(error.message || 'Error al procesar la solicitud. Intenta de nuevo.');
    } finally {
      setLoading(false);
      console.log('🏁 PROCESO TERMINADO');
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-black' : 'bg-white'}`}>
      <div className={`min-h-screen ${darkMode ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-black' : 'bg-gradient-to-br from-blue-600 via-blue-700 to-teal-600'} flex items-center justify-center p-4`}>
        <div className={`${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'} rounded-2xl shadow-2xl w-full max-w-5xl overflow-hidden`}>
          <div className="grid md:grid-cols-2">
            {/* Left Sidebar */}
            <div className={`${darkMode ? 'bg-gradient-to-br from-purple-900 to-gray-800' : 'bg-gradient-to-br from-blue-600 to-teal-500'} p-12 text-white flex flex-col justify-center`}>
              <h1 className="text-4xl font-bold mb-4">
                {isLogin ? 'Bienvenido de nuevo' : 'Únete a nosotros'}
              </h1>
              <p className={`${darkMode ? 'text-purple-200' : 'text-blue-100'} mb-8`}>
                {isLogin 
                  ? 'Inicia sesión para acceder a tu cuenta y descubrir nuevas oportunidades'
                  : 'Regístrate y comienza a conectar con empresas y estudiantes'}
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Oportunidades laborales exclusivas</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Conexión directa con empresas</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Proyectos académicos reales</span>
                </div>
              </div>
            </div>

            {/* Right Form Section */}
            <div className={`p-12 overflow-y-auto max-h-screen ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              {/* Tabs */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-3 rounded-lg font-semibold transition ${
                    isLogin
                      ? 'bg-blue-600 text-white'
                      : `${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`
                  }`}
                >
                  Iniciar Sesión
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-3 rounded-lg font-semibold transition ${
                    !isLogin
                      ? 'bg-blue-600 text-white'
                      : `${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`
                  }`}
                >
                  Registrarse
                </button>
              </div>

              {/* Server Error */}
              {serverError && (
                <div className={`mb-4 border-l-4 ${darkMode ? 'bg-red-900/30 border-red-700 text-red-300' : 'bg-red-50 border-red-500 text-red-700'} p-4 rounded`}>
                  <p className="text-sm">{serverError}</p>
                </div>
              )}

              {/* User Type Selector */}
              <div className="mb-6">
                <label className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-semibold mb-2`}>
                  Tipo de usuario
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setUserType('estudiante')}
                    className={`py-3 px-4 rounded-lg border-2 font-semibold transition ${
                      userType === 'estudiante'
                        ? `border-blue-600 ${darkMode ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-50 text-blue-600'}`
                        : `${darkMode ? 'border-gray-600 text-gray-400 hover:border-blue-500' : 'border-gray-300 text-gray-600 hover:border-blue-400'}`
                    }`}
                  >
                    Estudiante
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserType('empresa')}
                    className={`py-3 px-4 rounded-lg border-2 font-semibold transition ${
                      userType === 'empresa'
                        ? `border-blue-600 ${darkMode ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-50 text-blue-600'}`
                        : `${darkMode ? 'border-gray-600 text-gray-400 hover:border-blue-500' : 'border-gray-300 text-gray-600 hover:border-blue-400'}`
                    }`}
                  >
                    Empresa
                  </button>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Registration Fields */}
                {!isLogin && (
                  <>
                    {userType === 'estudiante' ? (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium mb-1`}>Nombre</label>
                          <input
                            type="text"
                            name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                              errors.nombre 
                                ? `border-red-500 ${darkMode ? 'bg-red-900/20' : 'bg-red-50'}`
                                : `${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900'}`
                            }`}
                            placeholder="Tu nombre"
                          />
                          {errors.nombre && <p className={`text-sm mt-1 ${darkMode ? 'text-red-400' : 'text-red-500'}`}>{errors.nombre}</p>}
                        </div>
                        <div>
                          <label className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium mb-1`}>Apellido</label>
                          <input
                            type="text"
                            name="apellido"
                            value={formData.apellido}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                              errors.apellido
                                ? `border-red-500 ${darkMode ? 'bg-red-900/20' : 'bg-red-50'}`
                                : `${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900'}`
                            }`}
                            placeholder="Tu apellido"
                          />
                          {errors.apellido && <p className={`text-sm mt-1 ${darkMode ? 'text-red-400' : 'text-red-500'}`}>{errors.apellido}</p>}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium mb-1`}>Nombre de la Empresa</label>
                        <input
                          type="text"
                          name="nombreEmpresa"
                          value={formData.nombreEmpresa}
                          onChange={handleChange}
                          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                            errors.nombreEmpresa
                              ? `border-red-500 ${darkMode ? 'bg-red-900/20' : 'bg-red-50'}`
                              : `${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900'}`
                          }`}
                          placeholder="Nombre de tu empresa"
                        />
                        {errors.nombreEmpresa && <p className={`text-sm mt-1 ${darkMode ? 'text-red-400' : 'text-red-500'}`}>{errors.nombreEmpresa}</p>}
                      </div>
                    )}

                    {userType === 'estudiante' && (
                      <>
                        <div>
                          <label className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium mb-1`}>Universidad</label>
                          <input
                            type="text"
                            name="universidad"
                            value={formData.universidad}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                              errors.universidad
                                ? `border-red-500 ${darkMode ? 'bg-red-900/20' : 'bg-red-50'}`
                                : `${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900'}`
                            }`}
                            placeholder="Ej: UMSA"
                          />
                          {errors.universidad && <p className={`text-sm mt-1 ${darkMode ? 'text-red-400' : 'text-red-500'}`}>{errors.universidad}</p>}
                        </div>
                        <div>
                          <label className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium mb-1`}>Carrera</label>
                          <input
                            type="text"
                            name="carrera"
                            value={formData.carrera}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                              errors.carrera
                                ? `border-red-500 ${darkMode ? 'bg-red-900/20' : 'bg-red-50'}`
                                : `${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900'}`
                            }`}
                            placeholder="Ej: Ingeniería de Sistemas"
                          />
                          {errors.carrera && <p className={`text-sm mt-1 ${darkMode ? 'text-red-400' : 'text-red-500'}`}>{errors.carrera}</p>}
                        </div>
                      </>
                    )}

                    {userType === 'empresa' && (
                      <div>
                        <label className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium mb-1`}>Sector</label>
                        <select
                          name="sector"
                          value={formData.sector}
                          onChange={handleChange}
                          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                            errors.sector
                              ? `border-red-500 ${darkMode ? 'bg-red-900/20' : 'bg-red-50'}`
                              : `${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300 bg-white text-gray-900'}`
                          }`}
                        >
                          <option value="">Selecciona un sector</option>
                          <option value="Tecnología">Tecnología</option>
                          <option value="Finanzas">Finanzas</option>
                          <option value="Salud">Salud</option>
                          <option value="Educación">Educación</option>
                          <option value="Construcción">Construcción</option>
                          <option value="Otro">Otro</option>
                        </select>
                        {errors.sector && <p className={`text-sm mt-1 ${darkMode ? 'text-red-400' : 'text-red-500'}`}>{errors.sector}</p>}
                      </div>
                    )}
                  </>
                )}

                {/* Email Field */}
                <div>
                  <label className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium mb-1`}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                      errors.email
                        ? `border-red-500 ${darkMode ? 'bg-red-900/20' : 'bg-red-50'}`
                        : `${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900'}`
                    }`}
                    placeholder="tu@correo.com"
                  />
                  {errors.email && <p className={`text-sm mt-1 ${darkMode ? 'text-red-400' : 'text-red-500'}`}>{errors.email}</p>}
                </div>

                {/* Password Field */}
                <div>
                  <label className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium mb-1`}>Contraseña</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                      errors.password
                        ? `border-red-500 ${darkMode ? 'bg-red-900/20' : 'bg-red-50'}`
                        : `${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900'}`
                    }`}
                    placeholder="********"
                  />
                  {errors.password && <p className={`text-sm mt-1 ${darkMode ? 'text-red-400' : 'text-red-500'}`}>{errors.password}</p>}
                </div>

                {/* Confirm Password Field */}
                {!isLogin && (
                  <div>
                    <label className={`block ${darkMode ? 'text-gray-300' : 'text-gray-700'} font-medium mb-1`}>Confirmar Contraseña</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                        errors.confirmPassword
                          ? `border-red-500 ${darkMode ? 'bg-red-900/20' : 'bg-red-50'}`
                          : `${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900'}`
                      }`}
                      placeholder="********"
                    />
                    {errors.confirmPassword && <p className={`text-sm mt-1 ${darkMode ? 'text-red-400' : 'text-red-500'}`}>{errors.confirmPassword}</p>}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3 rounded-lg font-semibold transition mt-6 ${
                    darkMode
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed'
                  }`}
                >
                  {loading ? 'Procesando...' : (isLogin ? 'Iniciar Sesión' : 'Registrarse')}
                </button>
              </form>

              {/* Back to Home */}
              <div className="text-center mt-6">
                <button
                  onClick={() => navigate('/')}
                  className={`${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'} transition underline`}
                >
                  ← Volver al inicio
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RegistroLogin;
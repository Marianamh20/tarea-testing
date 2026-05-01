import { useNavigate } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { ThemeContext } from '../App';
import Navbar from '../components/Navbar';

function Home() {
  const navigate = useNavigate();
  const { darkMode } = useContext(ThemeContext);
  const [currentFeature, setCurrentFeature] = useState(0);

  const features = [
    {
      icon: '🎯',
      title: 'Búsqueda Inteligente',
      desc: 'Encuentra oportunidades que se adapten a tu perfil y objetivos'
    },
    {
      icon: '🤝',
      title: 'Networking Real',
      desc: 'Conecta directamente con profesionales y empresas líderes'
    },
    {
      icon: '📈',
      title: 'Crecimiento Profesional',
      desc: 'Acceso a prácticas, empleos y proyectos exclusivos'
    },
    {
      icon: '💼',
      title: 'Perfil Profesional',
      desc: 'Destaca tu experiencia y habilidades ante empresas'
    },
    {
      icon: '📊',
      title: 'Estadísticas',
      desc: 'Visualiza tu progreso y estadísticas de perfil'
    },
    {
      icon: '🔐',
      title: 'Seguridad',
      desc: 'Tus datos están protegidos con la máxima seguridad'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 3000); // Change every 3 seconds
    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-black' : 'bg-white'}`}>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section id="inicio" className={`min-h-screen ${darkMode ? 'bg-black' : 'bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600'} pt-20 relative overflow-hidden`}>
        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80)'}}></div>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
        
        {darkMode && (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 opacity-10"></div>
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '4s'}}></div>
          </>
        )}
        
        <div className="flex items-center justify-center min-h-screen px-4 relative z-10">
          <div className="max-w-6xl mx-auto w-full">
            <div className="text-center text-white">
              <div className="mb-8 inline-block">
                <span className={`${darkMode ? 'bg-white/10 border-white/20' : 'bg-white/20 border-white/30'} backdrop-blur-md px-6 py-3 rounded-full text-sm font-semibold border hover:bg-white/30 transition`}>🚀 Plataforma de Networking Profesional</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight">
                Conecta tu<br />
                <span className={darkMode ? "bg-gradient-to-r from-yellow-200 via-pink-200 to-blue-200 bg-clip-text text-transparent" : "text-white"}>Futuro Profesional</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 mb-4 font-light max-w-3xl mx-auto">
                La plataforma más innovadora para conectar estudiantes con empresas líderes
              </p>
              <p className="text-lg text-white/70 max-w-2xl mx-auto mb-12">
                Descubre oportunidades, expande tu red y crece profesionalmente
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
                <button
                  onClick={() => navigate('/login-estudiante')}
                  className={`group relative px-8 py-4 text-lg font-bold ${darkMode ? 'text-white bg-white/20 border-white/30 hover:bg-white/30' : 'text-white bg-white/30 border-white/40 hover:bg-white/40'} backdrop-blur-md border rounded-2xl transition transform hover:scale-105 overflow-hidden`}
                >
                  <div className="relative flex items-center justify-center gap-2">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Soy Estudiante
                  </div>
                </button>
                
                <button
                  onClick={() => navigate('/login-empresa')}
                  className={`group relative px-8 py-4 text-lg font-bold ${darkMode ? 'text-black bg-white hover:bg-gray-100' : 'text-white bg-white/30 border border-white/40 hover:bg-white/40 backdrop-blur-md'} rounded-2xl transition transform hover:scale-105 overflow-hidden`}
                >
                  <div className="relative flex items-center justify-center gap-2">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    Soy Empresa
                  </div>
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
                <div className={`${darkMode ? 'bg-white/10 border-white/20 hover:bg-white/20' : 'bg-white/20 border-white/30 hover:bg-white/30'} backdrop-blur-md border rounded-xl p-4 transition`}>
                  <div className="text-3xl font-bold text-white">5K+</div>
                  <p className={`${darkMode ? 'text-white/70' : 'text-white/80'} text-sm`}>Estudiantes</p>
                </div>
                <div className={`${darkMode ? 'bg-white/10 border-white/20 hover:bg-white/20' : 'bg-white/20 border-white/30 hover:bg-white/30'} backdrop-blur-md border rounded-xl p-4 transition`}>
                  <div className="text-3xl font-bold text-white">500+</div>
                  <p className={`${darkMode ? 'text-white/70' : 'text-white/80'} text-sm`}>Empresas</p>
                </div>
                <div className={`${darkMode ? 'bg-white/10 border-white/20 hover:bg-white/20' : 'bg-white/20 border-white/30 hover:bg-white/30'} backdrop-blur-md border rounded-xl p-4 transition`}>
                  <div className="text-3xl font-bold text-white">10K+</div>
                  <p className={`${darkMode ? 'text-white/70' : 'text-white/80'} text-sm`}>Conexiones</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="servicios" className={`py-20 px-4 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'} relative overflow-hidden`}>
        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)'}}></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>Características Principales</h2>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-xl`}>Diseñado para impulsar tu carrera profesional</p>
          </div>

          {/* Carousel Container */}
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-3xl">
              <div 
                className="flex transition-transform duration-1000 ease-in-out"
                style={{ transform: `translateX(-${currentFeature * 100}%)` }}
              >
                {features.map((feature, idx) => (
                  <div key={idx} className="w-full flex-shrink-0 px-4">
                    <div className={`group relative ${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 hover:border-purple-500' : 'bg-white border-gray-200 hover:border-purple-400'} border rounded-3xl p-12 transition-all transform hover:scale-105 overflow-hidden shadow-2xl`}>
                      <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-r from-blue-600/10 to-purple-600/10' : 'bg-gradient-to-r from-blue-600/5 to-purple-600/5'} opacity-0 group-hover:opacity-100 transition`}></div>
                      <div className="relative text-center">
                        <div className="text-8xl mb-6">{feature.icon}</div>
                        <h3 className={`text-4xl font-black ${darkMode ? 'text-white' : 'text-gray-800'} mb-6`}>{feature.title}</h3>
                        <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed`}>{feature.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Indicators */}
            <div className="flex justify-center mt-8 space-x-3">
              {features.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentFeature(idx)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    idx === currentFeature 
                      ? 'bg-blue-600 scale-125' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={`py-20 px-4 ${darkMode ? 'bg-black' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>¿Cómo Funciona?</h2>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-xl`}>3 pasos simples para empezar</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: '1', title: 'Regístrate', desc: 'Crea tu cuenta en 2 minutos' },
              { num: '2', title: 'Completa tu Perfil', desc: 'Agrega tus habilidades y experiencia' },
              { num: '3', title: 'Comienza a Conectar', desc: 'Busca oportunidades y conecta con empresas' }
            ].map((step, idx) => (
              <div key={idx} className="relative">
                <div className="flex flex-col items-center">
                  <div className={`w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-6 text-white text-3xl font-bold ${darkMode ? 'border-4 border-gray-900' : 'border-4 border-gray-200'} relative z-10`}>
                    {step.num}
                  </div>
                  <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-2 text-center`}>{step.title}</h3>
                  <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-center`}>{step.desc}</p>
                </div>
                {idx < 2 && (
                  <div className={`hidden md:block absolute top-10 left-[60%] w-[40%] h-0.5 bg-gradient-to-r from-purple-600 to-transparent`}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section id="testimonios" className={`py-20 px-4 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'} relative overflow-hidden`}>
        {/* Background Image */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)'}}></div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>Lo Que Dicen Nuestros Usuarios</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { name: 'Juan Martínez', role: 'Estudiante', company: 'UNIFRANZ', text: 'Encontré la mejor oportunidad de práctica gracias a esta plataforma. ¡Totalmente recomendado!' },
              { name: 'María García', role: 'Ejecutiva RH', company: 'Tech Solutions', text: 'Excelente plataforma para encontrar talento. Hemos contratado a 10 profesionales mediante esta red.' },
              { name: 'Carlos López', role: 'Estudiante', company: 'UNIFRANZ', text: 'El networking aquí es increíble. Ya tengo 3 ofertas de trabajo en mi bandeja.' },
              { name: 'Ana Rodríguez', role: 'CEO', company: 'Innova Digital', text: 'Una herramienta indispensable para conectar con profesionales de calidad.' }
            ].map((testimonial, idx) => (
              <div key={idx} className={`${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 hover:border-purple-500' : 'bg-white border-gray-200 hover:border-purple-400'} border rounded-2xl p-8 transition`}>
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-4"></div>
                  <div>
                    <p className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{testimonial.name}</p>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm`}>{testimonial.role} • {testimonial.company}</p>
                  </div>
                </div>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} italic`}>"{testimonial.text}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400">⭐</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className={`py-20 px-4 ${darkMode ? 'bg-black' : 'bg-white'} relative overflow-hidden`}>
        <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10' : 'bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5'}`}></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className={`text-5xl font-black ${darkMode ? 'text-white' : 'text-gray-800'} mb-6`}>¿Listo para Conectar?</h2>
          <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-10`}>Únete a miles de profesionales que ya están en la plataforma</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button onClick={() => navigate('/registro')} className={`px-10 py-4 ${darkMode ? 'bg-white text-black hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'} font-bold rounded-2xl transition transform hover:scale-105`}>
              Registrarse Ahora
            </button>
            <button onClick={() => navigate('/')} className={`px-10 py-4 ${darkMode ? 'bg-white/10 border-white/30 text-white hover:bg-white/20' : 'bg-gray-200 border-gray-300 text-gray-800 hover:bg-gray-300'} border font-bold rounded-2xl transition backdrop-blur-md`}>
              Saber Más
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className={`py-20 px-4 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-5xl font-black ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>Contáctanos</h2>
            <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-xl`}>Estamos aquí para ayudarte</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className={`${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 hover:border-blue-500' : 'bg-white border-gray-200 hover:border-blue-400'} border rounded-2xl p-8 text-center transition`}>
              <div className="text-4xl mb-4">📧</div>
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-2`}>Email</h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>contacto@plataforma.com</p>
            </div>

            <div className={`${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 hover:border-purple-500' : 'bg-white border-gray-200 hover:border-purple-400'} border rounded-2xl p-8 text-center transition`}>
              <div className="text-4xl mb-4">📱</div>
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-2`}>Teléfono</h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>+591 123 456 789</p>
            </div>

            <div className={`${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800 border-gray-700 hover:border-pink-500' : 'bg-white border-gray-200 hover:border-pink-400'} border rounded-2xl p-8 text-center transition`}>
              <div className="text-4xl mb-4">📍</div>
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-2`}>Ubicación</h3>
              <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Cochabamba, Bolivia</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 px-4 ${darkMode ? 'bg-black border-gray-800' : 'bg-gray-100 border-gray-200'} border-t`}>
        <div className="max-w-6xl mx-auto">
          <div className={`grid md:grid-cols-4 gap-8 mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            <div>
              <h4 className={`${darkMode ? 'text-white' : 'text-gray-800'} font-bold mb-4`}>Plataforma</h4>
              <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><a href="#" className="hover:text-gray-100 transition">Inicio</a></li>
                <li><a href="#servicios" className="hover:text-gray-100 transition">Servicios</a></li>
                <li><a href="#testimonios" className="hover:text-gray-100 transition">Testimonios</a></li>
              </ul>
            </div>
            <div>
              <h4 className={`${darkMode ? 'text-white' : 'text-gray-800'} font-bold mb-4`}>Empresa</h4>
              <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><a href="#" className="hover:text-gray-100 transition">Sobre Nosotros</a></li>
                <li><a href="#" className="hover:text-gray-100 transition">Blog</a></li>
                <li><a href="#contacto" className="hover:text-gray-100 transition">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className={`${darkMode ? 'text-white' : 'text-gray-800'} font-bold mb-4`}>Legal</h4>
              <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><a href="#" className="hover:text-gray-100 transition">Privacidad</a></li>
                <li><a href="#" className="hover:text-gray-100 transition">Términos</a></li>
                <li><a href="#" className="hover:text-gray-100 transition">Cookies</a></li>
              </ul>
            </div>
            <div>
              <h4 className={`${darkMode ? 'text-white' : 'text-gray-800'} font-bold mb-4`}>Social</h4>
              <div className="flex gap-4">
                <a href="#" className={`${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-800'} transition`}>Facebook</a>
                <a href="#" className={`${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-800'} transition`}>Twitter</a>
                <a href="#" className={`${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-800'} transition`}>Instagram</a>
              </div>
            </div>
          </div>

          <div className={`border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'} pt-8 text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
            <p>© 2025 Plataforma de Networking - Todos los derechos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;

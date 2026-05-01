// ============================================
// SERVICIO DE API - Comunicación con el Backend
// ============================================

import axios from 'axios';

// URL base del backend
const API_URL = 'http://localhost:5000/api';

// Configurar axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para agregar el token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ============================================
// FUNCIONES PARA ESTUDIANTES
// ============================================

export const estudiantesAPI = {
  registro: async (datos) => {
    try {
      const response = await api.post('/estudiantes/registro', datos);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error en el servidor';
      throw { message: errorMessage };
    }
  },

  login: async (email, password) => {
    try {
      const response = await api.post('/estudiantes/login', { email, password });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error en el servidor';
      throw { message: errorMessage };
    }
  },

  obtenerPerfil: async (id) => {
    try {
      const response = await api.get(`/estudiantes/perfil/${id}`);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error en el servidor';
      throw { message: errorMessage };
    }
  }
};

// ============================================
// FUNCIONES PARA EMPRESAS
// ============================================

export const empresasAPI = {
  registro: async (datos) => {
    try {
      const response = await api.post('/empresas/registro', datos);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error en el servidor';
      throw { message: errorMessage };
    }
  },

  login: async (email, password) => {
    try {
      const response = await api.post('/empresas/login', { email, password });
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error en el servidor';
      throw { message: errorMessage };
    }
  },

  obtenerPerfil: async (id) => {
    try {
      const response = await api.get(`/empresas/perfil/${id}`);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error en el servidor';
      throw { message: errorMessage };
    }
  }
};

// ============================================
// FUNCIONES DE AUTENTICACIÓN
// ============================================

export const auth = {
  guardarSesion: (token, usuario) => {
    localStorage.setItem('token', token);
    localStorage.setItem('usuario', JSON.stringify(usuario));
  },

  obtenerUsuario: () => {
    const usuario = localStorage.getItem('usuario');
    return usuario ? JSON.parse(usuario) : null;
  },

  estaAutenticado: () => {
    return !!localStorage.getItem('token');
  },

  cerrarSesion: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  }
};

// ============================================
// FUNCIONES PARA DASHBOARD EMPRESA - RUTAS CORREGIDAS
// ============================================

export const dashboardEmpresaAPI = {
  // Listar las ofertas de la empresa (requiere id_empresa)
  getOfertas: async (id_empresa) => {
    try {
      const res = await api.get(`/empresas/ofertas/${id_empresa}`);
      return res.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error al cargar ofertas';
      throw { message: errorMessage };
    }
  },
  // Crear nueva oferta (requiere enviar id_empresa en el body)
  publicarOferta: async (oferta) => {
    try {
      const res = await api.post('/empresas/ofertas', oferta);
      return res.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error al publicar oferta';
      throw { message: errorMessage };
    }
  },
  // Listar los candidatos (postulaciones) de la empresa (requiere id_empresa)
  getCandidatos: async (id_empresa) => {
    try {
      const res = await api.get(`/empresas/candidatos/${id_empresa}`);
      return res.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error al cargar candidatos';
      throw { message: errorMessage };
    }
  },
  // Actualizar estado de un candidato (requiere id_postulacion y nuevo estado)
  actualizarEstadoCandidato: async (id_postulacion, nuevoEstado) => {
    try {
      const res = await api.put(`/empresas/candidatos/${id_postulacion}/estado`, { estado: nuevoEstado });
      return res.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error al actualizar estado';
      throw { message: errorMessage };
    }
  },
  // Editar perfil de empresa
  actualizarPerfilEmpresa: async (datos) => {
    try {
      const res = await api.put('/empresas/perfil', datos);
      return res.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Error al actualizar perfil';
      throw { message: errorMessage };
    }
  }
};

export default api;

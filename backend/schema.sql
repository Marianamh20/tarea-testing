-- ============================================
-- ESQUEMA DE BASE DE DATOS PARA PLATAFORMA NETWORKING
-- ============================================

-- Crear base de datos
CREATE DATABASE IF NOT EXISTS plataforma_networking;
USE plataforma_networking;

-- Tabla de Estudiantes
CREATE TABLE IF NOT EXISTS estudiantes (
  id_estudiante INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  apellido VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  universidad VARCHAR(150) NOT NULL,
  carrera VARCHAR(150) NOT NULL,
  telefono VARCHAR(20),
  estado_academico VARCHAR(50) DEFAULT 'Estudiando',
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  activo BOOLEAN DEFAULT TRUE
);

-- Tabla de Empresas
CREATE TABLE IF NOT EXISTS empresas (
  id_empresa INT AUTO_INCREMENT PRIMARY KEY,
  nombre_empresa VARCHAR(150) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  rubro VARCHAR(100),
  descripcion TEXT,
  telefono VARCHAR(20),
  sitio_web VARCHAR(200),
  verificado BOOLEAN DEFAULT FALSE,
  activo BOOLEAN DEFAULT TRUE,
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Publicaciones (opcional, para networking)
CREATE TABLE IF NOT EXISTS publicaciones (
  id_publicacion INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL,
  tipo_usuario ENUM('estudiante', 'empresa') NOT NULL,
  titulo VARCHAR(200) NOT NULL,
  descripcion TEXT,
  fecha_publicacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para mejor rendimiento
CREATE INDEX idx_estudiantes_email ON estudiantes(email);
CREATE INDEX idx_empresas_email ON empresas(email);
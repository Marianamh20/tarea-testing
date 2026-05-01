const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const { verificarToken, verificarPropietario } = require('../middleware/auth');

router.post('/registro', async (req, res) => {
  try {
    const { 
      nombre, 
      apellido, 
      email, 
      password, 
      universidad, 
      carrera,
      telefono 
    } = req.body;

    if (!nombre || !apellido || !email || !password || !universidad || !carrera) {
      return res.status(400).json({ 
        success: false,
        message: 'Por favor completa todos los campos requeridos' 
      });
    }

    const [existingUser] = await db.query(
      'SELECT id_estudiante FROM estudiantes WHERE email = ?',
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Este email ya está registrado' 
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const [result] = await db.query(
      `INSERT INTO estudiantes 
       (nombre, apellido, email, password, universidad, carrera, telefono, estado_academico) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 'Estudiando')`,
      [nombre, apellido, email, hashedPassword, universidad, carrera, telefono || null]
    );

    const token = jwt.sign(
      { 
        id: result.insertId, 
        email: email,
        tipo: 'estudiante'
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      message: 'Estudiante registrado exitosamente',
      token,
      usuario: {
        id: result.insertId,
        nombre,
        apellido,
        email,
        universidad,
        carrera,
        tipo: 'estudiante'
      }
    });

  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error al registrar estudiante',
      error: error.message 
    });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        success: false,
        message: 'Por favor ingresa email y contraseña' 
      });
    }

    const [estudiantes] = await db.query(
      'SELECT * FROM estudiantes WHERE email = ? AND activo = true',
      [email]
    );

    if (estudiantes.length === 0) {
      return res.status(401).json({ 
        success: false,
        message: 'Email o contraseña incorrectos' 
      });
    }

    const estudiante = estudiantes[0];
    const isMatch = await bcrypt.compare(password, estudiante.password);

    if (!isMatch) {
      return res.status(401).json({ 
        success: false,
        message: 'Email o contraseña incorrectos' 
      });
    }

    const token = jwt.sign(
      { 
        id: estudiante.id_estudiante, 
        email: estudiante.email,
        tipo: 'estudiante'
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    delete estudiante.password;

    res.json({
      success: true,
      message: 'Login exitoso',
      token,
      usuario: {
        id: estudiante.id_estudiante,
        nombre: estudiante.nombre,
        apellido: estudiante.apellido,
        email: estudiante.email,
        universidad: estudiante.universidad,
        carrera: estudiante.carrera,
        foto_perfil: estudiante.foto_perfil,
        tipo: 'estudiante'
      }
    });

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error al iniciar sesión',
      error: error.message 
    });
  }
});

router.get('/perfil/:id', verificarToken, verificarPropietario, async (req, res) => {
  try {
    const { id } = req.params;

    const [estudiantes] = await db.query(
      'SELECT * FROM estudiantes WHERE id_estudiante = ?',
      [id]
    );

    if (estudiantes.length === 0) {
      return res.status(404).json({ 
        success: false,
        message: 'Estudiante no encontrado' 
      });
    }

    const estudiante = estudiantes[0];
    delete estudiante.password;

    res.json({
      success: true,
      estudiante
    });

  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error al obtener perfil',
      error: error.message 
    });
  }
});

module.exports = router;
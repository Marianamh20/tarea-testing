const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const { verificarToken, verificarPropietario } = require('../middleware/auth');

router.post('/registro', async (req, res) => {
  try {
    const {
      nombre_empresa,
      email,
      password,
      rubro,
      descripcion,
      telefono,
      sitio_web
    } = req.body;

    if (!nombre_empresa || !email || !password || !rubro) {
      return res.status(400).json({
        success: false,
        message: 'Por favor completa todos los campos requeridos'
      });
    }

    const [existingUser] = await db.query(
      'SELECT id_empresa FROM empresas WHERE email = ?',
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
      `INSERT INTO empresas
       (nombre_empresa, email, password, rubro, descripcion, telefono, sitio_web, verificado, activo)
       VALUES (?, ?, ?, ?, ?, ?, ?, 0, 1)`,
      [nombre_empresa, email, hashedPassword, rubro, descripcion || null, telefono || null, sitio_web || null]
    );

    const token = jwt.sign(
      {
        id: result.insertId,
        email: email,
        tipo: 'empresa'
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      message: 'Empresa registrada exitosamente',
      token,
      usuario: {
        id: result.insertId,
        nombre_empresa,
        email,
        rubro,
        verificado: false,
        activo: true,
        tipo: 'empresa'
      }
    });

  } catch (error) {
    console.error('Error en registro empresa:', error);
    res.status(500).json({
      success: false,
      message: 'Error al registrar empresa',
      error: error.message
    });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const [empresas] = await db.query(
      'SELECT * FROM empresas WHERE email = ? AND activo = 1',
      [email]
    );
    if (empresas.length === 0) {
      return res.status(401).json({ 
        success: false,
        message: 'Email o contraseña incorrectos (o usuario no activo)' 
      });
    }
    const empresa = empresas[0];
    const isMatch = await bcrypt.compare(password, empresa.password);
    if (!isMatch) {
      return res.status(401).json({ 
        success: false,
        message: 'Email o contraseña incorrectos'
      });
    }
    const token = jwt.sign(
      { id: empresa.id_empresa, email: empresa.email, tipo: 'empresa' },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    delete empresa.password;
    res.json({
      success: true,
      message: 'Login exitoso',
      token,
      usuario: {
        id_empresa: empresa.id_empresa,
        nombreEmpresa: empresa.nombre_empresa,
        email: empresa.email,
        rubro: empresa.rubro,
        verificado: empresa.verificado,
        activo: empresa.activo,
        tipo: 'empresa'
      }
    });
  } catch (error) {
    console.log("Error en el backend:", error);
    res.status(500).json({
      success: false,
      message: 'Error al iniciar sesión',
      error: error.message
    });
  }
});

router.get('/perfil/:id', verificarToken, verificarPropietario, async (req, res) => {
  const { id } = req.params;
  try {
    const [empresas] = await db.query(
      'SELECT * FROM empresas WHERE id_empresa = ?', [id]
    );
    if (empresas.length === 0) {
      return res.status(404).json({ success: false, message: 'Empresa no encontrada' });
    }
    const empresa = empresas[0];
    delete empresa.password;
    res.json({ success: true, empresa });
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener perfil', error: error.message });
  }
});

router.put('/perfil', verificarToken, async (req, res) => {
  try {
    const {
      id_empresa,
      nombre_empresa,
      email,
      rubro,
      descripcion,
      tamano_empresa,
      nit,
      direccion,
      ciudad,
      departamento,
      telefono,
      sitio_web,
      linkedin,
      facebook,
      logo,
      nombre_contacto,
      cargo_contacto,
      telefono_contacto
    } = req.body;
    await db.query(
      `UPDATE empresas SET
        nombre_empresa = ?, email = ?, rubro = ?, descripcion = ?, tamano_empresa = ?,
        nit = ?, direccion = ?, ciudad = ?, departamento = ?, telefono = ?,
        sitio_web = ?, linkedin = ?, facebook = ?, logo = ?, nombre_contacto = ?,
        cargo_contacto = ?, telefono_contacto = ?
      WHERE id_empresa = ?`,
      [nombre_empresa, email, rubro, descripcion, tamano_empresa, nit, direccion, ciudad, departamento, telefono,
      sitio_web, linkedin, facebook, logo, nombre_contacto, cargo_contacto, telefono_contacto, id_empresa]
    );
    res.json({ success: true, message: "Perfil actualizado con éxito" });
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar perfil", error: error.message });
  }
});

router.get('/ofertas/:id_empresa', verificarToken, async (req, res) => {
  try {
    const { id_empresa } = req.params;
    const [ofertas] = await db.query(
      `SELECT * FROM ofertas WHERE id_empresa = ? ORDER BY fecha_publicacion DESC`,
      [id_empresa]
    );
    res.json(ofertas);
  } catch (error) {
    res.status(500).json({ message: 'Error al cargar ofertas', error: error.message });
  }
});

router.post('/ofertas', verificarToken, async (req, res) => {
  try {
    const {
      id_empresa,
      titulo,
      tipo_oferta,
      descripcion,
      requisitos,
      habilidades_requeridas,
      carrera_solicitada,
      nivel_academico,
      modalidad,
      ubicacion,
      duracion,
      horario,
      remunerado,
      salario_minimo,
      salario_maximo,
      beneficios,
      estado,
      fecha_cierre,
      vacantes_disponibles
    } = req.body;

    const [result] = await db.query(
      `INSERT INTO ofertas
        (id_empresa, titulo, tipo_oferta, descripcion, requisitos, habilidades_requeridas,
         carrera_solicitada, nivel_academico, modalidad, ubicacion, duracion, horario,
         remunerado, salario_minimo, salario_maximo, beneficios, estado, fecha_publicacion,
         fecha_cierre, vacantes_disponibles)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?)`,
      [id_empresa, titulo, tipo_oferta, descripcion, requisitos, habilidades_requeridas,
        carrera_solicitada, nivel_academico, modalidad, ubicacion, duracion, horario,
        remunerado, salario_minimo, salario_maximo, beneficios, estado || 'Activa',
        fecha_cierre, vacantes_disponibles]
    );
    res.status(201).json({ success: true, id_oferta: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Error al publicar oferta', error: error.message });
  }
});

router.get('/candidatos/:id_empresa', verificarToken, async (req, res) => {
  try {
    const { id_empresa } = req.params;
    const [candidatos] = await db.query(
      `SELECT
           p.id_postulacion,
           p.id_oferta,
           p.id_estudiante,
           p.estado,
           p.carta_presentacion,
           p.fecha_postulacion,
           e.nombre, e.apellido, e.carrera, e.universidad, e.foto_perfil, e.email,
           o.titulo AS oferta_titulo
        FROM postulaciones p
        JOIN ofertas o ON p.id_oferta = o.id_oferta
        JOIN estudiantes e ON p.id_estudiante = e.id_estudiante
        WHERE o.id_empresa = ?
        ORDER BY p.fecha_postulacion DESC`,
      [id_empresa]
    );
    res.json(candidatos);
  } catch (error) {
    res.status(500).json({ message: 'Error al cargar candidatos', error: error.message });
  }
});

router.put('/candidatos/:id_postulacion/estado', verificarToken, async (req, res) => {
  try {
    const { id_postulacion } = req.params;
    const { estado, comentarios_empresa } = req.body;
    await db.query(
      `UPDATE postulaciones SET estado = ?, comentarios_empresa = ?, fecha_respuesta = NOW() WHERE id_postulacion = ?`,
      [estado, comentarios_empresa || null, id_postulacion]
    );
    res.json({ success: true, message: 'Estado actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar estado', error: error.message });
  }
});

module.exports = router;
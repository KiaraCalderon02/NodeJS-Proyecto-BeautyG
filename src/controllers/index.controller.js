import { pool } from '../db.js'

export const registrarUsuario = async (req, res) => {
  const { nombre_usuario, email, password, numtelf } = req.body;

  try {
    // Validar campos vacíos
    if (!nombre_usuario || !email || !password || !numtelf) {
      return res.status(400).json({
        success: false,
        mensaje: "Faltan campos obligatorios"
      });
    }

    // Validar número de teléfono (solo números y exactamente 9 dígitos)
    const regexTelefono = /^[0-9]{9}$/;

    if (!regexTelefono.test(numtelf)) {
      return res.status(400).json({
        success: false,
        mensaje: "El número de teléfono debe tener 9 dígitos numéricos"
      });
    }

    // Verificar si el correo ya existe
    const [existe] = await pool.query(
      "SELECT id FROM usuarios WHERE email = ?",
      [email]
    );

    if (existe.length > 0) {
      return res.status(409).json({
        success: false,
        mensaje: "El correo ya está registrado"
      });
    }

    // Insertar nuevo usuario
    const [result] = await pool.query(
      "INSERT INTO usuarios (nombre_usuario, email, password, numtelf) VALUES (?, ?, ?, ?)",
      [nombre_usuario, email, password, numtelf]
    );

    return res.json({
      success: true,
      mensaje: "Usuario registrado correctamente",
      user_id: result.insertId
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      mensaje: "Error al registrar usuario"
    });
  }
};



// Login simple
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await pool.query(
      'SELECT * FROM usuarios WHERE email = ?',
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        mensaje: 'Usuario no encontrado'
      });
    }

    const usuario = rows[0];

    if (usuario.password !== password) {
      return res.status(401).json({
        success: false,
        mensaje: 'Contraseña incorrecta'
      });
    }

    return res.json({
      success: true,
      mensaje: 'Login exitoso',
      usuario
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      error: 'Error al iniciar sesión'
    });
  }
};



//Llamar users
export const usuarios = async (req, res) => {
  try {
    const [result] = await pool.query('SELECT * FROM usuarios');
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los usarios' });
  }
}



//User by id
export const obtenerUsuario = async (req, res) => {
  const id = req.params.id;

  const [rows] = await pool.query("SELECT * FROM usuarios WHERE id = ?", [id]);

  if (rows.length === 0) {
    return res.status(404).json({ success: false, mensaje: "Usuario no encontrado" });
  }

  res.json({ success: true, usuario: rows[0] });
};



//Llamar blogs
export const blogs = async (req, res) => {
  try {
    const [result] = await pool.query('SELECT * FROM blogs');
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los blogs' });
  }
}
const jwt = require('jsonwebtoken');
const User = require('../models/User.js');

// Cargar variables de entorno
require('dotenv').config();

async function register(req, res) {
  try {
    const { name, email, password, username, role } = req.body;
    
    // Verificar si el usuario ya existe por email o username
    let user = await User.findOne({ 
      $or: [
        { email },
        { username }
      ]
    });
    
    if (user) {
      return res.status(400).json({ 
        msg: user.email === email 
          ? 'El correo electrónico ya está en uso' 
          : 'El nombre de usuario ya está en uso'
      });
    }

    // Crear nuevo usuario
    user = new User({ 
      name, 
      email, 
      username,
      password,
      role: role || 'aprendiz'
    });

    await user.save();

    // Crear y devolver el token JWT
    const payload = { 
      user: { 
        id: user.id,
        role: user.role
      } 
    };
    
    const token = jwt.sign(
      payload, 
      process.env.JWT_SECRET || 'secreto', 
      { expiresIn: '24h' }
    );

    res.status(201).json({ 
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        username: user.username,
        role: user.role
      }
    });
  } catch (err) {
    console.error('Error en el registro:', err);
    res.status(500).json({ msg: 'Error en el servidor' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    // Verificar si el usuario existe
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(400).json({ msg: 'Credenciales inválidas' });
    }

    // Verificar contraseña
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Credenciales inválidas' });
    }

    // Crear y devolver el token JWT
    const payload = { user: { id: user.id } };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'secreto', { expiresIn: '1h' });

    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error en el servidor');
  }
}

async function getMe(req, res) {
  try {
    // El middleware de autenticación ya ha añadido el usuario a req.user
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ msg: 'Usuario no encontrado' });
    }
    
    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      username: user.username,
      role: user.role,
      createdAt: user.createdAt
    });
  } catch (err) {
    console.error('Error al obtener el perfil:', err);
    res.status(500).json({ msg: 'Error en el servidor' });
  }
}

module.exports = {
  register,
  login,
  getMe
};

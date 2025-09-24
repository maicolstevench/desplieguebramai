const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController.js');
const { auth } = require('../middleware/auth');

// Ruta para registrar un nuevo usuario
router.post('/register', (req, res, next) => {
  console.log('Solicitud POST recibida en /api/auth/register');
  next();
}, register);

// Ruta para iniciar sesión
router.post('/login', (req, res, next) => {
  console.log('Solicitud POST recibida en /api/auth/login');
  next();
}, login);

// Ruta para obtener el perfil del usuario actual (requiere autenticación)
router.get('/me', auth, (req, res, next) => {
  console.log('Solicitud GET recibida en /api/auth/me');
  next();
}, getMe);

// Manejar solicitudes OPTIONS para CORS
router.options('*', (req, res) => {
  console.log('Solicitud OPTIONS recibida en /api/auth');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');
  res.status(200).end();
});

module.exports = router;

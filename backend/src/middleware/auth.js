const jwt = require('jsonwebtoken');
const User = require('../models/User.js');

const auth = async (req, res, next) => {
  try {
    // Obtener el token del header
    const token = req.header('x-auth-token');
    
    // Verificar si no hay token
    if (!token) {
      return res.status(401).json({ msg: 'No hay token, autorización denegada' });
    }

    // Verificar el token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secreto');
    
    // Obtener el usuario del token
    const user = await User.findById(decoded.user.id).select('-password');
    
    if (!user) {
      return res.status(401).json({ msg: 'Token no válido' });
    }

    // Agregar el usuario al request
    req.user = user;
    req.token = token;
    
    next();
  } catch (err) {
    console.error(err);
    res.status(401).json({ msg: 'Token no válido' });
  }
};

module.exports = { auth };

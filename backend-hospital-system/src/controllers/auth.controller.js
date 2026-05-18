const jwt = require('jsonwebtoken');

const login = async (req, res) => {
  const token = jwt.sign(
    {
      email: 'admin@hospital.com',
      role: 'ADMIN'
    },
    'SECRET_KEY',
    {
      expiresIn: '1d'
    }
  );

  res.json({
    token
  });
};

module.exports = {
  login
};

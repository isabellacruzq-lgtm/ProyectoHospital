const getPatients = async (req, res) => {
  res.json([
    {
      id: 1,
      fullName: 'Juan Pérez',
      diagnosis: 'Hipertensión'
    }
  ]);
};

const createPatient = async (req, res) => {
  res.status(201).json({
    message: 'Paciente creado',
    data: req.body
  });
};

module.exports = {
  getPatients,
  createPatient
};

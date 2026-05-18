const getInventory = async (req, res) => {
  res.json([
    {
      id: 1,
      name: 'Guantes Quirúrgicos',
      stock: 250
    },
    {
      id: 2,
      name: 'Mascarillas N95',
      stock: 40
    }
  ]);
};

const createInventory = async (req, res) => {
  res.status(201).json({
    message: 'Recurso creado',
    data: req.body
  });
};

module.exports = {
  getInventory,
  createInventory
};

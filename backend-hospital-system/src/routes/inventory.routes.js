const router = require('express').Router();
const inventoryController = require('../controllers/inventory.controller');

router.get('/', inventoryController.getInventory);
router.post('/', inventoryController.createInventory);

module.exports = router;

const router = require('express').Router();
const patientController = require('../controllers/patient.controller');

router.get('/', patientController.getPatients);
router.post('/', patientController.createPatient);

module.exports = router;

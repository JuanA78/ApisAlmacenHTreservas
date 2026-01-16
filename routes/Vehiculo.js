const express = require('express');
const router = express.Router();
const controller = require('../controllers/vehiculo.controller');

router.post('/', controller.createVehiculo);
router.get('/', controller.getVehiculos);
router.get('/:id', controller.getVehiculoById);
router.put('/:id', controller.updateVehiculo);
router.delete('/:id', controller.deleteVehiculo);

module.exports = router;

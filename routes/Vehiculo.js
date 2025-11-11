const express = require('express');
const router = express.Router();
const vehiculosController = require('../controllers/vehiculosController');

router.post('/', vehiculosController.crearVehiculo);
router.get('/', vehiculosController.obtenerVehiculos);
router.get('/:id', vehiculosController.obtenerVehiculoPorId);
router.put('/:id', vehiculosController.actualizarVehiculo);
router.delete('/:id', vehiculosController.eliminarVehiculo);

module.exports = router;

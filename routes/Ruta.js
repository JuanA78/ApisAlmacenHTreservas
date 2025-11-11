const express = require('express');
const router = express.Router();
const rutasController = require('../controllers/rutasController');

router.post('/', rutasController.crearRuta);
router.get('/', rutasController.obtenerRutas);
router.get('/:id', rutasController.obtenerRutaPorId);
router.put('/:id', rutasController.actualizarRuta);
router.delete('/:id', rutasController.eliminarRuta);

module.exports = router;

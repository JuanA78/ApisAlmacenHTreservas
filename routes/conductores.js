const express = require('express');
const router = express.Router();
const controller = require('../controllers/conductor.controller');

router.post('/', controller.createConductor);
router.get('/', controller.getConductores);
router.get('/:id', controller.getConductorById);
router.put('/:id', controller.updateConductor);
router.delete('/:id', controller.deleteConductor);

module.exports = router;

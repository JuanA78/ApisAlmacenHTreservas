const express = require('express');
const router = express.Router();
const controller = require('../controllers/contacto.controller');

router.post('/', controller.createContacto);
router.get('/', controller.getContactos);
router.get('/:id', controller.getContactoById);
router.put('/:id', controller.updateContacto);
router.delete('/:id', controller.deleteContacto);

module.exports = router;

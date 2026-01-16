const mongoose = require('mongoose');

const ConductorSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  primerApellido: { type: String, required: true },
  segundoApellido: { type: String, required: true },
  numeroTelefonico: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Conductor', ConductorSchema)
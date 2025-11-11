const mongoose = require('mongoose');

const RutaSchema = new mongoose.Schema({
  ruta: { type: String, required: true, unique: true } 
}, { timestamps: true });

module.exports = mongoose.model('Ruta', RutaSchema);

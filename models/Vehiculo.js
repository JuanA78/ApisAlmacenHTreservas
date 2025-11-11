const mongoose = require('mongoose');

const VehiculoSchema = new mongoose.Schema({
  tipo: { type: String, required: true },
  vehiculo: { type: String, required: true },
  capacidad: { type: Number, required: true },
  precio: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Vehiculo', VehiculoSchema);

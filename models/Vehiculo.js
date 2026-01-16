const mongoose = require('mongoose');

const VehiculoSchema = new mongoose.Schema({
  tipo: { type: String, required: true },       // Ej: Camión, Combi, Auto
  vehiculo: { type: String, required: true },   // Ej: Mercedes Sprinter
  capacidad: { type: Number, required: true },
  placas: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Vehiculo', VehiculoSchema);

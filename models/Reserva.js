const mongoose = require('mongoose');

const VehiculoSchema = new mongoose.Schema({
  tipo: { type: String, required: true },
  vehiculo: { type: String, required: true },
  capacidad: { type: Number, required: true },
  precio: { type: Number, required: true }
});

const ReservaSchema = new mongoose.Schema({
  cliente: { type: String, required: true },
  numeroContacto: { type: String, required: true },
  reservas: [
    {
      ruta: { type: String, required: true }, // 🔹 Solo dejamos "ruta"
      fechaReserva: { type: Date, required: true },
      fechaRequerida: { type: Date, required: true },
      horaSalida: { type: String, required: true },
      horaRetorno: { type: String, required: false },
      vehiculos: [VehiculoSchema]
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Reserva', ReservaSchema);

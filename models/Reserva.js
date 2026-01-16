const mongoose = require('mongoose');

/* =========================
   SUBESQUEMA VEHÍCULO
========================= */
const VehiculoSchema = new mongoose.Schema({
  tipo: { type: String, required: true },
  vehiculo: { type: String, required: true },
  capacidad: { type: Number, required: true },
  placas: { type: String, required: true }
}, { _id: false });

/* =========================
   ESQUEMA RESERVA
========================= */
const ReservaSchema = new mongoose.Schema({

  // Datos generales
  nombreEmpresa: { type: String, required: true },
  nombreSolicitante: { type: String, required: true },

  responsableGrupo: {
    nombre: { type: String, required: true },
    numeroTelefonico: { type: String, required: true }
  },

  cantidadPersonas: {
    type: Number,
    required: true,
    min: 1
  },

  // ORIGEN
  origen: {
    lugar: { type: String, required: true },
    referencias: { type: String, required: true },
    fechaInicio: { type: Date, required: true },
    horaInicio: { type: String, required: true }
  },

  // DESTINO
  destino: {
    lugar: { type: String, required: true },
    referencias: { type: String, required: true },
    fechaRetorno: { type: Date, required: true },
    horaRetorno: { type: String, required: true }
  },

  // Vehículos asignados
  vehiculos: {
    type: [VehiculoSchema],
    required: true
  },

  // Detalles adicionales
  detalles: {
    type: String,
    default: null
  }

}, { timestamps: true });

module.exports = mongoose.model('Reserva', ReservaSchema);

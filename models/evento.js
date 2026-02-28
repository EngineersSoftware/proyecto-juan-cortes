import { Schema, model } from 'mongoose';

const eventoSchema = new Schema({
    nombre: {
        type: String,
        required: true,
        minlength: 5
    },
    fecha: {
        type: Date,
        required: true
    },
    tipo:{
        type: String,
        required: true,
        enum: ['Taller', 'Conferencia', 'Networking']
    },
    cupoMaximo: {
        type: Number,
        required: true
    },
    asistentes: {
        type: Number,
        default: 0
    }
});

export default model('Evento', eventoSchema);
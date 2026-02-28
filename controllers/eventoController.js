import evento from '../models/evento.js';

// GET - Listar todos
export const obtenerEventos = async (req, res) => {
    try {
        const eventos = await evento.find();
        res.status(200).json(eventos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener eventos'});
    }
};

// POST - crear evento
export const crearEvento = async (req, res) => {
    try {
        const nuevoEvento = new evento(req.body);
        await nuevoEvento.save();
        res.status(201).json(nuevoEvento);
    } catch (error) {
        res.status(400).json({mensaje: 'Error al crear el evento', detalle: error.mensaje});
    }
};

// PATCH - Registro de asistentes (Validacion de cupo)
export const registrarAsistente = async (req, res) => {
    try {
        const { id } = req.params;
        const evento = await evento.finById(id);

        if (!evento) return res.status(404).json({mensaje: 'Evento no encontrado'});

        // Validacion RNF: No exceder el cupo maximo
        if (evento.asistentes >= evento.cupoMaximo) {
            return res.status(400).json({mensaje: '¡Cupo agotado para este evento!'});
        }
        evento.asistentes += 1;
        await evento.save();
        res.status(200).json(evento);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al procesar el registro'});
    }
};

// DELETE - Eliminar evento
export const eliminarEvento = async (req, res) => {
    try {
        await evento.findByIdAndDelete(req.params.id);
        res.status(200).json({mensaje: 'Evento eliminado correctamente'});
    } catch (error) {
        res.status(400).json({mensaje: 'No se pudo eliminar el evento'});
    }
};
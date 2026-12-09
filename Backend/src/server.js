const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Lista de materias
let materias = [
    { id: 1, nombre: "Programacion", cupo: 3 },
    { id: 2, nombre: "Redes", cupo: 4 },
    { id: 3, nombre: "Base de Datos", cupo: 2 }
];

// Lista de inscripciones
let inscripciones = [];

// Consultar materias
app.get("/api/Materias", (req, res) => {
    let lista = materias.map((materia) => {
        let cantidad = inscripciones.filter(
            (alumno) => alumno.materiaId == materia.id
        ).length;

        return {
            ...materia,
            disponibles: materia.cupo - cantidad
        };
    });

    res.json(lista);
});

// Consultar inscriptos
app.get("/api/Inscripciones", (req, res) => {
    res.json(inscripciones);
});

// Inscribir alumno
app.post("/api/inscripciones", (req, res) => {

    let { nombre, apellido, dni, materiaId } = req.body;

    if (!nombre || !apellido || !dni || !materiaId) {
        return res.json({ mensaje: "Complete todos los datos" });
    }

    let repetido = inscripciones.find(
        (alumno) => alumno.dni == dni
    );

    if (repetido) {
        return res.json({ mensaje: "El alumno ya esta inscripto" });
    }

    let materia = materias.find(
        (m) => m.id == materiaId
    );

    if (!materia) {
        return res.json({ mensaje: "Materia inexistente" });
    }

    let cantidad = inscripciones.filter(
        (alumno) => alumno.materiaId == materiaId
    ).length;

    if (cantidad >= materia.cupo) {
        return res.json({ mensaje: "No hay cupos disponibles" });
    }

    let nuevoAlumno = {
        id: Date.now(),
        nombre,
        apellido,
        dni,
        materiaId: materia.id,
        materia: materia.nombre
    };

    inscripciones.push(nuevoAlumno);

    res.json({ mensaje: "Alumno inscripto correctamente" });
});

app.listen(3005, () => {
    console.log("Servidor funcionando en puerto 3005");
});

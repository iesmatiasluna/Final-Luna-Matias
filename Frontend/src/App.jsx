import { useState } from "react";
import "./App.css";

function App() {

    const [materias, setMaterias] = useState([]);
    const [inscripciones, setInscripciones] = useState([]);

    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [dni, setDni] = useState("");
    const [materiaId, setMateriaId] = useState("");

    const [mensaje, setMensaje] = useState("");

    // Consultar materias
    function consultarMaterias() {
        fetch("http://localhost:3005/api/Materias")
            .then(res => res.json())
            .then(datos => setMaterias(datos));
    }

    // Consultar inscriptos
    function consultarInscripciones() {
        fetch("http://localhost:3005/api/Inscripciones")
            .then(res => res.json())
            .then(datos => setInscripciones(datos));
    }

    // Inscribir alumno
    function inscribirAlumno(e) {

        e.preventDefault();

        let alumno = {
            nombre: nombre,
            apellido: apellido,
            dni: dni,
            materiaId: materiaId
        };

        fetch("http://localhost:3005/api/inscripciones", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(alumno)
        })
        .then(res => res.json())
        .then(datos => {

            setMensaje(datos.mensaje);

            if (datos.mensaje === "Alumno inscripto correctamente") {

                setNombre("");
                setApellido("");
                setDni("");
                setMateriaId("");

                consultarMaterias();
                consultarInscripciones();
            }
        });
    }

    return (
        <div className="contenedor">

            <h1>Inscripcion a Materias</h1>

            <h2>Materias disponibles</h2>

            <button onClick={consultarMaterias}>
                Consultar materias
            </button>

            {materias.map(materia => (
                <div className="tarjeta" key={materia.id}>
                    <h3>{materia.nombre}</h3>
                    <p>Cupo: {materia.cupo}</p>
                    <p>Disponibles: {materia.disponibles}</p>
                </div>
            ))}

            <h2>Inscripcion de alumnos</h2>

            <form onSubmit={inscribirAlumno}>

                <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={e => setNombre(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Apellido"
                    value={apellido}
                    onChange={e => setApellido(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="DNI"
                    value={dni}
                    onChange={e => setDni(e.target.value)}
                    required
                />

                <select
                    value={materiaId}
                    onChange={e => setMateriaId(e.target.value)}
                    required
                >
                    <option value="">Seleccione una materia</option>

                    {materias.map(materia => (
                        <option
                            key={materia.id}
                            value={materia.id}
                            disabled={materia.disponibles === 0}
                        >
                            {materia.nombre}
                        </option>
                    ))}
                </select>

                <button type="submit">
                    Inscribir alumno
                </button>

            </form>

            <p>{mensaje}</p>

            <h2>Lista de inscriptos</h2>

            <button onClick={consultarInscripciones}>
                Consultar inscriptos
            </button>

            {inscripciones.map(alumno => (
                <div className="tarjeta" key={alumno.id}>
                    <p>Nombre: {alumno.nombre}</p>
                    <p>Apellido: {alumno.apellido}</p>
                    <p>DNI: {alumno.dni}</p>
                    <p>Materia: {alumno.materia}</p>
                </div>
            ))}

        </div>
    );
}

export default App;


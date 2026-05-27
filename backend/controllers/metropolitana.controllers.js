import { tablametro } from "../models/metropolitana.model.js";

tablametro.create({
    Alumno: "oscar",
    Calificación: 9,
    Materia: "matematicas"
},
{
    Alumno: "juan",
    Calificación: 7,
    Materia: "POO"
},
{
    Alumno: "isaac",
    Calificación: 9,
    Materia: "ingles"
},
{
    Alumno: "rodrigo",
    Calificación: 10,
    Materia: "sistemas operativos"
}

);

export const prueba2 = () => console.log("si esta llamando al controlador de metropolitana")

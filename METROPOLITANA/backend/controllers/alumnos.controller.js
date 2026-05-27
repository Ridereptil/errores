import {TablaAlumnos} from "../models/alumnos.models.js";

TablaAlumnos.create({
    Alumno: "Juan",
    Calificacion: 7,
    Materia: "Español"
});

TablaAlumnos.create({
    Alumno: "Ana",
    Calificacion: 9,
    Materia: "Matematicas"
});
//la secion calificaciones y matematicas esta como comentarios
TablaAlumnos.create({
    Alumno: "isaac",
    Calificacion: 3,
    Materia: "Historia"
});
// alumno es un dato de tipo string y calificacion esta como comentario
TablaAlumnos.create({
    Alumno: "Luisa",
    Calificacion: 10,
    Materia: "Ingles"
});

export const test =  () => console.log("Si se esta llamando al controlador correcto")

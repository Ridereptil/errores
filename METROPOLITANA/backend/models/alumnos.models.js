import { Schema, model } from "mongoose";

const EsquemaAlumnos = new Schema({
    Alumno: String,
    Calificacion: Number, // las calificaciones deben de ser un dato number
    Materia: String
}); //Esqueleto o campos de una tabla

export const TablaAlumnos = new model("Tabla de alumnos", EsquemaAlumnos); //Creacion de tabla en BD
//estaba declarado como comentario
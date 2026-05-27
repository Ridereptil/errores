import { model, Schema } from "mongoose";

const Schemametro = new Schema({
    Alumno: String,
    Calificación: Number,
    Materia: String
});

 const tablametro = model("tabla metro", Schemametro);
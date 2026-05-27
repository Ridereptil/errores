import { Schema, model } from "mongoose";

const EsquemaEmpleados = new Schema({
    No_Empleado: Number,
    Nombre: String,
    Sueldo: Number
}); //Esqueleto o campos de una tabla

export const TablaEmpleados = new model("Tabla de empleados", EsquemaEmpleados); //Creacion de tabla en BD
//no se llaman igual el EsquemaEmpleados en el schema
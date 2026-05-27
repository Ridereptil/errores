import { model, Schema } from "mongoose";

const SchemaEmpleado = new Schema({
    No_Empleado: Number,
    Nombre: String,
    Sueldo: Number
});

 const tablaempleados = model("tabla empleados", SchemaEmpleado);
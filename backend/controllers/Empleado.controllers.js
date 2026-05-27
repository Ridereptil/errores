import { tablaempleados } from "../models/Empleado.model.js";

tablaempleados.create({
    No_Empleado: 386295,
    Nombre: "ricardo",
    Sueldo: 2000
},
{
    No_Empleado: 456091,
    Nombre: "david",
    Sueldo: 1500
});

export const test = () => consolelog("si esta llamando al controlador de empleados");

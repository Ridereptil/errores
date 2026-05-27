import {TablaEmpleados} from "../models/empleados.models.js";

TablaEmpleados.create({
    No_Empleado: 12345,
    Nombre: "Maria",
    Sueldo: 5,
});
//en sueldo esta como texto siendo un dato de tipo number
TablaEmpleados.create({
    No_Empleado: 54321,
    Nombre: "Carlos",
    Sueldo: 45000,
});
//le falta una s a la tablaempleados
export const test =  ()=> console.log("Si se esta llamando al controlador correcto")

import { tablaproductos } from "../models/producto.model.js";


tablaproductos.create({
    Producto: lapiz,
    Stock: "20",
    Precio: "50"
},
{
    Producto: gomas,
    Stock: "50",
    Precio: "25"
    
},
{
    Producto: pegamento,
    Stock: "60",
    Precio: "25"
});

export const prueba = () => console.log("si esta llamando al controlador de producto");

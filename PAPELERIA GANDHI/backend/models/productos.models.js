import { Schema, model } from "mongoose";

const EsquemaProductos = new Schema({
    Producto: String,
    Stock: Number,
    Precio: Number //estaba declarado como string
}); //Esqueleto o campos de una tabla

export const TablaProductos = new model("Tabla de productos", EsquemaProductos); //Creacion de tabla en BD

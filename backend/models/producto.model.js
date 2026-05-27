import { model, Schema } from "mongoose";

const Schemaproducto = new Schema({
    Producto: String,
    Stock: Number,
    Precio: Number
});

 const tablaproductos = model("tabla producto", Schemaproducto);
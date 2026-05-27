import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { test } from "./backend/controllers/Empleado.controllers.js"
import { prueba } from "./backend/controllers/Producto.controllers.js"
import { prueba2 } from "./backend/controllers/metropolitana.controllers.js"
;dotenv.config();


mongoose.connect(process.env.url_bd)
    .then(() => console.log("Funcionó la base de datos"))
    .catch((error) => console.log("Algo falló", error));
const app = express();
app.use(cors());
app.listen(4000, () => console.log("Funciona el servidor en puerto 4000"));
test();
prueba();
prueba2();
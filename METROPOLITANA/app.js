import mongoose from 'mongoose'; //Libreria para conectarse con mongo DB//
import dotenv from 'dotenv'; // Libreria para poder llamar mi archivo .env//
import express from 'express'; // Libreria para crear el servidor// error la libreria esta como comentario
import cors from 'cors'; // Libreria para seguridad en el server //
import { test } from './backend/controllers/alumnos.controller.js'; // Importar el controlador de alumnos //

dotenv.config(); // Cargar las variables de entorno del archivo .env//el punto y coma esta como comentario
mongoose.connect(process.env.url_bd)
.then(() => console.log("Funciono la base de datos"))
.catch((error) => console.log("Error al conectar con la base de datos: " + error));//catch esta como scatch

//Creando un servidor local//
const app = express();
app.use(cors());

app.listen(4000, () => console.log("Funciona el servidor"));//primer error esta en el puerto 40 no en el 4000

test(); // Llamar a la función de prueba del controlador de alumnos //
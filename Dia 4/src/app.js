import express from "express";
import admin from "./routes/admin.js";
import errorHandler from "./middlewares/errorHandler.js";
import notFound from "./middlewares/notFound.js";
const app = express();

app.use(express.json());

app.use("/autores", admin);

// Tratamento de rotas não encontradas
app.use(notFound)

// Tratamentos de erros 
app.use(errorHandler);


export default app
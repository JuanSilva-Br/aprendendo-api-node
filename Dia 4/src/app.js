import express, { json } from "express";
import admin from "./routes/admin.js";
import errorHandler from "./middlewares/errorHandler.js";
const app = express();

app.use(express.json())

app.use("/autores", admin)

// Tratamentos de erros 
app.use(errorHandler)


app.listen(3000, () => {
    console.log("servidor rodando na porta 3000")
})
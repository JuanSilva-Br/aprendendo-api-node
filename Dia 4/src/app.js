import express, { json } from "express";
import admin from "./routes/admin.js";
const app = express();

app.use(express.json())

app.use("/", admin)

app.listen(3000, () => {
    console.log("servidor rodando na porta 3000")
})
import  { Router } from "express";
const router = Router();

// Rotas de ultilidades do sistema

router.get("/health", (req, res)  => {
    res.status(200).json({status: "Ok"})
})

router.get("/hora", (req, res) => {
    const dataAtual = new Date().toISOString();
    res.status(200).json({hora: dataAtual})
})

router.post("/echo", (req, res) => {
    res.status(201).json(req.body)
})
export default router;
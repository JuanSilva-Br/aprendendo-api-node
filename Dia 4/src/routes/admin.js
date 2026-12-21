import { json, Router } from "express";
import autores from '../repositories/autores.json' with { type: 'json' };

const router = Router()


router.get("/autores", (req, res) => {
    res.status(200).json(autores)
})

router.get("/autores/:id", (req, res) => {
    const autor = autores.find(autor => autor.id === Number(req.params.id))
    console.log(autor)
    if (autor){
        res.status(200).json(autor)
    } else {
        res.status(400).json({messagem: "Id inexistente"})
    }
})

export default router
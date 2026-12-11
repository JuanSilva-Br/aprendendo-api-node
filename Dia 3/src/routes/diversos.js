import { Router } from "express";
const router = Router()

// Rotas diversas do sistema
router.get("/saudacao/:nome", (req, res) => {
    const { nome } = req.params
    res.json(`Olá, ${nome} `)
})

router.get("/soma", (req, res) => { // Rota com parametros a & b obrigatorios usando o req.query
    const strA = req.query.a?.trim();
    const strB = req.query.b?.trim();

    if (!strA || !Number.isFinite(Number(strA))) {
        return res.status(400).json({ erro: "Informe um valor válido para o parâmetro A" });
    }

    if (!strB || !Number.isFinite(Number(strB))) {
        return res.status(400).json({ erro: "Informe um valor válido para o parâmetro B" });
    }

    const a = Number(strA);
    const b = Number(strB);

    return res.json({
        resultados: `${a}(a) + ${b}(b) = ${a + b}`
    });
    
})

export default  router;

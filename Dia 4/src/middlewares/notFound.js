import AppError from "../errors/AppError.js";

function notFound(req, res, next){
    throw new AppError("Rota não encontrada", 404)
}

export default notFound;
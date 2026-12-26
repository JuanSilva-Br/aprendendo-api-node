import AppError from "../errors/AppError.js";

function errorHandler(err, req, res, next){
    const statusCode = err.statusCode || 500;
    console.log(err.type, err.status)
    if(err instanceof AppError){
        return res.status(statusCode).json({
        mensagem: err.message 
    })
    }
    // Erro inesperado
    console.error(err)
    return res.status(500).json({
        mensagem: "Erro inesperado no servidor"
    })
  
}

export default errorHandler;
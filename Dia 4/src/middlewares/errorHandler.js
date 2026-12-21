function errorHandler(err, req, res, next){
    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        mensagem: err.message || "Erro interno do servidor"
    });
}

export default errorHandler;
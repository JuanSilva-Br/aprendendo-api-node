import AppError from "../errors/AppError.js";

function errorJSON(erro, req, res, next){
    if(erro.type === "entity.parse.failed"){
        throw new AppError("JSON inválido, verifique os dados e tente novamente!", 400)
    }

    next(erro)
}

export default errorJSON
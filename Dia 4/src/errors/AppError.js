class AppError extends Error { // Classe AppErro herdando o comportamento nativo de erro do JavaScript
    constructor(message, statusCode){ // Construtor da Classe
        super(message); // Chama o construtor da classe herdada, Error
        
        this.statusCode = statusCode;

    }
}

export default AppError
import  express, { Router }  from 'express';
import  {porta} from './configs/env.js';
import utilidades from './routes/ultilidades.js'


const app = express();

app.use(express.json())


app.use("/utilidades", utilidades)

app.listen(porta, () => {
    console.log("Servidor rodando em http://localhost:3000/")
})




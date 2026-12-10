import  express, { Router }  from 'express';
import  {porta} from './configs/env.js';
import utilidades from './routes/ultilidades.js'
import diversos from './routes/diversos.js'

const app = express();

app.use(express.json())


app.use("/utilidades", utilidades)
app.use("/diversos", diversos)

app.listen(porta, () => {
    console.log("Servidor rodando em http://localhost:3000/")
})




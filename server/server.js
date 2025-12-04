import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());



let frutas = ["maçã", "banana", "melancia"];

for(let i = 0; i<3; i++){
    console.log('Posiçâo ${i}}' , frutas[i]);
}

let pesssoa = { nome: "ana", idade: 25 };
    console.log(pesssoa.nome);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));

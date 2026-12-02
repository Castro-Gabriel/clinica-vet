import express from "express";

const main = express()

main.use(express.static('public'))

const porta = 3000; 

main.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`);
});
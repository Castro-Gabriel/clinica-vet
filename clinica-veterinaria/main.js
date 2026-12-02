import express from "express";
import { dbPromise } from "./database/db.js"

const main = express()

main.use(express.static('public'))

const porta = 3000; 

main.get("/consultas", obterConsultas)

function obterConsultas(req, res){
    return res.json(consultas)
}

main.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`);
});
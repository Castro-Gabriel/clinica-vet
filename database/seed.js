import { dbPromise } from "./db.js"

async function criar_tabela_cadastros() {
    const db = await dbPromise
    await db.run(`CREATE TABLE IF NOT EXISTS cadastros (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            tipo TEXT NOT NULL,
            telefone TEXT NOT NULL)`
        )
}

async function criar_tabela_consultas() {
    const db = await dbPromise
    await db.run(`CREATE TABLE IF NOT EXISTS consultas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            paciente TEXT NOT NULL,
            tutor TEXT NOT NULL,
            data TEXT NOT NULL,
            horario TEXT NOT NULL,
            status TEXT NOT NULL)`
        )
}

async function criar_tabela_exames() {
    const db = await dbPromise
    await db.run(`CREATE TABLE IF NOT EXISTS exames (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            paciente TEXT NOT NULL,
            exame TEXT NOT NULL,
            data TEXT NOT NULL,
            situacao TEXT NOT NULL)`
        )
}

async function criar_tabela_compras() {
    const db = await dbPromise
    await db.run(`CREATE TABLE IF NOT EXISTS compras (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            item TEXT NOT NULL,
            quantidade INTEGER NOT NULL,
            data TEXT NOT NULL,
            situacao TEXT NOT NULL)`
        )
}

async function criar_tabela_historico() {
    const db = await dbPromise
    await db.run(`CREATE TABLE IF NOT EXISTS historico (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            paciente TEXT NOT NULL,
            data TEXT NOT NULL,
            procedimento TEXT NOT NULL,
            veterinario TEXT NOT NULL)`
        )
}

async function popular_tabela_cadastros() {
    const db = await dbPromise
    await db.run("INSERT INTO cadastros (nome, tipo, telefone) VALUES (?, ?, ?)",
        ["Mariana Santos", "Tutor", "(81) 99999-0000"])
    await db.run("INSERT INTO cadastros (nome, tipo, telefone) VALUES (?, ?, ?)",
        ["Luna", "Paciente — Felino", "—"])
    await db.run("INSERT INTO cadastros (nome, tipo, telefone) VALUES (?, ?, ?)",
        ["Carlos Silva", "Tutor", "(81) 98888-1111"])
    await db.run("INSERT INTO cadastros (nome, tipo, telefone) VALUES (?, ?, ?)",
        ["Thor", "Paciente — Canino", "—"])

    console.log(await db.all("SELECT * FROM cadastros"))
}

async function popular_tabela_consultas() {
    const db = await dbPromise
    await db.run("INSERT INTO consultas (paciente, tutor, data, horario, status) VALUES (?, ?, ?, ?, ?)",
        ["Luna", "Mariana Santos", "2026-10-04", "09:00", "Agendada"])
    await db.run("INSERT INTO consultas (paciente, tutor, data, horario, status) VALUES (?, ?, ?, ?, ?)",
        ["Thor", "Carlos Silva", "2026-10-05", "14:30", "Confirmada"])

    console.log(await db.all("SELECT * FROM consultas"))
}

async function popular_tabela_exames() {
    const db = await dbPromise
    await db.run("INSERT INTO exames (paciente, exame, data, situacao) VALUES (?, ?, ?, ?)",
        ["Luna", "Hemograma completo", "2026-09-20", "Concluído"])
    await db.run("INSERT INTO exames (paciente, exame, data, situacao) VALUES (?, ?, ?, ?)",
        ["Thor", "Raio-X tórax", "2026-09-28", "Em análise"])

    console.log(await db.all("SELECT * FROM exames"))
}

async function popular_tabela_compras() {
    const db = await dbPromise
    await db.run("INSERT INTO compras (item, quantidade, data, situacao) VALUES (?, ?, ?, ?)",
        ["Ração Premium 15kg", 2, "2026-09-15", "Entregue"])
    await db.run("INSERT INTO compras (item, quantidade, data, situacao) VALUES (?, ?, ?, ?)",
        ["Vermífugo", 1, "2026-09-30", "Pendente"])

    console.log(await db.all("SELECT * FROM compras"))
}

async function popular_tabela_historico() {
    const db = await dbPromise
    await db.run("INSERT INTO historico (paciente, data, procedimento, veterinario) VALUES (?, ?, ?, ?)",
        ["Luna", "2026-08-10", "Vacinação V4", "Dra. Ana"])
    await db.run("INSERT INTO historico (paciente, data, procedimento, veterinario) VALUES (?, ?, ?, ?)",
        ["Thor", "2026-07-22", "Castração", "Dr. Roberto"])

    console.log(await db.all("SELECT * FROM historico"))
}

await criar_tabela_cadastros()
await criar_tabela_consultas()
await criar_tabela_exames()
await criar_tabela_compras()
await criar_tabela_historico()

await popular_tabela_cadastros()
await popular_tabela_consultas()
await popular_tabela_exames()
await popular_tabela_compras()
await popular_tabela_historico()
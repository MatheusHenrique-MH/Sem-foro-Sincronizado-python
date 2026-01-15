const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'senha123',
    database: 'semaforo'
});

app.get('/eventos', (req, res) => {
    db.query(`
        SELECT led, acao 
        FROM eventos 
        WHERE timestamp = (SELECT MAX(timestamp) FROM eventos)
    `, (err, result) => {
        if (err) {
            console.error("Erro ao buscar eventos:", err);
            return res.status(500).json({ error: "Erro ao buscar eventos" });
        }

        let estadoSemaforo = { "verde": "OFF", "amarelo": "OFF", "vermelho": "OFF" };

        result.forEach(evento => {
            estadoSemaforo[evento.led] = evento.acao;
        });

        res.json(estadoSemaforo);
    });
});

setInterval(async () => {
    try {
        const response = await axios.get('http://localhost:5000/eventos');
        console.log("Sincronizado com Flask:", response.data);
    } catch (error) {
        console.error("Erro ao sincronizar com Flask:", error.message);
    }
}, 500);

app.listen(3000, () => {
    console.log("Servidor Node.js rodando na porta 3000");
});
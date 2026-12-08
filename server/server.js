const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Rota de Login conectada ao MySQL
app.post('/api/login', async (req, res) => {
    const { nome, senha } = req.body; // 'nome' recebe a matrícula digitada no form

    if (!nome || !senha) {
        return res.status(400).json({ erro: 'Informe matrícula e senha.' });
    }

    try {
        const [rows] = await db.query(
            'SELECT matricula, nome, perfil FROM usuarios WHERE matricula = ? AND senha = ? LIMIT 1',
            [nome.trim(), senha]
        );

        if (rows.length === 0) {
            return res.status(401).json({ erro: 'Matrícula ou senha incorreta no MySQL.' });
        }

        const usuario = rows[0];
        return res.json({
            sucesso: true,
            matricula: usuario.matricula,
            nome: usuario.nome,
            perfil: usuario.perfil
        });
    } catch (err) {
        console.error('Erro ao consultar MySQL:', err);
        return res.status(500).json({ erro: 'Erro interno no servidor MySQL.' });
    }
});

// Rota extra para listar professores direto do MySQL (opcional)
app.get('/api/professores', async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT matricula, nome, turma_principal AS turma FROM usuarios WHERE perfil = 'Professor' ORDER BY nome ASC"
        );
        res.json(rows);
    } catch (err) {
        res.status(500).json({ erro: 'Erro ao buscar professores.' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
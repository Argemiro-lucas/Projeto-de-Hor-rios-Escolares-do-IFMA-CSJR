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
            `SELECT u.matricula, u.nome, u.perfil, t.ano AS turma_ano, t.turno AS turma_turno, c.sigla AS curso_sigla
             FROM usuarios u
             LEFT JOIN turmas t ON u.turma_id = t.id
             LEFT JOIN cursos c ON t.curso_id = c.id
             WHERE u.matricula = ? AND u.senha = ? LIMIT 1`,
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
            perfil: usuario.perfil,
            curso: usuario.curso_sigla || null,
            ano: usuario.turma_ano || null,
            turno: usuario.turma_turno || null
        });
    } catch (err) {
        console.error('Erro ao consultar MySQL:', err);
        return res.status(500).json({ erro: 'Erro interno no servidor MySQL.' });
    }
});

// Rota extra para listar professores direto do MySQL
app.get('/api/professores', async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT u.matricula, u.nome, c.sigla AS turma, t.ano
             FROM usuarios u
             LEFT JOIN turmas t ON u.turma_id = t.id
             LEFT JOIN cursos c ON t.curso_id = c.id
             WHERE u.perfil = 'Professor'
             ORDER BY u.nome ASC`
        );
        res.json(rows);
    } catch (err) {
        console.error('Erro ao buscar professores:', err);
        res.status(500).json({ erro: 'Erro ao buscar professores.' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
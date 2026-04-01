/**
 * LibrasTradutor MVP - API Server
 * Servidor Node.js + Express + SQLite
 * Registra gestos reconhecidos no banco de dados
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// Servir arquivos estáticos
app.use(express.static('.'));

// ==================== BANCO DE DADOS ====================

const dbPath = path.join(__dirname, 'gestos.db');
let db;

function initDatabase() {
    db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
            console.error('❌ Erro ao abrir banco de dados:', err.message);
        } else {
            console.log('✅ Banco de dados SQLite conectado');
            createTableIfNotExists();
        }
    });
}

function createTableIfNotExists() {
    db.run(`
        CREATE TABLE IF NOT EXISTS gestos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            emoji TEXT,
            confianca REAL,
            features TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            sessao TEXT
        )
    `, (err) => {
        if (err) {
            console.error('❌ Erro ao criar tabela:', err.message);
        } else {
            console.log('✅ Tabela de gestos pronta');
        }
    });

    // Tabela para sessões
    db.run(`
        CREATE TABLE IF NOT EXISTS sessoes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            sessao_id TEXT UNIQUE NOT NULL,
            inicio DATETIME DEFAULT CURRENT_TIMESTAMP,
            fim DATETIME,
            total_gestos INTEGER DEFAULT 0
        )
    `, (err) => {
        if (err) {
            console.error('❌ Erro ao criar tabela sessões:', err.message);
        } else {
            console.log('✅ Tabela de sessões pronta');
        }
    });
}

// ==================== ROTAS ====================

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'API LibrasTradutor ativa' });
});

// Salvar gesto
app.post('/api/gestos', (req, res) => {
    const { nome, emoji, confianca, features, sessao } = req.body;

    if (!nome) {
        return res.status(400).json({ error: 'Nome do gesto é obrigatório' });
    }

    db.run(
        `INSERT INTO gestos (nome, emoji, confianca, features, sessao) 
         VALUES (?, ?, ?, ?, ?)`,
        [nome, emoji || null, confianca || 0, JSON.stringify(features) || null, sessao || 'default'],
        function(err) {
            if (err) {
                console.error('❌ Erro ao salvar gesto:', err.message);
                return res.status(500).json({ error: err.message });
            }

            console.log(`✅ Gesto registrado: ${nome} (confiança: ${confianca}%)`);
            res.json({
                success: true,
                message: 'Gesto registrado',
                id: this.lastID
            });
        }
    );
});

// Obter histórico de gestos
app.get('/api/gestos', (req, res) => {
    const { limite = 50, sessao } = req.query;

    let query = 'SELECT * FROM gestos';
    let params = [];

    if (sessao && sessao !== 'all') {
        query += ' WHERE sessao = ?';
        params.push(sessao);
    }

    query += ' ORDER BY id DESC LIMIT ?';
    params.push(parseInt(limite));

    db.all(query, params, (err, rows) => {
        if (err) {
            console.error('❌ Erro ao buscar gestos:', err.message);
            return res.status(500).json({ error: err.message });
        }

        res.json({
            total: rows.length,
            gestos: rows
        });
    });
});

// Obter estatísticas
app.get('/api/stats', (req, res) => {
    db.all(`
        SELECT 
            nome, 
            emoji,
            COUNT(*) as total,
            ROUND(AVG(confianca), 2) as confianca_media
        FROM gestos
        GROUP BY nome
        ORDER BY total DESC
    `, (err, rows) => {
        if (err) {
            console.error('❌ Erro ao buscar estatísticas:', err.message);
            return res.status(500).json({ error: err.message });
        }

        res.json({
            total_gestos: rows.reduce((sum, row) => sum + row.total, 0),
            gestos_unicos: rows.length,
            por_gesto: rows
        });
    });
});

// Criar nova sessão
app.post('/api/sessoes', (req, res) => {
    const { sessao_id } = req.body;

    if (!sessao_id) {
        return res.status(400).json({ error: 'ID de sessão é obrigatório' });
    }

    db.run(
        `INSERT OR IGNORE INTO sessoes (sessao_id) VALUES (?)`,
        [sessao_id],
        function(err) {
            if (err) {
                console.error('❌ Erro ao criar sessão:', err.message);
                return res.status(500).json({ error: err.message });
            }

            console.log(`✅ Sessão criada: ${sessao_id}`);
            res.json({
                success: true,
                message: 'Sessão criada',
                sessao_id: sessao_id
            });
        }
    );
});

// Exportar dados em JSON
app.get('/api/export', (req, res) => {
    db.all(`SELECT * FROM gestos ORDER BY timestamp DESC`, (err, rows) => {
        if (err) {
            console.error('❌ Erro ao exportar:', err.message);
            return res.status(500).json({ error: err.message });
        }

        const timestamp = new Date().toISOString().slice(0, 10);
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', `attachment; filename="gestos_${timestamp}.json"`);
        res.json({
            export_timestamp: new Date().toISOString(),
            total_registros: rows.length,
            gestos: rows
        });
    });
});

// ==================== INICIALIZAÇÃO ====================

initDatabase();

app.listen(PORT, () => {
    console.log('\n' + '='.repeat(60));
    console.log('🤟 LibrasTradutor MVP - API Server');
    console.log('='.repeat(60));
    console.log(`✅ Servidor rodando em: http://localhost:${PORT}`);
    console.log(`📁 Banco de dados: ${dbPath}`);
    console.log(`\n📊 Endpoints disponíveis:`);
    console.log(`   GET  /api/health            - Status da API`);
    console.log(`   POST /api/gestos            - Registrar novo gesto`);
    console.log(`   GET  /api/gestos            - Listar gestos registrados`);
    console.log(`   GET  /api/stats             - Estatísticas de gestos`);
    console.log(`   POST /api/sessoes           - Criar nova sessão`);
    console.log(`   GET  /api/export            - Exportar dados em JSON`);
    console.log('\n' + '='.repeat(60) + '\n');
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n⏹️  Encerrando servidor...');
    if (db) {
        db.close((err) => {
            if (err) {
                console.error('❌ Erro ao fechar banco:', err.message);
            } else {
                console.log('✅ Banco de dados fechado');
            }
            process.exit(0);
        });
    }
});

module.exports = app;

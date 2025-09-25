// Arquivo: backend/server.js

const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const port = 5000; // O backend rodará na porta 5000

// --- Middlewares ---
app.use(cors());
app.use(express.json());

// --- Configuração da Conexão com o Banco de Dados (Pool) ---
// Substitua com suas credenciais do PostgreSQL
const pool = new Pool({
  user: 'postgres', // ou seu usuário
  host: 'localhost',
  database: 'labmonitor_db', // Crie um banco com este nome
  password: 'sua_senha_aqui',
  port: 5432,
});

// --- Endpoints da API ---

// Rota para buscar todos os ativos com seus dados agregados
app.get('/api/ativos', async (req, res) => {
  try {
    // Esta é uma consulta SQL mais avançada que já busca os dados relacionados
    // para evitar múltiplas chamadas ao banco (problema N+1)
    const query = `
      SELECT
        a.id,
        a.identificacao,
        a.marca_modelo,
        a.volume_l,
        a.temp_min_c,
        a.temp_max_c,
        e.nome as espaco_nome,
        c.status as connection_status,
        (SELECT valor_c FROM temperaturas WHERE id_sensor = sa.id_sensor ORDER BY timestamp DESC LIMIT 1) as temp,
        (SELECT COUNT(*) FROM alertas WHERE id_ativo = a.id AND fechado_em IS NULL) > 0 as has_open_alert
      FROM ativos_refrigeracao a
      LEFT JOIN espacos e ON a.id_espaco = e.id
      LEFT JOIN sensor_alocacoes sa ON a.id = sa.id_ativo AND sa.data_fim IS NULL
      LEFT JOIN sensores s ON sa.id_sensor = s.id
      LEFT JOIN controladores c ON s.id_controlador = c.id;
    `;
    const { rows } = await pool.query(query);
    
    // Adiciona o campo 'status' com base nos outros dados
    const result = rows.map(row => ({
        ...row,
        status: row.has_open_alert ? 'Alerta' : (row.connection_status === 'online' ? 'Online' : 'Offline')
    }))

    res.json(result);
  } catch (err) {
    console.error('Erro ao buscar ativos:', err);
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Rota para buscar o histórico de temperaturas de um ativo
app.get('/api/ativos/:id/temperaturas', async (req, res) => {
    const { id } = req.params;
    const hours = req.query.hours || 48; // Padrão de 48 horas se não for especificado

    try {
        const query = `
            SELECT t.timestamp, t.valor_c 
            FROM temperaturas t
            JOIN sensor_alocacoes sa ON t.id_sensor = sa.id_sensor
            WHERE sa.id_ativo = $1 AND sa.data_fim IS NULL
            AND t.timestamp >= NOW() - INTERVAL '${hours} hours'
            ORDER BY t.timestamp ASC;
        `;
        const { rows } = await pool.query(query, [id]);
        
        // Formata para o Chart.js
        const chartData = {
            labels: rows.map(r => new Date(r.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })),
            data: rows.map(r => r.valor_c)
        };
        
        res.json(chartData);
    } catch (err) {
        console.error(`Erro ao buscar temperaturas para o ativo ${id}:`, err);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});


// Rota para buscar o histórico de alertas de um ativo
app.get('/api/ativos/:id/alertas', async (req, res) => {
    const { id } = req.params;
    try {
        const { rows } = await pool.query('SELECT * FROM alertas WHERE id_ativo = $1 ORDER BY aberto_em DESC', [id]);
        res.json(rows);
    } catch (err) {
        console.error(`Erro ao buscar alertas para o ativo ${id}:`, err);
        res.status(500).json({ error: 'Erro interno do servidor' });
    }
});


// --- Inicia o Servidor ---
app.listen(port, () => {
  console.log(`🚀 Backend rodando em http://localhost:${port}`);
});
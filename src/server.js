const express = require('express');
const connectDatabase = require('./config/database');
const Cadastro = require('./models/Cadastro');
const limiter = require('./config/ratelimit');

const app = express();
const PORT = 3000;

app.use(limiter);
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensagem: 'APIREST funcionando'
    });
});


app.get('/cadastro', async (req, res) => {
    try {

        const dados = await Cadastro.find();

        res.status(200).json(dados);

    } catch (error) {

        console.error('Erro na rota GET /cadastro');
        console.error(error);

        res.status(500).json({
            mensagem: 'Erro ao buscar cadastro.',
            erro: error.message,
        });
    }
});


app.post('/cadastro', async (req, res) => {
    try {

        const novoCadastro = await Cadastro.create(req.body);

        res.status(201).json({
            mensagem: 'Criado com sucesso!',
            dados: novoCadastro
        });

    } catch (error) {

        console.error('Erro na rota POST /cadastro');
        console.error(error);

        res.status(400).json({
            erro: 'Erro ao criar cadastro.',
            detalhes: error.message
        });
    }
});


app.put('/cadastro/:id', async (req, res) => {
    try {

        const cadastroAtualizado = await Cadastro.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!cadastroAtualizado) {
            return res.status(404).json({
                mensagem: 'Cadastro não encontrado.'
            });
        }

        res.status(200).json({
            mensagem: 'Cadastro atualizado!',
            dados: cadastroAtualizado
        });

    } catch (error) {

        console.error('Erro na rota PUT /cadastro/:id');
        console.error(error);

        res.status(400).json({
            erro: 'Erro ao atualizar cadastro.',
            detalhes: error.message
        });
    }
});


app.delete('/cadastro/:id', async (req, res) => {
    try {

        const cadastroRemovido = await Cadastro.findByIdAndDelete(req.params.id);

        if (!cadastroRemovido) {
            return res.status(404).json({
                mensagem: 'Cadastro não encontrado.'
            });
        }

        res.status(200).json({
            mensagem: 'Cadastro removido!',
            dados: cadastroRemovido
        });

    } catch (error) {

        console.error('Erro na rota DELETE /cadastro/:id');
        console.error(error);

        res.status(400).json({
            erro: 'Erro ao deletar cadastro.',
            detalhes: error.message
        });
    }
});


async function startServer() {

    try {

        console.log('⏳ Tentando conectar ao MongoDB...');

        await connectDatabase();

        console.log('Banco conectado com sucesso!');

        app.listen(PORT, () => {

            console.log('===================================');
            console.log(`Servidor rodando na porta ${PORT}`);
            console.log(`👉 http://localhost:${PORT}`);
            console.log(`👉 http://localhost:${PORT}/cadastro`);
            console.log('===================================');

        });

    } catch (error) {

        console.error('ERRO COMPLETO AO INICIAR A API:');
        console.error(error);

        process.exit(1);
    }
}

startServer();
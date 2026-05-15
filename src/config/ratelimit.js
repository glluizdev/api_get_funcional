const rateLimit = require("express-rate-limit");

const limiter = rateLimit(
    {
    windowMs: 60 * 1000,
    max: 10,
    message: "Muitas requisições, tente mais tarde. Gabriel Almeida Luiz RGM: 2417641"
    }
);

// Linha adicionada para exportar a configuração
module.exports = limiter;
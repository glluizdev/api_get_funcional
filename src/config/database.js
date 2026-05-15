const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://gabrielluizal231_db_user:SY4ZWy8e52Grwvkx@ac-w3mlugw-shard-00-00.2fcmzoi.mongodb.net:27017,ac-w3mlugw-shard-00-01.2fcmzoi.mongodb.net:27017,ac-w3mlugw-shard-00-02.2fcmzoi.mongodb.net:27017/projeto?ssl=true&replicaSet=atlas-75cixk-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0';

async function connectDatabase() {

    try {

        await mongoose.connect(MONGO_URI);

        console.log('✅ Conectado ao MongoDB!');

    } catch (error) {

        console.error('❌ Erro ao conectar no MongoDB:');
        console.error(error);

        throw error;
    }
}

module.exports = connectDatabase;
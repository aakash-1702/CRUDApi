const mongoose = require('mongoose');


async function connectMongoDB(url){
    console.log('DB is connected');
    return mongoose.connect(url);
         
}

module.exports = {connectMongoDB};
require('dotenv').config()
const mongoose = require('mongoose');
let ConnectionString = "mongodb+srv://cgroves6_db_user:Daveina18@comp229.hclmzcg.mongodb.net/?retryWrites=true&w=majority&appName=Comp229"

module.exports = function(){

    mongoose.connect(ConnectionString);

    let mongodb = mongoose.connection;

    mongodb.on('error', console.error.bind(console, 'Connection Error: '));
    mongodb.once('open', ()=>{
        console.log('====> Connected to MongoDB.');
    })

    return mongodb;
}
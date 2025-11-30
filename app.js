const { cache } = require('ejs');
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const connectMongodb=require('./init/mongodb');
const todoRoute=require('./routes/todo');
const dotenv=require('dotenv');

//envirnment variable
dotenv.config();
// console.log(process.env.PORT);
//init app

const app=express();
//mongodb connection
connectMongodb();

//view engine
app.set('view engine','ejs');
//built-in &third party middlewares
app.use(express.static(path.join(__dirname,"public")));
app.use(bodyParser.urlencoded({extended:true}));
app.use('/',todoRoute);
//()=>{}call back fun also known as controllers
module.exports=app;


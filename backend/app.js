const cookieParser = require("cookie-parser")
const express=require("express")
const app=express()
const router=require("C:/Users/ass85/Documents/learning/sofascore/backend/router.js")
const path = require("path");
const multer = require ( 'multer' ); 
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const sql=require("mysql");
const { connect } = require("http2");


require("dotenv").config()
app.use("/medias", express.static("C:/Users/ass85/Documents/learning/sofascore/backend/medias"));


const mysql = require('mysql2/promise');





app.use(express.json())//envoie et réception de json
app.use(cookieParser())//envoie et réception de cookie
app.use(express.urlencoded({ extended: true }));//envoie et gestion de formulaire html
app.use("/api",router)
app.listen(3000,()=>{
    console.log("successfully connected to the database and port: "+3000)
})




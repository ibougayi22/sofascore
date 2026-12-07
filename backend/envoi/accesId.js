const cookieParser = require("cookie-parser")
const express=require("express")
const app=express()
const path = require("path");
const multer = require ( 'multer' ); 
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const sql=require("mysql")
const mysql = require('mysql2/promise');
const connection=require("C:/Users/ass85/Documents/learning/sofascore/backend/db.js")



// Récupère les nations
const idNation = async (req, res) => {
    try {
        const [rows] = await connection.query(`SELECT id, nom FROM nation`);
        console.log(rows);
        res.send(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
};

// Récupère les compétitions
const idCompetition = async (req, res) => {
    try {
        const [rows] = await connection.query(`SELECT id, nom FROM compétition`);
        console.log(rows);
        res.send(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
};

// Récupère les équipes
const idEquipe = async (req, res) => {
    try {
        const [rows] = await connection.query(`SELECT id, competition_id,nom FROM equipe`);
        console.log(rows);
        res.send(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
};

// Récupère les entraîneurs
const idEntraineur = async (req, res) => {
    try {
        const [rows] = await connection.query(`SELECT id, nom, age, equipe_id FROM entraineur`);
        console.log(rows);
        res.send(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
};

// Récupère les joueurs
const idJoueur = async (req, res) => {
    try {
        const [rows] = await connection.query(`SELECT id, nom, naissance,equipe_id FROM joueur`);
        console.log(rows);
        res.send(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
};

// Récupère les transferts
const idTransfert = async (req, res) => {
    try {
        const [rows] = await connection.query(`SELECT id, montant FROM transfert`);
        console.log(rows);
        res.send(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
};

// Récupère les matches
const idMatch = async (req, res) => {
    try {
        var [rows]=await connection.query(`
        SELECT 
            matche.id AS id,
            matche.competition_id as competition_id,
            matche.cote as cote,
            equipe.id AS equipe_id,
            matche.date as date,
            equipe_matche.but as buts
        FROM matche
        INNER JOIN equipe_matche ON matche.id = equipe_matche.matche_id
        INNER JOIN equipe ON equipe_matche.equipe_id = equipe.id
        WHERE equipe_matche.victoire = 1
            `)
            var [rows2]=await connection.query(`
                SELECT 
                    matche.id AS id,
                    matche.competition_id as competition_id,
                    matche.cote as cote,
                    equipe.id AS equipe_id,
                    matche.date as date,
                    equipe_matche.but as buts
                FROM matche
                INNER JOIN equipe_matche ON matche.id = equipe_matche.matche_id
                INNER JOIN equipe ON equipe_matche.equipe_id = equipe.id
                WHERE equipe_matche.victoire = 0
                    `)
        console.log(rows)
        console.log(rows2)
        let a=0
        for(let i=0;i<rows.length;i++){
            if(a==rows2.length)break
            if(rows[i].buts!=undefined && rows2[i].buts!=undefined ){
                rows[i].resultat=rows[i].buts+" - "+rows2[a].buts
            }
            a++
        }
        if(rows.length==0){
            var [rows] = await connection.query(`SELECT id, competition_id,cote FROM matche`);
        }

        console.log(rows);
        res.send(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
};
const test= async (req, res)=>{
    const response = await fetch('http://localhost:9001/infer/workflows/roboflow-docs/model-comparison', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        // api_key: "<YOUR API KEY>" // optional to access your private data and models
        inputs: {
            "image": {
                "type": "url",
                "value": "https://media.roboflow.com/workflows/examples/bleachers.jpg"
            },
            "model1": "yolov8n-640",
            "model2": "yolov11n-640"
        }
    })
});

const result = await response.json();
console.log(result);
res.send(result)
}

module.exports = {
    idEntraineur,
    idCompetition,
    idEquipe,
    idJoueur,
    idMatch,
    idNation,
    idTransfert,
    test
};

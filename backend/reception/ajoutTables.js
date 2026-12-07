const sql=require("mysql")
const mysql = require('mysql2/promise');
const connection=require("C:/Users/ass85/Documents/learning/sofascore/backend/db.js")

//*
const ajoutNation=async(req,res)=>{
    try{
        console.log("ajoutNAtion")
        console.log(req.file)
        console.log("le body")
        console.log(req.body)
        const {name}=req.body
        const [rows]=await connection.query(`insert into nation(nom,photo) values("${name}","${req.file.filename}")`)


    }catch(err){
        console.log(err)
        res.send("tu as surement mis des id qui ne sont pas dans la database")
    }
}
//*
const ajoutCompetition=async(req,res)=>{
    try{
        console.log("AjoutCOmpet")
        console.log(req.body)
        console.log(new Date(Date . now ()+172800000))
        const {name,nation_id}=req.body
        const [rows]=await connection.query(`insert into compétition(nom,nation_id) values("${name}","${nation_id},${req.files.filename}")`)
    }catch(err){
        console.log(err)
        res.send("tu as surement mis des id qui ne sont pas dans la database")
    }
}
//*
const ajoutEquipe=async(req,res)=>{
    try{
        const {name,nation_id,competition_id}=req.body
        console.log("ajoutEquipe")
        console.log(req.file)
        const [rows]=await connection.query(`insert into equipe(nom,logo,competition_id) values("${name}","${req.file.filename}","${competition_id}")`)
    }catch(err){
        console.log(err)
        res.send("tu as surement mis des id qui ne sont pas dans la database")
    }
}
//*
const ajoutEntraineur=async(req,res)=>{
    try{
        console.log("Ajout entraineur")
        console.log(req.body)
        const {name,nation,age,equipe_id}=req.body
        const [row]=await connection.query(`insert into entraineur(nom,nation,age,equipe_id) values("${name}","${nation}","${Math.random()*315576000000}",${equipe_id},${req.files.filename})`)
    }catch(err){
        console.log(err)
        res.send("tu as surement mis des id qui ne sont pas dans la database")
    }
}
//*
const ajoutJoueur=async(req,res)=>{
    try{
        console.log("ajout joueur")
        console.log(req.body)
        const {name,naissance,pied,taille,valeur,nation_id,equipe_id,poste}=req.body
        const [rows]=await connection.query(`insert into joueur(nom,naissance,pied,taille,valeur,nation_id,equipe_id,poste,image) values("${name}","${Math.random()*315576000000+631152000000}","${pied}",${taille},${valeur},${nation_id},${equipe_id},"${poste},${req.files.filename}")`)

    }catch(err){
        console.log(err)
        res.send("tu as surement mis des id qui ne sont pas dans la database")
    }
}
//*
const ajoutTransfert=async(req,res)=>{
    try{
        const {montant,annee,joueur_id,equipe_id}=req.body
        const {data,err}=await connection.query(`insert into transfert(montant,annee,joueur_id,equipe_id) values(${montant},${annee},${joueur_id},${equipe_id})`)
        if(data)console.log(data);
        if(err)console.log(err);
    }catch(err){
        console.log(err)
        res.send("tu as surement mis des id qui ne sont pas dans la database")
    }
}
//*
const ajoutMatch=async(req,res)=>{
    try{
        const {formation,resultat,cote_nul,competition_id}=req.body
        const {data,err}=await connection.query(`insert into matche(date,cote,competition_id) values("${(Date . now ())+(10*Math.random())*86400}","${cote_nul}",${competition_id})`)
        if(data)console.log(data);
        if(err)console.log(err);
    }catch(err){
        console.log(err)
        res.send("tu as surement mis des id qui ne sont pas dans la database")
    }
}

//*
const ajoutJoueurMatche = async (but, equipe_id, match_id) => {
    console.log("ajout joueur match")
    const post = "buteur";
    let note = 7 + Math.random();

    const [rows3] = await connection.query(
        `SELECT id FROM joueur WHERE equipe_id = ?`,
        [equipe_id]
    );

    if (rows3.length === 0) return;

    let reste = but;

    if (rows3.length === 1) {
        // Un seul joueur -> on lui donne tous les buts
        await connection.query(
            `INSERT INTO joueur_matche (post, note, but, passde, matche_id, joueur_id) VALUES (?, ?, ?, ?, ?, ?)`,
            [post, note, but, 1, match_id, rows3[0].id]
        );
    } else {
        const mod = but % (rows3.length - 1);
        const diviseur = but - mod;

        for (let i = 0; i < diviseur; i++) {
            const joueur = rows3[i % rows3.length]; // pour éviter "out of bounds"
            await connection.query(
                `INSERT INTO joueur_matche (post, note, but, passde, matche_id, joueur_id) VALUES (?, ?, ?, ?, ?, ?)`,
                [post, note, 1, 1, match_id, joueur.id]
            );
        }

        // On donne le reste au dernier joueur
        const lastJoueur = rows3[rows3.length - 1];
        await connection.query(
            `INSERT INTO joueur_matche (post, note, but, passde, matche_id, joueur_id) VALUES (?, ?, ?, ?, ?, ?)`,
            [post, note, mod, 1, match_id, lastJoueur.id]
        );
    }
};

//*
const ajoutEquipeMatch=async(req,res)=>{
    try{
        const {equipe_id,match_id,victoire,cote_victoire,but,passde}=req.body
        const [rows1] = await connection.query(`SELECT id, competition_id FROM matche where id="${match_id}"`);
        const [rows2] = await connection.query(`SELECT id, competition_id FROM equipe where id="${equipe_id}"`);
        if(rows1[0].competition_id!=rows2[0].competition_id){
            res.send("match et équipe incompatible return")
            return
        }
        console.log(rows2);
        console.log(rows1);
        const [rows3] = await connection.query(`SELECT id FROM equipe_matche where matche_id="${match_id}"`);
        console.log(rows3)
        if(rows3.length>=2){
            res.send("match plein")
            return
        }
        const [rows]=await connection.query(`insert into equipe_matche(equipe_id,matche_id,victoire,cote_victoire,but,pass_de) values(${equipe_id},${match_id},${victoire},${cote_victoire},${but},${passde})`)
        await ajoutJoueurMatche(but,equipe_id,match_id)
    }catch(err){
        console.log(err)
        res.send("tu as surement mis des id qui ne sont pas dans la database")
    }
}



module.exports={
    ajoutEntraineur,
    ajoutCompetition,
    ajoutEquipe,
    ajoutJoueur,
    ajoutMatch,
    ajoutNation,
    ajoutTransfert,
    ajoutEquipeMatch,


}
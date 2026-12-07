const sql=require("mysql")
const mysql = require('mysql2/promise');
const connection=require("C:/Users/ass85/Documents/learning/sofascore/backend/db.js")

const getAll=async(req,res)=>{
    try{
        console.log("get joueur6")
        const [rows]=await connection.query(`SELECT

  -- joueur
  joueur.id AS joueur_id,
  joueur.nom AS joueur_nom,
  joueur.naissance AS joueur_naissance,
  joueur.pied AS joueur_pied,
  joueur.taille AS joueur_taille,
  joueur.poste AS joueur_poste,
  joueur.valeur AS joueur_valeur,
  joueur.nation_id AS joueur_nation_id,
  joueur.equipe_id AS joueur_equipe_id,
  joueur.matche_id AS joueur_matche_id,

  -- nation
  nation.id AS nation_id,
  nation.nom AS nation_nom,
  nation.photo AS nation_photo,
  nation.competition_id AS nation_competition_id,

  -- transfert
  transfert.id AS transfert_id,
  transfert.montant AS transfert_montant,
  transfert.annee AS transfert_annee,
  transfert.joueur_id AS transfert_joueur_id,
  transfert.equipe_id AS transfert_equipe_id,

  -- equipe
  equipe.id AS equipe_id,
  equipe.nom AS equipe_nom,
  equipe.logo AS equipe_logo,
  equipe.buts AS equipe_buts,
  equipe.nbMatches AS equipe_nbMatches,
  equipe.note AS equipe_note,
  equipe.annee AS equipe_annee,
  equipe.nation_id AS equipe_nation_id,
  equipe.competition_id AS equipe_competition_id,

  -- entraineur
  entraineur.nom AS entraineur_nom,
  entraineur.nation AS entraineur_nation,
  entraineur.age AS entraineur_age,

  -- equipe_matche
  equipe_matche.id AS equipe_matche_id,
  equipe_matche.equipe_id AS equipe_matche_equipe_id,
  equipe_matche.matche_id AS equipe_matche_matche_id,
  equipe_matche.victoire AS equipe_matche_victoire,
  equipe_matche.cote_victoire AS equipe_matche_cote_victoire,
  equipe_matche.cote_nulle AS equipe_matche_cote_nulle,
  equipe_matche.but AS equipe_matche_but,
  equipe_matche.pass_de AS equipe_matche_pass_de,

  -- joueur_matche
  joueur_matche.id AS joueur_matche_id,
  joueur_matche.post AS joueur_matche_post,
  joueur_matche.note AS joueur_matche_note,
  joueur_matche.but AS joueur_matche_but,
  joueur_matche.passde AS joueur_matche_passde,
  joueur_matche.matche_id AS joueur_matche_matche_id,
  joueur_matche.joueur_id AS joueur_matche_joueur_id,

  -- matche
  matche.id AS matche_id,
  matche.date AS matche_date,
  matche.formation AS matche_formation,
  matche.cote AS matche_cote,
  matche.competition_id AS matche_competition_id,

  -- compétition
  compétition.id AS competition_id,
  compétition.nom AS competition_nom,
  compétition.nation_id AS competition_nation_id

FROM joueur
LEFT JOIN nation ON joueur.nation_id = nation.id
LEFT JOIN transfert ON transfert.joueur_id = joueur.id
LEFT JOIN equipe ON equipe.id = joueur.equipe_id
LEFT JOIN entraineur ON entraineur.equipe_id = equipe.id
LEFT JOIN equipe_matche ON equipe_matche.equipe_id = equipe.id
LEFT JOIN joueur_matche ON joueur_matche.joueur_id = joueur.id
LEFT JOIN matche ON matche.id = joueur_matche.matche_id
LEFT JOIN compétition ON matche.competition_id = compétition.id

WHERE joueur.id = 3;

`)
let allBut=0
let allPassde=0
for(let i=0;i<rows.length;i++){
    allBut+=parseInt(rows[i].joueur_matche_but)
    console.log("all")
    console.log(allBut)
    console.log(allPassde)
    console.log("joueur")
    console.log(rows[i].joueur_matche_but)
    console.log(rows[i].joueur_matche_passde)

    allPassde+=parseInt(rows[i].joueur_matche_passde)
}
rows[0].allBut=allBut
rows[0].allPassde=allPassde
console.log(rows[0])
res.send(rows)
    }catch(err){
        console.log(err)
        res.send("erreur")
    }
}

module.exports=getAll
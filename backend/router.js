const cookieParser = require("cookie-parser")
const express=require("express")
const app=express()
const path = require("path");
const multer = require ( 'multer' ); 
const bcrypt = require('bcrypt');
const jwt=require("jsonwebtoken")
const sql=require("mysql")
const {idEntraineur,idCompetition,idEquipe,idJoueur,idMatch,idNation,idTransfert,test}=require("C:/Users/ass85/Documents/learning/sofascore/backend/envoi/accesId.js")
const connection=require("C:/Users/ass85/Documents/learning/sofascore/backend/app.js")
const {ajoutEntraineur,ajoutCompetition,ajoutEquipe,ajoutJoueur,ajoutMatch,ajoutNation,ajoutTransfert,ajoutEntraineurMatch,ajoutCompetitionEquipe,ajoutEquipeEntraineur,ajoutEquipeJoueur,ajoutEquipeMatch,ajoutNationMatch}=require("C:/Users/ass85/Documents/learning/sofascore/backend/reception/ajoutTables.js")
const router=express.Router()
const getAll=require("C:/Users/ass85/Documents/learning/sofascore/backend/envoi/envoi.js")

const storage = multer. diskStorage ({ 
    destination : ( req, file, cb ) => { 
      cb ( null , "backend/medias" );
     }, 
    filename : ( req, file, cb ) => { 
      cb ( null , Date . now () + '-' + file. originalname );
     }, 
  });
const upload = multer ({ storage : storage });

router.get("/idEntraineur",(req,res,next)=>{console.log("slt");next()},idEntraineur)
router.get("/idCompetition",idCompetition)
router.get("/idEquipe",idEquipe)
router.get("/idJoueur",idJoueur)
router.get("/idMatch",idMatch)
router.get("/idNation",idNation)
router.get("/idTransfert",idTransfert)

router.post("/ajoutEntraineur",upload.single('photo'),ajoutEntraineur)
router.post("/ajoutCompetition",upload.single('photo'),ajoutCompetition)
router.post("/ajoutEquipe",upload.single('photo'),ajoutEquipe)
router.post("/ajoutJoueur",upload.single('photo'),ajoutJoueur)
router.post("/ajoutMatch",ajoutMatch)
router.post("/ajoutNation",upload.single('photo'),ajoutNation)
router.post("/ajoutTransfert",ajoutTransfert)
router.post("/ajoutEquipeMatch",ajoutEquipeMatch)
router.post("/test",)
router.get("/getAll",getAll)
router.get("/test",test)


module.exports=router
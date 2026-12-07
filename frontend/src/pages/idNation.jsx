import React from "react";
export default class IdNation extends React.Component {
    constructor(props) {
      super(props);
      this.state={
        data:[],
        compétition:[],
        equipe:[],
        entraineur:[],
        joueur:[],
        transfert:[],
        match:[]
      }
    }
    async componentDidMount(){
      //state nation
      const d=await fetch("http://localhost:3100/api/idNation")
      const d2=await d.json()
      this.setState({data:d2})
      //state compétition
      const c=await fetch("http://localhost:3100/api/idCompetition")
      const c2=await c.json()
      this.setState({compétition:c2})
      //state equipe
      const e=await fetch("http://localhost:3100/api/idEquipe")
      const e2=await e.json()
      this.setState({equipe:e2})
      //state entraineur
      const ee=await fetch("http://localhost:3100/api/idEntraineur")
      const ee2=await ee.json()
      this.setState({entraineur:ee2})
      //state joueur
      const j=await fetch("http://localhost:3100/api/idJoueur")
      const j2=await j.json()
      this.setState({joueur:j2})
      //state transfert
      const t=await fetch("http://localhost:3100/api/idTransfert")
      const t2=await t.json()
      this.setState({transfert:t2})
      //state match
      const m=await fetch("http://localhost:3100/api/idMatch")
      const m2=await m.json()
      this.setState({match:m2})
      //state entraineur_match
      const em=await fetch("http://localhost:3100/api/idMatch")
      const em2=await em.json()
      this.setState({entraineur_match:em2})
    
    }
      render() {
        //nation
        console.log(this.state.data)
        const liste = this.state.data.map((obj) => {
          console.log("the object", obj.nom);
          return (
            <div className="uneNation" key={obj.id}>
              <p>{obj.id+`(${obj.nom})`}</p>
            </div>
          );
        });
        //competition
        console.log(this.state.compétition)
        const liste2 = this.state.compétition.map((obj) => {
          console.log("the object", obj.nom);
          return (
            <div className="uneCompetition" key={obj.id}>
              <p>{obj.id+`(${obj.nom})`}</p>
            </div>
          );
        });

        //equipe
        console.log(this.state.equipe)
        const liste3 = this.state.equipe.map((obj) => {
          console.log("the object", obj.competition_id);
          return (
            <div className="uneEquipe" key={obj.id}>
              <p>{"equipe: "+obj.id+" "+`( compétition: ${obj.competition_id}), nom: ${obj.nom}`}</p>
            </div>
          );
        });
        //entraineur
        console.log(this.state.entraineur)
        const liste4 = this.state.entraineur.map((obj) => {
          console.log("the object", obj.nom);
          return (
            <div className="unEntraineur" key={obj.id}>
              <p>{"entraineur: "+obj.id+`(${obj.nom})`}</p>
              <p>{"la date est: "+new Date(parseInt(obj.age))}</p>
              <p>{"l'équip est: équipe #"+obj.equipe_id}</p>
            </div>
          );
        });
        //Joueur
        console.log(this.state.joueur)
        const liste5 = this.state.joueur.map((obj) => {
          console.log("the object", obj.nom);
          return (
            <div className="unJoueur" key={obj.id}>
              <p>{"joueur "+obj.id+`(${obj.nom})`}</p>
              <p>{"la date est: "+new Date(parseInt(obj.naissance))}</p>
              <p>{"equipe #: "+obj.equipe_id}</p>
            </div>
          );
        });
        //transfert
        console.log(this.state.transfert)
        const liste6 = this.state.transfert.map((obj) => {
          console.log("the object", obj.montant);
          return (
            <div className="unTransfert" key={obj.id}>
              <p>{"transfert: "+obj.id+`(montant: ${obj.montant})`}</p>
            </div>
          );
        });
        //match
        console.log(this.state.match)
        const liste7= this.state.match.map((obj) => {
          console.log("the object", obj.competition_id);
          return (
            <div className="unTransfert" key={obj.id}>
              <p>{"match "+obj.id+" "+`( compétition: ${obj.competition_id})`+" "+"la cote de nul est: "+`${obj.cote}`+" et le gagnant est: "+`${obj.equipe_id}`}</p>
              <p>{"la date est: "+new Date(parseInt(obj.date))}</p>
              <p>{"le résultat est: "+obj.resultat}</p>
              <br />
              <br />
            </div>
          );
        });
        return <div>
          <h2>nation</h2>
          <div className="lesNations">{liste}</div>
          <br />
          <form action="/api/ajoutNation" method="post" enctype="multipart/form-data">
          <label for="name">écrivez le nom de la nation: </label>
          <input type="text" name="name" id="name" />
          <br />
          <label for="photo">ajouter le drapeau de la nation: </label>
          <input type="file" name="photo" id="photo" />
          <br />
          <button type="submit">Envoyer</button>
          </form>


          <h2>competition</h2>
          <div className="lesCompetitions">{liste2}</div>
          <br />
          <form action="/api/ajoutCompetition" method="post">
          <label for="name">écrivez le nom de la compétition: </label>
          <input type="text" name="name" id="name" />
          <br />
          <label for="nation_id">ajouter l'id de la nation de la compétition: </label>
          <input type="text" name="nation_id" id="nation_id" />
          <br />
          <label for="photo">ajouter le drapeau de la nation: </label>
          <input type="file" name="photo" id="photo" />
          <br />
          <button type="submit">Envoyer</button>
          </form>


          <h2>equipe</h2>
          <div className="lesEquipes">{liste3}</div>
          <br />
          <form action="/api/ajoutEquipe" method="post" enctype="multipart/form-data">
          <label for="name">écrivez le nom de l'equipe: </label>
          <input type="text" name="name" id="name" />
          <br />
          <label for="photo">ajouter le logo de l'equipe: </label>
          <input type="file" name="photo" id="photo" />
          <br />
          <label for="competition_id">ajouter l'id de la compétition de l'equipe: </label>
          <input type="text" name="competition_id" id="competition_id" />
          <br />
          <button type="submit">Envoyer</button>
          </form>



          <h2>entraineur</h2>
          <div className="lesEntraineurs">{liste4}</div>
          <br />
          <form action="/api/ajoutEntraineur" method="post" >
          <label for="name">écrivez le nom de l'entraineur: </label>
          <input type="text" name="name" id="name" />
          <br />
          <label for="nation">ajouter la nation de l'entraineur: </label>
          <input type="text" name="nation" id="nation" />
          <br />
          <label for="equipe_id">ajouter l'id de l'equipe de l'entraineur: </label>
          <input type="text" name="equipe_id" id="equipe_id" />
          <br />
          <label for="age">ajouter l'age de l'entraineur: </label>
          <input type="text" name="age" id="age" />
          <br />
          <label for="photo">ajouter le drapeau de la nation: </label>
          <input type="file" name="photo" id="photo" />
          <br />
          <button type="submit">Envoyer</button>
          </form>



          <h2>joueur</h2>
          <div className="lesJoueurs">{liste5}</div>
          <br />
          <form action="/api/ajoutJoueur" method="post" >
          <label for="name">écrivez le nom du joueur: </label>
          <input type="text" name="name" id="name" />
          <br />
          <label for="nation_id">ajouter l'id de la nation du joueur: </label>
          <input type="text" name="nation_id" id="nation_id" />
          <br />
          <label for="equipe_id">ajouter l'id de l'equipe du joueur: </label>
          <input type="text" name="equipe_id" id="equipe_id" />
          <br />
          <label for="valeur">ajouter la valeur du joueur: </label>
          <input type="text" name="valeur" id="valeur" />
          <br />
          <label for="naissance">ajouter la date de naissance du joueur: </label>
          <input type="text" name="naissance" id="naissance" />
          <br />
          <label for="pied">ajouter le pied du joueur: </label>
          <input type="text" name="pied" id="pied" />
          <br />
          <label for="taille">ajouter la taille du joueur: </label>
          <input type="text" name="taille" id="taille" />
          <br />
          <label for="poste">poste: </label>
          <input type="text" name="poste" id="poste" />
          <br />
          <label for="photo">ajouter le drapeau de la nation: </label>
          <input type="file" name="photo" id="photo" />
          <br />
          <button type="submit">Envoyer</button>
          </form>
          

          <h2>transfert</h2>
          <div className="lesTransfert">{liste6}</div>
          <br />
          <form action="/api/ajoutTransfert" method="post" >
          <label for="montant">écrivez le montant du transfert: </label>
          <input type="text" name="montant" id="montant" />
          <br />
          <label for="annee">ajouter l'année du transfert: </label>
          <input type="text" name="annee" id="annee" />
          <br />
          <label for="equipe_id">ajouter l'id de l'equipe dans le transfert: </label>
          <input type="text" name="equipe_id" id="equipe_id" />
          <br />
          <label for="joueur_id">ajouter l'id du joueur dans le transfert: </label>
          <input type="text" name="joueur_id" id="joueur_id" />
          <br />
          <button type="submit">Envoyer</button>
          </form>

          <h2>match</h2>
          <div className="lesMatch">{liste7}</div>
          <br />
          <form action="/api/ajoutMatch" method="post" >
          <label for="cote_nul">ajouter la cote du match nul: </label>
          <input type="text" name="cote_nul" id="cote_nul" />
          <br />
          <label for="competition_id">ajouter l'id de la competition du match: </label>
          <input type="text" name="competition_id" id="competition_id" />
          <br />
          <button type="submit">Envoyer</button>
          </form>

          <h2>ajoutEquipeMatch</h2>
          <br />
          <form action="/api/ajoutEquipeMatch" method="post">
          <label for="equipe_id">id equipe: </label>
          <input type="text" name="equipe_id" id="equipe_id" />
          <br />
          <label for="match_id">id match: </label>
          <input type="text" name="match_id" id="match_id" />
          <br />
          <label for="victoire">victoire(0 ou 1): </label>
          <input type="text" name="victoire" id="victoire" />
          <br />
          <label for="cote_victoire">cote victoire: </label>
          <input type="text" name="cote_victoire" id="cote_victoire" />
          <br />
          <label for="but">nb buts: </label>
          <input type="text" name="but" id="but" />
          <br />
          <label for="passde">nb passde: </label>
          <input type="text" name="passde" id="passde" />
          <br />
          <button type="submit">Envoyer</button>
          </form>
          

        </div>;


        
      }
      
  }
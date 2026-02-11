import { Link, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux";
import { supprimerAnnonce } from "./Store";
export default function Details(){
    const annonces = useSelector (state=>state.annonces.annonces)
    const {id} = useParams();
    const dispatch = useDispatch()
    const annonce = annonces.find(ann=> ann.id === Number(id))
    return <>
       <p>id annonce <b>{annonce.id}</b></p>
       <p>texte annonce <b>{annonce.texte}</b></p>
       <p>telephone <b> {annonce.tel}</b></p>
       <p>email utilisateur  <b>{annonce.email}</b></p>
       <p>ville <b>{annonce.ville}</b></p>
       <p>code postal <b>{annonce.codepostal}</b></p>
       <button className="btn btn-primary" onClick={()=>dispatch(()=>supprimerAnnonce(annonce.id))}>Supprimer</button>
       <Link className="btn btn-primary mx-2" to={"/editann/"+ annonce.id}>Modifier</Link>
       <Link className="btn btn-primary mx-2" to="/annsbyreg">retour a la liste des annonces</Link>
    </>
}
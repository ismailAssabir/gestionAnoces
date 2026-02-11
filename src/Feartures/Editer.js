import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { categories, regions } from "./db";
import FormAnnonces from "./FormAnnonces";
import { useState } from "react";
import { modifier } from "./Store";

export default function Editer(){
     let [region, setRegion] = useState("")
     const dispatch = useDispatch();
     const navigate = useNavigate();
        const changed = (e)=>{
            setRegion(e.target.value)
        }
    const {id} = useParams();
    const annonces = useSelector(state=> state.annonces.annonces)
    const annonce = annonces.find(ann=>ann.id === Number(id))
    const data ={
            id: annonce.id,
            texte: annonce.texte,
            tel: annonce.tel,
            email: annonce.email,
            prix: annonce.prix,
            ville: annonce.ville,
            codepostal: annonce.codepostal,
            region: regions.find(reg=>reg.regid === annonce.regid).regnom,
            categorie: categories.find(cat=>cat.catid === annonce.catid).catnom
    }
    const handleSubmit = (e)=>{
        e.preventDefault()
         const newAnn = {
            id: annonce.id,
            texte: e.target.texte.value,
            tel: e.target.tel.value,
            email: e.target.email.value,
            prix: e.target.prix.value,
            ville: e.target.ville.value,
            codepostal: e.target.codepostal.value,
            regid:region ? regions.find(reg=>reg.regnom === region).regid : annonce.regid,
            catid:e.target.categorie.value ? categories.find(cat=>cat.catnom === e.target.categorie.value).catid : annonce.catid
        } 
        dispatch(modifier(newAnn))
        navigate("/adminanns")
    }
    if(!annonce) return <h1 className="text-danger">annonce est introvable</h1>
    return <>
        <FormAnnonces data={data} handleSubmit={handleSubmit} textValue="modifier" changed={changed}/>
    </>

}
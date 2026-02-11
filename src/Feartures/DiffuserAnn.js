
import { useState } from "react";
import { categories, regions } from "./db";
import SelectReg from "./SelectReg";
import { useDispatch } from "react-redux";
import { inserer } from "./Store";
import { useNavigate } from "react-router-dom";
import FormAnnonces from "./FormAnnonces";
export default function DiffuserAnn(){
    const dispatch = useDispatch()
    const navigate = useNavigate()
    let [region, setRegion] = useState("")
    const changed = (e)=>{
        setRegion(e.target.value)
    }
    const handleSubmit = (e)=>{
        e.preventDefault();
        const newAnn = {
            texte: e.target.texte.value,
            tel: e.target.tel.value,
            email: e.target.email.value,
            prix: e.target.prix.value,
            ville: e.target.ville.value,
            codepostal: e.target.codepostal.value,
            regid: regions.find(reg=>reg.regnom === region).regid,
            catid: categories.find(cat=>cat.catnom === e.target.categorie.value).catid
        } 
        dispatch(inserer(newAnn))
        navigate("/annsbyreg")
    }
    return <FormAnnonces handleSubmit={handleSubmit} textValue="Ajouter" changed={changed} data={
        {
            texte: "",
            tel: "",
            email: "",
            prix: "",
            ville: "",
            codepostal: "",
            region: "",
            categorie: ""
        }
    }  />
}
import { useSelector } from "react-redux";
import { regions } from "./db"
import { useState } from "react"
import SelectReg from "./SelectReg";
export default function Annsbyreg(){
    const [selectReg, setSelectReg]= useState("");
    const regionAnnoncse = useSelector(state=>state.annonces.annonces)
    const region = regions.find(reg=> reg.regnom=== selectReg);
    const annonces = region? regionAnnoncse.filter(ann=>ann.regid=== region.regid): [];
    const changed = (e)=>{
        setSelectReg(e.target.value)
    }
    return <>
            <SelectReg regions={regions} changed={changed}/>
        {
            annonces.length ? <table class="table table-bordred table-hover">
                <thead>
                    <tr>
                        <th>texte</th>
                        <th>tel</th>
                        <th>email</th>
                        <th>prix</th>
                        <th>ville</th>
                        <th>codepostal</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        annonces.map(ann=><tr key={ann.id}>
                            <td>{ann.texte}</td>
                            <td>{ann.tel}</td>
                            <td>{ann.email}</td>
                            <td>{ann.prix}</td>
                            <td>{ann.ville}</td>
                            <td>{ann.codepostal}</td>
                        </tr>)
                    }
                </tbody>
            </table>
            : <h2>pas des annonces</h2>
        }
    </>
}
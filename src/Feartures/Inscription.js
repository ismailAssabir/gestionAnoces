import { useDispatch } from "react-redux";
import FormInscrer from "./FormInscrer";
import { inscrire } from "./Store";

export default function Inscription(){
    const dispatch = useDispatch()
    const handleSubmit = e=>{
        e.preventDefault()
        const user = {uname: e.target.nom.value, upasse: e.target.pass.value}
        dispatch(inscrire(user))
    }
    return <FormInscrer btnText="S'inscrire" handleSubmit={handleSubmit}/>
}
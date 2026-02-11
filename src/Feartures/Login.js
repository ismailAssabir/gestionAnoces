import { useDispatch, useSelector } from "react-redux";
import { connecter } from "./Store";
import FormInscrer from "./FormInscrer";

export default function Login(){
    const users = useSelector(state=> state.annonces.users)
    const dispatch = useDispatch()
    const handleSubmit = (e)=>{
        e.preventDefault();
        let user= {uname: e.target.nom.value, upass: e.target.pass.value}
        const utilisateur = users.find(us=> us.uname===user.uname&&us.upass===user.upass);
        if(utilisateur){
            dispatch(connecter(utilisateur))
        } else alert("votre mote de passe ou votre nom est incorrect")
    }
    return <FormInscrer btnText="se connecter" handleSubmit={handleSubmit}/>
}
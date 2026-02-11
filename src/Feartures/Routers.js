import { useDispatch } from "react-redux"
import { Link} from "react-router-dom"
import { deconnecter } from "./Store"

export default function Routers(){
    const dispatch = useDispatch()
    return <div>
            <nav className='navbar navbar-expand-lg navbar-primary br-primary'>
                <ul className='navbar-nav'>
                    <li className='nav-item'>
                        <Link to='/annsbyreg?' className='nav-link'>affichage</Link>
                    </li>
                    <li className='nav-item'>
                        <Link to='/addan' className='nav-link'>ajouter</Link>
                    </li>
                    <li className='nav-item'>
                        <Link to='/adminanns' className='nav-link'>Adminer</Link>
                    </li>
                    <li className='nav-item'>
                        <Link to='/connecter' onClick={()=>dispatch(deconnecter())} className='nav-link btn btn-light' >deconnecter</Link>
                    </li>
                </ul>
            </nav>
           
      </div> 
}
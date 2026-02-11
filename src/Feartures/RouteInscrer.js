
import { Link} from "react-router-dom"


export default function RouteInscrer(){
    return <>
      <nav className='navbar navbar-expand-lg navbar-primary br-primary'>
          <ul className='navbar-nav'>
              <li className='nav-item'>
                <Link to='/connecter' className='nav-link'>connection</Link>
              </li>
               <li className='nav-item'>
                <Link to='/register' className='nav-link'>register</Link>
              </li>
               
          </ul>
      </nav>
      
    </>
}
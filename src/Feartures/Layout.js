import { useSelector } from "react-redux"
import AdminAnns from "../AdminAnns"
import Login from "./Login"
import Routers from "./Routers"
import RouteInscrer from "./RouteInscrer"
import { Route, Routes } from "react-router-dom"
import Inscription from "./Inscription"
import Annsbyreg from './Annsbyreg';
import DiffuserAnn from './DiffuserAnn';
import Details from './Details';
import Editer from './Editer';
export default function Layout(){
    const  authentier  = useSelector(state => state.annonces.authentier)

    return (
        <div className="container-fluid min-vh-100 d-flex flex-column p-0">
            <header className="bg-primary text-white p-3 text-center">
                {authentier ? <Routers/> : <RouteInscrer/> }
            </header>
            <main className="row flex-grow-1 m-0">
                <nav className="col-4 bg-light border-end p-4">
                    <h3 className="mb-3 text-primary">Espace membre</h3>
                    <h6 className="text-muted">
                        Bienvenue ! Pour voir les annonces il faut :
                    </h6>
                    <ul className="list-group mt-3">
                        <li className="list-group-item">Se connecter</li>
                        <li className="list-group-item">S'inscrire</li>
                    </ul>
                    <hr/>
                    <h4 className="text-primary">vos annonces</h4>
                    <p className="text-muted">consulter toute vos annonces et passer vos annoces en ligne</p>
                    <ul className="list-group my-2">
                        <li className="list-group-item">consulter nos annonces</li>
                        <li className="list-group-item">Diffuser une annoce</li>
                        <li className="list-group-item">Administrer une annonce</li>
                    </ul>
                </nav>
                <article className="col-8 p-4">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            {authentier ? <>
                                <Routes>
                                    <Route path='/annsbyreg?' element={<Annsbyreg/>}/>
                                    <Route path='/addan' element={<DiffuserAnn/>}/>
                                    <Route path='/adminanns' element={<AdminAnns/>}/>
                                    <Route path='/detail/:id' element={<Details/>}/>
                                    <Route path='/editann/:id' element={<Editer/>}/>
                                </Routes> 
                            </> : <>
                                <Routes>
                                        <Route path='/connecter?' element={<Login/>}/>
                                        <Route path='/register' element={<Inscription/>}/>
                                </Routes> 
                            </>}
                        </div>
                    </div>
                </article>
            </main>
            <footer className="bg-primary text-white text-center p-2">
                footer
            </footer>

        </div>
    )
}

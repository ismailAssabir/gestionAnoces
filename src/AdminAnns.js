import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

export default function AdminAnns(){

    const annonces = useSelector(state=> state.annonces.annonces)
    return  <table className="table table-bordred table-hover">
            <thead>
                <tr>
                    <th>email</th>
                    <th>Ville</th>
                    <th>code postal</th>
                    <th>Details</th>
                </tr>
            </thead>
            <tbody>
                    {
                        annonces.map(ann=> <tr key={ann.id}>
                                <td>{ann.email}</td>
                                <td>{ann.ville}</td>
                                <td>{ann.codepostal}</td>
                                <td><Link to={"/detail/"+ ann.id} className="btn btn-primary" >Detail</Link></td>
                        </tr>)
                    }
            </tbody>
    </table>
}
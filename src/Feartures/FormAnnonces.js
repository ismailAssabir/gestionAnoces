import { Link } from "react-router-dom";
import { categories, regions } from "./db";
import SelectReg from "./SelectReg";

export default function FormAnnonces({handleSubmit, changed, data,textValue}){


    return  <form class="container" onSubmit={handleSubmit}>
        <label className="form-label" >texte</label>
        <textarea defaultValue={data.texte} cols={60} className="form-control" rows={4} name="texte" placeholder="entrer le texte" />
        <label className="form-label mt-2">categorie: </label>
        <select defaultValue={data.categorie}   className="form-control" name="categorie">
            {
                categories.map(cat=><option key={cat.catid} value={cat.catnom}>
                        {cat.catnom}
                </option>)
            }
        </select>
        <SelectReg regions={regions} changed={changed} data ={data.region}/>
      <label for="" className="form label mt-2">prix: </label>
      <input type="text" class="form-control" name="prix" id="" placeholder=""/>

      <label  for="" className="form label mt-2">N° telephone: </label>
      <input defaultValue={data.tel} type="text" class="form-control" name="tel" id="" placeholder=""/>
      <label for="" className="form label mt-2">email: </label>
      <input defaultValue={data.email}  type="email" class="form-control" name="email" id="" placeholder=""/>
      <label for="" className="form label mt-2">Code postale: </label>
      <input defaultValue={data.codepostal}  type="number" class="form-control" name="codepostal" id="" placeholder=""/>
      <label for="" className="form label mt-2"> Ville: </label>
      <input defaultValue={data.ville}  type="text" class="form-control" name="ville" id="" placeholder=""/>
      <input type="submit" className="btn btn-primary m-4" value={textValue} />
      {data.id && <Link className="btn btn-primary" to={`/detail/${data.id}`}>Annuler</Link>}
    </form>
}
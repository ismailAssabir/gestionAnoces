export default function FormInscrer({handleSubmit, btnText}){
    
    return <form className="container w-75" onSubmit={handleSubmit}>
        <h4>c'est vous avez une compte tu peut se connecter:</h4>
        <div className="form-group">
            <label className="form-label">nom utilisateur</label>
            <input type="text" className="form-control" name="nom"/>
        </div>
        <div className="form-group">
            <label className="form-label">mote de passe</label>
            <input type="password" name="pass" className="form-control"/>
        </div>
        <input type="submit" className="btn btn-primary my-3" value={btnText}/>
    </form>
}
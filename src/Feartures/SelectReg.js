export default function SelectReg({regions, changed}){

    return <div className="container form-group">
      <label for="">Region</label>
      <select className="form-control" name="sel" id="sel" onChange={(e)=>changed(e)}>
        {
            regions.map(reg=><option key={reg.regid} value={reg.regnom}>
                    {reg.regnom}
            </option>)
        }
      </select>
    </div>
}
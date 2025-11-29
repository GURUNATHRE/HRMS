import "../Css/Targetsetuppm.css";
import { useForm } from "react-hook-form";
import axios from 'axios';
import { useState } from 'react';



function Targetsetuppm() {
    const[isAddUser,setIsAddUser] = useState();
  const { register, handleSubmit, formState: { errors }, watch } = useForm();

  const onSubmit = async(formValues)=>{
    try{
        await axios.post("http://localhost:4000/performance-management",formValues);
        setIsAddUser(true);
    }
    catch(error){
    }    
        
  }
  return (
    <div className="admin-targetsetuppm">
      <div className="admin-targetsetuppm1">
          <form onSubmit={handleSubmit(onSubmit)}>
              <div className="admin-pmid3">
                  <label className="admin-pmid" htmlFor="id">Id</label><br />
                  <div className="admin-pmid2">
                  <input className="admin-pmid1" type="text"
                      {...register("id")}/>
                  </div>
              </div>

              <div className="admin-pmname3">
                  <label className="admin-pmname" htmlFor="name">Name</label><br/>
                  <div className="admin-pmname2">
                  <input className="admin-pmname1" type="text"  
                      {...register("name")}/>
                  </div>
              </div>

              <div className="admin-pmtitle3">
                  <label className="admin-pmtitle" htmlFor="title">Title</label><br/>
                  <div className="admin-pmtitle2">
                  <input className="admin-pmtitle1" type="text"  
                      {...register("title")}/>
                  </div>
              </div>

              <div className="admin-pmkpiweight3">
                  <label className="admin-pmkpiweight" htmlFor="kpiweight">KPI Weight</label><br/>
                  <div className="admin-pmkpiweight2">
                  <input className="admin-pmkpiweight1" type="number"  
                      {...register("kpiweight")}/>
                  </div>
              </div>

              <div className="admin-pmemploye3">
                  <label className="admin-pmemploye" htmlFor="employees">Employees</label><br/>
                  <div className="admin-pmemploye2">
                  <select className="admin-pmemploye1" {...register("employees")} >
                      <option for="select">--select--</option>
                      <option for="value1">.</option>
                      <option for="value2">.</option>
                  </select>    
                  </div>
              </div>

              <div className="admin-pmdescription3">
                  <label className="admin-pmdescription" htmlFor="description">Description</label><br/>
                  <div className="admin-pmdescription2">
                  <textarea className="admin-pmdescription1" type="text"  
                      {...register("description")}/>
                  </div>
              </div>

              <div className="admin-pmsd3">
                  <label className="admin-pmsd" htmlFor="startdate">Start Date</label><br/>
                  <div className="admin-pmsd2">
                  <input className="admin-pmsd1" type="date"  
                      {...register("startdate")}/>
                  </div>
              </div>

              <div className="admin-pmed3">
                  <label className="admin-pmed" htmlFor="enddate">End Date</label><br/>
                  <div className="admin-pmed2">
                  <input className="admin-pmed1" type="date"  
                      {...register("enddate")}/>
                  </div>
              </div>

              <div className="admin-pmsubmit1">
                <button className="admin-pmsubmit" type="submit" onClick={()=>setIsAddUser(true)}>Submit</button>
              </div>

              <div className="admin-pmaddmore1">
                <button className="admin-pmaddmore" type="button">Add More Targets</button>
              </div>


          </form>

      </div>
        
    </div>
  )
}

export default Targetsetuppm;
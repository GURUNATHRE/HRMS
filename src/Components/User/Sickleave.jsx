import userKris from "../../assets/userKris.png";
import {Link} from "react-router-dom";
import {FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faBell,faEnvelope,faBookOpen} from '@fortawesome/free-solid-svg-icons';
import dp1 from "../../assets/dp1.png";
import "../Css/Sickleave.css";
import { useForm } from "react-hook-form";
import Userapopup2 from "./Userapopup2.jsx";
import { useState } from "react";
import axios from "axios";
 

function Sickleave(){
  const [isPopUpVisible2,setIsPopUpVisible2] = useState(false);
    const {register,handleSubmit,formState: { errors },watch,reset} = useForm();
    
    const navigateToPopUpMsg2 = async(formValues) =>{
      try{
        await axios.post('http://localhost:4000/user-leaves ', formValues);
        setIsPopUpVisible2(true);
        reset();
      }catch(error){

      }
    }

    return(
        <div>
                    <div className="usernav">
                       <img className="appkrishlogo" src={userKris} alt=""/>
                        
                        <div className="navlinks">
                        <ul>
                           <li><Link className="dboard" to="/dashboard">Dashboard</Link></li>
                           <li><Link className="requests" to="/requests">Requests</Link></li>
                           <li><Link className="payroll" to="/payroll">Payroll</Link></li>
                           <li><Link className="company" to="/company">Company</Link></li>
                           <li><Link className="extras" to="/extras">Extras</Link></li>
                        </ul>
                        </div>
        
                        <div className="usericon3">
                            <FontAwesomeIcon className="userbell" icon={faBell} />
                            <FontAwesomeIcon className="userenvelope" icon={faEnvelope} />
                            <img className="userdp1" src={dp1}  alt=""/>
                        </div>
        
                    </div>

                    <div className="userbg">
                        <div className="userbg33">
                           <div className="userbg3">

                            <div>
                              <FontAwesomeIcon className="fabo2" icon={faBookOpen} />
                              <span className="leaveapplication2">Leave Application</span>
                            </div>

                            <p className="user-fillthetwo">
                                Fill the required fields below to apply for{" "}
                               <span className="user-fillthe2">sick leave</span>.
                            </p>

                            <form onSubmit={handleSubmit(navigateToPopUpMsg2)}>

                              <label className="user-sickleaveid" htmlFor="id">ID</label><br />
                                  <div className="user-sickleaveid2">
                                  <input className="user-sickleaveid1" type="text" placeholder="Annual Leave"
                                      {...register("id")}/>
                                  </div>   

                                <div className="user-sickleavename3">
                                  <label className="user-sickleavename" htmlFor="name">Name</label><br />
                                  <div className="user-sickleavename2">
                                  <input className="user-sickleavename1" type="text"
                                    {...register("name")}/>
                                  </div>
                                </div>

                                <div className="user-sickleavetype3">
                                <label className="user-sickleavetype" htmlFor="type">Leave Type</label><br />
                                <div className="user-sickleavetype2">
                                <input className="user-sickleavetype1" type="text" placeholder="Sick Leave"
                                    {...register("type")}/>
                                </div>
                                </div>

                                <div className="user-sickstartdate3">
                                  <label className="user-sickstartdate" htmlFor="startDate">Start Date</label><br />
                                  <div className="user-sickstartdate2">
                                  <input className="user-sickstartdate1" type="date"
                                      {...register("startDate")}/>
                                  </div>
                                </div>

                                <div className="user-sickenddate3">
                                  <label className="user-sickenddate" htmlFor="endDate">End Date</label><br />
                                  <div className="user-sickenddate2">
                                  <input className="user-sickenddate1" type="date"
                                      {...register("endDate")}/>
                                  </div>
                                </div>

                                <div className="user-sickduration3">
                                   <label className="user-sickduration" htmlFor="duration">Duration</label><br />
                                   <div className="user-sickduration2">
                                   <input className="user-sickduration1" type="number"
                                       {...register("duration")}/>
                                   </div>
                                </div>

                                <div className="user-sickresumption3">
                                  <label className="user-sickresumption" htmlFor="resumptionDate">Resumption Date</label><br />
                                  <div className="user-sickresumption2">
                                  <input className="user-sickresumption1" type="date"
                                      {...register("resumptionDate")}/>
                                  </div>
                                </div>

                                <div className="user-sickreason3">
                                  <label className="user-sickreason" htmlFor="reason">Reason for leave</label><br />
                                  <div className="user-sickreason2">
                                  <textarea className="user-sickreason1"
                                      {...register("reason")}/>
                                  </div>
                                </div>

                                <div className="user-sickattach3">
                                  <label className="user-sickattach" htmlFor="handoverFile">Attach handover document (pdf, jpg, docx or any other format)</label><br />
                                  <div className="user-sickattach2">
                                  <input className="user-sickattach1"type="file"
                                      {...register("handoverFile")}/>
                                  </div>
                                </div>

                                <div className="user-sickrelief3">
                                  <label className="user-sickrelief" htmlFor="reliefOfficer">Choose Relief Officer</label>
                                  <div className="user-sickrelief2">
                                  <select
                                     {...register("reliefOfficer")}
                                     className="user-sickrelief1">
                                    <option value="">Select your relief officer </option>
                                    <option value="">.</option>
                                    <option value="">.</option>
                                    <option value="">.</option>
                                    <option value="">.</option>
                                    <option value="">.</option>
                                    <option value="">.</option>
                                   </select>
                                   </div>
                                </div>

                                <div className="user-sicksubmit1">
                                  <button className="user-sicksubmit" type="submit" onClick={()=>setIsPopUpVisible2(true)}>Submit</button>
                                </div>

                                <div className="user-sickreset1">
                                  <button className="user-sickreset" onClick={() => reset()} >Reset</button>
                                </div>
                                
                            </form>

                           </div>
                        </div>
                    </div>
                    {isPopUpVisible2 && <Userapopup2 setIsPopUpVisible2={setIsPopUpVisible2}/>}
        </div>        
    )

}
export default Sickleave;
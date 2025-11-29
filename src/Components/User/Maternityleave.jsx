import "../Css/Maternityleave.css";
import userKris from "../../assets/userKris.png";
import {Link} from "react-router-dom";
import {FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faBell,faEnvelope,faBookOpen} from '@fortawesome/free-solid-svg-icons';
import dp1 from "../../assets/dp1.png";
import { useForm } from "react-hook-form";
import Userapopup1 from "./Userapopup1.jsx";
import { useState } from "react";
import axios from "axios";


function Maternityapply(){

    const[isPopUpVisible1,setIsPopUpVisible1] = useState(false);

    const {register,handleSubmit,formState: {errors},watch,reset} = useForm();

    const navigateToPopUpMsg1 = async(formValues) =>{
    try {
        await axios.post("http://localhost:4000/user-leaves ", formValues);
        setIsPopUpVisible1(true);
        reset();
        }catch(error) {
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
                        <div className="userbg44">
                           <div className="userbg4">

                           <div>
                              <FontAwesomeIcon className="fabo3" icon={faBookOpen} />
                              <span className="leaveapplication3">Leave Application</span>
                            </div>

                            <p className="user-fillthethree">
                                Fill the required fields below to apply for{" "}
                               <span className="user-fillthe3">maternity leave</span>.
                            </p>

                           <form onSubmit={handleSubmit(navigateToPopUpMsg1)}>
                              <label className="user-maternityleaveid" htmlFor="id">ID</label><br />
                                <div className="user-maternityleaveid2">
                                <input className="user-maternityleaveid1" type="text" placeholder="Annual Leave"
                                    {...register("id")}/>
                                </div>




                              <div className="user-maternityleavename3">
                                <label className="user-maternityleavename" htmlFor="name">Name</label><br />
                                <div className="user-maternityleavename2">
                                <input className="user-maternityleavename1" type="text"
                                    {...register("name")}/>
                                </div>
                              </div>



                              <div className="user-maternityleavetype3">
                              <label className="user-maternityleavetype" htmlFor="type">Leave Type</label><br />
                                <div className="user-maternityleavetype2">
                                <input className="user-maternityleavetype1" type="text" placeholder="Maternity Leave"
                                    {...register("type")}/>
                                </div>
                              </div>

                                <div className="user-maternitystartdate3">
                                  <label className="user-maternitystartdate" htmlFor="startDate">Start Date</label><br />
                                  <div className="user-maternitystartdate2">
                                  <input className="user-maternitystartdate1" type="date"
                                      {...register("startDate")}/>
                                  </div>
                                </div>

                                <div className="user-maternityenddate3">
                                  <label className="user-maternityenddate" htmlFor="endDate">End Date</label><br />
                                  <div className="user-maternityenddate2">
                                  <input className="user-maternityenddate1" type="date"
                                      {...register("endDate")}/>
                                  </div>
                                </div>

                                <div className="user-maternityduration3">
                                   <label className="user-maternityduration" htmlFor="duration">Duration</label><br />
                                   <div className="user-maternityduration2">
                                   <input className="user-maternityduration1" type="number"
                                       {...register("duration")}/>
                                   </div>
                                </div>

                                <div className="user-maternityresumption3">
                                  <label className="user-maternityresumption" htmlFor="resumptionDate">Resumption Date</label><br />
                                  <div className="user-maternityresumption2">
                                  <input className="user-maternityresumption1" type="date"
                                      {...register("resumptionDate")}/>
                                  </div>
                                </div>

                                <div className="user-maternityreason3">
                                  <label className="user-maternityreason" htmlFor="reason">Reason for leave</label><br />
                                  <div className="user-maternityreason2">
                                  <textarea className="user-maternityreason1"
                                      {...register("reason")}/>
                                  </div>
                                </div>

                                <div className="user-maternityattach3">
                                  <label className="user-maternityattach" htmlFor="handoverFile">Attach handover document (pdf, jpg, docx or any other format)</label><br />
                                  <div className="user-maternityattach2">
                                  <input className="user-maternityattach1"type="file"
                                      {...register("handoverFile")}/>
                                  </div>
                                </div>

                                <div className="user-maternityrelief3">
                                  <label className="user-maternityrelief" htmlFor="reliefOfficer">Choose Relief Officer</label>
                                  <div className="user-maternityrelief2">
                                  <select
                                     {...register("reliefOfficer")}
                                     className="user-maternityrelief1">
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

                                <div className="user-maternitysubmit1">
                                  <button className="user-maternitysubmit" type="submit" onClick={()=>setIsPopUpVisible1(true)}>Submit</button>
                                </div>

                                <div className="user-maternityreset1">
                                  <button className="user-maternityreset" onClick={() => reset()}  >Reset</button>
                                </div>

                           </form>


                           </div>
                        </div>
                    </div>
                    {isPopUpVisible1 && <Userapopup1 setIsPopUpVisible1={setIsPopUpVisible1}/>}
        </div>   
    )

}
export default Maternityapply;
import userKris from "../../assets/userKris.png";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faBell,faEnvelope,faBookOpen,} from "@fortawesome/free-solid-svg-icons";
import dp1 from "../../assets/dp1.png";
import "../Css/Annualleave.css";
import { useForm } from "react-hook-form";
import Userapopup from "./Userapopup.jsx";
import { useState } from "react";
import axios from "axios";



function Annualleave() {
  const [isPopUpVisible,setIsPopUpVisible] = useState(false);

  const {register,handleSubmit,formState: {errors},watch,reset} = useForm();

  const navigateToPopUpMsg = async(formValues) =>{
    try {
        await axios.post('http://localhost:4000/user-leaves ', formValues);
        setIsPopUpVisible(true);
        reset();
        }catch (error) {
        }
  }

  return (                                                
    <div>
      <div className="usernav">
        <img className="appkrishlogo" src={userKris} alt="" />

        <div className="navlinks">
          <ul>
            <li><Link className="dboard" to="/dashboard">Dashboard</Link></li>
            <li><Link className="requests" to="/requests">Requests</Link></li>
            <li><Link className="payroll" to="/payroll">Payroll</Link></li>
            <li><Link className="company" to="/company"> Company</Link></li>
            <li><Link className="extras" to="/extras">Extras</Link></li>
          </ul>
        </div>

        <div className="usericon3">
          <FontAwesomeIcon className="userbell" icon={faBell} />
          <FontAwesomeIcon className="userenvelope" icon={faEnvelope} />
          <img className="userdp1" src={dp1} alt="" />
        </div>
      </div>

      <div className="userbg">
        <div className="userbg22">
          <div className="userbg2">
            <div>
              <FontAwesomeIcon className="fabo1" icon={faBookOpen} />
              <span className="leaveapplication1">Leave Application</span>
            </div>
            <p className="user-fillthe">
              Fill the required fields below to apply for{" "}
              <span className="user-fillthe1">annual leave</span>.
            </p>

            <form onSubmit={handleSubmit(navigateToPopUpMsg)}>
              <label className="user-id" htmlFor="id">ID</label><br />
              <div className="user-id2">
              <input className="user-id1" type="text" placeholder="Annual Leave"
                  {...register("id")}/>
              </div>



              <div className="user-name3">
                <label className="user-name" htmlFor="name">Name</label><br />
                <div className="user-name2">
                <input className="user-name1" type="text"
                    {...register("name")}/>
                </div>
              </div>
              
              <div className="user-leavetype3">
                <label className="user-leavetype" htmlFor="type">Leave Type</label><br />
                <div className="user-leavetype2">
                <input className="user-leavetype1" type="text" placeholder="Annual Leave"
                     {...register("type")}/>
                </div>
              </div>

              <div className="user-startdate3">
                <label className="user-startdate" htmlFor="startDate">Start Date</label><br />
                <div className="user-startdate2">
                <input className="user-startdate1" type="date"
                    {...register("startDate")}/>
                </div>
              </div>

              <div className="user-enddate3">
                <label className="user-enddate" htmlFor="endDate">End Date</label><br />
                <div className="user-enddate2">
                <input className="user-enddate1" type="date"
                    {...register("endDate")}/>
                </div>
              </div>

              <div className="user-duration3">
                <label className="user-duration" htmlFor="duration">Duration</label><br />
                <div className="user-duration2">
                <input className="user-duration1" type="number"
                    {...register("duration")}/>
                </div>
              </div>

              <div className="user-resumption3">
                <label className="user-resumption" htmlFor="resumptionDate">Resumption Date</label><br />
                <div className="user-resumption2">
                <input className="user-resumption1" type="date"
                    {...register("resumptionDate")}/>
                </div>
              </div>

              <div className="user-reason3">
                <label className="user-reason" htmlFor="reason">Reason for leave</label><br />
                <div className="user-reason2">
                <textarea className="user-reason1"
                    {...register("reason")}/>
                </div>
              </div>

              <div className="user-attach3">
                <label className="user-attach" htmlFor="handoverFile">Attach handover document (pdf, jpg, docx or any other format)</label><br />
                <div className="user-attach2">
                <input className="user-attach1"type="file"
                    {...register("handoverFile")}/>
                </div>
              </div>

              <div className="user-relief3">
                <label className="user-relief" htmlFor="reliefOfficer">Choose Relief Officer</label>
                <div className="user-relief2">
                <select
                  {...register("reliefOfficer")}
                  className="user-relief1">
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

              <div className="user-submit1">
                  <button className="user-submit" type="submit"  onClick={()=>setIsPopUpVisible(true)}>Submit</button>
                
              </div>

              <div className="user-reset1">
                  <button className="user-reset" type="button" onClick={() => reset()}  >Reset</button>
              </div>

            </form>
          </div>
        </div>
      </div> 

       {isPopUpVisible && <Userapopup setIsPopUpVisible={setIsPopUpVisible}/>}
    </div>
  );
}
export default Annualleave;

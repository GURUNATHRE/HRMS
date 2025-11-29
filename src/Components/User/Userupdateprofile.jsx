import "../Css/Userupdateprofile.css";
import userKris from "../../assets/userKris.png";
import { Link, Outlet } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faBell,faEnvelope,faBookOpen,} from "@fortawesome/free-solid-svg-icons";
import dp1 from "../../assets/dp1.png";

function Userupdateprofile(){
    return(
        <div className="usernav">
                <img className="appkrishlogo" src={userKris} alt="" />
        
                <div className="navlinks">
                  <ul>
                    <li><Link className="dboard" to="/updateprofile">Dashboard</Link></li>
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
                
                <div className="userbg">
                    <div className="userupdatedash2">
                    <div className="userupdatedash">
                       <div className="userupdatedash1">
                           <span className="">Dashboard</span> &gt; <span className="">Update Profile</span>
                        </div>
                    </div>
                    </div>
                    
                    <div className="userupdatebtn1">
                        <div className="userupdatebtn">
                            <div className="userupdate-personal1">
                               <Link to="personal"><button className="userupdate-personal">Personal Details</button></Link>
                            </div>

                            <div className="userupdate-contact1">
                               <Link to="contact"><button className="userupdate-contact">Contact Details</button></Link>
                            </div>

                            <div className="userupdate-next1">
                               <Link to="kin"><button className="userupdate-next">Next of kin Details</button></Link>
                            </div>

                            <div className="userupdate-education1">
                               <Link to="education"><button className="userupdate-education">Education Qualifications</button></Link>
                            </div>

                            <div className="userupdate-guarantor1">
                               <Link to="/guarantor"><button className="userupdate-guarantor">Guarantor Details</button></Link>
                            </div>

                            <div className="userupdate-family1">
                               <Link to="/family"><button className="userupdate-family">Family Details</button></Link>
                            </div>

                            <div className="userupdate-job1">
                               <Link to="/job"><button className="userupdate-job">Job Details</button></Link>
                            </div>

                            <div className="userupdate-financial1">
                               <Link to="/financial"><button className="userupdate-financial">Financial Details</button></Link>
                            </div>

                            <Outlet/>


                        
                        </div> 
                    </div>
                </div>

            </div>
              
    )

}
export default Userupdateprofile;
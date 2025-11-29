import userKris from "../../assets/userKris.png";
import {Link} from "react-router-dom";
import "../Css/Userleaveapp.css";
import {FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faBell,faEnvelope,faBookOpen} from '@fortawesome/free-solid-svg-icons';
import dp1 from "../../assets/dp1.png";
import { useEffect, useState } from 'react';
import axios from "axios";



function Userleaveapp(){
    
    const[users,setUsers] = useState([]);

    useEffect(() => {
        const fetchLeaveData = async (formValues) => {
      try {
        const response = await axios.get("http://localhost:4000/user-leaves ",formValues);
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching user leave data", error);
      }
    };
    fetchLeaveData();

    }, []);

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
                    <div className="userbg11">
                       <div className="userbg1">
                           <div className="falevapp">
                               <FontAwesomeIcon className="fabo" icon={faBookOpen} /><span className="leaveapplication">Leave Application</span>
                           </div>

                           <div className="annual1">
                               <p className="annual">Annual Leave</p>
                               <div className="applybtn">
                                   <Link to="/annualapply"><button className="annualapply">Apply</button></Link>

                               </div>
                           </div>

                           <div className="sick1">
                               <p className="sick">Sick Leave</p>
                               <div className="sapplybtn">
                                   <Link to="/sickapply"><button className="sickapply">Apply</button></Link>
                               </div>
                           </div>

                           <div className="maternity1">
                               <p className="maternity">Maternity Leave</p>
                               <div className="mapplybtn">
                                   <Link to="/maternityapply"><button className="maternityapply">Apply</button></Link>
                               </div>
                           </div>


                           <p className="user-leavehistory">Leave History</p>
                           <div className="user-ebtn"> 
                              <button className="user-exportbtn">Export</button>
                           </div>


                           <table className="main-table">
                              <thead className="header">
                               <tr>
                                  <th>ID</th>
                                  <th>Name(s)</th>
                                  <th>Duration(s)</th>
                                  <th>Start Date</th>
                                  <th>End Date</th>
                                  <th>Type</th>
                                  <th>Reason(s)</th>
                                  <th>Actions</th>
                               </tr>
                              </thead>

                              <tbody className="bodye">
                               {users.map((user, index)=>(
                                <tr key={user.id }>
                                  <td>{user.id}</td>
                                  <td>{user.name}</td>
                                  <td>{user.duration}</td>
                                  <td>{user.startDate}</td>
                                  <td>{user.endDate}</td>
                                  <td>{user.type}</td>
                                  <td>{user.reason}</td>
                                <td>
                                    <select>
                                       <option>Actions</option>
                                       <option value="1">Option 1</option>
                                       <option value="2">Option 2</option>
                                       <option value="3">Option 3</option>
                                    </select>
                                </td>
                                </tr>
                               ))}
                              </tbody> 

                           </table>
                       </div>
                    </div>
                </div>


        </div>
    )

}
export default Userleaveapp;
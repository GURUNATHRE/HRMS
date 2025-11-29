import {Link} from "react-router-dom";
import "../Css/Userdashboard.css";

function Userdashboard(){
    return(
        <div className="user-quick2">
        <div className="user-quick">
            <p className="user-quick1">Quick Actions</p>
            <div className="user-applyforleave1">
               <Link to="/applyforleave"><button className="user-applyforleave">Apply for Leave</button></Link>
            </div>

            <div className="user-update1">
               <Link to="/updateprofile"><button className="user-update">Update Profile</button></Link>
            </div>
        </div>
        </div>
    )
}
export default Userdashboard;

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookOpen } from '@fortawesome/free-solid-svg-icons'
import { Outlet, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import "../Css/Leavemanagement.css";
import arrow from "../../assets/arrow.png";
import arrow1 from "../../assets/arrow1.png";
import leaveimg from "../../assets/leaveimg.png";


function Leavemanagement() {
    return (

        <div>
            <Sidebar />
            <div>
                <div className="">
                    <FontAwesomeIcon className="bkopen" icon={faBookOpen} /><span className="leavemang">Leave Management</span>
                </div>

                <div className="btns4">
                    <Link to="leavesetting"><button className="leavesetting">leave Settings</button></Link>
                    <Link to="leaverecall"><button className="leaverecall">Leave Recall</button></Link>
                    <Link to="leavehistory"><button className="leavehistory">Leave History</button></Link>
                    <Link to="reliefofficers"><button className="reliefofficers">Relief Officers</button></Link>
                </div>


            </div>


            <div>
                <Outlet />
            </div>

        </div>
    )

}
export default Leavemanagement; 
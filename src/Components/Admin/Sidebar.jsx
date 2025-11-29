import Krislogo from "../../assets/Krislogo.png";
import dp1 from "../../assets/dp1.png";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faTableColumns, faBriefcase, faUserGroup, faFile, faUser, faScaleUnbalancedFlip, faBookOpen, faMoneyBillWave, faPowerOff, faBars, faSort, faMagnifyingGlass, faBell, faWrench } from '@fortawesome/free-solid-svg-icons'
import DashboardIcon from '@mui/icons-material/Dashboard'; // This import seems unused in the current code
import "../Css/Sidebar.css";

function Sidebar() {
    return (
        <div>
            <div className="sidebar">
                <div >
                    <img className="krislogo" src={Krislogo} alt="" /><br></br>
                    <div className="boyimg">
                        <img className="dp1" src={dp1} alt="" /><span className="dp1span">KRIS Admin<br /><span className="dp1span1">Admin</span></span>
                    </div>
                </div>
                <p className="features">Features</p>
                <div>
                    <div className="dashboard1">
                        <Link to="/dashboard" className="dashboard"><FontAwesomeIcon icon={faTableColumns} /><span className="dash">Dashboard</span></Link><br></br>
                    </div>
                    <div className="hovermsgs">
                        <Link to="/messages" className="msgs"><FontAwesomeIcon icon={faEnvelope} /><span className="msg1">Messages</span></Link>
                    </div>
                </div>
                <p className="recruitment">Recruitment</p>
                <div>
                    <Link to="/jobs" className="jobs"><FontAwesomeIcon icon={faBriefcase} /><span className="jobs1">Jobs</span></Link><br></br>
                    <Link to="/candidates" className="candidates"><FontAwesomeIcon icon={faUserGroup} /><span className="cand1">Candidates</span></Link><br></br>
                    <Link to="/resumes" className="resumes"><FontAwesomeIcon icon={faFile} /><span className="res1">Resumes</span></Link>
                </div>
                <p className="organization">Organization</p>
                <div>
                    <Link to="/Employeemanagement" className="employeemanagement"><FontAwesomeIcon icon={faUser} /><span className="empmanas">Employee Management</span></Link><br></br>
                    <Link to="/leavemanagement" className="leavemanagement"><FontAwesomeIcon icon={faBookOpen} /><span className="levamanas">Leave Management</span></Link><br></br>
                    <Link to="/performancemanagement" className="performancemanagement"><FontAwesomeIcon icon={faScaleUnbalancedFlip} /><span className="permanas">Performance Management</span></Link>
                </div>
                <p className="kpay">KRIS Pay</p>
                <Link to="/payroll management" className="payrollmanagement"><FontAwesomeIcon icon={faMoneyBillWave} /><span className="paymanas">Payroll Management</span></Link> <br></br>
                <div className="logoutbtn">
                    <button className="lgbtn"><FontAwesomeIcon icon={faPowerOff} /><span className="lgbtn1">Log Out</span></button>
                </div>
            </div>


            <div className="sidebarhalf">
                <div>
                    <FontAwesomeIcon className="bars" icon={faBars} />
                </div>
                <div className="searchbar">
                    <button className="allcan">
                        All Candidates <span><FontAwesomeIcon icon={faSort} /></span>
                    </button><span><input className="search" type="Search" placeholder="Search..." ></input></span><FontAwesomeIcon className="glass" icon={faMagnifyingGlass} />
                </div>
                <div className="icons3">
                    <FontAwesomeIcon className="bell" icon={faBell} />
                    <FontAwesomeIcon className="wrench" icon={faWrench} />
                    <FontAwesomeIcon className="envelope" icon={faEnvelope} />
                </div>

            </div>
        </div>
    )
}
export default Sidebar
import React from 'react';
import "../Css/Aemviewdetails.css";
import Sidebar from './Sidebar';
import { Outlet, Link } from 'react-router-dom';

function Aemviewdetails({ setViewDetails }) {

    return (
        <div>
            <Sidebar />
            <div className="adminemubtn1">
                <div className="adminemubtn">

                    <div className="adminupdate-personal1">
                        <Link to="personal"><button className="adminupdate-personal">Personal Details</button></Link>
                    </div>

                    <div className="adminupdate-contact1">
                        <Link to="contact"><button className="adminupdate-contact">Contact Details</button></Link>
                    </div>

                    <div className="adminupdate-next1">
                        <Link to="kin"><button className="adminupdate-next">Next of kin Details</button></Link>
                    </div>

                    <div className="adminupdate-education1">
                        <Link to="education"><button className="adminupdate-education">Education Qualifications</button></Link>
                    </div>

                    <div className="adminupdate-guarantor1">
                        <Link to="/guarantor"><button className="adminupdate-guarantor">Guarantor Details</button></Link>
                    </div>

                    <div className="adminupdate-family1">
                        <Link to="/family"><button className="adminupdate-family">Family Details</button></Link>
                    </div>

                    <div className="adminupdate-job1">
                        <Link to="/job"><button className="adminupdate-job">Job Details</button></Link>
                    </div>

                    <div className="adminupdate-financial1">
                        <Link to="/financial"><button className="adminupdate-financial">Financial Details</button></Link>
                    </div>

                    <Outlet />
                </div>
            </div>
        </div>
    );
}

export default Aemviewdetails;

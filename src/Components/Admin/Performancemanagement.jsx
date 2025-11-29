import React from 'react'
import Sidebar from './Sidebar';
import "../Css/Performancemanagement.css";
import { Outlet,Link } from 'react-router-dom';

function Performancemanagement() {
  return (
    <div>
    <Sidebar/>
        <div>
            <div className="header-pm1">
                <h1 className="header-pm">Performance Management</h1>
            </div>

            <div className="pmbtns">
                <Link to="targetsetup"><button className="targetsetpm">Target Setup</button></Link>
                <Link to="target"><button className="targetpm">Targets</button></Link>
                <button className="appraisalspm">Appraisals</button>
                <button className="settingpm">Settings</button>
                <button className="reportspm">Reports</button>


            </div>

        </div>
        <div>
            <Outlet/>
        </div>

    
    </div>
  )
}

export default Performancemanagement;
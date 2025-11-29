import React, { useState,useEffect } from 'react';
import "../Css/Targetspm.css";
import axios from 'axios';


function Targetspm() {
  const[users,setUsers] = useState([]);

  useEffect(() => {
        const performanceData = async () => {
      try {
        const response = await axios.get("http://localhost:4000/performance-management");
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching user leave data", error);
      }
    };
    performanceData();

  }, []);

  return (
    <div className="admin-targetspm">
      <div className="admin-targetspm1">
        <h1 className="header-manage1">Manage Targets</h1>
        <div className="exportbtnpm1">
          <button className="exportbtnpm">Export</button>
        </div>
        

        <div>
            <table className="admin-pm-targetstable">
                <thead className="admin-pm-targetheader">
                  <tr>
                    <th className="admin-pm-targetth">Id</th>
                    <th className="admin-pm-targetth">Name(s)</th>
                    <th className="admin-pm-targetth">Title(s)</th>
                    <th className="admin-pm-targetth">KPI Weight</th>
                    <th className="admin-pm-targetth">Start Date</th>
                    <th className="admin-pm-targetth">End Date</th>
                    <th className="admin-pm-targetth">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user)=>(
                    <tr key={user.id}>
                    <td className="admin-pm-targettd">{user.id}</td>
                    <td className="admin-pm-targettd">{user.name}</td>
                    <td className="admin-pm-targettd">{user.title}</td>
                    <td className="admin-pm-targettd">{user.kpiweight}</td>
                    <td className="admin-pm-targettd">{user.startdate}</td>
                    <td className="admin-pm-targettd">{user.enddate}</td>
                    <td className="admin-pm-targettd">
                      <select className="admin-pm-targetsdd">
                          <option value="">Actions</option>
                          <option value="delete">Delete</option>
                          <option value="edit">Edit</option>
                      </select>
                    </td>
                  </tr>
                  ))}
                </tbody>
            </table>
        </div>

      </div>
    </div>
  );
}

export default Targetspm;
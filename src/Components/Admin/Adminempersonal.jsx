import React, { useState } from 'react';
import "../Css/Adminempersonal.css";
import uprofile from "../../assets/uprofile.png";
import Adminedit from './Adminedit'; 

function Adminempersonal() {
  const [isEditing, setIsEditing] = useState(false);
  const user = JSON.parse(sessionStorage.getItem("selectedUser"));

  if (!user) return <p>No user selected</p>;

  return (
    <div className="admin-empersonal1">
      {isEditing ? (
        <Adminedit user={user} onCancel={() => setIsEditing(false)} />
      ) : (
        <div className="admin-empersonal">
          <div className="admin-empprofile1">
            <img className="admin-empprofile" src={uprofile} alt="Profile" />
          </div>

          <div className="admin-empeditbtn1">
            <button className="admin-empeditbtn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
          </div>

          <p className="admin-empid">ID:</p>
          <h2 className="admin-empid1">{user.id || "N/A"}</h2>

          <p className="admin-empdate">Start Date</p>
          <h2 className="admin-empdate1">{user.startdate || "N/A"}</h2>

          <p className="admin-empname">Employee Name</p>
          <h2 className="admin-empname1">{user.FirstName || "N/A"}</h2>

          <p className="admin-empdept">Department</p>
          <h2 className="admin-empdept1">{user.department || "N/A"}</h2>

          <p className="admin-empgender">Gender</p>
          <h2 className="admin-empgender1">{user.gender || "N/A"}</h2>

          <p className="admin-empjob">Job Title</p>
          <h2 className="admin-empjob1">{user.jobtitle || "N/A"}</h2>

          <p className="admin-empcategory">Job Category</p>
          <h2 className="admin-empcategory1">{user.category || "N/A"}</h2>
        </div>
      )}
    </div>
  );
}

export default Adminempersonal;

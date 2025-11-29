import React, { useState, useEffect } from 'react';
import "../Css/Employeemanagement.css";
import Sidebar from './Sidebar';
import axios from 'axios';
import Aemviewdetails from './Aemviewdetails';
import { Link } from 'react-router-dom';

function Employeemanagement() {
    const [users, setUsers] = useState([]);
    const [viewDetails, setViewDetails] = useState(false);
    const [editDetails,seteditdetails] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get("http://localhost:4000/user-registration-details");
                setUsers(response.data);
            } catch (error) {
                console.error("Fetch error:", error);
            }
        };
        fetchData();
    }, []);

    const handleViewClick = (user) => {
        sessionStorage.setItem('selectedUser', JSON.stringify(user));
        setViewDetails(true);
    };
    const handleeditClick = (user)=>{
        sessionStorage.setItem('selectedUser',JSON.stringify(user));
        seteditdetails(true);
    }

    return (
        <div>
            <Sidebar />
            <div className="admin-performancemanagement1">
                <div className="admin-performancemanagement">
                    <h1 className="empmanagementh1">Employee Management</h1>
                    <div className="emexportbtn1">
                        <button className="emexportbtn">Export</button>
                    </div>

                    <table className="admin-emtable">
                        <thead>
                            <tr>
                                <th className="admin-emheader">ID</th>
                                <th className="admin-emheader">Name(s)</th>
                                <th className="admin-emheader">Dept</th>
                                <th className="admin-emheader">Job Title</th>
                                <th className="admin-emheader">Start Date</th>
                                <th className="admin-emheader">Category</th>
                                <th className="admin-emheader">Gender</th>
                                <th className="admin-emheader">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td className="admin-emdata">{user.id}</td>
                                    <td className="admin-emdata">{user.employeename}</td>
                                    <td className="admin-emdata">{user.department}</td>
                                    <td className="admin-emdata">{user.jobtitle}</td>
                                    <td className="admin-emdata">{user.startdate}</td>
                                    <td className="admin-emdata">{user.category}</td>
                                    <td className="admin-emdata">{user.gender}</td>
                                    <td className="admin-emdata">
                                        <Link to="/view/personal">
                                            <button onClick={() => handleViewClick(user)}>View</button>
                                        </Link >
                                        <Link to="/view/edit">
                                            <button onClick={()=>handleeditClick(user)}>Edit</button>
                                        </Link>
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

export default Employeemanagement;

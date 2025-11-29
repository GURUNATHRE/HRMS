import axios from "axios";
import { useState, useEffect } from "react";
import "../Css/leavehistory.css";

function Leavehistory() {
  const [leaveHistorys, setLeaveHistorys] = useState([]);
  useEffect(() => {
    getAllLeaveHistorys();
  }, []);

  const getAllLeaveHistorys = async (formValues) => {
    try {
      const response = await axios.get("http://localhost:4000/user-leaves ",formValues);
      setLeaveHistorys(response.data);
    } catch (error) {}
  };

  return (
    <div className="admin-leavehistory1">
      <div className="admin-leavehistory">
        <div>
          <h3 className="admin-lh">Leave History</h3>
          <div className="admin-lh12">
            <button className="admin-lh1">Export</button>
          </div>
        </div>

        <table className="admin-lhtable">
          <thead className="admin-lhtable1">
            <tr>
              <th className="admin-lhtheader">ID</th>
              <th className="admin-lhtheader">Name(s)</th>
              <th className="admin-lhtheader">Duration(s)</th>
              <th className="admin-lhtheader">Start Date</th>
              <th className="admin-lhtheader">End Date</th>
              <th className="admin-lhtheader">Type</th>
              <th className="admin-lhtheader">Reason(s)</th>
              <th className="admin-lhtheader">Actions</th>
            </tr>
          </thead>
          <tbody>
              {leaveHistorys.map((leaveHistory,index)=>(
              <tr key={leaveHistory.id}>
              <td className="admin-lhtdata">{leaveHistory.id}</td>
              <td className="admin-lhtdata">{leaveHistory.name}</td>
              <td className="admin-lhtdata">{leaveHistory.duration}</td>
              <td className="admin-lhtdata">{leaveHistory.startDate}</td>
              <td className="admin-lhtdata">{leaveHistory.endDate}</td>
              <td className="admin-lhtdata">{leaveHistory.type}</td>
              <td className="admin-lhtdata">{leaveHistory.reason}</td>
              <td className="admin-lhtdata">
                <select className="admin-lh3btn">
                  <option value="">Actions</option>
                  <option value="Approve">Approve</option>
                  <option value="Decline">Decline</option>
                  <option value="View Details">View Details</option>
                  <option value="Extension">Extension</option>
                </select>
              </td>
            </tr>
              ))}
            
          </tbody>
        </table>


      </div>
    </div>
  );
}

export default Leavehistory;

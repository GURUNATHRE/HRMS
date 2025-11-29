import Recallbtn from "./Recallbtn";
import "../Css/Leaverecall.css";
import { useEffect, useState } from "react";
import axios from "axios";

function Leaverecall() {
  const [users, setUsers] = useState([]);
  const [isAddUserVisible, setIsAddUserVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchLeaveData = async () => {
      try {
        const response = await axios.get("http://localhost:4000/user-leaves");
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching user leave data", error);
      }
    };

    fetchLeaveData();
  }, []);

  const handleRecallSuccess = (recalledUserId) => {
    // Remove recalled user from the list
    setUsers((prevUsers) => prevUsers.filter((u) => u.id !== recalledUserId));
    setIsAddUserVisible(false);
  };

  return (
    <div className="admin-leaverecall">
      <div className="admin-leaverecall1">
        <h3 className="admin-lrongoing">Ongoing Leave Applications</h3>
        <div>
          <table className="admin-lrtable">
            <thead className="admin-lrheader">
              <tr>
                <th className="admin-lrtheader">ID</th>
                <th className="admin-lrtheader">Name(s)</th>
                <th className="admin-lrtheader">Duration(s)</th>
                <th className="admin-lrtheader">Start Date</th>
                <th className="admin-lrtheader">End Date</th>
                <th className="admin-lrtheader">Type</th>
                <th className="admin-lrtheader">Reason(s)</th>
                <th className="admin-lrtheader">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="admin-lrtdata">{user.id}</td>
                  <td className="admin-lrtdata">{user.name}</td>
                  <td className="admin-lrtdata">{user.duration}</td>
                  <td className="admin-lrtdata">{user.startDate}</td>
                  <td className="admin-lrtdata">{user.endDate}</td>
                  <td className="admin-lrtdata">{user.type}</td>
                  <td className="admin-lrtdata">{user.reason}</td>
                  <td className="admin-lrtdata">
                    <button
                      className="admin-lrrecallbtn"
                      onClick={() => {
                        setSelectedUser(user);
                        setIsAddUserVisible(true);
                      }}
                    >
                      Recall
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isAddUserVisible && selectedUser && (
        <Recallbtn
          user={selectedUser}
          setIsAddUserVisible={setIsAddUserVisible}
          onRecallSuccess={handleRecallSuccess}
        />
      )}
    </div>
  );
}

export default Leaverecall;

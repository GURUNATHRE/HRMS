// import "../Css/Uupdatepersonal.css";
// import uprofile from "../../assets/uprofile.png";
// import { useEffect, useState } from "react";
// import Uupdatepeditprofile from "./Uupdatepeditprofile";
// import axios from "axios";


// function Uupdatepersonal() {
//     const [isEditProfile, setIsEditProfile] = useState(false);
//     const [userData, setUserData] = useState(null);

//     const fetchUserData = async () => {
//         try {
//             const response = await axios.get("http://localhost:3000/user-registration-details");
//             setUserData(response.data[0]);
//         } catch (error) {
//             console.error("Fetch error:", error);
//         }
//     };
//     useEffect(() => {
//         fetchUserData();
//     }, []);

//     if (!userData) return <p>Loading...</p>;

//     return (
//         <div className="user-pd1">
//             <div className="user-pd">
//                 <div className="user-updateempprofile1">
//                     <img className="user-updateempprofile" src={uprofile} alt="User" />
//                 </div>
//                 <div className="user-uprofilebtn1">
//                     <button className="user-uprofilebtn" onClick={() => setIsEditProfile(true)}>Edit</button>
//                 </div>

//                 <p className="user-pid">ID:</p>
//                 <h2 className="user-pid1">{userData.id}</h2>

//                 <p className="user-pdate">Start Date</p>
//                 <h2 className="user-pdate1">{userData.startdate}</h2>

//                 <p className="user-pempn">Employee Name</p>
//                 <h2 className="user-pempn1">{userData.employeename}</h2>

//                 <p className="user-pdept">Department</p>
//                 <h2 className="user-pdept1">{userData.department}</h2>

//                 <p className="user-pgender">Gender</p>
//                 <h2 className="user-pgender1">{userData.gender}</h2>

//                 <p className="user-pjob">Job Title</p>
//                 <h2 className="user-pjob1">{userData.jobtitle}</h2>

//                 <p className="user-pjcategory">Job Category</p>
//                 <h2 className="user-pjcategory1">{userData.category}</h2>
//             </div>

//             {isEditProfile && (<Uupdatepeditprofile userData={userData}setIsEditProfile={setIsEditProfile} refreshUserData={fetchUserData}/>)}
//         </div>
//     );
// }

// export default Uupdatepersonal;

// import "../Css/Uupdatepersonal.css";
// import uprofile from "../../assets/uprofile.png";
// import { useEffect, useState } from "react";
// import Uupdatepeditprofile from "./Uupdatepeditprofile";
// import axios from "axios";

// function Uupdatepersonal(){
//     const[isEditProfile,setIsEditProfile] = useState(false);
//     const[isEditUser,setIsEditUser]=useState([]);
//     const[selectedEditUser,setSelectedEditUser]=useState({});

//    useEffect(() => {
//     const editData = async () => {
//         try {
//             const response = await axios.get("http://localhost:3000/user-registration-details");
//             setIsEditUser(response.data);
//         } catch (error) {
//             console.error("Fetch error:", error);
//         }
//     };
//     editData();
// }, []);

//     return(
//         <div className="user-pd1">
//             <div className="user-pd">
//                 <div className="user-updateempprofile1">
//                     <img className="user-updateempprofile" src={uprofile} alt=""/>
//                 </div>
//                 <div className="user-uprofilebtn1">
//                     <button className="user-uprofilebtn" onClick={()=>{setIsEditProfile(true);setSelectedEditUser=(isEditUser)}}>Edit</button>
//                 </div>  

//                 <p className="user-pid">ID:</p>
//                 <h2 className="user-pid1">{isEditUser.id}</h2>

//                 <p className="user-pdate">Start Date</p>
//                 <h2 className="user-pdate1">{isEditUser.startdate}</h2>

//                 <p className="user-pempn">Employee Name</p>
//                 <h2 className="user-pempn1">{isEditUser.employeename}</h2>

//                 <p className="user-pdept">Department</p>
//                 <h2 className="user-pdept1">{isEditUser.department}</h2>

//                 <p className="user-pgender">Gender</p>
//                 <h2 className="user-pgender1">{isEditUser.gender}</h2>

//                 <p className="user-pjob">Job Title</p>
//                 <h2 className="user-pjob1">{isEditUser.jobtitle}</h2>
                
//                 <p className="user-pjcategory">Job Category</p>
//                 <h2 className="user-pjcategory1">{isEditUser.category}</h2>
                
//             </div>
//             {isEditProfile && <Uupdatepeditprofile setIsEditProfile={setIsEditProfile}  setIsEditUser={setIsEditUser} isEditUser={selectedEditUser}/>}
//         </div>
//     );  

// }
// export default Uupdatepersonal;

//setSelectedEditUser={isEditUser}


import '../Css/Uupdatepersonal.css'
import uprofile from "../../assets/uprofile.png";
import { useEffect, useState } from "react";
import Uupdatepeditprofile from "./Uupdatepeditprofile";
import axios from "axios";

function Uupdatepersonal() {
    const [isEditProfile, setIsEditProfile] = useState(false);
    // const [userData, setUserData] = useState([]);
    const [selectedEditUser, setSelectedEditUser] = useState(null);
     const loggedInEmail = sessionStorage.getItem("loggedInEmail");

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await axios.get("http://localhost:4000/user-registration-details");
                const allUsers = response.data;

                const matchedUser = allUsers.find(user => user.email === loggedInEmail);

                if (matchedUser) {
                    setSelectedEditUser(matchedUser);
                    console.log("Matched User:", matchedUser);
                } else {
                    console.warn("No matching user found for email:", loggedInEmail);
                }
            } catch (error) {
                console.error("Error fetching user data:", error);
            }
        };
        fetchUserData();
    }, [loggedInEmail]);

    return (
        <div className="user-pd1">
            <div className="user-pd">
                <div className="user-updateempprofile1">
                    <img className="user-updateempprofile" src={uprofile} alt="" />
                </div>
                <div className="user-uprofilebtn1">
                    <button
                        className="user-uprofilebtn"
                        onClick={() => setIsEditProfile(true)}
                    >
                        Edit
                    </button>
                </div>

                {selectedEditUser && (
                    <>
                        <p className="user-pid">ID:</p>
                        <h2 className="user-pid1">{selectedEditUser.id}</h2>

                        <p className="user-pdate">Start Date</p>
                        <h2 className="user-pdate1">{selectedEditUser.startdate}</h2>

                        <p className="user-pempn">Employee Name</p>
                        <h2 className="user-pempn1">{selectedEditUser.FirstName}</h2>

                        <p className="user-pdept">Department</p>
                        <h2 className="user-pdept1">{selectedEditUser.department}</h2>

                        <p className="user-pgender">Gender</p>
                        <h2 className="user-pgender1">{selectedEditUser.gender}</h2>

                        <p className="user-pjob">Job Title</p>
                        <h2 className="user-pjob1">{selectedEditUser.jobtitle}</h2>

                        <p className="user-pjcategory">Job Category</p>
                        <h2 className="user-pjcategory1">{selectedEditUser.category}</h2>
                    </>
                )}
            </div>

            {/* ✅ Only render when data is ready */}
            {isEditProfile && selectedEditUser && (
                <Uupdatepeditprofile
                    setIsEditProfile={setIsEditProfile}
                    isEditUser={selectedEditUser}
                    setIsEditUser={setSelectedEditUser}
                />
            )}
        </div>
    );
}

export default Uupdatepersonal;
import Login from "./Components/Admin/Login";
import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Components/Admin/Dashboard";
import Leavemanagement from "./Components/Admin/Leavemanagement";
import Leavesettings from "./Components/Admin/Leavesettings";
import Leavehistory from "./Components/Admin/Leavehistory";
import Leaverecall from "./Components/Admin/Leaverecall";
import Reliefofficers from "./Components/Admin/Reliefofficers";
import Userregister from "./Components/User/Userregister";
import Home from "./Components/Start/Home";
import Userlogin from "./Components/User/Userlogin";
import Userdashboard from "./Components/User/Userdashboard";
import Userleaveapp from "./Components/User/Userleaveapp";
import Annualleave from "./Components/User/Annualleave";
import Sickleave from "./Components/User/Sickleave";
import Maternityleave from "./Components/User/Maternityleave";
import Userupdateprofile from "./Components/User/Userupdateprofile";
import Uupdatepersonal from "./Components/User/Uupdatepersonal";
import Uupdatecontact from "./Components/User/Uupdatecontact";
import Uupdatekin from "./Components/User/Uupdatekin";
import Uupdateeducation from "./Components/User/Uupdateeducation";
import Uupdateeducationget from "./Components/User/Uupdateeducationget";
import Performancemanagement from "./Components/Admin/Performancemanagement";
import Targetsetuppm from "./Components/Admin/Targetsetuppm";
import Targetspm from "./Components/Admin/Targetspm";
import Employeemanagement from "./Components/Admin/Employeemanagement";
import Adminemkin from "./Components/Admin/Adminemkin"
import Adminempersonal from "./Components/Admin/Adminempersonal"
import Adminemeducation from "./Components/Admin/Adminemeducation"
import Adminemcontact from "./Components/Admin/Adminemcontact"
import Aemviewdetails from "./Components/Admin/Aemviewdetails"
function App() {

  return (
    <div>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Admin" element={<Login />} />
          <Route path="/User" element={<Userregister />} />
          <Route path="/Userlogin" element={<Userlogin />} />
          <Route path="/Userdashboard" element={<Userdashboard />} />
          <Route path="/applyforleave" element={<Userleaveapp />} />
          <Route path="/annualapply" element={<Annualleave />} />
          <Route path="/sickapply" element={<Sickleave />} />
          <Route path="/maternityapply" element={< Maternityleave />} />
          <Route path="/updateprofile" element={<Userupdateprofile />}>
            <Route path="personal" element={<Uupdatepersonal />} />
            <Route path="contact" element={<Uupdatecontact />} />
            <Route path="kin" element={<Uupdatekin />} />
            <Route path="education" element={<Uupdateeducation />} />
          </Route>
          <Route path="/academicdetails" element={<Uupdateeducationget />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leavemanagement" element={<Leavemanagement />}>
            <Route path="leavesetting" element={<Leavesettings />} />
            <Route path="leavehistory" element={<Leavehistory />} />
            <Route path="leaverecall" element={<Leaverecall />} />
            <Route path="reliefofficers" element={<Reliefofficers />} />
          </Route>
          <Route path="/performancemanagement" element={<Performancemanagement />}>
            <Route path="targetsetup" element={<Targetsetuppm />} />
            <Route path="target" element={<Targetspm />} />
          </Route>
          <Route path="/employeemanagement" element={<Employeemanagement />} />
          <Route path="/view" element={<Aemviewdetails />}>
            <Route path="personal" element={<Adminempersonal />} />
            <Route path="contact" element={<Adminemcontact />} />
            <Route path="kin" element={<Adminemkin />} />
            <Route path="education" element={<Adminemeducation />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App

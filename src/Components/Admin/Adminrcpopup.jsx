import "../Css/Userpopup.css";
import Likekaro from "../../assets/Likekaro.png";

function Adminrcpopup(props){
    const {setInitiatePopUpVisible,user} = props;
    console.log(user);
    return(
    <div className="popup-overlay">
      <div className="popup-content">
        <img className="likekaro" src={Likekaro}/>
        <h2>Great Job!</h2> 
        <h2><span>{user.name}</span> has been sent a </h2>
        <h2>leave recall email.</h2>
        <button className="popup-close" onClick={() =>{ setInitiatePopUpVisible(false)}}>Close</button>
      </div>
    </div>
    )

}
export default Adminrcpopup;
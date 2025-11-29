import "../Css/Userpopup.css";
import Likekaro from "../../assets/Likekaro.png";

function Userapopup(props){
    const {setIsPopUpVisible} = props;
    
    return(
    <div className="popup-overlay">
      <div className="popup-content">
        <img className="likekaro" src={Likekaro}/>
        <h2>Great Job!</h2> 
        <h2>Your leave application would</h2>
        <h2>be reviewed by the admin.</h2>
        <button className="popup-close" onClick={() =>{ setIsPopUpVisible(false)}}>Close</button>
      </div>
    </div>
    )

}
export default Userapopup;
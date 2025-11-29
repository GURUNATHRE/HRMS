import "../Css/Userpopup1.css";
import Likekaro from "../../assets/Likekaro.png";

function Userapopup1(props){
        const {setIsPopUpVisible1} = props;
            return(
            <div className="popup-overlay">
              <div className="popup-content">
                <img className="likekaro" src={Likekaro}/>
                <h2>Great Job!</h2> 
                <h2>Your leave application would</h2>
                <h2>be reviewed by the admin.</h2>
                <button className="popup-close" onClick={() => setIsPopUpVisible1(false)}>Close</button>
              </div>
            </div>
    )
}
export default Userapopup1;
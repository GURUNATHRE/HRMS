import { Link } from "react-router-dom";
import "../Css/Home.css";

function Home(){
    return(
        <div className="krisstart">
                <p className="krisstart1">Welcome To <span className="orange">KRIS</span> Application</p>
            <div className="Admin1">
                <Link to="/Admin"><button className="Admin">Admin</button></Link>
            </div>

            <div className="User1">
                <Link to="/User"><button className="User">User</button></Link>
            </div>
        </div>
    )

}
export default Home;
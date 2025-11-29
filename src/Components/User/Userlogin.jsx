import axios from "axios";
import userKris from "../../assets/userKris.png";
import { useForm } from "react-hook-form";
import "../Css/Userlogin.css";
import { useNavigate } from "react-router-dom";

function Userlogin() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();

  const navigateToLeave = async (formData) => {
    try {
      const response = await axios.get("http://localhost:4000/user-registration-details");
      const users = response.data;

      // Find matching user
      const validUser = users.find(
        (user) => user.email === formData.email && user.password === formData.password
      );

      if (validUser) {
        sessionStorage.setItem("loggedInEmail", validUser.email);

        // Optionally store rememberMe
        if (formData.rememberMe) {
          localStorage.setItem("rememberMe", "true");
        } else {
          localStorage.removeItem("rememberMe");
        }

        navigate("/Userdashboard");
      } else {
        alert("Invalid email or password");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to login, please try again");
    }
  };

  return (
    <div className="user-login">
      <div>
        <img className="userkrislogo" src={userKris} alt="KRIS Logo" />
        <h1 className="login">Login</h1>
        <p className="logtour">Login to your account.</p>

        <form onSubmit={handleSubmit(navigateToLeave)}>
          <div className="useremailaddress">
            <div>
              <label className="useremail" htmlFor="email">E-mail Address</label><br />
              <div className="userinputemail1">
                <input
                  className="userinputemail"
                  type="email"
                  autoComplete="username"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "Incorrect email format",
                    },
                  })}
                />
                <p>{errors.email?.message}</p>
              </div>
            </div>

            <div>
              <label className="userpassword" htmlFor="password">Password</label><br />
              <div className="userinputpass1">
                <input
                  className="userinputpass"
                  type="password"
                  autoComplete="current-password"
                  {...register("password", {
                    required: "Password is required",
                    pattern: {
                      value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/,
                      message: "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
                    },
                  })}
                />
                <p>{errors.password?.message}</p>
              </div>
            </div>

            <div className="remember1">
              <input className="mecb" type="checkbox" {...register("rememberMe")} />
              <span className="remember">Remember me</span>
            </div>

            <div className="resetpass">
              <p className="reset">Reset Password?</p>
            </div>

            <div className="inbtn1">
              <button className="inbtn" type="submit">Sign In</button>
            </div>

            <div className="dontanacc">
              <p className="donthave">
                Don’t have an account yet? <span className="join">Join KRIS today.</span>
              </p>
            </div>
          </div>
        </form>
      </div>

      <div className="container">
        <div className="resimg">
          <div className="resimg1">
            <h1 className="all">
              Manage all <span className="hroperation">HR Operations</span> from
            </h1>
            <h1 className="thecomfort">the comfort of your home.</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Userlogin;

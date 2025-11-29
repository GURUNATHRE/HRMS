import Krislogo from "../../assets/Krislogo.png";
import { useForm } from "react-hook-form";
import "../Css/Userregister.css";
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios'
function Userregister() {
    const { register, handleSubmit, formState: { errors }, watch } = useForm();
    
    const navigate = useNavigate();
    const navigateToUserLogin = async (formValues) => {
      try{
      const response = await axios.post("http://localhost:4000/user-registration-details", formValues);
      console.log(response.data);
      navigate("/Userlogin");
    }
      catch(error){}

    };

  return (
    <div className="user-bgimg">
      <div className="user-bgc">
        <img className="user-krislogo" src={Krislogo} alt="" />

        <h3 className="hrmanage">HR Management Platform</h3>
        <div className="line">
           <hr className="underline"></hr>
        </div>

      <div>
        <p className="allemp">Manage all employees, payrolls, and other human</p><br/>
        <p className="resource">resource operations.</p>
      </div>

      <div className="learn">
        <p className="learn-more">Learn More</p>
      </div>

      <div className="our">
        <p className="our-features">Our Features</p>
      </div>
      </div>


      <div className="user1">
      <div className="userhalf">
        <h1 className="welcome">Welcome to KRIS</h1>
        <p className="regyr">Register your account</p>

        <form onSubmit={handleSubmit(navigateToUserLogin)}>
          <label className="FirstName" htmlFor="FirstName">FirstName</label><br/>
          <div className="inputfirst1">
          <input className="inputfirst" type="text" FirstName="First Name"
            {...register("FirstName")}
          />
          </div>

          <div className="last">
          <label className="LastName"  htmlFor="LastName">LastName</label><br/>
          <div className="inputlast1">
          <input className="inputlast" type="text" Last Name="LastName" {...register("LastName")}
           /><br/>
           </div>
          </div>

          <div className="email">
          <label className="E-mailAddress" htmlFor="E-mailAddress">E-mailAddress</label><br/>
          <div className="inputemail1">
          <input className="inputE-mail" type="email" e-mail address="E-mailAddress"
            {...register("email",{
              required:{value:true,message:"Email is required"},
              pattern:{value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Incorrect email format", },
            })}
          ></input>
          <p>{errors.email?.message}</p>
          </div>
          </div>

          {/* <label htmlFor="email">Email Address</label>
            <div className="inputemail1">
              <input
                id="email"
                className="inputE-mail"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Incorrect email format",
                  },
                })}
              />
              <p>{errors.email?.message}</p>
            </div> */}

          <div className="phone">
          <label className="PhoneNumber" htmlFor="PhoneNumber">PhoneNumber</label><br/> 
          <div className="inputnumber1">
          <input className="inputnumber" type="text" PhoneNumber="PhoneNumber"
            {...register("PhoneNumber", {
              required: { value: true, message: "Phone number is required" },
              pattern: {value: /^[6-9]\d{9}$/,
                message: "Enter a valid Indian phone number", },
            })}
           ></input>
          <p>{errors.phone?.message}</p>
          </div>
          </div>

          <label className="password" htmlFor="password">Password</label><br/>
          <div className="inputpassword1">
            <input className="inputpassword" type="password" password="password"
                {...register("password",{
                    required:{value:true,message:"password is required"},
                    pattern: { value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, message: "Incorrect password"}
                })}>
            </input>
            <p>{errors.password?.message}</p>
            </div>
             
            <div className="confirm">
            <label className="ConfirmPassword" htmlFor="Confirm Password">ConfirmPassword</label><br/>
            <div className="inputconfirm1">
            <input className="inputconfirm" type="password" Confirm Password="Confirm Password"
                {...register("Confirm Password",{
                    required:{value:true,message:"Confirm Password is required"},
                    pattern: { value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, message: "Incorrect Confirm Password"}
                })}>
            </input>
            <p>{errors.ConfirmPassword?.message}</p>
            </div>
            </div>
            
           <div className="inputcb">
           <input className="iwantto"  type="checkbox" />
           <div className="yes1">
           <span className="yes">Yes, I want to receive KRIS newsletters</span><br/>
           </div>
           </div>

           <div className="inputcb1">
           <input className="iagree" type="checkbox" />
           <div className="ig1">
           <span className="ig">I agree to all the <span className="terms"> Terms, Privacy Policy</span></span>
           </div>
           </div>

           <div className="createbtn">
              <button className="createamount">Create Account</button>
           </div>

           <a href="/Userlogin" className="already" > Already have an account?<span className="log">Log In</span></a>

        </form>
      </div>
      </div>


      
    </div>
  ); 
}
export default Userregister;

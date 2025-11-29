import React from "react";
import { useForm } from 'react-hook-form';
import Krislogo from "../../assets/Krislogo.png";
import "../Css/Login.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();

    const navigateToSuccessPage = async (data) => {
        try {
            const response = await axios.get("http://localhost:4000/admins");
            const admins = response.data;
            const admin = admins.find(admin => admin.email === data.email);
            if (!admin) {
                alert("Email not found");
                return;
            }
            if (admin.password !== data.password) {
                alert("Incorrect password");
                return;
            }
            if (admin.status !== "Active") {
                alert("Your account is not active");
                return;
            }
            navigate("/dashboard"); 
            
        } catch (error) {
            console.error("Login error:", error);
            alert("An error occurred during login");
        }
    };

    return (
        <div className="bgimg">
            <div className="img1">
                <img className="bgimg2" src={Krislogo} alt="" />

                <form onSubmit={handleSubmit(navigateToSuccessPage)}>
                    <h2 className="loginh">Login</h2>
                    <p className="logintoacc">Login to your account.</p>
                    
                    <div className="admin-email3">
                        <label className="admin-email" htmlFor="email">E-mail Address</label><br />
                        <div className="admin-email2">
                            <input 
                                className="admin-emial1" 
                                type="email" 
                                id="email"
                                {...register("email", {
                                    required: { value: true, message: "Email is required" },
                                    pattern: { 
                                        value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 
                                        message: "Incorrect email format" 
                                    }
                                })}
                            />
                        </div>
                        {errors.email && <p className="error-message">{errors.email.message}</p>}
                    </div>

                    <div className="admin-password3">
                        <label className="admin-password" htmlFor="password">Password</label>
                        <div className="admin-password2">
                            <input 
                                className="admin-password1" 
                                type="password" 
                                id="password"
                                {...register("password", {
                                    required: { value: true, message: "Password is required" },
                                    minLength: { 
                                        value: 8, 
                                        message: "Password must be at least 8 characters" 
                                    }
                                })}
                            />
                        </div>
                        {errors.password && <p className="error-message">{errors.password.message}</p>}
                    </div>

                    <div className="remember-container">
                        <input className="admin-remember2" type="checkbox" id="remember" />
                        <label className="admin-remember" htmlFor="remember">Remember me</label>
                    </div>

                    <div className="admin-reset1">
                        <p className="admin-reset">Reset Password?</p>
                    </div>

                    <div className="admin-sign1">
                        <button type="submit" className="admin-sign">Sign In</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Login;
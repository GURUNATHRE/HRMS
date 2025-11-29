import "../Css/Uupdateeducation.css";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useState, useEffect } from "react";

function Uupdateeducation() {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const [showForm, setShowForm] = useState(true);
    const [educationData, setEducationData] = useState([]);
    const loggedInEmail = sessionStorage.getItem("loggedInEmail");

    const onSubmit = async (formValues) => {
        if (!loggedInEmail) {
            alert("User not logged in");
            return;
        }

        try {
            const fullData = {
                ...formValues,
                email: loggedInEmail,
            };

            await axios.post("http://localhost:4000/education-details", fullData);
            reset();
            setShowForm(false);
            fetchEducationDetails();
        } catch (error) {
            console.error("Submission failed:", error);
        }
    };

    const fetchEducationDetails = async () => {
        try {
            const response = await axios.get("http://localhost:4000/education-details");
            const userData = response.data.filter(item => item.email === loggedInEmail);
            setEducationData(userData);
        } catch (error) {
            console.error("Fetching education details failed:", error);
        }
    };

    useEffect(() => {
        if (!loggedInEmail) {
            alert("No logged-in user found.");
            return;
        }
        fetchEducationDetails();
    }, [loggedInEmail]);

    return (
        <div className="user-education1">
            <div className="user-education">
                <h3 className="user-academic">Academic Records / Academic Details</h3>

                {showForm ? (
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="user-educationuname3">
                            <label htmlFor="universityname">Name of Institution</label><br />
                            <input
                                className="user-educationuname1"
                                type="text"
                                {...register("universityname", { required: "Institution name is required" })}
                            />
                            {errors.universityname && <p className="error-message">{errors.universityname.message}</p>}
                        </div>

                        <div className="user-educationcoursename3">
                            <label htmlFor="coursename">Course</label><br />
                            <select
                                className="user-educationcoursename1"
                                {...register("coursename", { required: "Please select a course" })}
                            >
                                <option value="">-- Select --</option>
                                <option value="cse">CSE</option>
                                <option value="ece">ECE</option>
                                <option value="it">IT</option>
                                <option value="mech">MECH</option>
                                <option value="eee">EEE</option>
                            </select>
                            {errors.coursename && <p className="error-message">{errors.coursename.message}</p>}
                        </div>

                        <div className="user-educationlocation3">
                            <label htmlFor="location">Location</label><br />
                            <select
                                className="user-educationlocation1"
                                {...register("location", { required: "Please select a location" })}
                            >
                                <option value="">-- Select --</option>
                                <option value="hyderabad">HYDERABAD</option>
                                <option value="vizag">VIZAG</option>
                                <option value="pune">PUNE</option>
                                <option value="bangalore">BANGALORE</option>
                                <option value="chennai">CHENNAI</option>
                            </select>
                            {errors.location && <p className="error-message">{errors.location.message}</p>}
                        </div>

                        <div className="user-educationsd3">
                            <label htmlFor="startdate">Start Date</label><br />
                            <input
                                className="user-educationsd1"
                                type="date"
                                {...register("startdate", { required: "Start date is required" })}
                            />
                            {errors.startdate && <p className="error-message">{errors.startdate.message}</p>}
                        </div>

                        <div className="user-educationed3">
                            <label htmlFor="enddate">End Date</label><br />
                            <input
                                className="user-educationed1"
                                type="date"
                                {...register("enddate", { required: "End date is required" })}
                            />
                            {errors.enddate && <p className="error-message">{errors.enddate.message}</p>}
                        </div>

                        <div className="user-educationupdatebtn1">
                            <button className="user-educationupdatebtn" type="submit">Add Education</button>
                        </div>
                    </form>
                ) : (
                    <div>
                        <h4>Saved Academic Details</h4>
                        {educationData.length > 0 ? (
                            educationData.map((item, index) => (
                                <div key={index} className="academic-card">
                                    <h5>{item.universityname}</h5>
                                    <p>{item.coursename}, {item.location}</p>
                                    <p>{item.startdate} - {item.enddate}</p>
                                </div>
                            ))
                        ) : (
                            <p>No academic details found.</p>
                        )}
                        <button onClick={() => setShowForm(true)}>Add New</button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Uupdateeducation;

import React, { useEffect } from 'react';
import { useForm } from "react-hook-form";
import "../Css/Uupdatepeditprofile.css";
import axios from 'axios';

function Uupdatepeditprofile({ setIsEditProfile, isEditUser, setIsEditUser }) {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm();

    useEffect(() => {
        if (isEditUser) {
            reset(isEditUser);
        }
    }, [isEditUser, reset]);

    const onSubmit = async (formValues) => {
        try {
            await axios.patch(`http://localhost:4000/user-registration-details/${isEditUser.id}`, formValues);
            setIsEditUser(formValues); // Update local state
            setIsEditProfile(false);   // Close the modal
        } catch (error) {
            console.error("Update error:", error);
        }
    };

    return (
        <div className="user-uprofileedit1">
            <div className="user-uprofileedit">
                <h1 className="user-uprofileedit2">Edit User Details</h1>
                <form onSubmit={handleSubmit(onSubmit)}> 
                    <label>ID</label>
                    <input {...register("id")}/>

                    <label>Employee Name</label>
                    <input {...register("employeename")} />

                    <label>Department</label>
                    <select {...register("department")}>
                        <option value="">--Select--</option>
                        <option value="it">IT</option>
                        <option value="non-it">Non-IT</option>
                        <option value="designer">Designer</option>
                    </select>

                    <label>Start Date</label>
                    <input type="date" {...register("startdate")} />

                    <label>Job Title</label>
                    <select {...register("jobtitle")}>
                        <option value="">-- Select --</option>
                        <option value="uiux designer">UI/UX Designer</option>
                        <option value="full stack developer">Full Stack Developer</option>
                        <option value="java">Java</option>
                        <option value="python">Python</option>
                    </select>

                    <label>Job Category</label>
                    <select {...register("category")}>
                        <option value="">-- Select --</option>
                        <option value="full-time employee">Full-Time Employee</option>
                        <option value="part-time employee">Part-Time Employee</option>
                    </select>

                    <label>Gender</label>
                    <select {...register("gender")}>
                        <option value="">-- Select --</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>

                    <button type="submit">Submit</button>
                    <button type="button" onClick={() => setIsEditProfile(false)}>Close</button>
                </form>
            </div>
        </div>
    );
}

export default Uupdatepeditprofile;
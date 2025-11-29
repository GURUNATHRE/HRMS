import React, { useEffect } from 'react';
import { useForm } from "react-hook-form";
import "../Css/Adminedit.css"; 
import axios from 'axios';

function Adminedit({ user, onCancel }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  useEffect(() => {
    if (user) {
      reset(user);
    }
  }, [user, reset]);

  const onSubmit = async (formValues) => {
    try {
      await axios.patch(`http://localhost:4000/user-registration-details/${user.id}`, formValues);
      sessionStorage.setItem("selectedUser", JSON.stringify(formValues)); 
      onCancel(); 
    } catch (error) {
      console.error("Failed to update user:", error);
    }
  };

  return (
    <div className="admin-edit-container">
      <div className="admin-edit-form">
        <h5>Edit Employee Details</h5>
        <form onSubmit={handleSubmit(onSubmit)}>
          <label>ID</label>
          <input {...register("id")} readOnly />

          <label>Employee Name</label>
          <input {...register("FirstName")} />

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

          <div className="admin-edit-buttons">
            <button type="submit">Submit</button>
            <button type="button" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Adminedit;

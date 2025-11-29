import React, { useEffect } from 'react';
import "../Css/Adminemeducation.css";
import { useForm } from "react-hook-form";

function Adminemeducation() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const user = JSON.parse(sessionStorage.getItem("selectedUser"));

  useEffect(() => {
    if (user?.id) {
      fetch(`http://localhost:4000/user-registration-details/${user.id}`)
        .then(res => res.json())
        .then(data => {
          reset({
            universityname: data.universityname || '',
            coursename: data.coursename || '',
            location: data.location || '',
            startdate: data.startdate || '',
            enddate: data.enddate || ''
          });
        })
        .catch(error => {
          console.error("Error fetching academic data:", error);
        });
    }
  }, [user?.id, reset]);

  const onSubmit = (formData) => {
    fetch(`http://localhost:4000/user-registration-details/${user.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
      .then(res => {
        if (res.ok) {
          alert("Academic details updated successfully.");
        } else {
          alert("Failed to update academic details.");
        }
      })
      .catch(error => console.error("Update error:", error));
  };

  return (
    <div className="adminem-education1">
      <div className="adminem-education">
        <h3 className="adminem-academic">Academic Records / Academic Details</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="adminem-educationuname3">
            <label htmlFor="universityname">Name of Institution</label>
            <input
              id="universityname"
              className="adminem-educationuname1"
              type="text"
              {...register("universityname", { required: "Institution name is required" })}
            />
            {errors.universityname && <p className="error-message">{errors.universityname.message}</p>}
          </div>

          <div className="adminem-educationcoursename3">
            <label htmlFor="coursename">Course</label>
            <select
              id="coursename"
              className="adminem-educationcoursename1"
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

          <div className="adminem-educationlocation3">
            <label htmlFor="location">Location</label>
            <select
              id="location"
              className="adminem-educationlocation1"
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

          <div className="adminem-educationsd3">
            <label htmlFor="startdate">Start Date</label>
            <input
              id="startdate"
              className="adminem-educationsd1"
              type="date"
              {...register("startdate", { required: "Start date is required" })}
            />
            {errors.startdate && <p className="error-message">{errors.startdate.message}</p>}
          </div>

          <div className="adminem-educationed3">
            <label htmlFor="enddate">End Date</label>
            <input
              id="enddate"
              className="adminem-educationed1"
              type="date"
              {...register("enddate", { required: "End date is required" })}
            />
            {errors.enddate && <p className="error-message">{errors.enddate.message}</p>}
          </div>

          <div className="adminem-educationupdatebtn1">
            <button className="adminem-educationupdatebtn" type="submit">Update</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Adminemeducation;
 
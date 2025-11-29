import React, { useEffect } from 'react';
import "../Css/Adminemkin.css";
import { useForm } from "react-hook-form";

function Adminemkin() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const user = JSON.parse(sessionStorage.getItem("selectedUser"));

  useEffect(() => {
    if (user?.id) {
      fetch(`http://localhost:4000/user-registration-details/${user.id}`)
        .then((res) => res.json())
        .then((data) => {
          reset({
            name: data.name || '',
            job: data.job || '',
            phno: data.phno || '',
            relationship: data.relationship || '',
            residential: data.residential || ''
          });
        })
        .catch((err) => {
          console.error("Failed to load kin details:", err);
        });
    }
  }, [user?.id, reset]);

  const onSubmit = (formData) => {
    fetch(`http://localhost:4000/user-registration-details/${user.id}`, {
      method: "PATCH", 
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (res.ok) {
          alert("Next of kin details updated successfully!");
        } else {
          alert("Failed to update kin details.");
        }
      })
      .catch((err) => {
        console.error("Update error:", err);
      });
  };

  return (
    <div className="adminem-kin1">
      <div className="adminem-kin">
        <form onSubmit={handleSubmit(onSubmit)}>

          <div className="adminem-kinname3">
            <label className="adminem-kinname" htmlFor="name">Next of Kin Name</label><br />
            <div className="adminem-kinname2">
              <input
                id="name"
                className="adminem-kinname1"
                type="text"
                {...register("name")}
              />
            </div>
          </div>

          <div className="adminem-kinjob3">
            <label className="adminem-kinjob" htmlFor="job">Job / Occupation</label><br />
            <div className="adminem-kinjob2">
              <input
                id="job"
                className="adminem-kinjob1"
                type="text"
                {...register("job")}
              />
            </div>
          </div>

          <div className="adminem-kinphno3">
            <label className="adminem-kinphno" htmlFor="phno">Phone Number</label><br />
            <div className="adminem-kinphno2">
              <input
                id="phno"
                className="adminem-kinphno1"
                type="text"
                {...register("phno")}
              />
            </div>
          </div>

          <div className="adminem-relations3">
            <label className="adminem-relations" htmlFor="relationship">Relationship</label><br />
            <div className="adminem-relations2">
              <select
                id="relationship"
                className="adminem-relations1"
                {...register("relationship")}
              >
                <option value="">-- Select --</option>
                <option value="single">Single</option>
                <option value="in_a_relationship">In a Relationship</option>
                <option value="married">Married</option>
                <option value="divorced">Divorced</option>
                <option value="widowed">Widowed</option>
              </select>
            </div>
          </div>

          <div className="adminem-residential3">
            <label className="adminem-residential" htmlFor="residential">Residential Address</label><br />
            <div className="adminem-residential2">
              <textarea
                id="residential"
                className="adminem-residential1"
                {...register("residential")}
              />
            </div>
          </div>

          <div className="adminem-kinupdatebtn1">
            <button className="adminem-kinupdatebtn" type="submit">
              Update
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default Adminemkin;

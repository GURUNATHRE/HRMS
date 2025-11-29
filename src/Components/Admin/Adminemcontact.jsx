import React, { useEffect } from 'react';
import "../Css/Adminemcontact.css";
import { useForm } from "react-hook-form";

function Adminemcontact() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm();


  const user = JSON.parse(sessionStorage.getItem("selectedUser"));

  useEffect(() => {
    if (user?.id) {
      fetch(`http://localhost:4000/user-registration-details/${user.id}`)
        .then((res) => res.json())
        .then((data) => {
          reset(data);
        })
        .catch((err) => {
          console.error("Error fetching user data:", err);
        });
    }
  }, [user, reset]);

  const onSubmit = (data) => {
    fetch(`http://localhost:4000/user-registration-details/${user.id}`, {
      method: "PUT", 
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((res) => {
        if (res.ok) {
          alert("User details updated successfully!");
        } else {
          alert("Failed to update user details.");
        }
      })
      .catch((err) => {
        console.error("Update error:", err);
      });
  };

  return (
    <div className="admin-emcontact1">
      <div className="admin-emcontact">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="adminem-contactid3">
            <label className="adminem-contactid" htmlFor="id">ID</label><br />
            <div className="adminem-contactid2">
              <input
                className="adminem-contactid1"
                type="text"
                {...register("id")}
                readOnly
              />
            </div>
          </div>

          <div className="adminem-contactphno3">
            <label className="adminem-contactphno" htmlFor="phno">Phone Number 1</label><br />
            <div className="adminem-contactphno2">
              <input className="adminem-contactphno1" type="text" {...register("phno")} />
            </div>
          </div>

          <div className="adminem-contactphnu3">
            <label className="adminem-contactphnu" htmlFor="phnu">Phone Number 2</label><br />
            <div className="adminem-contactphnu2">
              <input className="adminem-contactphnu1" type="text" {...register("phnu")} />
            </div>
          </div>

          <div className="adminem-contactemail3">
            <label className="adminem-contactemail" htmlFor="email">E-mail Address</label><br />
            <div className="adminem-contactemail2">
              <input className="adminem-contactemail1" type="email" {...register("email")} />
            </div>
          </div>

          <div className="adminem-contactsor3">
            <label className="adminem-contactsor" htmlFor="stateofresidence">State of Residence</label><br />
            <div className="adminem-contactsor2">
              <input className="adminem-contactsor1" type="text" {...register("stateofresidence")} />
            </div>
          </div>

          <div className="adminem-contactcity3">
            <label className="adminem-contactcity" htmlFor="cdcity">City</label><br />
            <div className="adminem-contactcity2">
              <input className="adminem-contactcity1" type="text" {...register("cdcity")} />
            </div>
          </div>

          <div className="adminem-contactresd3">
            <label className="adminem-contactresd" htmlFor="residential">Residential Address</label><br />
            <div className="adminem-contactresd2">
              <input className="adminem-contactresd1" type="text" {...register("residential")} />
            </div>
          </div>

          <div className="admin-emupdatebtn1">
            <button className="admin-emupdatebtn">Update</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Adminemcontact;

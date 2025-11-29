import "../Css/Uupdatekin.css";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import axios from "axios";

function Uupdatekin() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [userId, setUserId] = useState(null);
  const loggedInEmail = sessionStorage.getItem("loggedInEmail");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:4000/user-registration-details");
        const matchedUser = res.data.find(user => user.email === loggedInEmail);

        if (matchedUser) {
          setUserId(matchedUser.id);
          reset(matchedUser.kin || {}); // pre-fill kin if available
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };
    fetchUser();
  }, [loggedInEmail, reset]);

  const onSubmit = async (data) => {
    if (!userId) {
      alert("User not found.");
      return;
    }

    try {
      // Get the full existing user object
      const res = await axios.get(`http://localhost:4000/user-registration-details/${userId}`);
      const existingUser = res.data;

      // Merge existing kin data with new form data
      const updatedKin = {
        ...existingUser.kin,
        ...data,
      };

      // Update only the kin field
      const updatedUser = {
        ...existingUser,
        kin: updatedKin,
      };

      await axios.put(`http://localhost:4000/user-registration-details/${userId}`, updatedUser);
      alert("Next of Kin details updated successfully.");
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update Next of Kin details.");
    }
  };

  return (
    <div className="user-kin1">
      <div className="user-kin">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="user-kinname3">
            <label className="user-kinname" htmlFor="FirstName">Next of kin name</label><br />
            <div className="user-kinname2">
              <input className="user-kinname1" type="text" {...register("FirstName")} />
            </div>
          </div>

          <div className="user-kinjob3">
            <label className="user-kinjob" htmlFor="job">Job / Occupation</label><br />
            <div className="user-kinjob2">
              <input className="user-kinjob1" type="text" {...register("job")} />
            </div>
          </div>

          <div className="user-kinphno3">
            <label className="user-kinphno" htmlFor="PhoneNumber">Phone Number</label><br />
            <div className="user-kinphno2">
              <input className="user-kinphno1" type="text" {...register("PhoneNumber")} />
            </div>
          </div>

          <div className="user-relations3">
            <label className="user-relations" htmlFor="relationship">Relationship</label><br />
            <div className="user-relations2">
              <select className="user-relations1" {...register("relationship")}>
                <option value="">-- Select --</option>
                <option value="single">Single</option>
                <option value="in_a_relationship">In a Relationship</option>
                <option value="married">Married</option>
                <option value="divorced">Divorced</option>
                <option value="widowed">Widowed</option>
              </select>
            </div>
          </div>

          <div className="user-residential3">
            <label className="user-residential" htmlFor="residential">Residential Address</label><br />
            <div className="user-residential2">
              <textarea className="user-residential1" {...register("residential")} />
            </div>
          </div>

          <div className="user-kinupdatebtn1">
            <button className="user-kinupdatebtn" type="submit">Update</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Uupdatekin;

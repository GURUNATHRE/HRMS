import "../Css/Uupdatecontact.css";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useEffect, useState } from "react";

function Uupdatecontact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [userId, setUserId] = useState(null);
  const loggedInEmail = sessionStorage.getItem("loggedInEmail");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get("http://localhost:4000/user-registration-details");
        const allUsers = response.data;
        const matchedUser = allUsers.find(user => user.email === loggedInEmail);

        if (matchedUser) {
          setUserId(matchedUser.id);
          reset({
            id: matchedUser.id,
            PhoneNumber: matchedUser.PhoneNumber || '',
            phnu: matchedUser.phnu || '',
            email: matchedUser.email || '',
            stateofresidence: matchedUser.stateofresidence || '',
            cdcity: matchedUser.cdcity || '',
            residential: matchedUser.residential || ''
          });
        } else {
          console.warn("No matching user found for email:", loggedInEmail);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    if (loggedInEmail) {
      fetchUserData();
    }
  }, [loggedInEmail, reset]);

  const onSubmit = async (formData) => {
    if (!userId) {
      alert("User not found or not logged in.");
      return;
    }

    try {
      // Fetch existing user data first
      const { data: existingUser } = await axios.get(`http://localhost:4000/user-registration-details/${userId}`);

      // Merge formData with existingUser data (formData takes precedence)
      const mergedData = {
        ...existingUser,
        ...formData,
        id: userId // ensure ID remains unchanged
      };

      // Use PATCH instead of PUT to avoid full overwrite
      await axios.patch(`http://localhost:4000/user-registration-details/${userId}`, mergedData);

      alert("Contact information updated successfully.");
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update contact details.");
    }
  };

  return (
    <div className="user-cd1">
      <div className="user-cd">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="user-contactdid3">
            <label className="user-contactdid" htmlFor="id">ID</label><br />
            <div className="user-contactdid2">
              <input className="user-contactdid1" type="text" {...register("id")} disabled />
            </div>
          </div>

          <div className="user-contactdphno3">
            <label className="user-contactdphno" htmlFor="PhoneNumber">Phone Number 1</label><br />
            <div className="user-contactdphno2">
              <input className="user-contactdphno1" type="text" {...register("PhoneNumber")} />
            </div>
          </div>

          <div className="user-contactdphnu3">
            <label className="user-contactdphnu" htmlFor="phnu">Phone Number 2</label><br />
            <div className="user-contactdphnu2">
              <input className="user-contactdphnu1" type="text" {...register("phnu")} />
            </div>
          </div>

          <div className="user-contactdemail3">
            <label className="user-contactdemail" htmlFor="email">E-mail Address</label><br />
            <div className="user-contactdemail2">
              <input className="user-contactdemail1" type="email" {...register("email")} disabled />
            </div>
          </div>

          <div className="user-contactdsor3">
            <label className="user-contactdsor" htmlFor="stateofresidence">State of residence</label><br />
            <div className="user-contactdsor2">
              <input className="user-contactdsor1" type="text" {...register("stateofresidence")} />
            </div>
          </div>

          <div className="user-contactdcity3">
            <label className="user-contactdcity" htmlFor="cdcity">City</label><br />
            <div className="user-contactdcity2">
              <input className="user-contactdcity1" type="text" {...register("cdcity")} />
            </div>
          </div>

          <div className="user-contactdresd3">
            <label className="user-contactdresd" htmlFor="residential">Residential Address</label><br />
            <div className="user-contactdresd2">
              <input className="user-contactdresd1" type="text" {...register("residential")} />
            </div>
          </div>

          <div className="user-cdupdatebtn1">
            <button className="user-cdupdatebtn" type="submit">Update</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Uupdatecontact;

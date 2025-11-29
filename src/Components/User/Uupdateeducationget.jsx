import { useEffect } from 'react'
import axios from 'axios';

function Uupdateeducationget() {
    const navigateToEducationDetails = async () => {
        try {
            const response = await axios.get("http://localhost:4000/education-details");
            console.log("Success:", response.data);
            reset();
        } catch (error) {
            console.error("Error submitting:", error);
        }
        
    };
    useEffect(()=>{
        navigateToEducationDetails();
    },[]);

  return (
    <div>
        <div>
            <h1>universityname</h1>
            <p>course<span>,location</span></p>
            <p>startDate<span>-endDate</span></p>
        </div>

    </div>
  )
}

export default Uupdateeducationget;
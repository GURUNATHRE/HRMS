import "../Css/Recallbtn.css";
import { useForm } from "react-hook-form";
import axios from "axios";
import Adminrcpopup from "../Admin/Adminrcpopup.jsx";
import { useState, useEffect } from "react";

function Recallbtn(props) {
    const { setIsAddUserVisible, user, onRecallSuccess } = props;
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const [initiatePopUpVisible, setInitiatePopUpVisible] = useState(false);
    const [submittedData, setSubmittedData] = useState(null);

    useEffect(() => {
        reset(user);
    }, [user, reset]);

    const navigateToRecallpopupmsg = async (formValues) => {
        try {
            // You can also use axios.delete if backend supports it
            await axios.delete(`http://localhost:4000/user-leaves/${user.id}`);
            
            setIsAddUserVisible(false);
            setSubmittedData(formValues);
            setInitiatePopUpVisible(true);

            // Notify parent to remove user from the list
            onRecallSuccess(user.id);
        } catch (error) {
            console.error("Error recalling leave:", error);
        }
    };

    return (
        <div className="admin-rcmsgpopup2">
            <div className="admin-rcmsgpopup1">
                <div className="admin-rcmsgpopup">
                    <h3 className="admin-rch3">Leave Recall</h3>
                    <p className="admin-rcpfill">Fill in the required details to recall this employee</p>

                    <form onSubmit={handleSubmit(navigateToRecallpopupmsg)}>
                        <label className="admin-rebtnid" htmlFor="id">Id</label><br />
                        <div className="admin-rebtnid2">
                            <input className="admin-rebtnid1" type="text" {...register("id")} />
                        </div>

                        <div className="admin-rcname3">
                            <label className="admin-rcname" htmlFor="name">Employee Name</label><br />
                            <div className="admin-rcname2">
                                <input className="admin-rcname1" type="text" {...register("name")} />
                            </div>
                        </div>

                        <div className="admin-rcdays3">
                            <label className="admin-rcdays" htmlFor="duration">Days Remaining</label><br />
                            <div className="admin-rcdays2">
                                <input className="admin-rcdays1" type="number" {...register("duration")} />
                            </div>
                        </div>

                        <div className="admin-rcduration3">
                            <label className="admin-rcduration" htmlFor="department">Department</label><br />
                            <div className="admin-rcduration2">
                                <input className="admin-rcduration1" type="text" {...register("department")} />
                            </div>
                        </div>

                        <div className="admin-rcsd3">
                            <label className="admin-rcsd" htmlFor="startDate">Start Date</label><br />
                            <div className="admin-rcsd2">
                                <input className="admin-rcsd1" type="date" {...register("startDate")} />
                            </div>
                        </div>

                        <div className="admin-rced3">
                            <label className="admin-rced" htmlFor="endDate">End Date</label><br />
                            <div className="admin-rced2">
                                <input className="admin-rced1" type="date" {...register("endDate")} />
                            </div>
                        </div>

                        <div className="admin-rcleave3">
                            <label className="admin-rcleave" htmlFor="type">Leave Type</label><br />
                            <div className="admin-rcleave2">
                                <input className="admin-rcleave1" type="text" placeholder="Annual Leave" {...register("type")} />
                            </div>
                        </div>

                        <div className="admin-rcreason3">
                            <label className="admin-rcreason" htmlFor="reason">Reason for leave</label><br />
                            <div className="admin-rcreason2">
                                <input className="admin-rcreason1" {...register("reason")} />
                            </div>
                        </div>

                        <div className="rcinitiatebtn1">
                            <button className="rcinitiatebtn" type="submit">Initiate Recall</button>
                        </div>

                        <div className="rccancelbtn1">
                            <button className="rccancelbtn" type="button" onClick={() => setIsAddUserVisible(false)}>Cancel</button>
                        </div>
                    </form>
                </div>
            </div>

            {initiatePopUpVisible && (
                <Adminrcpopup
                    setInitiatePopUpVisible={setInitiatePopUpVisible}
                    user={submittedData}
                />
            )}
        </div>
    );
}

export default Recallbtn;

import { useForm } from "react-hook-form";
import "../Css/Leavesettings.css";
function Leavesettings(){

    const { register, handleSubmit, formState: { errors }, watch } = useForm();

    return(
       
        <div className="admin-leavesettings">
            <div className="admin-leavesetting1">
                <h1 className="admin-leavesetting">Create Leave Settings</h1>
                <form>
                    <div>
                        <label className="admin-lsid" htmlFor="id">Id</label><br />
                        <div className="admin-lsid2">
                        <input className="admin-lsid1" type="text"
                            {...register("id")}/>
                        </div>
                    </div>


                    <div className="admin-leaveplanname3">
                        <label className="admin-leaveplanname" htmlFor="type">Leave Plan Name</label><br/>
                        <div className="admin-leaveplanname2">
                        <input className="admin-leaveplanname1" type="text" Leave Plan Name="Leave Plan Name"  
                             {...register("type")} 
                        />
                        </div>
                    </div>
                    
                    <div className="admin-duration3">
                        <label className="admin-duration" htmlFor="duration">Duration</label><br/>
                        <div className="admin-duration2">
                        <input className="admin-duration1" type="number" Duration="Duration"  
                             {...register("duration")} 
                        />
                        </div>
                    </div>

                    <div className="admin-doyou3">
                        <label className="admin-doyou" htmlFor="Do you want to activate Leave Recall for this plan ?">Do you want to activate Leave Recall for this plan ?</label>
                        <div className="admin-doyou2">
                        <input className="admin-doyou1" type="text" 
                             {...register('Do you want to activate Leave Recall for this plan ?')} 
                        />
                        </div>
                    </div>

                    <div className="admin-would3">
                        <label className="admin-would" htmlFor="Would you like to activate leave bonus">Would you like to activate leave bonus</label><br/>
                        <div className="admin-would2">
                        <input className="admin-would1" type="text"Would you like to activate leave bonus="Would you like to activate leave bonus"  
                             {...register('Would you like to activate leave bonus')} 
                        />
                        </div>
                    </div>

                    <div className="admin-howpercentage3">
                        <label className="admin-howpercentage" htmlFor="How much percentage of leave bonus?">How much percentage of leave bonus?</label><br/>
                        <div className="admin-howpercentage2">
                        <input className="admin-howpercentage1" type="text"  
                             {...register('How much percentage of leave bonus?')} 
                        />
                        </div>
                    </div>

                    <div className="admin-slallocation3">
                        <label className="admin-slallocation" htmlFor="Select Leave Allocation">Select Leave Allocation</label><br/>
                        <div className="admin-slallocation2">
                        <input className="admin-slallocation1" type="text"  Select Leave Allocation="Select Leave Allocation"
                             {...register('Select Leave Allocation')} 
                        />
                        </div>
                    </div>

                    <div className="admin-reason3">
                        <label className="admin-reason"  htmlFor="Reason for Recall">Reason for Recall</label><br/>
                        <div className="admin-reason2">
                        <textarea className="admin-reason1" type="text"  Reason for Recall="Reason for Recall"
                             {...register('Reason for Recall')} 
                        />
                        </div>
                    </div>

                </form>
                
                <div className="admin-lscreate1">
                    <button className="admin-lscreate">Create</button>
                </div>

            </div>  

            <div className="admin-mlsettings1">
                <h1 className="admin-mlsettings">Manage Leave Settings</h1>

                <table className="admin-mltable">
                    <thead className="admin-mltable1">
                        <tr>
                            <th className="leaveplan">ID</th>
                            <th className="leaveplan">Leave Plan </th>
                            <th className="leaveplan">Duration(s)</th>
                            <th className="leaveplan">Recall /Autorenew</th>
                            <th className="leaveplan">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="admin-mltable2">
                        <tr>
                            <td className="admin-mltd">1</td>
                            <td className="admin-mltd">2</td>
                            <td className="admin-mltd">3</td>
                            <td className="admin-mltd">4</td>
                            <td className="admin-mltd">
                                <select className="admin-mlactions">
                                    <option for="Actions">Actions</option>
                                    <option for="value1"></option>
                                    <option for="value2"></option>
                                </select>
                                
                                </td>

                        </tr>
                       
                         
                    </tbody>
                </table>


            </div> 
        </div>
        
    )
}

export default Leavesettings;
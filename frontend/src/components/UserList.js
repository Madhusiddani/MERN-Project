import React,{ useEffect, useState} from "react";
import axios from "axios";

const UserList=()=>{
    const [user,setUsers]=useState([]);

    useEffect( ()=>{
        const fetchData = async()=>{
            try{
                const{data}=await axios.get("");
                setUsers(data);
            }catch(err){
                console.error("Error fetching data: ", err);
            }
        };
        fetchData();
    }, []);

return (
    <div>
        <h3>UserList</h3>
        <ul>
            {users.map(({ _id, name, email }) => (
                <li key = {_id}>
                    {name} - {email}
                </li>
            ))}
        </ul>
    </div>
);
};

export default UserList;
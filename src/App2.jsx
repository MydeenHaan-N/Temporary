import {useState,useEffect} from 'react';
import axios from 'axios';

export default function App(){
    const[users,setUsers]=useState([]);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users").then((res)=>setUsers(res.data)).catch((err)=>console.log(err));
    },[]);
    return(
        <>
        <ul>
        {users.map((u)=>
                <li key={u.id}>
                    <li>{u.name} -- {u.email}</li>
                </li>
        )};
        </ul>
        </>
    )
}
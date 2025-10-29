import {useState} from 'react';

export default function App()
{
    const[form,setForm]=useState({name:"",email:"",password:"",confirmpassword:""});
    const[otp,setOtp]=useState(false);
    const[otps,setOtps]=useState("");
    let t="098";
    const handlechange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value});
    }
    const handlesubmit=(e)=>{
        e.preventDefault();
        if(!form.name || !form.email || !form.password || !form.confirmpassword){
            alert("All fields required");
            return;
        }
        if(!form.email.includes("@")){
            alert("Enter valid email");
            return;
        }
        if(form.password !== form.confirmpassword){
            alert("Enter same password");
            return;
        }
        if(form.password.length < 6){
            alert("password length should be more than 6");
            return;
        }
        else{
        setOtp(true);
        return;
        }
    }
    const handleadd=()=>{
        if(otps !== t){
            alert("OTP is wrong");
        }
        else{
            setForm({[form.name]:"",[form.email]:"",[form.password]:"",[form.confirmpassword]:""});
            alert("Form saved");
            setOtp(false);
        }
    }
    return(
        <>
        {!otp && 
        <form onSubmit={handlesubmit}>
            <input type="text" name="name" onChange={handlechange}></input>
            <input type="email" name="email" onChange={handlechange}></input>
            <input type="text" name="password" onChange={handlechange}></input>
            <input type="text" name="confirmpassword" onChange={handlechange}></input>
            <input type="submit" value="Submit"></input>
        </form>
        }
        {otp && 
        <div>
            <input type="text" onChange={(e)=>setOtps(e.target.value)}></input>
            <button onClick={handleadd}>Add</button>
        </div>
        }
        </>
    )

}
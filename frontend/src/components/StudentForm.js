
import React,{useState} from "react";
import axios from "axios";

const API=process.env.REACT_APP_API_URL;

function StudentForm(){

const[name,setName]=useState("");
const[email,setEmail]=useState("");
const[course,setCourse]=useState("");

const submit=e=>{
e.preventDefault();

axios.post(API+"/students",{name,email,course})
.then(()=>{
setName("");
setEmail("");
setCourse("");
window.location.reload();
})
}

return(
<form onSubmit={submit}>
<input placeholder="Name" value={name} onChange={e=>setName(e.target.value)}/>
<input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)}/>
<input placeholder="Course" value={course} onChange={e=>setCourse(e.target.value)}/>
<button>Add Student</button>
</form>
)
}

export default StudentForm;

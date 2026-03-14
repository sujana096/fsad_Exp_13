
import React,{useEffect,useState} from "react";
import axios from "axios";

const API=process.env.REACT_APP_API_URL;

function StudentList(){

const[students,setStudents]=useState([]);

const load=()=>{
axios.get(API+"/students").then(res=>setStudents(res.data))
}

useEffect(()=>{load()},[])

const remove=id=>{
axios.delete(API+"/students/"+id).then(()=>load())
}

return(
<table border="1">
<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Email</th>
<th>Course</th>
<th>Action</th>
</tr>
</thead>

<tbody>
{students.map(s=>(
<tr key={s.id}>
<td>{s.id}</td>
<td>{s.name}</td>
<td>{s.email}</td>
<td>{s.course}</td>
<td>
<button onClick={()=>remove(s.id)}>Delete</button>
</td>
</tr>
))}
</tbody>
</table>
)
}

export default StudentList;

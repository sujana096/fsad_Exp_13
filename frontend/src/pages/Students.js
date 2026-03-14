
import React from "react";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

function Students(){
return(
<div>
<h3>Manage Students</h3>
<StudentForm/>
<StudentList/>
</div>
)
}

export default Students;

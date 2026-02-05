import React from "react";
import Student from "../Classes/Student";
import Admin from "../Classes/Admin";
import StudentCard from "../Component/StudentCard";
import AdminPanel from "../Component/AdminPanel";

function HomePage(){
    const student1= new Student('Rahul','rahul@gmail.com','React')
    const student2=  new Student('Priya','priya@gmail.com','Js')
    const admin1=new Admin('Amit','admin@gmail.com','All work')
return(
    <div style={{padding:'20px'}}>

        <AdminPanel admin={admin1}/>
        <h2>Student List</h2>
        <StudentCard student={student1}/>
         <StudentCard student={student2}/>
    </div>
)
}
export default HomePage;
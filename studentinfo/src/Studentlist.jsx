import React from 'react';
import { useNavigate } from 'react-router-dom';

function Studentlist() {
    const navigate = useNavigate()
  let students = [
    { id: 1, name: "Rishabh", department: "IT", country: "India" ,Rollno:1070},
    { id: 2, name: "Snehan", department: "IT", country: "India" ,Rollno:1090},
    { id: 3, name: "SreHari", department: "IT", country: "India",Rollno:1080 },
  ];

  return (
    <>
   <div>
    <h1>Student list</h1>
    {students.map((student,index)=>{
      return(
        <li key={index}>{student.name}<button onClick={()=>{navigate(`./Info?id=${student.id}&name=${student.name}&department=${student.department}&Rollno=${student.Rollno}`)}}>view</button></li>

      );
    }
    )}
   </div>
    </>
  );
}

export default Studentlist;

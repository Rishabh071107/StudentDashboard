import React from 'react'
import { useSearchParams } from 'react-router-dom';
function Info() {
const [searchParams] = useSearchParams();
    const id = searchParams.get("id");
    const name = searchParams.get("name");
    const department = searchParams.get("department");
    const email = searchParams.get("email");
    const Rollno =searchParams.get("Rollno");
  return (
    <div>
     <h1>Student Profile </h1>
      <h2>Enrollment Number: 2025U{department}{Rollno}</h2>
      <h3>Name: {name}</h3>
      <h3>Department: {department}</h3>
      
    </div>
  )
}

export default Info


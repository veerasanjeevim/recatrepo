import React from 'react'

const App = () => {
let   CompanyName="ZOHO"

let TotalEmployees=500

let ActiveEmployees=450

let Departments =["fronend devolepment ","full stack","data scientist","data engineer"]

let  EmployeeTable={
  name:"sanjeevi",
  salary:"1laks",
  role:"mern full stack"
}
let ceoDetails={
  name:"sundharpichai"
  ,
  salary:50000,
  role:"coe"
}
  return (
   <>
   
   <div >
   <h1 className='bg-blue-500 h-28 w-screen text-2xl flex justify-center items-center text-amber-50'>Zoho portal</h1>
   <div className='bg-amber-50 h-14 w-16'>
  <h3 className='h-15 text-black w-screen bg-amber-100 flex justify-center items-center'>EMPLOYEES:{TotalEmployees}</h3>
  <h3 className='h-15 text-black w-screen bg-amber-100 flex justify-center items-center border'>EMPLOYEES active:{ActiveEmployees}</h3>
  </div>
  </div>
  <div className='flex justify-center items-center mt-16 bg-amber-950 h-60'>
  <div className='w-52 h-56 bg-amber-50 border border-black mb-3 flex justify-center items-center flex-col gap-3 mt-3'>
    <h1 className='text-amber-950'>Departments</h1>
   {Departments.map((e,i)=>(
    <p key={i}>{e}</p>
   ))}
  </div>
  </div>
   
   </>
  )
}

export default App
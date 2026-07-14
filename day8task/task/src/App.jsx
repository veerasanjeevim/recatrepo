import React from 'react'
import Students from './components/Students'
import Employeecard from './components/employeecard'
import Studentid from './components/Studentid'

const App = () => {
 const employeecard={
  name:"veerasanjeevi",
  age:25,
  role:"mern developer",
  salary:100000
 }
 const employeeid=[
  {
  name:"rahul",
  course:"java script",
  practising:"3years"
 },{
  name:"sonu",
  course:"react",
  practising:"3 years" 
 }
 ]
 

return( 
  <>
  <Students name="sanjeevi" age={25} school="recat" group="mern" isplaced="yes placed"/>
  <Studentid data={employeeid}/>
  <Employeecard name={employeecard.name} age={employeecard.age} role={employeecard.role} salary={employeecard.salary}/>

  
 </>  
  )
}

export default App
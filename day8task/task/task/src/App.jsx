import React from 'react'
import Students from './components/Students'
import Employeecard from './components/employeecard'

const App = () => {
 const employeecard={
  name:"veerasanjeevi",
  age:25,
  role:"mern developer",
  salary:100000
 }

return( 
  <>
  <Students name="sanjeevi" age={25} school="recat" group="mern" isplaced="yes placed"/>
   <Employeecard  
     name={employeecard.name}
     age={employeecard.age}
     role={employeecard.role}
     salary={employeecard.salary}
   
   />

</>
  )
}

export default App
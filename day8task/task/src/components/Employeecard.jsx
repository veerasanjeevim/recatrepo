import React from 'react'

const Employeecard = (props) => {
  return (
      <>
      <div className='mt-5'>
      <div style={{width:180,height:170,backgroundColor:'black',color:'white'}}>
      <p style={{marginTop:5}}>{props.name}</p>
      <p className='text-amber-50'>{props.age}</p>
      <p>{props.role}</p>
      <p>{props.salary}</p>
      </div>
      </div>
      </>
  )
}

export default Employeecard
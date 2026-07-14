import React from 'react'

const Students = (props) => {
  return (
    <>
    <div style={{backgroundColor:'green',height:250,width:250, color:'white',display:'flex',flexDirection:'column',gap:10}}>
        
    <p style={{marginTop:30}}>name:{props.name}</p>
    <p>age:{props.age}</p>
    <p>school:{props.school}</p>
    <p>group:{props.group}</p>
    <p>isplaced:{props.isplaced}</p>
     </div>
    </>
  )
}

export default Students
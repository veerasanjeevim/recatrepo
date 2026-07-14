import React from 'react'

const Studentid = ({data}) => {
  return (
     <>
     <div className="bg-amber-400 text-amber-100 flex flex-row gap-4  p-4">
    {data.map((emp, ind) => (
      <div
        key={ind}
        className="bg-white text-black p-4 rounded-lg shadow-md w-48"
      >
        <p>{emp.name}</p>
        <p>{emp.course}</p>
        <p>{emp.practising}</p>
      </div>
    ))}
  </div>
     </> 
  )
}

export default Studentid
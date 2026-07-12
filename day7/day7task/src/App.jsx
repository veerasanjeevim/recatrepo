import React from 'react'

const App = () => {
  const coures="REACT"
  const price=50000
  const islogin=true
  const image=null
  const email= undefined

  const finalprice=price-5000
  const company="google"
  let getcompannyname=()=>{

    return company;
  }
  const hero=["vijay","ajith","dhanush"]
  let phonecard={
    name:"vivo",
    price:30000,
    warranty:"2years"
  }
  const stud=[{name:"veerasnajeevi", course:" mer",yop:2023},{name:"harish",course:"phyotn",yop:2025},{name:"dhinesh",course:"data scientist",yop:2026}]
  //----------------------------------------------------------------------------------------------------------
 let  CompanyName ="scamsung"

let TotalEmployees=101

let isHiring =true

let CEO={
  name:"sundar pichai",
  company:"scamsung",
  salary:"10000"}

let department=["fullstack","full stack","data science"]


let Employees =[{name:"harish",salary:5000,role:"full stack devolper"},{name:"lokes",salary:2000,role:"css devolepr"}]
///-----------------------------------------------------------------------------------------------------------------------

  return (
    <>
    <p className='bg-green-500 h-12 w-screen flex items-center justify-center'>{coures}</p>
    <h1  className='bg-blue-400 flex h-12 w-screen  items-center justify-center'>discounted price:{finalprice}</h1>
    <h1 className='bg-green-400 flex h-12 w-screen  items-center justify-center'>{islogin?"welcome you have loged in":"no getout"}</h1>
    <h1 className='bg-violet-400 flex h-12 w-screen  items-center justify-center'>{image?"data found":"no image found"}</h1>
    <h1 className='bg-amber-400 flex h-12 w-screen  items-center justify-center'>{email?"email found":"email not found"}</h1>
     <h1 className='bg-amber-950 flex h-12 w-screen  items-center justify-center'>{getcompannyname()}</h1>
     <h1>{hero.map((e,i)=>(
         <h1 key={i} className='h-12 bg-amber-600 w-screen border border-amber-100'>{e}</h1>
     ))}</h1>
     <div className='flex justify-center items-center'>
     <div className='bg-green-700 w-60 h-60 border border-amber-600 flex flex-col gap-6  text-amber-100  '>
      <h1 className='ml-6 mt-4 underline'>PHONE CARD</h1>
      <p className='ml-6 '>Name:{phonecard.name}</p>
       <p className='ml-6'>PRICE:{phonecard.price}</p>
        <p className='ml-6'>WARRANTY:{phonecard.warranty}</p>
     </div>
     </div>
     
      {stud.map((e,i)=>(
        <div className='flex flex-row gap-5 '>
        <div key={i} className='bg-amber-700 h-30 w-48 border border-amber-400 '>
        <p className='mt-4 ml-4'>{e.name}</p>
        <p className='ml-4'>{e.course}</p>
        <p className='ml-4'>{e.yop}</p>
        </div>
           <div key={i} className='bg-amber-700 h-30 w-48 border border-amber-400 '>
        <p className='mt-4 ml-4'>{e.name}</p>
        <p className='ml-4'>{e.course}</p>
        <p className='ml-4'>{e.yop}</p>
        </div>
        </div>
      ))
      }
     <div>
      <p>company name:{CompanyName}</p>
      <p>number of employees:{TotalEmployees}</p>
      <p>{isHiring?"yes we are hiring":"no we not"}</p>
      <div className='border border-amber-600 bg-amber-200 w-24'>
        <p>{CEO.name}</p>
        <p>{CEO.company}</p>
        <p>{CEO.salary}</p>
      </div>
      <div>
        <h1>department avilable</h1>
        {department.map((e,i)=>(
          <p key={i}>{e}</p>
        ))}
      </div>
     </div>
 </>

  )
}

export default App
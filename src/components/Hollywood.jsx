import React from 'react'
import Data from '../Data'

 const Hollywood = () => {
   const HollywoodData = Data.filter((item) => item.category === "Hollywood");
   console.log(HollywoodData)
  return (
    <div>
      {HollywoodData.map((hollywood)=> (
        <>
        <h1>{Hollywood.title}</h1>
        <img src={Hollywood.img_url}/>
        </>

      )
      )}
    </div>
  )
 }
  

export default Hollywood
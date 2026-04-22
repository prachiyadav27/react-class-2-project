import React from 'react'
import Data from '../Data'

const Food = () => {
     const FoodData = Data.filter((item) => item.category === "Food");
   console.log(FoodData)
  return (
        <div>
      {FoodData.map((Food)=> (
        <>
        <h1>{Food.title}</h1>
        <img src={Food.img_url}/>
        </>

      )
      )}
    </div>
  )
 }
    
  


export default Food
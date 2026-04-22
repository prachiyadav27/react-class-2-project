import React from 'react'
import Data from '../Data'

const Fitness = () => {
    const FitnessData = Data.filter((item) => item.category === "Fitness");
   console.log(FitnessData)
  return (
        <div>
      {FitnessData.map((Fitness)=> (
        <>
        <h1>{Fitness.title}</h1>
        <img src={Fitness.img_url}/>
        </>

      )
      )}
    </div>
  )
 }
    
  


export default Fitness
import React from 'react'
import Data from '../Data'

const Technology = () => {
      const TechnologyData = Data.filter((item) => item.category === "technology");
   console.log(TechnologyData)
  return (
          <div>
      {TechnologyData.map((technology)=> (
        <>
        <h1>{Technology.title}</h1>
        <img src={Technology.img_url}/>
        </>

      )
      )}
    </div>
  )
 }
 
export default Technology
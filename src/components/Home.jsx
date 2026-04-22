import React from 'react'
import Data from '../Data'


const Home = () => {
     const HomeData = Data.filter((item) => item.category === "home");
   console.log(HomeData)
  return (
      <div>
      {HomeData.map((home)=> (
        <>
        <h1>{Home.title}</h1>
        <img src={Home.img_url}/>
        </>

      )
      )}
    </div>
  )
 }
 

export default Home
import { useState } from "react";


// export const Useste = () => {
//     let [num,SetNum] = useState(1);
    
//     let adds = () => {
//         SetNum((x)=> {
//             return x + 1}

//         )
//     }
    
//   return (
//     <div>
//        <div>{num}</div> 
//     <button onClick={adds} >Add</button>
//     </div>
    
//   )
// 
export const Useste = () => {
  const data = [{
  title: "Paneer Butter Masala",
  level: "Easy",
  time: "30 mins",
  isVeg: true
},{
  title: "chicken Butter Masala",
  level: "Easy",
  time: "30 mins",
  isVeg: true
},{
    title: "Mutton Butter Masala",
  level: "Easy",
  time: "30 mins",
  isVeg: true
}

  ]

  return (
      data.map((item,index)=>(
        <div>
          <h3>{item.title}</h3>

        </div>
  )
))
}


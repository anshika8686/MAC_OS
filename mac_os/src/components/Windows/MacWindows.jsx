import React from 'react'
import {Rnd} from 'react-rnd'
import "./MacWindows.scss"

const MacWindows = ({children,width="35vw" , height= "35vw"}) => {
  return (

//     <Rnd default={{
//     width: width,
//     height: height,
    
//   }}>
<Rnd default={{ x: 0, y: 0, width: width, height: height }}>

{/* //   bounds="window" */}
            {/* //MAIN CONTAINER */}
            <div className="window"> 

                {/* //NAVBAR */}
                <div className="nav">
                    <div className="dots">
                        <div className=" dot dot-red"></div>
                        <div className=" dot dot-yellow"></div>
                        <div className=" dot dot-green"></div>
                    </div>

                    <div className="title">
                        <p>anshikagoyal-zsh</p>
                    </div>
                </div>

{/* 
//MAIN CONTENT */}
                <div className="main-content">
                    {children}
                </div>
            

            </div>
        </Rnd>
  )
}

export default MacWindows

// import { Rnd } from "react-rnd";

// export default function Test() {
//   return (
//     <Rnd default={{ x: 0, y: 0, width: 300, height: 200 }}>
//       <div className="window"> 

// //                 {/* //NAVBAR */}
// //                 <div className="nav">
// //                     <div className="dots">
// //                         <div className=" dot dot-red"></div>
// //                         <div className=" dot dot-yellow"></div>
// //                         <div className=" dot dot-green"></div>
// //                     </div>

// //                     <div className="title">
// //                         <p>anshikagoyal-zsh</p>
// //                     </div>
// //                 </div>

// // {/* 
// // //MAIN CONTENT */}
// //                 <div className="main-content">
// //                     {children}
// //                 </div>
            

// //             </div>
//     </Rnd>
//   );
// }
// export default MacWindows
import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns]= useState(0)
     const handelSingle = () =>{
        const updateRuns= runs+1;
        setRuns(updateRuns);
     }

     const handelSix =() =>{
        const updateSix= runs + 6;
        setRuns(updateSix);
     }

     const handelFour =() =>{
        const updateFour = runs+4;
        setRuns(updateFour);
     }


    return(
        <div>
            <h2>Player :Bangla Batsman</h2>
            {
                runs> 50 && <p>Your score 50</p>
            }
            <h1> score: {runs}</h1>
            <button onClick={handelSingle}>Single</button>
            <button onClick={handelFour}>four</button>
            <button onClick={handelSix}>six</button>
        </div>
    )
}
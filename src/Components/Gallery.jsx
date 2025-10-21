import { useState } from "react";
import { sculptureList } from "../API/Data";

export default function Gallery(){

   const [index, setIndex]= useState(0)

    function handleClick(){
        setIndex(index + 1);

    }
    function setPrev(){
        setIndex(index -1);
}


    let sculpture = sculptureList[index]
    return(
        <>

        <button onClick={handleClick}>Next</button>
        <button onClick={setPrev}> Previous</button>

        <h2><i>{sculpture.name}</i>
        by <strong>{sculpture.name}</strong>
        </h2>

        <h3>
            ({index + 1} of {sculptureList.length})

            ({index -1}) of {sculptureList.length}
        </h3>

        <img src= {sculpture.url} alt={sculptureList.alt}/>

        <p>{sculpture.description}</p>

        </>
    )
}

import { useState } from "react";

function AddTweet({onAddTweet}){
    const [text,setText] = useState("");

    return(
        <>
        <input  
        placeholder="Add a new tweet"
        value ={text}
        onChange={(e) => setText(e.target.value)}
        />
        
        <button onClick={() =>{
            console.log("Adding tweet:",text);
            onAddTweet(text);
            setText("");


        }}> Tweet</button>
        </>
    )
}

export default AddTweet;
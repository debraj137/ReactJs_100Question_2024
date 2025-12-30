import { useState } from "react";

function FunctionBasedStateExample(){
    const [counter, setCounter] = useState(0);
    function handleClick(){
        setCounter(counter+1);
    }
    return (
        <>
        <h1>Count is {counter} in functional based</h1>
        <button onClick={handleClick}>Increase Count</button>
        </>        
    )
}

export default FunctionBasedStateExample;
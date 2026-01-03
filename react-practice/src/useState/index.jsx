import { useState } from "react";

function UseStateExample(){
    const [count, setCount] = useState(0);
    function handleIncrement(){
        setCount(count+1);
    }
    return (
        <>
            <p>Count is {count}</p>
            <button onClick={handleIncrement}>Increment</button>
        </>
    )
}

export default UseStateExample;
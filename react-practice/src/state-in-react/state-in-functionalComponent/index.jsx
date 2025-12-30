import { useState } from "react";

function FunctionBasedStateExample(){
    const [counter, setCounter] = useState(0);

    return (
        <h1>Count is {counter} in functional based</h1>
    )
}

export default FunctionBasedStateExample;
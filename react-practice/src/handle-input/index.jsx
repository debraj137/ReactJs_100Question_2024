import { useState } from "react"

function HandleInput(){
    const [count, setCount] = useState('');
    function handleChange(e){
        setCount(e.target.value);
    }
    return (
        <>
        <h1>Count: {count}</h1>
        <input type="text" onChange={handleChange}/>
        </>
    )
}

export default HandleInput;
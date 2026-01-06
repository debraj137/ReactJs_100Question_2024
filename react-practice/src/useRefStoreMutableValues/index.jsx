import { useRef } from "react";

export default function UseRefStoreMutableValues(){
    const countRef = useRef(0);
    const increment = ()=>{
        countRef.current+1;
        console.log('countRef.current:', countRef.current)
    }
    return (
        <button ref={countRef} onClick={increment}>Increment</button>
    )
}
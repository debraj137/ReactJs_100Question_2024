import { useMemo, useState } from "react"

const UseMemoExample=()=>{
    const [count, setCount] = useState(0);

    const computeExpensiveValues = (value)=>{
        for(let i=0; i<1111111111111; i++){
            return value*2;
        }
    };

    const expensiveValues=useMemo(()=>{
        return computeExpensiveValues(count)
    },[count])

    return (
        <div>
            <p>Count: {count}</p>
            <p>Expensive Value: {expensiveValues}</p>
            <button onClick={()=>setCount(count+1)}>Increment</button>
        </div>
    )
}

export default UseMemoExample;
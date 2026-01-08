import { memo, useState } from "react";

const ChildComponent = memo(({value})=>{
    return <h1>{value}</h1>
})

function ReactMemoExample(){
    const [count, setCount] = useState(0);
    return (
        <div>
            <ChildComponent value={count}/>
            <button onClick={()=>setCount(count+1)}></button>
        </div>
    )
}

export default ReactMemoExample
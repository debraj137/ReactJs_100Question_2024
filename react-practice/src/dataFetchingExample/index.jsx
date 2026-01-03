import { useState } from "react";

function DataFetchingExample(){
    const [data, setData] = useState(null);

    async function fetchData() {
        const response = await fetch('api-endpoint');
        const result = await response.json();
        if(result){
            setData(result)
        }
    }
    return (
        <>
        <h1>{data?data.title: "Loading..."}</h1>
        </>
    )
}

export default DataFetchingExample;
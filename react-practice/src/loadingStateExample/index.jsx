import { useState, useEffect } from "react";

function LoadingStateExample(){
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    async function fetchData() {
        setLoading(true);
        const response = await fetch("api-endpoint");
        const result = response.json();
        if(result){
            setData(result);
            setLoading(false);
        }
    }

    if(loading) return <h1>Loading data. please wait...</h1>

    useEffect(()=>{
        fetchData();
    },[]);
    return (
        <>
        <h1>{data? data?.title : "Loadin..."}</h1>
        </>
    )
}

export default LoadingStateExample;
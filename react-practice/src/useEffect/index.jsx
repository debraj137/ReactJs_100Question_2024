import { useEffect } from "react";

function UseEffectExample(){
    const dependency = 1;
    useEffect(()=>{
        console.log('use effect example');
    },[]); //empty array means that this effect will run only once during page render first time

    useEffect(()=>{

    },[dependency]) //run if dependency value changes

    useEffect(()=>{
        return ()=>{}
    },[]) //clean up method
    return (
        <>
        </>
    )
}
export default UseEffectExample;
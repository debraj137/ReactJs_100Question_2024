import { useEffect, useReducer } from "react";

const initialState = {data:null, loading:false};

function reducer(state, action){
    switch(action.type){
        case 'fetchSuccess': return {data: action.payload, loading:false};
        default: throw new Error();
    }
}

export default function DataFetcher(){
    const [state, dispatch] = useReducer(useReducer, initialState);

    useEffect(()=>{
        fetch('https://api.example.com/data').then(response=>response.json()).then(data=>dispatch({
            type:'fetchSuccess', payload:'data'
        }))
    },[]);

    if(state.loading) return <div>Loading...</div>
    return <div>Data: {state.data}</div>
}
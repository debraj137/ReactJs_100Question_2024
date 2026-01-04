import { useReducer } from "react";

function UseReducerWithComplexStateObj(){
    const initialState = {
        count:0,
        text:''
    };

    function reducer(state, action){
        switch (action.type){
            case 'INCREMENT':
            return {...state,count: state.count+1};
            case 'DECREMENT':
            return {...state,count: state.count-1};
            case 'SET_TEXT':
            return {...state,text: action.payload};
            case 'RESET':
            return initialState;
            default: return state
        }
    }
    const [state, dispatch]=useReducer(reducer, initialState);
    return (
        <>
        <h2>useReducer Example with complex state object</h2>
        <p>Count: {state.count}</p>
        <p>Text: {state.text}</p>
        <button onClick={()=>dispatch({type:'INCREMENT'})}>+</button>
        <button onClick={()=>dispatch({type:'DECREMENT'})}>-</button>
        <br /><br />
        <input type="text" 
        placeholder="" 
        value="" 
        onChange={(e)=>dispatch({type:'SET_TEXT', payload: e.target.value})}/>
        <button onClick={()=>dispatch({type:'RESET'})}>Reset</button>
        </>
    )
}

export default UseReducerWithComplexStateObj;
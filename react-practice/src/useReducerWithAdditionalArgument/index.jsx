import { useReducer } from "react";

function UseReducerWithAdditionalArgumentExample() {
    const initialState = { count: 0, text: "" };
    const [state, dispatch] = useReducer(reducer, initialState);
    function reducer(state, action) {
        switch (action.type) {
            case 'INCREMENT_BY':
                return {
                    ...state,
                    count: state.count + action.amount, // extra argument
                };

            case 'SET_TEXT':
                return {
                    ...state,
                    text: action.payload,
                };

            case 'RESET':
                return initialState;

            default:
                return state;
        }
    }

    return (
        <div>
            <h3>Count: {state.count}</h3>
            <h3>Text: {state.text}</h3>
            <button onClick={() => dispatch({ type: "INCREMENT_BY", amount: 5 })}>Increment by 5</button>
            <button onClick={() => dispatch({ type: "SET_TEXT", payload: "Hello React" })}>Set Text</button>
            <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>
        </div>
    )
}

export default UseReducerWithAdditionalArgumentExample;
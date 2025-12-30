function LiftingStateUpExample({count, onIncrement}){
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={onIncrement}>Increment</button>
        </div>
    )
}

export default LiftingStateUpExample
import { useRef } from "react"

function UncontrolledComponentExample(){
    const inputRef = useRef(null);
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(inputRef.current.value);
    }
    return (
        <div>
            <form action="">
                <input type="text" ref={inputRef}/>
                <button onClick={handleSubmit}>Submit</button>
            </form>
        </div>
    )

}

export default UncontrolledComponentExample;
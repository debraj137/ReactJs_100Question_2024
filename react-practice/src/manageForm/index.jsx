import { useState } from "react"

function ManageFormExample(){
    const [name, setName] = useState('');
    const handleChange=(e)=>{
        setName(e.target.value);
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        alert("A name is submitted: "+name)
    }
    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" value={name} onChange={handleChange}/>
            <button type="submit">Submit</button>
        </form>
    )
}

export default ManageFormExample
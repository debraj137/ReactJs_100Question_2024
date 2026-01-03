import { createContext, useContext, useState } from "react";

const MyContext = createContext();

export function MyUpdateProvider({children}){
    const [value, setValue] = useState("Hello World!");
    return (
        <MyContext.Provider value={{value, setValue}}>
            {children}
        </MyContext.Provider>
    )
}

function UpdateContextExample(){
    const {value, setValue} = useContext(MyContext);
    return (
        <div>
            <p>{value}</p>
            <button onClick={()=>{setValue("New Value")}}>Update</button>
        </div>
    )
}

export default UpdateContextExample;
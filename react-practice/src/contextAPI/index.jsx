import { createContext } from "react";
//create a context
export const MyContext = createContext();
//Provider Component
function MyProvider({children}){
    const value = 'Hello World!!!';
    return (
        <MyContext.Provider value={value}>
            {children}
        </MyContext.Provider>
    )
}

export default MyProvider
import { createContext, useContext } from "react";

const FirstContext = createContext();
const SecondContext = createContext();

export function MyProviderForMultipleContext({children}){
    return (
        <FirstContext.Provider value='First Value'>
            <SecondContext.Provider value='Second Value'>
                {children}
            </SecondContext.Provider>
        </FirstContext.Provider>
    )
}

function MultipleContextExample(){
    const firstValue = useContext(FirstContext);
    const secondValue = useContext(SecondContext);
    return (
        <>
        <p>{firstValue}</p>
        <p>{secondValue}</p>
        </>
    )
}

export default MultipleContextExample;
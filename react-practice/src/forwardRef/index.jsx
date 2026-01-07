import { forwardRef, useRef } from "react";

const MyInput = forwardRef((props, ref)=>{
    <input ref={ref} {...props}/>
}
)
export default function ForwardRefExample(){
    const inputRef = useRef(null);
    return (<>
    <MyInput ref={inputRef}/>
    </>)
}
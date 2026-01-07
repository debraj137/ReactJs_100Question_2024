import { useEffect, useState } from "react";

function useWindowResize() {
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    });

    useEffect(()=>{
        function handleResieze() {
        setWindowSize({
            width: window.innerWidth,
            height: window.innerHeight
        })
    }

    window.addEventListener('resize', handleResieze);

    return ()=>{
        window.removeEventListener('resize',handleResieze);
    }
    },[])

    return windowSize
}
export default useWindowResize;
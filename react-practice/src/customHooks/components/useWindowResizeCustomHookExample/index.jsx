import useWindowResize from "../../useWindowResize";

function WindowResizeCustomHookExample(){
    const {width, height} = useWindowResize();

    return (
        <div>
            <h1>Window Size</h1>
            <p>Width: {width}px</p>
            <p>Height: {height}px</p>
        </div>
    )
}

export default WindowResizeCustomHookExample
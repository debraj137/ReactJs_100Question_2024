function MyComponent({renderProps}){
    return (
        <div>
            <h3>My Component</h3>
            {renderProps()}
        </div>
    )
}

function RenderPropsExample(){
    return (
        <MyComponent renderProps={()=><p>This is render prop!</p>}/>
    )
}

export default RenderPropsExample;
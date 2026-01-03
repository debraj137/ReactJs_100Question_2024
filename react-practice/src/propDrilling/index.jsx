function CompA(){
    return (
        <CompB title="Prop Driling"/>
    )
}

function CompB(props){
    return (
        <CompC title={props.title}/>
    )
}

function CompC(props){
    return (
        <PropDrillingExample title={props.title}/>
    )    
}

function PropDrillingExample(props){
    console.log('props',props)
    return <h3>{props.title}</h3>
}

export default CompA;
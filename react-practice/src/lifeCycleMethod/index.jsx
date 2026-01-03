import { Component } from "react";

class LifeCycleMethod extends Component{
    componentDidMount(){
        console.log('Component did mount');
    }
    componentDidUpdate(prevProps, prevState){
        console.log('component updated');
    }
    componentWillUnmount(){
        console.log('component will unmount');
    }
    render(){
        return <div>Lifecycle methods</div>
    }
}

export default LifeCycleMethod;
import { Component } from "react";

class ClassBasedStateExample extends Component{
    state = {
        count: 0
    }

    render(){
        return(
            <h1>Count: {this.state.count}</h1>
        )
    }
}

export  default ClassBasedStateExample
import { Component } from "react";

class ClassBasedStateExample extends Component {
    state = {
        count: 0
    }

    handleClick = ()=>{
        //incorrect way
        // this.state.count=this.state.count+1;

        this.setState({count: this.state.count+1},
            ()=>{
                console.log("State updated: ",this.state.count)
            }
        )
    }

    render() {
        return (
            <div>
                <h1>Count: {this.state.count}</h1>
                <button onClick={this.handleClick}>Increase Count</button>
            </div>

        )
    }
}

export default ClassBasedStateExample
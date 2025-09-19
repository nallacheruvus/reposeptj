import React from "react";
import CompChd from "./CompChd";

class CompPar extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            a:''
        }
    }

    render() {
        return <div className="jumbotron">
            <p>Parent area</p>
            <input type="text" onChange={(e) => this.setState({ a: e.target.value })} />
            <br /><hr /><br />     <br /><hr /><br />
            <CompChd a={this.state.a} />
        </div>
    }
}

export default CompPar;
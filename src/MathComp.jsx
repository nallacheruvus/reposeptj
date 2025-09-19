import React from "react";
import LogComp from "./LogComp";
import SqrtComp from "./SqrtComp";
import PowComp from "./PowComp";

class MathComp extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            a:0
        }
    }
    render() {
        return <>
            Select a number:<input type="number" onChange={(e)=>this.setState({a:e.target.value})} /><br /><br />
            <LogComp a={this.state.a} />
            <br /><hr /><br />
            <SqrtComp a={this.state.a} />
            <br /><hr /><br />
            <PowComp a={this.state.a} />
        </>
    }
}

export default MathComp;
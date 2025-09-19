import React from "react";

class CompChd extends React.Component{
    render() {
        return <>
             <p>Child area</p>
            <label className="btn btn-info">{ this.props.a}</label>
            <br /><hr /><br />
        </>
    }
}

export default CompChd;
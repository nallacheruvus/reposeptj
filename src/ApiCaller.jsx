import React from "react";

class ApiCallerA extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            data:[]
        }
    }

    componentDidMount() {
        fetch("https://api.thecatapi.com/v1/images/search?limit=10")
            .then(a => a.json())
            .then(b => this.setState({ data: b }));
    }

    render() {
        return <>
            <table className="table table-striped">
                <thead>
                    <tr><th>Id</th><th>Image</th></tr>
                </thead>
                <tbody>
                    {
                        this.state.data.map(n => <tr><td>{n.id}</td><td><img src={ n.url} /></td></tr>)
                    }
                </tbody>    
            </table>
        </>
    }

}

export default ApiCallerA;
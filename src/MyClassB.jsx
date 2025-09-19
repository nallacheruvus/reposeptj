import React from "react";

class MyCompC extends React.Component{
    myStyle = {
        'color': 'red',
        'backgroundColor': 'yellow',
       'textAlign':'center'
    }
    render() {
        return <>
            <h1 style={{color:'rebeccapurple',backgroundColor:'aquamarine',borderRadius:'10px',textAlign:'center',border:'2px'}}>Welcome to React Class Component</h1>
            <p style={this.myStyle}>Hai test para</p>
            <button className="btn btn-primary">Click Me</button>
            <div className="alert alert-primary">
                <h1>Welcome to boot strap in react</h1>
            </div>
            <br />
            <div className="alert alert-danger">
                <h1>Welcome to boot strap in react</h1>
            </div>
            <br />
            <div className="alert alert-warning">
                <h1>Welcome to boot strap in react</h1>
            </div>
            <br />
            <div className="alert alert-info">
                <h1>Welcome to boot strap in react</h1>
            </div>
            <table className="table table-striped">
                <thead><tr><th>Number</th><th>Root</th></tr></thead>
                <tbody>
                      {
                
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                    .map(n => <tr><td>Sqrt({n})</td><td>{ Math.sqrt(n)}</td></tr>)
        }
                </tbody>
            </table>
        </>
    }
}


export default MyCompC;
 
function MyCompD(props) {
     var myStyle = {
        'color': 'green',
        'backgroundColor': 'red',
       'textAlign':'right'
    }
    return <>
             <h1 style={{color:'rebeccapurple',backgroundColor:'aquamarine',borderRadius:'10px',textAlign:'center',border:'2px'}}>Welcome to React Class Component</h1>
            <p style={myStyle}>Test paragraph</p>
            <button className="btn btn-primary">Click Me</button>
            <div className="alert alert-primary">
                <h1>Welcome to boot strap in reacta</h1>
            </div>
            <br />
            <div className="alert alert-danger">
                <h1>Welcome to boot strap in reactb</h1>
            </div>
            <br />
            <div className="alert alert-warning">
                <h1>Welcome to boot strap in reactc</h1>
            </div>
            <br />
            <div className="alert alert-info">
                <h1>Welcome to boot strap in reactd</h1>
            </div>
            <table className="table table-bordered">
                <thead><tr><th>Number</th><th>Log</th></tr></thead>
                <tbody>
                      {
                
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                    .map(n => <tr><td>Log({n})</td><td>{ Math.log(n)}</td></tr>)
        }
                </tbody>
            </table>
        </>
}

export default MyCompD;
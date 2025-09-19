import { useEffect, useState } from "react";

function ApiCallerC(props) {
    const [data, SetData] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/db").then(a => a.json()).then(b => SetData(b));
    },[])

    return <>
        <table className="table table-striped">
            <thead>
                <tr><th>Username</th><th>Password</th></tr>
            </thead>
            <tbody>
                {
                    data.map(n => <tr key={n.username}><td>{n.username}</td><td>{ n.passwords}</td></tr>)
                }
            </tbody>

            <tfoot>
                <tr><td>&copy;all rights reserved Satish N</td></tr>
            </tfoot>
        </table>
    </>
}

export default ApiCallerC;
import { useEffect, useState } from "react";

function ApiCallerB(props) {
    const [data, SetData] = useState([]);
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos')
            .then(a => a.json())
            .then(b => SetData(b));
        
     }, []);
    return <>
        <table className="table table-horizontal">
            <thead>
                <tr><th>Id</th><th>Title</th></tr>
            </thead>
            <tbody>
                {
                    data.map(n => <tr key={n.id}><td>{n.id}</td><td>{ n.title}</td></tr>)
                }
            </tbody>
            </table>
        </>
}

export default ApiCallerB;
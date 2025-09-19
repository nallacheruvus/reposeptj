import { useState } from "react";

function ApiCallerD(props) {
    const [uname, SetUname] = useState('');
    const [pass, SetPass] = useState('');

    return <>
        <form onSubmit={(e) => {
            e.preventDefault();
            alert(uname + " " + pass);
            var que = "http://localhost:3000/ins/" + uname + "/" + pass;
            fetch(que).then(a => a.json()).then(b => console.log(b));
        }}>
        <table className="table table-horizontal">
            <thead><tr><th></th><th></th></tr></thead>
            <tbody>
                <tr><td>username</td><td><input type="text" name="uname" onChange={(e)=>SetUname(e.target.value)} /> </td></tr>
                <tr><td>Password</td><td><input type="text" name="pass" onChange={(e)=>SetPass(e.target.value)} /></td></tr>
                <tr><td><input className="btn btn-primary" type="submit" value="Register" /></td>
                    <td><input className="btn btn-danger" type="reset" value="Cancel" /></td></tr>
             </tbody>   
            </table>
        </form>
    </>
}

export default ApiCallerD;
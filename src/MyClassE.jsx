import { useState } from "react";


function MyClassF(props) {
    //Hook
    const [anabella, SetAnabella] = useState('');
    const [satish, SetSatish] = useState(0);

    return <>
        <button value="My Button" onClick={(e) => SetAnabella(e.target.value)}>click</button>
        <br />{anabella}
        <br/>
        <input type="text" onChange={(e)=>SetAnabella(e.target.value)} />
        <input type="number" onChange={(e) => SetSatish(e.target.value)} />
        <br />
        { satish}
    </>
}

export default MyClassF;
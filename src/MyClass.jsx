import React from "react";

class MyComp extends React.Component{
    render() {
        return <>
            <ul>
                {
                    ['Godzilla', 'Warriors', 'Spiderman', 'Batman', 'Phantom']
                        .map(n => <li>{ n.toUpperCase()}</li>)
                }
            </ul>
        </>
    }
}


export default MyComp;
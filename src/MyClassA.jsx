 const MyCompB=(props) =>{
    return <>
        <table border={"1"}>
            {
                
            [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                    .map(n => <tr><td>Sqrt({n})</td><td>{ Math.sqrt(n)}</td></tr>)
        }</table>
    </>
}

export default MyCompB;
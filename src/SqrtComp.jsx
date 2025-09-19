function SqrtComp(props) {
    return <>
             <div className="alert alert-primary">
            <p>Sqrt({props.a})={ Math.sqrt(props.a)}</p>
            </div>
        </>
}

export default SqrtComp;
function LogComp(props) {
    return <>
        <div className="alert alert-danger">
            <p>Log({props.a})={ Math.log(props.a)}</p>
            </div>
        </>
}

export default LogComp;
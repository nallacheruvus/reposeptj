function PowComp(props) {
    return <>
             <div className="alert alert-info">
            <p>Pow({props.a},2)={ Math.pow(props.a,2)}</p>
            </div>
        </>
}

export default PowComp;
const Counter = (props) => {
    return (
        <div className="d-flex flex-wrap justify-content-center gap-2 gap-md-3">


            <div className="digit fifth">{props.fifthNumber}</div>
            <div className="digit fourth">{props.fourthNumber}</div>
            <div className="digit third">{props.thirdNumber}</div>
            <div className="digit second">{props.secondNumber}</div>
            <div className="digit first">{props.firstNumber}</div>
        </div>
    );
}

export default Counter
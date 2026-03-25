import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

// Facu, la de cambios q he tenido q hacer para q todo sea responsive adecuadamente no tiene sentido, espero que lo aprecies xD
import Counter from "./Counter";
import Countdown from "./Countdown";

const Home = (props) => {

	if (props.view === "countdown") {
		return <Countdown setView={props.setView} />;
	}

	return (
		<div className="container-fluid vh-100 d-flex flex-column justify-content-center align-items-center bg-dark text-white text-center px-3">
			
			<h1 className="mb-4">Time waiting</h1>

			<Counter 
				firstNumber={props.first}
				secondNumber={props.second}
				thirdNumber={props.third}
				fourthNumber={props.fourth}
				fifthNumber={props.fifth}
			/>

			<p 
				className="mt-4 comming"
				style={{cursor: "pointer"}}
				onClick={() => props.setView("countdown")}
			>
				Click here to see what is coming!
			</p>

		</div>
	);
};

export default Home;
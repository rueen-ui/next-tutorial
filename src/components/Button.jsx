'use client';

const Button = () => {
	return (
		<button className="btn btn-ghost" onClick={ () =>
		alert('Here we go!')}>Click me (client event)</button>
	 );
}

export default Button;

'use client';

async function getMessageFromApi(params) {
	const res = await fetch('/api/hello');
	return res.json();
}

const ButtonGetRequest = () => {
	const clickHandler = async () => {
		const {message} = await getMessageFromApi();
		alert(message);
	}

	return (
		<button className="btn btn-ghost" onClick={clickHandler}>Make get request (client)</button>
	 );
}

export default ButtonGetRequest;

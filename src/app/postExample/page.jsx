import {createHelloGreeting} from '@/lib/hello';

const PostExample = () => {
	const {message} = createHelloGreeting('Andrey');

	return (
		<section className="content">
			<h2 className="section-title">Post request</h2>
			{message && <h3>{message}</h3>}
		</section>
	 );
}

export default PostExample;

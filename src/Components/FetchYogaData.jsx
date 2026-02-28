import React from 'react';
import UseFetch from './UseFetch';
import './FetchData.css';

const FetchYogaData = () => {
	const [data] = UseFetch('https://api.npoint.io/4459a9a10e43812e1152');
	console.log(data);

	return (
		<div className="fetch-yoga-data">
			<h2>Yoga Benefits</h2>
			{data && data.map((e, index) => (
				<div key={index} className="yoga-item">
					<h3>{e.name}</h3>
					<p><strong>Benefits:</strong> {e.benefits}</p>
					<p><strong>Duration:</strong> {e.time_duration}</p>
				</div>
			))}
		</div>
	);
};

export default FetchYogaData;

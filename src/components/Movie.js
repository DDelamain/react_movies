import './Movie.css';

function Movie(props)
{
	return (
		<div className="card">
			<img src={props.Poster} />
			<h3>{props.Title}</h3>
			<h4>{props.Year}</h4>
			<div className="type">{props.Type}</div>
		</div>
	)
}
export default Movie;
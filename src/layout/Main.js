import React from 'react';
import './Main.css';
import MovieList from '../components/MovieList';
import Preloader from '../components/Preloader';

class Main extends React.Component
{
	state =
		{
			movies:[]
		}
	componentDidMount()
	{
		fetch('https://www.omdbapi.com/?t=The%20Transporter&apikey=ee17850a')
			.then(response => response.json())
			.then(data => this.setState({movies:data.Search}))
	}
	render()
	{
		return (
			<main>
				{
				this.state.movies.length==0 ?
				<Preloader/> :
				<MovieList movies={this.state.movies} />
				}
			</main>
		)
	}
}
export default Main;
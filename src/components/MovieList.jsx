import "./MoviesList.css";

const MovieList = ({ movies, actors}) => 
	{ 
		return ( 
			<div className="movie-list"> 
			<h2>Movies</h2>
			<ul >
				{movies.map((movie) => ( 
					<li className="movies"
					key={movie.id}> 
						{movie.name} 
						({movie.year}) 
					</li> 
					)
				)}
			</ul> 
			</div> 
			); 
		}; 

export default MovieList; 

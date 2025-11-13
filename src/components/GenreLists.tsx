import useGenre from '@/hooks/useGenre';

const GenreLists = () => {
	const { genre, setGenre, error, setError, isLoading, setLoading } =
		useGenre();

	return (
		<ul>
			{genre.map((g) => (
				<li key={g.id}>{g.name}</li>
			))}
		</ul>
	);
};

export default GenreLists;

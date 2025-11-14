import useGenre from '@/hooks/useGenre';

const GenreLists = () => {
	const { data } = useGenre();

	return (
		<ul>
			{data.map((g) => (
				<li key={g.id}>{g.name}</li>
			))}
		</ul>
	);
};

export default GenreLists;

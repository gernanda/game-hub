import { Text } from '@chakra-ui/react';
import UseGames from '@/hooks/useGames';

const GameGrid = () => {
	const { games, error } = UseGames();

	return (
		<>
			{error && <Text>{error}</Text>}
			<ul key={''}>
				{games.map((g) => (
					<li key={g.id}>{g.name}</li>
				))}
			</ul>
		</>
	);
};

export default GameGrid;

import { SimpleGrid, Text } from '@chakra-ui/react';
import UseGames from '@/hooks/useGames';
import GameCard from './GameCard';

const GameGrid = () => {
	const { games, error } = UseGames();

	return (
		<>
			{error && <Text>{error}</Text>}
			<SimpleGrid columns={{ sm: 1, md: 2, lg: 3 }} padding={'10px'} gap={10}>
				{games.map((g) => (
					<GameCard key={g.id} game={g} />
				))}
			</SimpleGrid>
		</>
	);
};

export default GameGrid;

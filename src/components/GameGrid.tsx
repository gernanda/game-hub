import { HStack, SimpleGrid, Text } from '@chakra-ui/react';
import UseGames from '@/hooks/useGames';
import GameCard from './GameCard';
import GameCardSkeleton from './GameCardSkeleton';

const GameGrid = () => {
	const { games, error, isLoading } = UseGames();
	const skeletons = [1, 2, 3, 4, 5, 6];

	return (
		<>
			{error && <Text>{error}</Text>}
			<SimpleGrid columns={{ sm: 1, md: 2, lg: 3 }} padding={'10px'} gap={10}>
				{isLoading && skeletons.map((s) => <GameCardSkeleton key={s} />)}
				{games.map((g) => (
					<GameCard key={g.id} game={g} />
				))}
			</SimpleGrid>
		</>
	);
};

export default GameGrid;

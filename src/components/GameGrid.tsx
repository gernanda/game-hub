import { HStack, SimpleGrid, Text } from '@chakra-ui/react';
import UseGames, { Platform } from '@/hooks/useGames';
import GameCard from './GameCard';
import GameCardSkeleton from './GameCardSkeleton';
import GameCardContainer from './GameCardContainer';
import { Genre } from '@/hooks/useGenre';
import usePlatforms from '@/hooks/usePlatforms';

interface Props {
	selectedGenre: Genre | null;
	selectedPlatform: Platform | null;
}

const GameGrid = ({ selectedGenre, selectedPlatform }: Props) => {
	const { data, error, isLoading } = UseGames(selectedGenre, selectedPlatform);

	const skeletons = [1, 2, 3, 4, 5, 6];

	return (
		<>
			{error && <Text>{error}</Text>}
			<SimpleGrid columns={{ sm: 1, md: 2, lg: 3 }} padding={'10px'} gap={3}>
				{isLoading &&
					skeletons.map((s) => (
						<GameCardContainer key={s}>
							<GameCardSkeleton />
						</GameCardContainer>
					))}
				{data.map((g) => (
					<GameCardContainer key={g.id}>
						<GameCard game={g} />
					</GameCardContainer>
				))}
			</SimpleGrid>
		</>
	);
};

export default GameGrid;

import { GameQuery } from '@/App';
import { Heading, Text } from '@chakra-ui/react';

interface Props {
	gameQuery: GameQuery;
}

const GameHeading = ({ gameQuery }: Props) => {
	return (
		<Heading as={'h1'} marginY={5} fontSize={'5xl'}>
			{gameQuery.platform?.name} {gameQuery.genre?.name} Games
		</Heading>
	);
};

export default GameHeading;

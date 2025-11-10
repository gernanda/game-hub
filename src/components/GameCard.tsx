import { Game } from '@/hooks/useGames';
import { Card, CardBody, Heading, Image } from '@chakra-ui/react';

const GameCard = ({ game }: { game: Game }) => {
	return (
		<Card.Root borderRadius={10} overflow={'hidden'}>
			<Image src={game.background_image} />
			<CardBody>
				<Heading fontSize={'1xl'}>{game.name}</Heading>
			</CardBody>
		</Card.Root>
	);
};

export default GameCard;

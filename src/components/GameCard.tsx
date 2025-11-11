import { Game } from '@/hooks/useGames';
import { Card, CardBody, Heading, HStack, Image, Text } from '@chakra-ui/react';
import PlatformIconsList from './PlatformIconsList';
import CriticScore from './CriticScore';
import getCroppedImageUrl from '@/services/imageUrl';

const GameCard = ({ game }: { game: Game }) => {
	return (
		<Card.Root borderRadius={10} overflow={'hidden'}>
			<Image src={getCroppedImageUrl(game.background_image)} />
			<CardBody>
				<Heading fontSize={'1xl'}>{game.name}</Heading>
				<HStack justifyContent={'space-between'}>
					<PlatformIconsList
						platforms={game.parent_platforms.map((p) => p.platform)}
					/>
					<CriticScore score={game.metacritic} />
				</HStack>
			</CardBody>
		</Card.Root>
	);
};

export default GameCard;

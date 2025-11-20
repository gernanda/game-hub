import useGenre, { Genre } from '@/hooks/useGenre';
import getCroppedImageUrl from '@/services/imageUrl';
import {
	HStack,
	Image,
	Text,
	List,
	Spinner,
	Button,
	Heading,
} from '@chakra-ui/react';

interface Props {
	onSelectedGenre: (genre: Genre) => void;
	selectedGenre: Genre | null;
}

const GenreLists = ({ onSelectedGenre, selectedGenre }: Props) => {
	const { data, isLoading, error } = useGenre();

	return (
		<>
			<Heading>Genres</Heading>
			{isLoading && <Spinner />}
			{error && <Text>{error}</Text>}
			<List.Root>
				{data.map((g) => (
					<List.Item listStyleType={'none'} key={g.id} paddingY={'5px'}>
						<HStack>
							<Image
								boxSize={'32px'}
								borderRadius={8}
								objectFit={'cover'}
								src={getCroppedImageUrl(g.image_background)}
							/>
							<Button
								variant="ghost"
								whiteSpace={'normal'}
								width={'100%'}
								justifyContent={'flex-start'}
								textAlign={'left'}
								onClick={() => onSelectedGenre(g)}
								fontWeight={g.name === selectedGenre?.name ? 1 : 0}>
								{g.name}
							</Button>
						</HStack>
					</List.Item>
				))}
			</List.Root>
		</>
	);
};

export default GenreLists;

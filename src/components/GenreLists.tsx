import useGenre, { Genre } from '@/hooks/useGenre';
import getCroppedImageUrl from '@/services/imageUrl';
import {
	HStack,
	Image,
	Text,
	List,
	ListItem,
	Spinner,
	Button,
} from '@chakra-ui/react';

interface Props {
	onSelectedGenre: (genre: Genre) => void;
	selectedGenre: Genre | null;
}

const GenreLists = ({ onSelectedGenre, selectedGenre }: Props) => {
	const { data, isLoading, error } = useGenre();

	return (
		<>
			{isLoading && <Spinner />}
			{error && <Text>{error}</Text>}
			<List.Root>
				{data.map((g) => (
					<List.Item listStyleType={'none'} key={g.id} paddingY={'5px'}>
						<HStack>
							<Image
								boxSize={'32px'}
								borderRadius={8}
								src={getCroppedImageUrl(g.image_background)}
							/>
							<Button
								variant="ghost"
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

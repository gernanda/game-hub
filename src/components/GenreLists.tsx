import useGenre from '@/hooks/useGenre';
import getCroppedImageUrl from '@/services/imageUrl';
import { HStack, Image, Text, List, ListItem, Spinner } from '@chakra-ui/react';

const GenreLists = () => {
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
							<Text>{g.name}</Text>
						</HStack>
					</List.Item>
				))}
			</List.Root>
		</>
	);
};

export default GenreLists;

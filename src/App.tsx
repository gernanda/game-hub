import { Grid, GridItem } from '@chakra-ui/react';
import NavBar from './components/NavBar';
import GameGrid from './components/GameGrid';
import GenreLists from './components/GenreLists';
import { useState } from 'react';
import { Genre } from './hooks/useGenre';
import PlatformSelector from './components/PlatformSelector';

const App = () => {
	const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);

	const handleonSelectedGenre = (g: Genre) => {
		setSelectedGenre(g);
	};

	return (
		<>
			<Grid
				templateAreas={{
					base: '"nav" "main"',
					md: '"nav nav" "aside main"',
					lg: `"nav nav" "aside main"`,
				}}
				templateColumns={{
					base: '1fr',
					md: '200px 1fr',
					lg: '200px 1fr',
				}}>
				<GridItem area={'nav'}>
					<NavBar />
				</GridItem>

				<GridItem
					display={{ base: 'none', md: 'block', lg: 'block' }}
					area={'aside'}
					paddingX={5}>
					<GenreLists
						onSelectedGenre={handleonSelectedGenre}
						selectedGenre={selectedGenre}
					/>
				</GridItem>

				<GridItem area={'main'}>
					<PlatformSelector />
					<GameGrid selectedGenre={selectedGenre} />
				</GridItem>
			</Grid>
		</>
	);
};

export default App;

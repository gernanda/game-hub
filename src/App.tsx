import { Grid, GridItem } from '@chakra-ui/react';
import NavBar from './components/NavBar';
import GameGrid from './components/GameGrid';
import GenreLists from './components/GenreLists';
import { useState } from 'react';
import { Genre } from './hooks/useGenre';
import PlatformSelector from './components/PlatformSelector';
import { Platform } from './hooks/useGames';

const App = () => {
	const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
	const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(
		null
	);

	const handleonSelectedGenre = (g: Genre) => {
		setSelectedGenre(g);
	};

	const handleSelectedPlatform = (p: Platform) => {
		setSelectedPlatform(p);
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
					<PlatformSelector
						selectedPlatform={selectedPlatform}
						onselectPlatfrom={handleSelectedPlatform}
					/>
					<GameGrid
						selectedGenre={selectedGenre}
						selectedPlatform={selectedPlatform}
					/>
				</GridItem>
			</Grid>
		</>
	);
};

export default App;

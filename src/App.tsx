import { Grid, GridItem } from '@chakra-ui/react';
import NavBar from './components/NavBar';
import GameGrid from './components/GameGrid';
import GenreLists from './components/GenreLists';
import { useState } from 'react';
import { Genre } from './hooks/useGenre';
import PlatformSelector from './components/PlatformSelector';
import { Platform } from './hooks/useGames';

export interface GameQuery {
	genre: Genre | null;
	platform: Platform | null;
}

const App = () => {
	const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery);

	const handleonSelectedGenre = (g: Genre) => {
		setGameQuery({ ...gameQuery, genre: g });
	};

	const handleSelectedPlatform = (p: Platform) => {
		setGameQuery({ ...gameQuery, platform: p });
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
						selectedGenre={gameQuery.genre}
					/>
				</GridItem>

				<GridItem area={'main'}>
					<PlatformSelector
						selectedPlatform={gameQuery.platform}
						onselectPlatfrom={handleSelectedPlatform}
					/>
					<GameGrid gameQuery={gameQuery} />
				</GridItem>
			</Grid>
		</>
	);
};

export default App;

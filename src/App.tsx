import { Grid, GridItem } from '@chakra-ui/react';
import NavBar from './components/NavBar';
import GameGrid from './components/GameGrid';
import GenreLists from './components/GenreLists';

const App = () => {
	return (
		<>
			<Grid
				templateAreas={{
					base: '"nav" "main"',
					md: '"nav nav" "aside main"',
					lg: `"nav nav" "aside main"`,
				}}>
				<GridItem area={'nav'}>
					<NavBar />
				</GridItem>

				<GridItem
					display={{ base: 'none', md: 'block', lg: 'block' }}
					area={'aside'}>
					<GenreLists />
				</GridItem>

				<GridItem area={'main'}>
					<GameGrid />
				</GridItem>
			</Grid>
		</>
	);
};

export default App;

import { Grid, GridItem } from '@chakra-ui/react';
import NavBar from './components/NavBar';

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
					area={'aside'}
					bg={'gold'}>
					Aside
				</GridItem>

				<GridItem area={'main'} bg={'dodgerblue'}>
					Main
				</GridItem>
			</Grid>
		</>
	);
};

export default App;

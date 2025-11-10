import { Button, HStack, Image, Text } from '@chakra-ui/react';
import optionStop from '../assets/option-stop.webp';
import { useColorMode } from './ui/color-mode';

const NavBar = () => {
	const { toggleColorMode } = useColorMode();
	return (
		<HStack>
			<Image boxSize={'60px'} src={optionStop} />
			<Text>NavBar</Text>
			<Button variant={'outline'} onClick={toggleColorMode}>
				Toggle
			</Button>
		</HStack>
	);
};

export default NavBar;

import { HStack, Image, Text } from '@chakra-ui/react';
import optionStop from '../assets/option-stop.webp';

const NavBar = () => {
	return (
		<HStack>
			<Image boxSize={'60px'} src={optionStop} />
			<Text>NavBar</Text>
		</HStack>
	);
};

export default NavBar;

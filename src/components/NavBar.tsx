import { HStack, Image } from '@chakra-ui/react';
import optionStop from '../assets/option-stop.webp';
import ColorModeSwitch from './ColorModeSwitch';

const NavBar = () => {
	return (
		<HStack justifyContent={'space-between'} padding={'20px'}>
			<Image boxSize={'60px'} src={optionStop} />
			<ColorModeSwitch />
		</HStack>
	);
};

export default NavBar;

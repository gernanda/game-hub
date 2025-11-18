import { HStack, Image } from '@chakra-ui/react';
import optionStop from '../assets/option-stop.webp';
import ColorModeSwitch from './ColorModeSwitch';
import SearchInput from './SearchInput';

const NavBar = () => {
	return (
		<HStack padding={'20px'}>
			<Image boxSize={'60px'} src={optionStop} />
			<SearchInput />
			<ColorModeSwitch />
		</HStack>
	);
};

export default NavBar;

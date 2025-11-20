import { HStack, Image } from '@chakra-ui/react';
import optionStop from '../assets/option-stop.webp';
import ColorModeSwitch from './ColorModeSwitch';
import SearchInput from './SearchInput';

interface Props {
	onSearch: (search: string) => void;
}

const NavBar = ({ onSearch }: Props) => {
	return (
		<HStack padding={'20px'}>
			<Image boxSize={'60px'} src={optionStop} />
			<SearchInput onSearch={onSearch} />
			<ColorModeSwitch />
		</HStack>
	);
};

export default NavBar;

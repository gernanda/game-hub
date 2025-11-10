import { HStack, Switch } from '@chakra-ui/react';
import { useColorMode } from './ui/color-mode';

const ColorModeSwitch = () => {
	const { toggleColorMode } = useColorMode();

	return (
		<HStack>
			<Switch.Root colorPalette={'gray'} onCheckedChange={toggleColorMode}>
				<Switch.HiddenInput />
				<Switch.Control />
			</Switch.Root>
		</HStack>
	);
};

export default ColorModeSwitch;

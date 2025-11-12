import { Box } from '@chakra-ui/react';
import { ReactNode } from 'react';

interface Props {
	children: ReactNode;
}

const GameCardContainer = ({ children }: Props) => {
	return (
		<Box
			width={{ sm: '600px', md: '375px', lg: '300px' }}
			borderRadius={10}
			overflow={'hidden'}>
			{children}
		</Box>
	);
};

export default GameCardContainer;

import usePlatforms from '@/hooks/usePlatforms';
import { Button, Menu, Portal, Text } from '@chakra-ui/react';
import { BsChevronDown } from 'react-icons/bs';

const PlatformSelector = () => {
	const { data, error } = usePlatforms();

	return (
		<>
			{error && <Text>{error}</Text>}
			<Menu.Root>
				<Menu.Trigger asChild marginX={'0.6rem'}>
					<Button bg={'gray.800'} color={'white'}>
						<BsChevronDown style={{ marginRight: '0.5rem' }} />
						Platforms
					</Button>
				</Menu.Trigger>
				<Portal>
					<Menu.Positioner>
						<Menu.Content bg={'gray.800'}>
							{data.map((p) => (
								<Menu.Item value={p.name}>{p.name}</Menu.Item>
							))}
						</Menu.Content>
					</Menu.Positioner>
				</Portal>
			</Menu.Root>
		</>
	);
};

export default PlatformSelector;

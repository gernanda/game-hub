import { Platform } from '@/hooks/useGames';
import usePlatforms from '@/hooks/usePlatforms';
import { Button, Menu, Portal, Text } from '@chakra-ui/react';
import { BsChevronDown } from 'react-icons/bs';

interface Props {
	onselectPlatfrom: (platform: Platform) => void;
	selectedPlatform: Platform | null;
}

const PlatformSelector = ({ onselectPlatfrom, selectedPlatform }: Props) => {
	const { data, error } = usePlatforms();

	return (
		<>
			{error && <Text>{error}</Text>}
			<Menu.Root>
				<Menu.Trigger>
					<Button bg="gray.800" color="white" marginX="0.6rem">
						<BsChevronDown style={{ marginRight: '0.5rem' }} />
						{selectedPlatform?.name || 'Platforms'}
					</Button>
				</Menu.Trigger>
				<Portal>
					<Menu.Positioner>
						<Menu.Content>
							{data.map((p) => (
								<Menu.Item
									value={p.name}
									key={p.id}
									onClick={() => onselectPlatfrom(p)}>
									{p.name}
								</Menu.Item>
							))}
						</Menu.Content>
					</Menu.Positioner>
				</Portal>
			</Menu.Root>
		</>
	);
};

export default PlatformSelector;

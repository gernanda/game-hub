import { Button, Menu, Portal, Text } from '@chakra-ui/react';
import { BsChevronDown } from 'react-icons/bs';

interface Props {
	onselectSort: (sort: string) => void;
	sortlabel: string;
}

const SortSelector = ({ onselectSort, sortlabel }: Props) => {
	const sortOrders = [
		{ value: '', label: 'Relevance' },
		{ value: '-added', label: 'Date added' },
		{ value: 'name', label: 'Name' },
		{ value: '-released', label: 'Release date' },
		{ value: '-metacritic', label: 'Popularity' },
		{ value: '-rating', label: 'Average rating' },
	];

	const sortObject = sortOrders.find((o) => o.value === sortlabel);

	return (
		<>
			<Menu.Root>
				<Menu.Trigger as={Button} bg="gray.800" color="white" marginX="0.6rem">
					<BsChevronDown style={{ marginRight: '0.5rem' }} />
					{sortObject?.label || 'Relevance'}
				</Menu.Trigger>
				<Portal>
					<Menu.Positioner>
						<Menu.Content>
							{sortOrders.map((s) => (
								<Menu.Item
									value={s.value}
									key={s.value}
									onClick={() => {
										onselectSort(s.value);
									}}>
									{s.label}
								</Menu.Item>
							))}
						</Menu.Content>
					</Menu.Positioner>
				</Portal>
			</Menu.Root>
		</>
	);
};

export default SortSelector;

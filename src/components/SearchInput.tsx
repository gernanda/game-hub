import { Input, InputGroup } from '@chakra-ui/react';
import { BsSearch } from 'react-icons/bs';

const SearchInput = () => {
	return (
		<InputGroup startElement={<BsSearch />}>
			<Input
				borderRadius={20}
				placeholder="Search Games..."
				variant={'outline'}
			/>
		</InputGroup>
	);
};

export default SearchInput;

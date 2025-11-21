import { Image, ImageProps } from '@chakra-ui/react';
import ring from '../assets/ring of health.webp';
import talisman from '../assets/talisman of evasion.webp';
import van from '../assets/van guard.webp';

interface Props {
	rating: number;
}

const Emoji = ({ rating }: Props) => {
	if (rating < 3) return null;

	const emojiMap: { [key: number]: ImageProps } = {
		3: { src: ring, alt: 'ring' },
		4: { src: talisman, alt: 'talisman' },
		5: { src: van, alt: 'van' },
	};

	return <Image {...emojiMap[rating]} boxSize={'15px'} marginTop={1} />;
};

export default Emoji;

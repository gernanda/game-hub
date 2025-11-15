import {
	FaWindows,
	FaPlaystation,
	FaXbox,
	FaApple,
	FaLinux,
	FaAndroid,
} from 'react-icons/fa';
import { MdPhoneIphone } from 'react-icons/md';
import { SiNintendo } from 'react-icons/si';
import { BsGlobe } from 'react-icons/bs';
import { Platform } from '@/hooks/useGames';
import { HStack, Icon, Text } from '@chakra-ui/react';
import { IconType } from 'react-icons/lib';

interface Props {
	platforms: Platform[];
}

const PlatformIconsList = ({ platforms }: Props) => {
	const iconMap: { [key: string]: IconType } = {
		pc: FaWindows,
		playstation: FaPlaystation,
		xbox: FaXbox,
		web: BsGlobe,
		android: FaAndroid,
		nintendo: SiNintendo,
		mac: FaApple,
		linux: FaLinux,
		ios: MdPhoneIphone,
	};

	return (
		<HStack marginY={2}>
			{platforms.map((p) => (
				<Icon key={p.id} as={iconMap[p.slug]} color={'gray.500'} />
			))}
		</HStack>
	);
};

export default PlatformIconsList;

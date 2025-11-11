import { Card, CardBody, Skeleton, SkeletonText } from '@chakra-ui/react';

const GameCardSkeleton = () => {
	return (
		<Card.Root width={{ sm: '600px', md: '375px', lg: '300px' }}>
			<Skeleton height={'200px'}></Skeleton>
			<CardBody>
				<SkeletonText></SkeletonText>
			</CardBody>
		</Card.Root>
	);
};

export default GameCardSkeleton;

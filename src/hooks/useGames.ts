import useData from './useData';
import { Genre } from './useGenre';

export interface Platform {
	id: number;
	name: string;
	slug: string;
}

export interface Game {
	id: number;
	name: string;
	background_image: string;
	parent_platforms: { platform: Platform }[];
	metacritic: number;
}

const UseGames = (genre: Genre | null, platform: Platform | null) =>
	useData<Game>(
		'/games',
		{ params: { genres: genre?.id, platform: platform?.id } },
		[genre?.id, platform?.id]
	);

export default UseGames;

import apiClient from '@/services/apiClient';
import { CanceledError } from 'axios';
import { useEffect, useState } from 'react';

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

interface FetchGamesResponse {
	count: number;
	results: Game[];
}

const UseGames = () => {
	const [games, setGames] = useState<Game[]>([]);
	const [error, setError] = useState('');

	useEffect(() => {
		const controller = new AbortController();

		apiClient
			.get<FetchGamesResponse>('/games', { signal: controller.signal })
			.then((r) => setGames(r.data.results))
			.catch((er) => {
				if (er instanceof CanceledError) return;
				setError(er.message);
			});

		return () => controller.abort();
	}, []);

	return { games, error, setGames, setError };
};

export default UseGames;

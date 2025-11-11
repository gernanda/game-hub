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
	const [isLoading, setLoading] = useState(false);

	useEffect(() => {
		const controller = new AbortController();

		setLoading(true);
		apiClient
			.get<FetchGamesResponse>('/games', { signal: controller.signal })
			.then((r) => {
				setGames(r.data.results);
				setLoading(false);
			})
			.catch((er) => {
				if (er instanceof CanceledError) return;
				setError(er.message);
				setLoading(false);
			});

		return () => controller.abort();
	}, []);

	return { games, error, setGames, setError, isLoading, setLoading };
};

export default UseGames;

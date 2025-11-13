import { useEffect, useState } from 'react';
import apiClient from '@/services/apiClient';
import { CanceledError } from 'axios';

interface Genre {
	id: number;
	name: string;
}

interface FetchGenreResponse {
	count: number;
	results: Genre[];
}

const useGenre = () => {
	const [genre, setGenre] = useState<Genre[]>([]);
	const [error, setError] = useState('');
	const [isLoading, setLoading] = useState(false);

	useEffect(() => {
		const controller = new AbortController();

		setLoading(true);

		apiClient
			.get<FetchGenreResponse>('/genres', { signal: controller.signal })
			.then((r) => {
				setGenre(r.data.results);
				setLoading(false);
			})
			.catch((er) => {
				if (er instanceof CanceledError) return;
				setError(er.message);
				setLoading(false);
			});

		return () => controller.abort();
	}, []);

	return { genre, error, setGenre, setError, isLoading, setLoading };
};

export default useGenre;

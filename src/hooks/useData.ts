import apiClient from '@/services/apiClient';
import { AxiosRequestConfig, CanceledError } from 'axios';
import { useEffect, useState } from 'react';

interface fetchResponse<T> {
	count: number;
	results: T[];
}

const useData = <T>(
	endpoint: string,
	requestConfig?: AxiosRequestConfig,
	deps?: any[]
) => {
	const [data, setData] = useState<T[]>([]);
	const [error, setError] = useState('');
	const [isLoading, setLoading] = useState(false);

	useEffect(
		() => {
			const controller = new AbortController();

			setLoading(true);

			apiClient
				.get<fetchResponse<T>>(endpoint, {
					signal: controller.signal,
					...requestConfig,
				})
				.then((r) => {
					setData(r.data.results);
					setLoading(false);
				})
				.catch((er) => {
					if (er instanceof CanceledError) return;
					setError(er.message);
					setLoading(false);
				});

			return () => controller.abort();
		},
		deps ? [...deps] : []
	);

	return { data, error, setData, setError, isLoading, setLoading };
};

export default useData;

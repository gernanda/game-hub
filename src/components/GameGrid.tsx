import React, { useEffect, useState } from 'react';
import apiClient from '@/services/apiClient';
import { Text } from '@chakra-ui/react';

interface Game {
	id: number;
	name: string;
}

interface FetchGamesResponse {
	count: number;
	results: Game[];
}

const GameGrid = () => {
	const [games, setGames] = useState<Game[]>([]);
	const [error, setError] = useState('');

	useEffect(() => {
		apiClient
			.get<FetchGamesResponse>('/games')
			.then((r) => setGames(r.data.results))
			.catch((er) => setError(er.message));
	});
	return (
		<>
			{error && <Text>{error}</Text>}
			<ul key={''}>
				{games.map((g) => (
					<li key={g.id}>{g.name}</li>
				))}
			</ul>
		</>
	);
};

export default GameGrid;

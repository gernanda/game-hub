import axios from 'axios';

export default axios.create({
	baseURL: 'https://api.rawg.io/api',
	params: {
		key: '0e4ee4aaae5747a1aa405bdac6fdb0e1',
	},
});

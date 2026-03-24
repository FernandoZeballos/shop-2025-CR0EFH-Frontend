const axios = require('axios');

async function run() {
    try {
        const login = await axios.post('http://localhost:3001/api/auth/login', { email: 'mama@negocio.com', password: 'Password123' });
        const token = login.data.token;
        console.log('Got token:', token.substring(0, 20) + '...');

        const users = await axios.get('http://localhost:3001/api/auth/users', { headers: { Authorization: `Bearer ${token}` } });
        const testUser = users.data.find(u => u.email === 'test1@google.com');

        if (!testUser) return console.log('No test user found to toggle');
        console.log('Found user to toggle:', testUser.id);

        const toggle = await axios.patch(`http://localhost:3001/api/auth/users/${testUser.id}/toggle-status`, {}, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Toggle success:', toggle.data);
    } catch (e) {
        console.error('API Error:', e.response?.data || e.message);
    }
}

run();

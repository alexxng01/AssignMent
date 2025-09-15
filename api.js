import axios from 'axios';

export const login = async ({ email, password }) => {
  return axios.post(
    'http://localhost:5001/api/auth/login',
    { email, password }, // Change to { username, password } if needed
    { headers: { 'Content-Type': 'application/json' } }
  );
};
import { useState } from 'react';
import { userService } from '../services/userService';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const data = await userService.login(email, password);
            // Navigate based on role
            window.location.href = data.role === 'admin' ? '/admin' : '/user';
        } catch (err) {
            alert('Login failed: ' + err.message);
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
            <button type="submit">Login</button>
        </form>
    );
};

export default Login;
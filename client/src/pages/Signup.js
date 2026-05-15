import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Added Link and useNavigate
import { userService } from '../services/userService';

const Signup = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'user' });
    const navigate = useNavigate(); // Initialize navigate

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await userService.register(formData.username, formData.email, formData.password, formData.role);
            alert('Registration successful! Please login.');
            navigate('/login'); // Automatically redirect to login page
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="signup-container">
            <form onSubmit={handleSubmit}>
                <h2>Create Account</h2>
                <input type="text" placeholder="Username" required onChange={e => setFormData({...formData, username: e.target.value})} />
                <input type="email" placeholder="Email" required onChange={e => setFormData({...formData, email: e.target.value})} />
                <input type="password" placeholder="Password" required onChange={e => setFormData({...formData, password: e.target.value})} />
                <button type="submit">Sign Up</button>
            </form>
            
            {/* Navigation option to Login */}
            <p style={{ marginTop: '15px' }}>
                Already have an account? <Link to="/login">Login here</Link>
            </p>
        </div>
    );
};

export default Signup;
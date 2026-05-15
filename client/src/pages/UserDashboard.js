import { useEffect, useState } from 'react';
import { userService } from '../services/userService';
import { quizService } from '../services/quizService';

const UserDashboard = () => {
    const [stats, setStats] = useState({ hp: 0, experience: 0 });
    const [quizzes, setQuizzes] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            const userStats = await userService.getUserStats();
            const quizList = await quizService.getQuizzes();
            setStats(userStats);
            setQuizzes(quizList);
        };
        loadData();
    }, []);

    return (
        <div>
            <h2>Stats: HP {stats.hp} | XP {stats.experience}</h2>
            <h3>Available Quizzes</h3>
            {quizzes.map(q => (
                <div key={q.quiz_id}>
                    <p>{q.problem}</p>
                    <button onClick={() => window.location.href = `/quiz/${q.quiz_id}`}>Start</button>
                </div>
            ))}
        </div>
    );
};

export default UserDashboard;
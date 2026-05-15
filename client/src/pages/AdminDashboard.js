import { useState, useEffect } from 'react';
import { adminService } from '../services/adminService';

const AdminDashboard = () => {
    // State for user progress/stats
    const [progress, setProgress] = useState([]);
    
    // State for creating a new quiz
    const [newQuiz, setNewQuiz] = useState({ 
        problem: '', 
        options: [
            { option_text: '', is_correct: false },
            { option_text: '', is_correct: false },
            { option_text: '', is_correct: false },
            { option_text: '', is_correct: false }
        ] 
    });

    // 1. Fetch User Stats on component mount
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await adminService.getUserStats();
                setProgress(data);
            } catch (error) {
                console.error("Failed to load user stats:", error);
            }
        };
        fetchStats();
    }, []);

    // Helper: Update text for a specific option
    const handleOptionChange = (index, value) => {
        const updatedOptions = [...newQuiz.options];
        updatedOptions[index].option_text = value;
        setNewQuiz({ ...newQuiz, options: updatedOptions });
    };

    // Helper: Set correct answer (enforces only one correct answer)
    const handleCorrectSelect = (index) => {
        const updatedOptions = newQuiz.options.map((opt, i) => ({
            ...opt,
            is_correct: i === index 
        }));
        setNewQuiz({ ...newQuiz, options: updatedOptions });
    };

    // Post new quiz to backend
    const handleCreateQuiz = async () => {
        if (!newQuiz.problem || !newQuiz.options.some(o => o.is_correct)) {
            alert("Please provide a problem and select a correct answer.");
            return;
        }
        try {
            await adminService.createQuiz(newQuiz);
            alert('Quiz Created Successfully!');
            // Reset form
            setNewQuiz({
                problem: '',
                options: [
                    { option_text: '', is_correct: false },
                    { option_text: '', is_correct: false },
                    { option_text: '', is_correct: false },
                    { option_text: '', is_correct: false }
                ]
            });
        } catch (error) {
            alert("Error creating quiz.");
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h2>Admin Control Panel</h2>
            
            {/* SECTION 1: CREATE QUIZ */}
            <section style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
                <h3>Create New Quiz</h3>
                <label>Question / Problem Statement:</label>
                <input 
                    type="text" 
                    placeholder="e.g. What is the capital of France?" 
                    value={newQuiz.problem}
                    style={{ display: 'block', marginBottom: '15px', width: '100%', padding: '8px' }}
                    onChange={e => setNewQuiz({...newQuiz, problem: e.target.value})} 
                />

                <h4>Options (Select one correct answer):</h4>
                {newQuiz.options.map((option, index) => (
                    <div key={index} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input 
                            type="text" 
                            placeholder={`Option ${index + 1}`}
                            value={option.option_text}
                            style={{ flex: 1, padding: '5px' }}
                            onChange={(e) => handleOptionChange(index, e.target.value)}
                        />
                        <input 
                            type="radio" 
                            name="correctOption" 
                            checked={option.is_correct}
                            onChange={() => handleCorrectSelect(index)}
                        />
                        <span>Correct</span>
                    </div>
                ))}

                <button 
                    onClick={handleCreateQuiz} 
                    style={{ marginTop: '10px', padding: '10px 20px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
                >
                    Save Quiz
                </button>
            </section>

            <hr style={{ margin: '40px 0' }} />

            {/* SECTION 2: USER PROGRESS TABLE */}
            <section>
                <h3>User Progress & Stats</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#eee', textAlign: 'left' }}>
                            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Username</th>
                            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Experience (XP)</th>
                            <th style={{ padding: '10px', border: '1px solid #ddd' }}>Health (HP)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {progress.length > 0 ? (
                            progress.map((user) => (
                                <tr key={user._id || user.id}>
                                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{user.username || user.name}</td>
                                    {/* Using 'experience' to match your Mongoose model */}
                                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{user.experience ?? 0}</td>
                                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{user.hp ?? 100}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" style={{ padding: '20px', textAlign: 'center' }}>No users found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </section>
        </div>
    );
};

export default AdminDashboard;
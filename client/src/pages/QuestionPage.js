import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { quizService } from '../services/quizService';

const QuestionPage = () => {
    const { id } = useParams();
    const [options, setOptions] = useState([]);
    const [result, setResult] = useState(null);

    useEffect(() => {
        quizService.getQuizOptions(id).then(setOptions);
    }, [id]);

    const handleAnswer = async (optionId) => {
        try {
            // You must pass the quiz 'id' as well as the 'optionId'
            const data = await quizService.submitAnswer(id, optionId); 
            setResult(data.correct ? "Correct! +10 XP" : "Wrong! -20 HP");
        } catch (err) {
            console.error(err);
            alert(err.message);
        }
    };

    return (
        <div>
            {options.map(opt => (
                <button key={opt.option_id} onClick={() => handleAnswer(opt.option_id)}>
                    {opt.option_text}
                </button>
            ))}
            {result && <p>{result}</p>}
        </div>
    );
};

export default QuestionPage;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function QuizApp() {
    const [selectedOption, setSelectedOption] = useState('')


    const navigate = useNavigate()
    
    const handleOptionChange = (e) => {
        setSelectedOption(e.target.value)
    }
    const handleSubmit = (e) => {
        if (selectedOption) {
            navigate(`/CityPage/${selectedOption}`)
        }

    }    
    return (
        <div className="quiz-container">
            <h1>QUIZ APP</h1>
            <h3>Question 4</h3>
            <h4>What is the Capital Of India..</h4>

            <form onSubmit={handleSubmit}>
                <input
                    type='radio'
                    value='Delhi'
                    checked={selectedOption === 'Delhi'}
                    onChange={handleOptionChange}

                />Delhi
                <br />

                <input
                    type='radio'
                    value='Mumbai'
                    checked={selectedOption === 'Mumbai'}
                    onChange={handleOptionChange}
                />Mumbai
                <br />

                <input
                    type='radio'
                    value='Chennai'
                    checked={selectedOption === 'Chennai'}
                    onChange={handleOptionChange}
                />Chennai
                <br />

                <input
                    type='radio'
                    value='Kolkata'
                    checked={selectedOption === 'Kolkata'}
                    onChange={handleOptionChange}
                />kolkata
                <br />

                <div>
                    <button
                        style={{ padding: '5px', margin: '20px', backgroundColor: 'blue', color: 'white', border: 'none', borderRadius: '10px' }}>Submit
                    </button>
                </div>

            </form>
        </div>

    )
}
export default QuizApp;


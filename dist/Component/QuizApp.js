"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
function QuizApp() {
    const [selectedOption, setSelectedOption] = (0, react_1.useState)('');
    const navigate = (0, react_router_dom_1.useNavigate)();
    const handleOptionChange = (e) => {
        setSelectedOption(e.target.value);
    };
    const handleSubmit = (e) => {
        if (selectedOption) {
            navigate(`/CityPage/${selectedOption}`);
        }
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "quiz-container", children: [(0, jsx_runtime_1.jsx)("h1", { children: "QUIZ APP" }), (0, jsx_runtime_1.jsx)("h3", { children: "Question 4" }), (0, jsx_runtime_1.jsx)("h4", { children: "What is the Capital Of India.." }), (0, jsx_runtime_1.jsxs)("form", { onSubmit: handleSubmit, children: [(0, jsx_runtime_1.jsx)("input", { type: 'radio', value: 'Delhi', checked: selectedOption === 'Delhi', onChange: handleOptionChange }), "Delhi", (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("input", { type: 'radio', value: 'Mumbai', checked: selectedOption === 'Mumbai', onChange: handleOptionChange }), "Mumbai", (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("input", { type: 'radio', value: 'Chennai', checked: selectedOption === 'Chennai', onChange: handleOptionChange }), "Chennai", (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("input", { type: 'radio', value: 'Kolkata', checked: selectedOption === 'Kolkata', onChange: handleOptionChange }), "kolkata", (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("div", { children: (0, jsx_runtime_1.jsx)("button", { style: { padding: '5px', margin: '20px', backgroundColor: 'blue', color: 'white', border: 'none', borderRadius: '10px' }, children: "Submit" }) })] })] }));
}
exports.default = QuizApp;
//# sourceMappingURL=QuizApp.js.map
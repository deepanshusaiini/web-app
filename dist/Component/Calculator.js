"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const Calculator = () => {
    const [input, setInput] = (0, react_1.useState)('');
    const [result, setResult] = (0, react_1.useState)('');
    const handleClick = (value) => {
        if (value == '=') {
            try {
                const result = eval(input);
                setResult(result);
                setInput('');
            }
            catch (error) {
                setResult(error);
                setInput('');
            }
        }
        else if (value == 'Clear') {
            setResult('');
            setInput('');
        }
        else {
            setInput((prev) => (prev + value));
        }
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: "calculator", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Calculator" }), (0, jsx_runtime_1.jsxs)("div", { className: "screen", children: [(0, jsx_runtime_1.jsx)("input", { type: 'text', value: input, placeholder: "0" }), (0, jsx_runtime_1.jsx)("input", { type: "text", value: result, placeholder: "Result" })] }), (0, jsx_runtime_1.jsxs)("div", { className: "button-row", children: [[7, 8, 9, '/'].map((item) => ((0, jsx_runtime_1.jsx)("button", { onClick: () => handleClick(item), children: item }))), [4, 5, 6, "*"].map((item) => ((0, jsx_runtime_1.jsx)("button", { onClick: () => handleClick(item), children: item }))), [1, 2, 3, "-"].map((item) => ((0, jsx_runtime_1.jsx)("button", { onClick: () => handleClick(item), children: item }))), [0, "+", "=", 'Clear'].map((item) => ((0, jsx_runtime_1.jsx)("button", { onClick: () => handleClick(item), children: item })))] })] }));
};
exports.default = Calculator;
//# sourceMappingURL=Calculator.js.map
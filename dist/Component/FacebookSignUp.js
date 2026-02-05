"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
const react_router_dom_1 = require("react-router-dom");
function FacebookSignUp() {
    const [formData, setFormData] = (0, react_1.useState)({
        firstName: '', surName: '', day: '', month: '', year: '', gender: '', email: '', password: '',
    });
    const location = (0, react_router_dom_1.useLocation)();
    const { email, password } = location.state || {};
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 125 }, (_, i) => currentYear - i);
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    return ((0, jsx_runtime_1.jsxs)("div", { className: 'fullpage', children: [(0, jsx_runtime_1.jsx)("h1", { className: 'logo', children: "facebook" }), (0, jsx_runtime_1.jsxs)("div", { className: 'signup-box', children: [(0, jsx_runtime_1.jsx)("h2", { children: "Create a new account" }), (0, jsx_runtime_1.jsx)("p", { children: "it's quick and easy." }), (0, jsx_runtime_1.jsx)("hr", {}), (0, jsx_runtime_1.jsxs)("div", { className: 'input-group', children: [(0, jsx_runtime_1.jsx)("input", { type: 'text', placeholder: 'First name', value: FormData.firstName, onChange: handleChange }), (0, jsx_runtime_1.jsx)("input", { type: 'text', placeholder: 'Surname', value: FormData.surName, onChange: handleChange })] }), (0, jsx_runtime_1.jsx)("label", { className: 'dob', children: "Date of birth?" }), (0, jsx_runtime_1.jsxs)("div", { className: 'dob-group', children: [(0, jsx_runtime_1.jsxs)("select", { name: 'day', value: formData.day, onChange: handleChange, children: [(0, jsx_runtime_1.jsx)("option", { children: "Day" }), days.map((d) => ((0, jsx_runtime_1.jsx)("option", { value: d, children: d }, d)))] }), (0, jsx_runtime_1.jsxs)("select", { name: 'month', value: formData.month, onChange: handleChange, placeholder: 'Mar', children: [(0, jsx_runtime_1.jsx)("option", { children: "Month" }), months.map((m) => ((0, jsx_runtime_1.jsx)("option", { value: m, children: m })))] }), (0, jsx_runtime_1.jsxs)("select", { name: 'year', value: formData.year, onChange: handleChange, children: [(0, jsx_runtime_1.jsx)("option", { children: "Year" }), years.map((y) => ((0, jsx_runtime_1.jsx)("option", { value: y, children: y }, y)))] })] }), (0, jsx_runtime_1.jsx)("label", { className: 'gen', children: "Gender" }), (0, jsx_runtime_1.jsxs)("div", { className: 'gender-group', children: [(0, jsx_runtime_1.jsxs)("label", { children: [(0, jsx_runtime_1.jsx)("input", { type: 'radio', name: 'gender', value: 'Female', onChange: handleChange }), "Female"] }), (0, jsx_runtime_1.jsxs)("label", { children: [(0, jsx_runtime_1.jsx)("input", { type: 'radio', name: 'gender', value: 'male', onChange: handleChange }), "Male"] }), (0, jsx_runtime_1.jsxs)("label", { children: [(0, jsx_runtime_1.jsx)("input", { type: 'radio', name: 'gender', value: 'custom', onChange: handleChange }), "Custom"] })] }), (0, jsx_runtime_1.jsx)("input", { type: 'text', placeholder: "Mobile number or email address", value: FormData.email, onChange: handleChange }), (0, jsx_runtime_1.jsx)("input", { type: 'text', placeholder: 'new password', value: FormData.password, onChange: handleChange }), (0, jsx_runtime_1.jsxs)("p", { className: 'terms-text', children: ["People who use our service may have uploaded your contact information to Facebook.", (0, jsx_runtime_1.jsx)("a", { children: "Learn more" })] }), (0, jsx_runtime_1.jsxs)("p", { className: 'terms-text', children: ["By clicking Sign Up, you agree to our", (0, jsx_runtime_1.jsx)("a", { children: " Terms" }), " ,", (0, jsx_runtime_1.jsx)("a", { children: "Privacy Policy" }), ", ", (0, jsx_runtime_1.jsx)("a", { children: "and Cookies Policy" }), ".", (0, jsx_runtime_1.jsx)("a", { children: " Terms,Privacy Policy, and Cookies Policy" }), ". You may receive SMS notifications from us and can opt out at any time."] }), (0, jsx_runtime_1.jsx)("button", { className: "signup-btn", children: "Sign Up" }), (0, jsx_runtime_1.jsx)("p", { className: 'login-link', children: (0, jsx_runtime_1.jsx)("a", { children: " Already have an account?" }) })] })] }));
}
exports.default = FacebookSignUp;
//# sourceMappingURL=FacebookSignUp.js.map
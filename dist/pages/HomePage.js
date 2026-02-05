"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importDefault(require("react"));
const Student_1 = __importDefault(require("../Classes/Student"));
const Admin_1 = __importDefault(require("../Classes/Admin"));
const StudentCard_1 = __importDefault(require("../Component/StudentCard"));
const AdminPanel_1 = __importDefault(require("../Component/AdminPanel"));
function HomePage() {
    const student1 = new Student_1.default('Rahul', 'rahul@gmail.com', 'React');
    const student2 = new Student_1.default('Priya', 'priya@gmail.com', 'Js');
    const admin1 = new Admin_1.default('Amit', 'admin@gmail.com', 'All work');
    return ((0, jsx_runtime_1.jsxs)("div", { style: { padding: '20px' }, children: [(0, jsx_runtime_1.jsx)(AdminPanel_1.default, { admin: admin1 }), (0, jsx_runtime_1.jsx)("h2", { children: "Student List" }), (0, jsx_runtime_1.jsx)(StudentCard_1.default, { student: student1 }), (0, jsx_runtime_1.jsx)(StudentCard_1.default, { student: student2 })] }));
}
exports.default = HomePage;
//# sourceMappingURL=HomePage.js.map
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Person_1 = __importDefault(require("./Person"));
class Student extends Person_1.default {
    constructor(name, email, course) {
        super(name, email);
        this.course = course;
    }
    getProfile() {
        super.getProfile();
        return {
            ...super.getProfile(),
            course: this.course,
        };
    }
}
exports.default = Student;
//# sourceMappingURL=Student.js.map
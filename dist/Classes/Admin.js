"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Person_1 = __importDefault(require("./Person"));
class Admin extends Person_1.default {
    constructor(name, email, role) {
        super(name, email);
        this.role = role;
    }
    getProfile() {
        const baseProfile = super.getProfile();
        return {
            ...baseProfile,
            role: this.role,
        };
    }
}
exports.default = Admin;
//# sourceMappingURL=Admin.js.map
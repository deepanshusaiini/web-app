"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    #name;
    #email;
    constructor(name, email) {
        this.#name = name;
        this.#email = email;
    }
    getProfile() {
        return {
            name: this.#name,
            email: this.#email
        };
    }
}
exports.default = Person;
//# sourceMappingURL=Person.js.map
class Person {
  #name;
  #email;
  constructor(name,email) {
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
export default Person;

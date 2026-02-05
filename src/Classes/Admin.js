import Person from "./Person";

class Admin extends Person {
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
export default Admin;

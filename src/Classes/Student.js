import Person from "./Person";

class Student extends Person {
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

export default Student;

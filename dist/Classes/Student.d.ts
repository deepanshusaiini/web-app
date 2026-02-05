export default Student;
declare class Student extends Person {
    constructor(name: any, email: any, course: any);
    course: any;
    getProfile(): {
        course: any;
        name: any;
        email: any;
    };
}
import Person from "./Person";
//# sourceMappingURL=Student.d.ts.map
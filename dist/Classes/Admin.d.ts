export default Admin;
declare class Admin extends Person {
    constructor(name: any, email: any, role: any);
    role: any;
    getProfile(): {
        role: any;
        name: any;
        email: any;
    };
}
import Person from "./Person";
//# sourceMappingURL=Admin.d.ts.map
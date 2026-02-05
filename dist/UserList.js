"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_redux_1 = require("react-redux");
const actions_1 = require("./actions");
function UserList() {
    const dispatch = (0, react_redux_1.useDispatch)();
    const { users = [] } = (0, react_redux_1.useSelector)(state => state.usersState);
    const usersState = (0, react_redux_1.useSelector)(state => state.usersState);
    console.log('usersState==>', usersState);
    const { posts = [] } = (0, react_redux_1.useSelector)(state => state.postsState);
    // console.log('ulr is', user, loading, error)
    (0, react_1.useEffect)(() => {
        dispatch((0, actions_1.fetchUsersRequest)());
        dispatch((0, actions_1.fetchPostsRequest)());
    }, [dispatch]);
    // if (loading) return <p>loading Api...</p>
    // if (error) return <p>Error:{error}</p>
    const handleChange = () => {
    };
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h2", { children: "User List from Api" }), (0, jsx_runtime_1.jsx)("ul", { children: users.map(u => (0, jsx_runtime_1.jsxs)("li", { children: [u.id, "-", u.name] }, u.id)) }), (0, jsx_runtime_1.jsx)("br", {}), (0, jsx_runtime_1.jsx)("h2", { children: "Posts List from Api" }), (0, jsx_runtime_1.jsx)("ul", { children: posts.map(p => (0, jsx_runtime_1.jsxs)("li", { children: [p.id, "-", p.title] }, p.id)) }), (0, jsx_runtime_1.jsx)("br", {})] }));
}
exports.default = UserList;
//# sourceMappingURL=UserList.js.map
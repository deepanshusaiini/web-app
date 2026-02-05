"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_router_dom_1 = require("react-router-dom");
function CityPage() {
    const { cityName } = (0, react_router_dom_1.useParams)();
    return ((0, jsx_runtime_1.jsx)("div", { className: "city", children: (0, jsx_runtime_1.jsxs)("strong", { children: ["Selected City:", cityName] }) }));
}
exports.default = CityPage;
//# sourceMappingURL=CityPage.js.map
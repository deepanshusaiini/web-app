"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = __importStar(require("react"));
function Cart() {
    const items = JSON.parse(localStorage.getItem("cartItems")) || [];
    console.log('sp is', items);
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h2", { children: "cart" }), items.length === 0 ? ((0, jsx_runtime_1.jsx)("p", { children: " No item " })) : ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: items.map((content) => {
                    return content.map((item) => ((0, jsx_runtime_1.jsxs)("li", { children: [item.name, "-Quantity:", item.quantity] })));
                }) }))] })
    //          <div> 
    //       {selectedProducts.length===0?(
    //          <p>No Item in Cart</p>):(
    //          <div>                    
    //           {selectedProducts.map((item)=>{
    //          return item.map((item)=>(
    //        <li>
    //          {item.name}: Quantity-{item.quantity}
    //          </li>
    //   ))
    // })}
    //  </div>
    //  )}
    //  </div>
    );
}
exports.default = Cart;
//# sourceMappingURL=Cart.js.map
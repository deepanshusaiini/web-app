//<h1></h1>tag example

// import React from "react";
// function Header(){
//     return(
//         <h1>Head hai hum</h1>
//     )
// }
// export default Header;

//props example

// import React from "react";
// function Header({ title }) {

//   return (
//     <p>{title}</p>
//   )
// }
// export default Header;

//Rendering List

// import React from "react";
// const Header=({items})=>{

//   return(
//     <ul>
//       {items.map((item)=>(
//         <li>{item}</li>
//        ))}
//     </ul>
//   )

// }
// export default Header;

//conditinal Rendering

import React from "react";
const Header = ({ items }) => {
  return (
    <div>
      {items.length > 0 ? (
        
          items.map((item) => (
            <h2>{item}</h2>
          ))
       
      ) : (
        <p>Items Not Found....</p>
      )}
    </div>
  );
};
export default Header;

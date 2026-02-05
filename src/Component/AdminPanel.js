import React from "react";
const AdminPanel = ({ admin }) => {
  const { name, email, role } = admin.getProfile();

   return(
   <div style={{border:'1px solid gray',padding:20}} >
      <h2>Welcome {name} </h2>
      <p>Email:{email}</p>
      <p>{role}</p>
   </div>
   )
};
export default AdminPanel;

// const object={
//    location:{
//    city:'delhi',
//    area:{
//    luxury:'life'
//    },
//    car:{
//    company:'bmw',
//    price:'40k'
//    }
//    }
//    }

//    const {
//    location:{
//    area:{
//    car:{company,price}
//    }
//    }
//    }=object

// function changeColor() {
//    const heading = document.getElementById("myHeading").innerHTML();
//    heading.style.color = "green";
//    heading.style.fontSize = "40px";
//  }

//  useEffect(() => {
//    let html = document.getElementById("myP").innerHTML;
//    document.getElementById("demo").innerHTML = html;
//  }, []); return (
//    <html>
//      <body>
//        <h1>The Element Object</h1>
//        <h2>The innerHTML Property</h2>

//        <p id="myP">I am a paragraph.</p>

//        <p>The content of "myP" is:</p>
//        <p id="demo"></p>
//      </body>
//    </html>
//  );
//  //   return (
//  //     <html>
//  //       <head>
//  //         <title>DOM</title>
//  //       </head>
//  //      <h1 id="myHeading">This is a Heading</h1>
//  //      <button onClick={changeColor}>Change Color</button>
//  //      <div>
//  //       <div></div>
//  //      </div>
//  //     </html>
//  //   );
import React, { useState } from "react";
//import { useLocation } from "react-router-dom";
//import image1 from "./images/image1.jpg";
//import image2 from "./images/image2.jpg";
//import image3 from "./images/image3.jpg";
//import image4 from "./images/image4.jpg";
//import image5 from "./images/image5.jpg";

function Table() {
  //const location = useLocation();
  //console.log(location?.state);

  const [TabelData, setTableData] = useState([2, 3, 4, 4]);
  // const[data,setData]=useState([{laptop:'macbook',storage:'1tb'}])
  // const [value,setValue]=useState('saini')

  // let var const
  // let value; //declare
  //  value='saini' // initialization
  //   value='deepak'//assignemt with new value or update the value
  //   value='roni'
  //   console.log('Print value-',value);

  //    const ary=[{name:'deep',cast:'saini'},{name:'roni',cast:'takiyan'},{name:'shivam',cast:'singh'}];
  //      const ary=[2,3,5,8]
  //    {ary.map((i)=>(
  //     <li>{i}</li>
  //    ))}

  //    console.log(ary)

  // let value ;             //declare a variable
  // let value='deepanshu';  // initialization
  // value='saini' ;          //reassignment

  const handleSubmit = () => {
    // setValue("shivam")
    // console.log('Print value after setting-',value);
    
    TabelData.push("deepanshu"); //
    setTableData(TabelData);
    console.log(TabelData);
  };

  const handleEvent = () => {
    TabelData.pop();
    setTableData(TabelData);
    console.log(TabelData);
  };

  const handleAdd = () => {
    TabelData.unshift({ carname: "i20" });
    setTableData(TabelData);
    console.log(TabelData);
  };

  const handleRemove = () => {
    TabelData.shift();
    setTableData(TabelData);
    console.log(TabelData);
  };

  return (
    <div>
      <table
        border="1"
        style={{
          width: "100",
          height: "100",
          padding: "20",
          borderCollapse: "collapse",
        }}
      >
        <img
          src={require('./images/image1.jpg')}
          alt={"image"}
          style={{ height: 50, width: 25, borderRadius: 20 }}
        ></img>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
        </tr>

        {TabelData.map((item) => (
          <tr key={item}>
            <td>{item.Name}</td>
            <td>{item.Email}</td>
            <td>{item.Age}</td>
          </tr>
        ))}
      </table>
      <button style={{ width: 100, height: 45 }} onClick={handleSubmit}>
        Addbutton
      </button>
      <button
        style={{ width: 100, height: 45, padding: 5 }}
        onClick={handleEvent}
      >
        Deletebutton
      </button>{" "}
      <br></br>
      <br></br>
      <button onClick={handleAdd} style={{ width: 80, height: 40 }}>
        Add
      </button>
      <button onClick={handleRemove} style={{ width: 80, height: 40 }}>
        Remove
      </button>
    </div>
  );
}

export default Table;

// import React from "react";
// function Table() {
//   const data = [
//     { name: "dee", class: "bca", job: "developer" },
//     { name: "ak", class: "bca", job: "developer" }
//   ];
//   return (
//    <div>
//       <Table border="1" style={{ width: 100, height: 50 }}>
//         <tr>
//           <th>name</th>
//           <th>class</th>
//           <th>job</th>
//         </tr>

//         {data.map((data,i) => (
//           <tr key={i}>
//             <td>{data.name}</td>
//             <td>{data.class}</td>
//             <td>{data.job}</td>
//           </tr>
//         ))}
//       </Table>

//     </div>
// )
// }
// export default Table;

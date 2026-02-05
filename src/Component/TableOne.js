import React from "react";
function Test() {

  const data = [
    { name: "deepanshu", class: "bca", job: "developer" },
    { name: "deepanshu", class: "bca", job: "developer" },
    { name: "deepanshu", class: "bca", job: "developer" },
    { name: "deepanshu", class: "bca", job: "developer" },
    { name: "deepanshu", class: "bca", job: "developer" },
    { name: "deepanshu", class: "bca", job: "developer" },
    { name: "deepanshu", class: "bca", job: "developer" },
    { name: "deepanshu", class: "bca", job: "developer" },
    { name: "deepanshu", class: "bca", job: "developer" },
    { name: "deepanshu", class: "bca", job: "developer" },
    { name: "deepanshu", class: "bca", job: "developer" },
    { name: "deepanshu", class: "bca", job: "developer" },
    { name: "deepanshu", class: "bca", job: "developer" },
  ];

  return (
    <div>
      <table border='1px'
        style={{
          width: "400px",
          height: "100px",
          borderCollapse: "collapse",
          textAlign: "center"
        }}
      >

        <tr>
          <th>name</th>
          <th>age</th>
          <th>job</th>
        </tr>

        <tr>
          {data.map((item) => (
            <td>{item.name}</td>
            // <td>{item.age}</td>
            // <td>{item.job}</td>
          ))}
        </tr>
      </table>
    </div>
  );
}
export default Test;


import React from "react";
function SideBar({storyArray}) {

  
  return (
    <div className="sidebar">
      {storyArray.map((data) => (
        <li className="sidebar-data">
          <img  src={data.img}className="side-pic" ></img>
          <span className="text">{data.name}</span>
        </li>
      ))}
    </div>
  );
}
export default SideBar;

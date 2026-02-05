import React from "react";
function MainContent({main}) {
  

  return (
    
    <div className='content'>
      {main.map((item)=>(
        <div className = 'story-option'> 
         <img src={item.img} className='story-icon'></img>
         <span className='content-text'>{item.text}</span>
        </div>
      ))}

    </div>

  );
}
export default MainContent;





























// <div className="main-content">
    //   <div className="post-box">
    //     <img src="https://scontent.fdel65-1.fna.fbcdn.net/v/t39.30808-1/406011489_3600838000177731_6358382063451424462_n.jpg?stp=cp0_dst-jpg_s80x80_tt6&_nc_cat=109&ccb=1-7&_nc_sid=e99d92&_nc_ohc=gHXzCsR61ngQ7kNvgF31Ptv&_nc_oc=AdiYCYhUbGppVVOrHQ8hv5B9rXBJBV9Z-XLoWCwgFHq0b6NTGlx5Yh8bxE-63Eijo0vnc-JM0S5BZLZLoHMq9z3-&_nc_zt=24&_nc_ht=scontent.fdel65-1.fna&_nc_gid=AOZQsnXejMOZWEDTVurHzRt&oh=00_AYGrnnf-BLsLYbaoHfLhW1pHclLgqU2KJb0kGP0010n8Kw&oe=67D2F3C0"></img>

    //     <div className="icon">
    //       <button className="live">
    //         <img
    //           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8661ghMPvkcLqzX70Z_XFsFbXNSHocXYFuA&s"
    //           style={{ height: "50px" }}
    //         ></img>
    //         <p>Live video</p>
    //       </button>

    //       <button className="live">
    //         {" "}
    //         <img
    //           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu_G2pGZhXYhndGMmRXTkQENA6lHF2X-jPkg&s"
    //           style={{ height: "55px" }}
    //         ></img>{" "}
    //         <p>Photo/video</p>{" "}
    //       </button>

    //       <button className="live">
    //         {" "}
    //         <img
    //           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZSMjgBIo6shl7OUDFANiEoBOFR2wBqldxjA&s"
    //           style={{ height: "40px" }}
    //         ></img>{" "}
    //         <p>Feeling/activity</p>{" "}
    //       </button>
    //     </div>
    //   </div>
    // </div>

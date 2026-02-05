import React from "react";
import Posts from "./Posts";
 const Post=({posts})=>{
 
    return(
      
        <div className="post-container">
        {posts.map((post) => (
          <div className="post">
          <div className='post-header'>
            <img src={post.profileImage}  alt='Profile' className='profile-pic' /> 
            <h3>{post.name}</h3>
          </div>
          <p  className='post-text'>{post.text}</p>
          <img src={post.postImage} className='post-image'></img>
           </div>
        ))}
      </div>

    )
}
export default Post;
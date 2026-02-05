import React from "react";
const Stories = ({storys}) => {

  
  return (
    <div className="stories-container">
      {storys.map((story) => (
        <div className={`story ${story.isCreateStory ? "Create-Story" : ""}`}>
          <img src={story.storyImage} className="story-image" />

          <img src={story.profileImage} className="profile-image"></img>

          {story.isCreateStory && <div className="plus-sign">+</div>}

          <p className="story-text">{story.isCreateStory ? "Create Story" : story.name}</p>
        </div>
      ))}
    </div>
  );
};
export default Stories;

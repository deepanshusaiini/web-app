import React, { useState } from "react";
import MainContent from "./MainContent";
import Stories from "./Stories";
import Post from "./Post";
import SideBar from "./SideBar";
import RightSide from "./RightSide";
import { data } from "../assets/constants";
import HomeContent from "./HomeContent";
import VideoContent from "./VideoContent";
import NavBar from "./NavBar";
import MarketContent from "./MarketContent";
import GroupContent from "./GroupContent";
import GameContent from './GameContent';

function FbHomePage() {
  const [active, setActive] = useState("home");
    
  return (
    <div className="fullcontainer">
      <NavBar setActive = {setActive} />
      <SideBar storyArray= {data.slides} />

      <div className="main-content">
        {active == "home" && 
          <>
            <MainContent main={data.MainData} />
            <Stories storys={data.StoriesData} />
            <Post posts={data.PostData} />
          </>}

        {active == 'video' &&   <VideoContent />}
        {active =='markets'  && <MarketContent />}
        {active == 'groups'  && <GroupContent />}
        {active =='games'    && <GameContent />}

      </div>

       <RightSide contact={data.contactData} /> 
    </div>
  );
}
export default FbHomePage;



import React, { Component } from "react";
import ListView from "./ListView";
// let value = "shivam";

class ClassA extends Component {
  constructor() {
    super()
    this.state = {
      value: 'saini'
    }
  }

  render() {
    return (
      <div>
        <ListView />

        {/* this.setState({value:'saini'}) */}

        <ListView heading={'cars'}
          value={["John", "Neo", "Thar"]}></ListView>

        <ListView heading={"fruits"}
          value={["sasas", "sasasa", "dssd"]}></ListView>
      </div>
    );
  }
}

export default ClassA;





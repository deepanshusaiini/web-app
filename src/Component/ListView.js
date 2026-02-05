 import React, { Component } from "react";
// import { data } from "react-router-dom";
 class ListView extends Component {
    // constructor(props){
    //     super()

    // }

    componentDidMount(){
    console.log('ListView is---',this.props.value)
   }
   
    HeadingItem=(item) =>{
     <h2>{item}</h2>
  }
  
   data=['Born','car','S']

   render() {
    return (
      <div>
 
          {this.data.map((item)=>(
          <li>{item}</li>
          ))}   

         <h1>{this.props.heading}</h1>

        <h2>{this.props.value.map((item) => this.HeadingItem(item))}</h2> 
       
      </div>
    );
  }
}

export default ListView;


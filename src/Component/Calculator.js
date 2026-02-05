import { useRef, useState } from "react";
import { values, data } from "../assets/constants";
import { first, second } from "../assets/constants";
export const Calculator = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    if (value == "=") {
      try {
        const result = eval(input);
        setResult(result);
        setInput("");

      } catch (error) {
        setResult(error);
        setInput("");
      }
    } else if (value == "Clear") {
      setResult("");
      setInput("");
    } else {
      setInput((prev) => prev + value);
    }
  };

  return (
    <div className="calculator">
      <h2>Calculator</h2>

      <div className='calculator-input'>
        <input type="text" value={input} placeholder="0" />
        <input type="text" value={result} placeholder="Result" />
      </div>

      <div className="button-row">
        {[7, 8, 9, "/"].map((item) => (
          <button onClick={() => handleClick(item)}>{item}</button>
        ))}

        {[4, 5, 6, "*"].map((item) => (
          <button onClick={() => handleClick(item)}>{item}</button>
        ))}

        {[1, 2, 3, "-"].map((item) => (
          <button onClick={() => handleClick(item)}>{item}</button>
        ))}

        {[0, "+", "=", "Clear"].map((item) => (
          <button onClick={() => handleClick(item)}>{item}</button>
        ))}
      </div>
    </div>
  );
};
export const Cal1 = () => {
  return <></>
}
//export default Calculator;

// import React, { Component } from "react";
// class Calculator extends React.Component {
//   constructor() {
//     super();
//     this.state = {
//       input: "",
//       result: "",
//     };
//   }

//   handleClick = (value) => {
//     if (this.value == '=') {
//       try {
//         const Result = eval(this.state.input);
//         this.setState({ result: Result });
//         this.setState({input:''});

//       } catch (error) {
//         this.setState({result:"error"});
//         this.setState({input:''});
//       }
//     } else if (value === "clear") {
//       this.setState({input:''});
//       this.setState({result:''});
//     } else {
//     // setInput((prev) => prev + value);
//     this.setState((prevState)=>({input:prevState.input+value}));
//     }
//   };
//   render() {
//     return (
//       <div>
//         <input
//           type="text"
//           placeholder="0"
//           value={this.state.input}
//           // onChange={(e) => this.setState({input:e.target.value})}
//         ></input>
//         <br></br> <br></br>
//         <input
//           type="text"
//           placeholder="Result"
//           value={this.state.result}
//           // onChange={(e) => this.setState({input:e.target.value})}
//         ></input>
//         <br></br>
//         {[7, 8, 9, "/"].map((item) => (
//           <button onClick={() => this.handleClick(item)}>{item}</button>
//         ))}
//         {[4, 5, 6, "*"].map((item) => (
//           <button  onClick={() => this.handleClick(item)}>{item}</button>
//         ))}
//         {[3, 2, 1, "+"].map((item) => (
//           <button onClick={() => this.handleClick(item)}>{item}</button>
//         ))}
//         {[0, "-", "=", "clear"].map((item) => (
//           <button onClick={() => this.handleClick(item)}>{item}</button>
//         ))}
//       </div>
//     );
//   }
// }
// export default Calculator;

// // const handleAdd=(name)=>{
// //     alert(name)
// //     //console.log(name);
// // }

// // const onButtonClick=()=>{
// //     setNum('')
// //     handleAdd({car:'Hyundai'})

// // }

// // const onChangeValue=(e)=>{
// //     setNum(e.target.value)

// // }

// //         return(
// //         <div>

// //             <input type ='number'
// //              onChange={(e)=>onChangeValue(e)}
// //             //onChange={(e)=>SetNum()}
// //             value={num}
// //             placeholder="hidevalue"
// //             >
// //             </input><br></br><br></br>

// //             <button onClick={()=>onButtonClick()} >Hide</button><br></br><br></br>

// //             <input type='number'
// //             onChange={(e)=>setValue(e.target.value)}
// //             value={value}
// //             placeholder="getvalue"

// //             ></input><br></br><br></br>
// //              <button>Get</button>

// //            <p>get:{value}</p>
// //         </div>
// //     )
// // }
// // export default Prc;

// // //
// // //         <button onClick={()=>handleClick(1)}>1</button>
// // //         <button onClick={()=>handleClick(2)}>2</button>
// // //         <button onClick={()=>handleClick(3)}>3</button>
// //          */}

import React, { useState } from "react";
function Switch() {
  const [input, setInput] = useState('');

  const list = [
    { name: 'Html' },
    { name: 'Css' },
    { name: 'Javascript' },
    { name: 'React.js' },
    { name: 'Node.js' }
  ];


  // const list =[ 
  //   'html',
  //   'Css',
  //   'Javascript',
  //   'React.js',
  //   'Node.js'  
  // ]

  const onChangeValue = (e) => {
    setInput(e)
  }


  const filterList = list.filter((item) => (
    item.name.toLowerCase().includes(input.toLowerCase())
  ))
  return (
    <div>
      <div>
        <input
          type="text"
          value={input}
          placeholder="search item..."
          onChange={(e) => onChangeValue(e.target.value)}
          className="screen"
        ></input>
        <br></br>
        <br></br>
      </div>

      <div className="container">

        <ul>
          {filterList.map((i) => (
            <li>{i.name}</li>))}
        </ul>

      </div>
    </div>
  );
}
export default Switch;


import React, { useState } from "react";
function Todo() {
  const [input, setInput] = useState();
  const [list, setList] = useState([]);
  // const [lastDeleteItem, setLastDeleteItem] = useState('');
  const [index, setIndex] = useState(null)

  const handleAdd = () => {
    if (input !== "") {
      list.push(input);
      setList(list);
      setInput("");
    } else {
      alert("Please fill");
    }
  }

  const handleRemove = (value) => {
    const filteredList = list.filter(item => item !== value)
    setList(filteredList)
    // setLastDeleteItem(value);
    setInput('')
  }

  const handleEdit = (value, index) => {
    setInput(value);
    // setIndex(index)
  };


  //   const newarray=[...list,input]
  //   console.log(newarray)
  //   setList(newarray);
  //   setInput('')


  const handleOkay = (index) => {
    const listCopy = [...list]; //making a copy of arrray... spread operator
    console.log(listCopy);
    listCopy[1] = input;
    setList(listCopy);
    setInput("");
  };

  // const handleUndo = () => {
  //   if (lastDeleteItem) {
  //     setList([...list, lastDeleteItem]);
  //     setLastDeleteItem(null);
  //   }
  // };

  return (
    <div>
      <h1 style={{ display: 'flex', justifyContent: 'center', marginTop: '30px' }}>TODO LIST</h1>
      <div>
        <br></br>
      </div>
      <input
        type="text"
        value={input}
        placeholder="Add item..."
        onChange={(data) => setInput(data.target.value)}
        // className="screen-todo"
        style={{ width: '500px', marginLeft: '400px', borderRadius: '20px' }}
      ></input>
      <div>

        <button className="addbutton" onClick={() => handleAdd()}>
          Add
        </button>
        <button className="okay" onClick={() => handleOkay(index)}>
          Okay
        </button>
      </div>

      {list.map((item, index) => (
        <div key={index}
          className="container-todo">
          <div>
            <h3 className="h3">{item}</h3>
          </div>

          <button className="deletebutton" onClick={() => handleRemove(item)}>
            Delete
          </button>
          {/* 
          {lastDeleteItem && (
            <div>
              <p>item deleted:<strong>{lastDeleteItem}</strong></p>
              <button onClick={() => handleUndo()}>Undo</button>
            </div>
          )} */}

          <button className="editbutton" onClick={() => handleEdit(item)}>
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}
export default Todo;


//one != two T
//two !=two F
//three!=two T
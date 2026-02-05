import { useState } from "react";
// import { data } from "react-router-dom";
function Table2() {
  const [data, setData] = useState('');
  const [result, setResult] = useState('');

  const handleClick = () => {
    const result = eval(data)
    setResult(result)
    setData('')
  }

  return (
    <div>
      <input onChange={(e) => setData(e.target.value)} value={data} placeholder="value"></input><br /><br />
      {/* <input type='text' onChange={(e)=>console.log(e.target.value)}/><br/> */}
      <input onChange={(e) => setResult(e.target.value)} value={result} placeholder="Result"></input>
      <button onClick={handleClick}>okay</button>
    </div>
  )
}
export default Table2;


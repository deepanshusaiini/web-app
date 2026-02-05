import React, { useState } from "react";
function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState(0);

  const data = ["html", "css", "js", "React"];

  const handleClick = (e) => {
    const selectedValue = e.target.value;
    console.log(selectedValue)
    setCourse(selectedValue)
    //  if(selectedValue){
    //    alert(`${selectedValue}`)
    //  }
  };

  const onFormSubmit = (e) => {
    // e.preventDefault();
    // setName("Rony");
    // setEmail("ronysaini30gmail.com");
  };


  const render = () => {
    switch (course) {
      case 'html': return <h1>Html</h1>
      case 'Css': return <h1>Css</h1>
      case 'js': return <h1>js</h1>
      case 'React': return <h1>React</h1>
      case 'Nodejs': return <h1>Node.js</h1>
      default: return null;
    }
  }


  return (
    <form onSubmit={onFormSubmit}>
      <label /> UserName:
      <input
        required
        type="text"
        value={name}
        minLength='4'
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <br />

      <label /> Email.id:
      <input

        type="email"
        value={email}
        pattern='[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$'
        required
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />

      <select value={course} onChange={(e) => handleClick(e)}>
        <option>select Course</option>
        {data.map((item) => (
          <option>{item}</option>
        ))}
      </select>


      <br />
      <br />

      {/* conditional rendering with logical&& operator */}

      <div>
        {course == 'Html' && <h1>Html</h1>}
        {course == 'css' && <h1>Css</h1>}
        {course == "js" && <h1>js</h1>}
        {course == "React" && <h1>React</h1>}
        {course == 'Node.js' && <h1>Node.js</h1>}
      </div>

      <div>{render()}</div>

      <input type="submit" value={'Submit'} />

    </form>
  );
}

export default Form;

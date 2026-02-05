import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { storeData } from "../Content/Constants";

function ECHomePage() {
  const [input, setInput] = useState("");

  const navigate = useNavigate();

  const [data, setData] = useState(storeData);

  const handleIncrement = (index, mainIndex) => {
    console.log("data is", data[mainIndex].content[index].quantity); //0

    const mainQuantity = data[mainIndex].content[index].quantity; //get
    //0
    const updatedQ = mainQuantity + 1; //update
    //1
    data[mainIndex].content[index].quantity = updatedQ; //set
    // const nameChange = 'xyz'
    // data[mainIndex].content[index].name = nameChange
    setData([...data]);
  };

  const handleDecrement = (index, mainIndex) => {
    console.log("data is", data[mainIndex].content[index].quantity);
    const mainQuantity = data[mainIndex].content[index].quantity;
    if (mainQuantity > 0) {
      const updatedQ = mainQuantity - 1;
      data[mainIndex].content[index].quantity = updatedQ;
      setData([...data]);
    }
  };

  const handleCart = () => {
    const selectedProducts = data.map((item) => {
      const array = item.content.filter((item) => item.quantity > 0);
      return array;
    });

    console.log({ selectedProducts })
    localStorage.setItem("cartItems", JSON.stringify(selectedProducts));

    navigate("/Cart");
  };

  const ScrollableDiv = ({ children }) => {
    return <div className="product-row">{children}</div>;
  };

  return (
    <div className="new-container">
      <div className="row-one">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuS_0l0sxufcHspg-ZtWJlvBi49dN2clPWPrnR1uq6Ag&s&ec=72940545"></img>
        <h1>Online Shop</h1>
        <input
          type="text"
          placeholder="Search..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        ></input>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5rqKirTq-pZusv-KxuFb3yt5WMzdFYYEmIHCheBy29SnxUHvJiQ&s=10&ec=72940545"
          style={{ marginleft: "160px" }}
        />

        <h3 className="heading">cart</h3>
      </div>

      {/* <div className="mark">
        <marquee>Sale For Only till 20 July...</marquee>
       </div> */}

      {data.map((item, mainIndex) => (
        <>
          <br />
          <h2>{item.heading}</h2>
          <br />
          <ScrollableDiv>
            {/* <div className="product-row"> */}
            {item.content.map((item, index) => (
              <>
                <div className="product-card">
                  <img src={item.image} />
                  <p>{item.name}</p>
                  <div className="quantity-controls">
                    {
                      <button
                        onClick={() => handleDecrement(index, mainIndex)}
                        disabled={data[mainIndex].content[index].quantity === 0}
                      >
                        -
                      </button>
                    }

                    {/* {data[mainIndex].content[index].quantity>0&&(<button onClick={() => handleDecrement(index,mainIndex)} >
                      -
                    </button>)} */}

                    {/* {(<button onClick={() => handleDecrement(index,mainIndex)}>
                      -
                    </button>)} */}

                    <span>{item.quantity}</span>

                    <button onClick={() => handleIncrement(index, mainIndex)}>
                      +
                    </button>
                  </div>
                </div>
              </>
            ))}
          </ScrollableDiv>
          {/* </div> */}
        </>
      ))}

      <button className="gogo" onClick={() => handleCart()}>
        Go to cart
      </button>
    </div>
  );
}
export default ECHomePage;

// const newQuantities = [...quantities];
// console.log("quantity is ", newQuantities);
// newQuantities[index]++;
// setQuantities(newQuantities);
//;

// const handleDecrement = (index) => {
//   const newQuantities = [...quantities];
//   if (newQuantities[index] > 0) newQuantities[index]--;
//   setQuantities(newQuantities);
// };

// const handleIncrement = (product) => {
//   setQuantities((prev) =>{
//     const updated=[...prev];
//     const existIndex=updated.findIndex(item=>item.id===product.id)
//     if(existIndex!== -1){
//       updated[existIndex].quantity += 1;
//     }else{
//       updated.push({...product,quantity:1});
//     }

//     return updated
//   })
// };

// const getQuantity = (productId) => {
// const item= quantities.find(item=>item.id === productId)
// return item? item.quantity:0;
// };

// const products = [
//   {
//     name: "Infared Cooker",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0uoRiLcyc9pAG8pb52FgHhrJSVUw5lQqeg4CDOYw3OtzG_i355Q&s=10&ec=72940545",
//     quantity: 0,
//   },
//   {
//     name: "Camera",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKsxQ1hTLzNxMS6CYT9b3Qs8AM9cvPL2AKMl71u-ilwwkKBE4akQ&s=10&ec=72940545",
//   },
//   {
//     name: "Teclast Tab",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIYAG_LY00gb1R6d8KY7TJLRm2AbA2NVe-wpu9BcLKTwPYcG6t5A&s=10&ec=72940545",
//   },
//   {
//     name: "Charger",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1D1QC5Wk3lXDogME_1IdeQokoMXYzdWMoa6UiBKax9u-G7DcwUw&s=10&ec=72940545",
//   },
//   {
//     name: "Ear Buds",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThiuXwco4zQZv5nYBT-I9lxKQWwj0F5UxYR_8acK4R1ios3X0jug&s=10&ec=72940545",
//   },
//   {
//     name: "Kettle",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2DrNGdNlriFhCgzNxuHi9lLuPQolQWJyGMoph4D5n9GwZFkTDNA&s=10&ec=72940545",
//   },
//   {
//     name: "Lunch Box",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD3gE7Q0Lpu2mxWLUvXUEPij2H8gPxtVRNxTMgVtRlnun1svqc8g&s&ec=72940545",
//   },
//   {
//     name: "Counter",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4r1fn8XIPh2YMpcZ61ozUwDW69AapiCip8K3E-cONnJVSF9nHSw&s=10&ec=72940545",
//   },
//   {
//     name: "Juicer Mixer",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSzPPbkqz0-T7TmdqisqWGcbwVvH9UWRKxWbCMh3U-eRatXmwn5Q&s=10&ec=72940545",
//   },
//   {
//     name: "Light board",
//     image:
//       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZOFSON7DExROk6ppMOcP8yhaYkcLo2zHOHBGQKVNLduGAwpLVWg&s&ec=72940545",
//   },
// ];

// const [quantities, setQuantities] = useState(Array(products.length).fill(0));
// const [quantities, setQuantities] = useState([0]);

{
  /* 
      <div className="category">
        <h2>Electronics</h2>

        <ScrollableDiv>
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <img src={product.image} alt={product.name} />
              <p>{product.name}</p>
              <div className="quantity-controls">
                <button onClick={() => handleDecrement(index)}>-</button>
                <span>{quantities[index]}</span>
                <button onClick={() => handleIncrement(index)}>+</button>
              </div>
            </div>
          ))}
        </ScrollableDiv>
        <div>
          <button onClick={handleCart}>Go to Cart</button>
        </div>
      </div> */
}

{
  /* <div className="category">
        <h2>Sports</h2>

        <ScrollableDiv>
          {sports.map((item, index) => (
            <div className="product-card">
              <img src={item.image} alt={item.name} />
              <p>{item.name}</p>
              <div className="quantity-controls">
                <button onClick={(index) => handleDecrement(index)}>-</button>
                <span>{quantities[index]}</span>
                <button onClick={(index) => handleIncrement(index)}>+</button>
              </div>
            </div>
          ))}
        </ScrollableDiv>
      </div> */
}

{
  /* <div className="category">
        <h2>Clothes</h2>
        <ScrollableDiv>
          {clothes.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <p>{item.name}</p>
              <div className="quantity-controls">
                <button>-</button>
                <button>+</button>
              </div>
            </div>
          ))}
        </ScrollableDiv>
      </div> */
}

import React, { useEffect, useState } from "react";

function Clock() {
  // const myClass = new allow().add()
const[mode,setMode]=useState(false)
  const [cTime, setTime] = useState();
  
    const UpdateTime=()=>{
    const time =  new Date().toLocaleTimeString();
      setTime(time);
    }
      setInterval(UpdateTime,1000)

      
  // const UpdateTime = () => {
  //   setTime(new Date().toLocaleTimeString());
  // };
  

  // useEffect(() => {  
  //    setTimeout(()=>{
  //    UpdateTime();
  //   },1000)
  // },);
  

  // useEffect(()=>{
  //   setInterval(()=>{
  //     UpdateTime()
  //   },1000)
  // },[])

  // useEffect(() => {
  //   const UpdateTime = () => {
  //     setTime(new Date().toLocaleTimeString());
  //   };
  //   setInterval(() => {
  //     UpdateTime();
  //   }, 1000);
  //    myClass()
  // }, []);

  return(
    <div className={mode?'dark':'light'}>
  <h2>{cTime}</h2>
  <button onClick={()=>setMode(!mode)}>Change Theme</button>
  
  </div>
  )
}
export default Clock;

//Abstraction

// class Car{
//   #engineStatus=false;

//   startEngine(){
//     this.#performSelfCheck();
//     this.#engineStatus=true;
//     console.log('engine started')
//   }
//   drive(){
//     if(this.#engineStatus){
//       console.log('car is running')
//     }else{
//       console.log('please engine start')
//     }
//   }
//   #performSelfCheck(){
//     console.log('checking right now')
//   }
// }
// const myCar = new Car();
// myCar.startEngine();
// myCar.drive();
















// //inheritance

// class Animal{
//   constructor(name){
//   this.name=name;
//   }
//   speak(){
//   console.log(`${this.name} makes a sound.`);
//   }
//   }
  
//   class Dog extends Animal{
//   speak(){
//   console.log(`${this.name} barks`)
//   }

  
// }
//   let Dog1=new Dog('Tommy')
//   Dog1.speak()


// //inheritance


// class Car {
//     constructor(brand) {
//       this.carname = brand;
//     }
//     present() {
//       return 'I have a ' + this.carname;
//     }
//   }
  
//   class Model extends Car {
//     constructor(brand, mod) {
//       super(brand);
//       this.model = mod;
//     }




//     show() {
//       return this.present() + ', it is a ' + this.model;
//     }
//   }
//   let myCar = new Model("Ford", "Mustang");
//   console.log(myCar)


// //polymorphism


// class Animal{
//   speak(){
//   console.log('animal makes a sound')
//   }
//   }
//   class Dog {
//   speak(){
//   console.log('Dog barks')
//   }
//   }
//   class Cat {
//   speak(){
//   console.log('car Meows')
//   }
//   }
  
//    const a=new Animal()
//   const b= new Dog();
//   const c=new Cat();
  
//   a.speak()
//   b.speak()
//   c.speak()


//   //Encapsulation
// class BankAccount{
//   #balance=0;
//   constructor(owner){
//     this.owner=owner;
//   }

//   deposit(){
//     if(amount>0){
//       this.#balance +=amount;
//       console.log(` ${this.owner} money ${amount} deposited success.`)
//     }
//   }
//    getBalance(){
//     return this.#balance
//    }
// }
// const account=new BankAccount('Rahul')
// account.deposit(500);
// console.log(account.getBalance());

// // console.log(account.#balance)
// import React ,{useState}from 'react';

// function Clock() {
//   const [time ,setTime]=useState('')
//   const real=new Date().toLocaleString()
//   setTime(real);
  
//   return (
//     <div>
//       <h3>{real}</h3>
//     </div>
//   )
// }

// export default Clock

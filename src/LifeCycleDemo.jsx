import { useEffect, useState } from "react";

function LifeCycleDemo() {
  const [count, setCount] = useState(0);
  const [person, setPerson] = useState({ name: "Rajdeep" ,age: 29, address: {city: "Kolkata"}})
  

  const [user, setUser] = useState(
    "Debasish"
  );

  const [age, setAge] = useState({age: 21});
  // console.log(age.age)

  


  useEffect(() => {
    console.log(" Component Mounted");

    // const intervalId = setInterval(() => {
    //   console.log("interval happening")
    // }, 1000)

    return () => {
      // clearInterval(intervalId)
      console.log(" Component Unmounted");
    };
  }, []);




  useEffect(() => {
    if (count > 0) {
      console.log(" Component Updated");
    }
  }, [count]);

  useEffect(() => {
  console.log("User updated");
}, [user]);

useEffect(() => {
  
  console.log("Age updated");
}, [age]);



  

  return (
    <div className="app-wrapper">
      <div className="app-content">
      <h2>Updating Phase</h2>
      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Update Count
      </button>
     <br/>
     <h2>Two way binding</h2>
      <input
        type="text"
        value= {user}
        onChange={(event) => setUser(event.target.value)} />
      <h3>{user}</h3>

      <br/>

      <h2>Immutability</h2>

      <h1>{age.age}</h1>
      <button
      onClick={() =>
        setAge((prev)=>{
         const updateAge = {...prev, age: prev.age+1}
          return updateAge;
        // previous.age += 1;
        // return previous;
        })
      }>Update Age</button>

      <h2>Immutability</h2>

      <h1>{person.address.city}</h1>
      <button
      onClick={() => {
        setPerson((prev)=>{
          const updateCity ={
        ...prev,
        address: {
          ...prev.address,
          city: "Medinipur"
        }
      };

          return updateCity;
        })
      }}>Update Address</button>
      </div>
    </div>
  );
}

export default LifeCycleDemo;


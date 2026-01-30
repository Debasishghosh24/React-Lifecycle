import { useState } from "react";
import LifeCycleDemo from "./LifeCycleDemo";

function App() {
  const [show, setShow] = useState(true);

  return (
    <>

     <h2>React Lifecycle</h2>
      <button onClick={() => setShow(!show)}>
        {show ? "Remove Component" : "Show Component"}
      </button>

      <br /><br />

      {show && <LifeCycleDemo />}
    </>
  );
}

export default App;

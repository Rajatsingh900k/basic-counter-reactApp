import { useState } from 'react'
import './App.css'

function App() {
  let [count, setCount] = useState(0)
  function addCount(){
    count++;
    setCount(count);
  }
  function decreaseCount(){
    if(count>0){
      count--;
      setCount(count);
    }else{
      alert("Cannot decrese count")
    }
  }
  return (
    <>
      <div>
        <button
          onClick={addCount}
        >Add Count</button>
      </div>
      <div>
        <button
          onClick={decreaseCount}
        >Decrease Count</button>
      </div>
      <h1>Count: {count}</h1>
    </>
  )
}

export default App

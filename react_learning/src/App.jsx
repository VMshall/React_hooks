import {useState , useEffect } from "react";

export default function App () {
  const [count1 , setCount ] = useState(0);
  const [count2 , setCount2] = useState(0);


  function Increase () {
    setCount (c => c + 1 )
  }


  function decrease () {
    setCount2 (c => c - 1)
  }

  return <div >

  <Counter count1 = {count1} count2={count2} />

  <button onClick={Increase}>Increase </button>
  <button onClick={decrease}>Decrease </button>

  </div>
}


function Counter(props) {

  useEffect(function () {
    console.log("mount");

    return function() {
      consolee.log("unmounted")
    }

  }, [])

  useEffect(function() {
    console.log("count has changed");

    return (function(){
      console.log("clear has iniated in the second block")
    })
  }, [props.count1 , props.count2]);

  return <div>
  counter1 {props.count1} <br/>
  counter2 {props.count2} <br/>

  </div>

}

import { useState } from "react"; // import first from the react 
import "./counter.css"

export default function Counter(){ // component -> pascal case

   // let count  = 0;
    const[count, setCount]= useState(0);
    
    function handleIncrease(){ // function -> camel case
       // count  = count + 1;
       setCount(count +1); // update the count using this method
        console.log(count);
        
    }

    function handleDecrease(){ // function -> camel case
       // count  = count - 1;
       setCount(count - 1); // update the count using this method
        console.log(count);
        
    }

    function handleReset(){ // function -> camel case
       // count  = 0;
       setCount(0); // update the count using this method
        console.log(count);
        
    }


    return (
        <div className="counter" >

            <div className="count-display">{count}</div>
            <button className="increase-btn" onClick={handleIncrease}> Increase</button>
            <button className="decrease-btn" onClick={handleDecrease}>Decrease</button>
            <button className="reset-btn" onClick={handleReset}>Reset</button>
            <p className="message">{count >= 10 && "Amazin you reached 10 count" }</p>
            <p className="status-message">{count >= 10 ? "Amazin you reached 10 count" :"your very close to 10" }</p>
        </div>
    );
}

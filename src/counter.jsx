import { useState } from "react"

function Counter() {

    const [count, setCount] = useState(0)

    const increse = () => {
        setCount(c => c + 1);
    }

    const  decrese = () => {
        setCount(c => c - 1);
    }

    const  double = () => {
        setCount(c => c + 2);
    }

     const  reset = () => {
        setCount(c => c = 0);
    }


    return (    
        <div className="counter">
            <h1>Counter</h1>
            <h1>{count}</h1>
            <div className="btns">
                <button onClick={increse}>Increase</button>
                <button onClick={decrese}>Decrease</button>
                <button onClick={double}>Double</button>
                <button onClick={reset}>Reset</button>
            </div>
        </div>
    )
}

export default Counter
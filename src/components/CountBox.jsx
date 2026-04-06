import React from 'react'
import counterStore from '../stores/countStore'

const CountBox = () => {
    const {count, increase, decrease, increaseBy, reset} = counterStore()
    return (
        <div className="count-box">
            <h2>COUNT: {count}</h2>
            <button onClick={increase}>Increment</button>
            <button onClick={() => increaseBy(10)}>Increment by 10</button>
            <button onClick={decrease}>Decrement</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}

export default CountBox
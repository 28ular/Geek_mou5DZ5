import {useCallback, useState} from "react";
import {ChildButton} from "./ChildButton.jsx";

export const Counter = () => {
    const [count, setCount] = useState(0);
    console.log('Rendering Counter');

    const handleClick = useCallback(() => {
        console.log('ты нажал на childButton1')
    },[])
    return (
        <>
            <h2>{count}</h2>
            <button onClick={() => setCount((prev) => prev + 1)}>+</button>
            <ChildButton click={handleClick} />
        </>
    )
}
import {memo} from "react";

export const ChildButton = memo(({ click }) => {
    console.log('render ChildButton')
    return (
        <>
            <div onClick={click}>here child</div>
        </>
    )
})
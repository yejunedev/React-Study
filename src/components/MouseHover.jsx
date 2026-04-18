import { useState } from "react";

function MouseHover(){
    const [entered, setEntered] = useState(false);

    const handleMouseEnter = () => {
        console.log("Mouse entered!");
        setEntered(!entered);
    }
    const handleMouseLeave = () => {
        console.log("Mouse left!");
        setEntered(!entered);
    }

    return(
        <div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {entered && <b>내 위에 마우스를 올려봐...</b>}
            {!entered && "내 위에 마우스를 올려봐..."}
        </div>
    );
}

export default MouseHover;
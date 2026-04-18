import { useState } from "react";

function ToggleButton(){
    const[isOn, setIson] = useState(false);

    return(
        <div>
            <p>The button is {isOn ? "ON" : "OFF"}</p>
            <button onClick={() => setIson(!isOn)}>
                {isOn ? "Turn OFF" : "Turn ON"}
            </button>
        </div>
    );
}
export default ToggleButton;
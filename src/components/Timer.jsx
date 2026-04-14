import { useEffect, useState } from "react";


function Timer(){
    const [count, setCount] = useState(0);

    useEffect(()=>{
        const interval = setInterval(()=>{
            setCount((prevCount) => prevCount + 1);
        }, 1000);

        return ()=>{
            clearInterval(interval);
            console.log("Cleaned up!"); 
        };
    }, []);

    return (
        <>
            <p style={{fontSize: 48, marginTop: "45px"}}>
                Timer: {count}
            </p>
        </>
    );
}

export default Timer;
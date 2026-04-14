import { useEffect, useState } from "react";


function Exmaple(){
    const [count, setCount] = useState(0);

    useEffect(()=>{
        console.log("Effect ran: count is", count); 
    });

    return(
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>증가</button>
        </div>
    );
}
export default Exmaple;
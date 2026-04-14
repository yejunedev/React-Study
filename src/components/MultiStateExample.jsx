import { useState } from "react";


function MultiStateExample(){
    const [name, setName] = useState("");
    const [age, setAge] = useState(0);

    return(
        <div>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
            />
            <input
                type="number"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                placeholder="Enter your age"
            />
            <p>
                Name: {name}, Age: {age}
            </p>
        </div>
    );
}

export default MultiStateExample;
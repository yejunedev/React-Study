
function Greeting({name, age}){
    return (
        <>
            <h1>
                Hello, {name}! you are {age} years old.
            </h1>
        </>
    );
}

Greeting.defaultProps = {
    name: "Guest",
};

export default Greeting;
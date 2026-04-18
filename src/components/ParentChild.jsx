function Parent(){
    const handleChildClick = (message) => {
        alert(message);
    };

    return <Child onClick={() => handleChildClick("Hello from Child!")} />;
}


function Child({ onClick }){
    return(
        <button onClick={onClick}>Click Me</button>
    );
}

export default Parent;
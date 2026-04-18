function MultiButtonExample(){
    const handleClick = (event) => {
        console.log(`Button clicked: ${event.target.name}`);
        
    }
    return (
        <div>
            <button name="Button 1" onClick={handleClick}>버튼 1</button>
            <button name="Button 2" onClick={handleClick}>버튼 2</button>
        </div>
    );
}

export default MultiButtonExample;
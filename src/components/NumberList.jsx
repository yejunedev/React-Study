function NumberList(){
    const numbers = [1,2,3,4,5];

    return (
        <ol type="a">
            {numbers.map((number)=>(
                <li key={number}>{number}</li>
            ))}
        </ol>
    );
}

export default NumberList;
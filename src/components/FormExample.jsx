
function FormExample(){
    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("Form submitted!");
    }

    return (
        <form onSubmit={handleSubmit}>
            <button type="submit">Submit</button>
        </form>
    );
}

export default FormExample;
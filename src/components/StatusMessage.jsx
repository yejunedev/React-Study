function StatusMessage({status}){
    switch(status){
        case "loading":
            return <p>Loading...</p>;
        case "success":
            return <p>Operation successful!</p>
        case "error":
            return <p>Error occured!</p>
        default:
            return <p>Unknown status</p>
    };
}
export default StatusMessage;
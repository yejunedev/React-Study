function Notification({hasNewMessage}){
    return (
        <div>
            <h1>Inbox</h1>
            {hasNewMessage && <p>You have new messages!</p>}
        </div>
    );
}

export default Notification
function User({username}){
    return <h1>Hello, {username || "Guest"}!</h1>
}
export default User
function AdminPanel(){
    return <h1>Admin Panel</h1>;
}

function UserPanel(){
    return <h1>User Panel</h1>;
}


function Dashboard({isAdmin}){
    return isAdmin ? <AdminPanel/> : <UserPanel/>
}
export default Dashboard;
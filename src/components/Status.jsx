function Status({isLoading}){
    return(
        <div>
            {(()=>{
                if(isLoading) return <p>Loading...</p>
                return <p>Data loded!</p>
            })()}
        </div>
    );
}
export default Status;
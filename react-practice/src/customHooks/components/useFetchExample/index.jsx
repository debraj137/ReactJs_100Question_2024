import useFetch from "../../useFetch";

function UseFetchCustomHookExample(){
    const {data, loading} = useFetch('https://dummyjson.com/todos');
    if(loading) return <p>Loading...</p>
    if(!data) return <p>No data</p>
    return (
        <div>
            <h1>{data.title}</h1>
            <p>Id: {data.id}</p>
            <p>Completed: {data.completed ? 'Yes': 'No'}</p>
        </div>
    )
}

export default UseFetchCustomHookExample;
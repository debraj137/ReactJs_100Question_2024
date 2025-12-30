function Greeting({ name = 'Sachin' }){
    return (
        <h1>Hello {name}</h1>
    )
}

// Greeting.defaultProps = {
//     name: 'Sachin'
// }

export default Greeting;
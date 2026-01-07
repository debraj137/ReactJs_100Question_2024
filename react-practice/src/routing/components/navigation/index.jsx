import { Link } from "react-router-dom";

function Navigation(){
    return(
            <nav>
        <Link to="/home">Home</Link>
        <Link to="/login">Login</Link>
    </nav>
    )
}
export default Navigation;
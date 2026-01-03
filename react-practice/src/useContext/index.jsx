import { useContext } from "react";
import {MyContext} from '../contextAPI'
function ConsumeContextExample(){
    const value = useContext(MyContext);
    return <div>{value}</div>
}
export default ConsumeContextExample;
import { useContext } from "react";
import { userContext } from "../App";

const Third = () => {
    const user = useContext(userContext) ;
    return (
        <div>
            name : {user.name}
            <br />
            age : {user.age}
        </div>
     );
}

export default Third;
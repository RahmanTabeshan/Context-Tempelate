import { createContext } from "react";
import "./App.css";
import First from "./components/First";


// eslint-disable-next-line react-refresh/only-export-components
export const userContext = createContext();

const App = () => {
    return (
        <userContext.Provider value = {{id:1 , name : "Rahman" , age : 32}}>
            <div>
                <First />
            </div>
        </userContext.Provider>
    );
};

export default App;

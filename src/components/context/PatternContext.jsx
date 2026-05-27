import { createContext, useContext, useReducer } from "react";

const patternContext = createContext();
const patternDispatchContext = createContext(); // if we use useReducer hook

const PatternContext = ({ children }) => {

    const reducer = (state, action) => {
        console.log(state);
        console.log(action);
    };

    const [state, dispatch] = useReducer(reducer, {}/*initial state value*/);

    // dispatch({type:"" , payload:""}) ... dispatch arg is action

    return (

        <patternContext.Provider value={state}>
            <patternDispatchContext.Provider value={dispatch}>
                {children}
            </patternDispatchContext.Provider>
        </patternContext.Provider>

    );

};

export default PatternContext;

// eslint-disable-next-line react-refresh/only-export-components
export const usePattern = () => {
    return useContext(patternContext);
};

// eslint-disable-next-line react-refresh/only-export-components
export const usePatternDispatch = () => {
    return useContext(patternDispatchContext);
};

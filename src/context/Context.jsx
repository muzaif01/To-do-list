import { createContext, useState } from "react"

export let Theme=createContext();



function Context(props){
    const [mode, setmode] = useState("light")

    return (
        <div>
            <Theme.Provider value={[mode,setmode]}>
           {props.children}
           </Theme.Provider>
        </div>
    )
}

export default Context;
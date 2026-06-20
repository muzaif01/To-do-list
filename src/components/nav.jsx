import { Moon } from 'lucide-react';
import { Sun } from 'lucide-react';
import { useContext } from 'react';
import { Theme } from '../context/Context';

function Nav(){

   function light(){
      setmode('dark');
   }
   
   function dark(){
    setmode('light');
   }

        let [mode,setmode]=useContext(Theme);
         console.log();
    return(
        <div className={mode}>
         
          <div className="nav-row">
            <h1 className="nav-title">To-Do List</h1>
           {mode==='light' ? <button className='btn-theme'><Moon size={30} color='black' onClick={light}/></button> : <button className='btn-theme' onClick={dark}><Sun size={30} color='black'/></button>}
            </div>
        
        </div>
    )
}

export default Nav;
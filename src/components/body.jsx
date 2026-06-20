import { Plus, SoapDispenserDroplet } from 'lucide-react';
import { useState } from 'react';
import { SquarePen } from 'lucide-react';
import { Trash } from 'lucide-react';


function Body(){

    const [task, settask] = useState("");
    const [tasks, settasks] = useState([]);
    const [edittask, setedittask] = useState(null);

    function data(e){
         settask(e.target.value);
    }

    function add(){
        if (task.trim()===""){
            return;
        };

        if(edittask !== null){
         const updatetask=[...tasks]
         updatetask[edittask]=task;
         settasks(updatetask);
         setedittask(null);
         settask("");
        }else{
        settasks([...tasks,task]);
        settask("");
        }
    }

    function edit(index){
       settask(tasks[index]);
       setedittask(index);
    }

    function trash(index){
    settasks(tasks.filter((_,i)=>i!==index))
    }
    
 


    return(
        <div className="form-body">
           <div className="form">
            <h1 className="form-title">My To-do list</h1>
            <div className="form-input">
            <input type="text" name="" id="" placeholder="Enter task" className="task-input" value={task} onChange={(e)=>{
              data(e)
            }}/>
             <button className="form-btn" onClick={add} type='submit'><Plus  size={30} strokeWidth={3}/></button>
            </div>
              <div className='task-container'>
               {tasks.map((element,index)=>{
                    return <div className='tasks' key={index}>
                        <div className='task-data'>
                    <p>{element}</p>
                    </div>
                    <div className='task-btn'>
                    <button className='task-edit' onClick={()=>{
                        edit(index);
                    }}> <SquarePen  color='Gray'/> </button>
                    <button className='task-edit' onClick={()=>{
                        trash(index);
                    }}><Trash color='gray'/></button>
                    </div>
                </div>
                })}
              </div>
           </div>
        </div>
    )
}

export default Body;
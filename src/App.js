import { useEffect, useState } from "react"
import Task from "./Task";
import './App.css';

export default function App(){

    let[data,setdata]=useState([
        {id:1,name:'Running',completed:false},
        {id:2,name:'Walking',completed:false},
        {id:3,name:'Writing',completed:false},
    ]);


    let[store,setstore]=useState('');
    let[filter,setfilter]=useState('all')



    const add=()=>{
            setdata([...data,{id:Date.now(),name:store,completed:false}])
            setstore('')
    }

    const toggleTask =(id)=>{
        setdata(
            data.map((item)=>(
                item.id ===id ? {...item,completed:!item.completed}:item
            ))
        )
    }

    const del=(id)=>{
        let dele=data.filter((item)=> item.id !==id)
        setdata(dele)
    }

    useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("tasks"));
    if (storedData) {
    setdata(storedData);
    }
    }, []);

    useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(data));
    }, [data]);

    return(
        <>
        <div className="main">
            <h1>Task Manager:</h1>

            <div className="main-input">
                <input
                type="text"
                placeholder="Enter a Task Here..."
                value={store}
                onChange={(e)=>{setstore(e.target.value)}}
                onKeyDown={(e) => e.key === "Enter" && add()}
                />
                <button onClick={add} disabled={store.trim()===''}>ADD</button>
            </div>

            <div className="btns">
              <button onClick={()=>setfilter('all')}>All</button>
              <button onClick={()=>setfilter('completed')}>completed</button>
              <button onClick={()=>setfilter('pending')}>pending</button>
            </div>

          <Task
          data={data}
          filter={filter}
          toggleTask={toggleTask}
          del={del}/>



          {data.length === 0 && <p style={{textAlign:'center'}}>No tasks yet</p>}
        </div>
        </>
    );
}
export default function Task({data,filter,toggleTask,del}){
    const filtered = data.filter((item)=>{
        if(filter === 'completed')return item.completed;
        if(filter === 'pending')return !item.completed;
        return true;
    })
    return(
        <>
        {filtered.map((item)=>(
            <div key={item.id} className="input-tasks">
                <span onClick={()=>toggleTask(item.id)} 
                style={{textDecoration:item.completed ? 'line-through' : 'none',
                    cursor:'pointer'
                }} className="task-name">{item.name}</span>
                <button className="del-btn" onClick={()=>{del(item.id)}}>Delete</button>
            </div>
        ))}
        </>
    )
}
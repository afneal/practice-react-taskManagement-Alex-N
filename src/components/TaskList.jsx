import React from 'react';
import { Link } from 'react-router'



function TaskList() {
    const tasks = [
    {id: 1, title: "Dishes", description: "Wash and Dry the Dishes"},
    {id: 2, title: "Laundry", description: "Wash, dry and fold the laundry"},
    {id: 3, title: "Vacuum", description: "Vacuum the living room"},
    {id: null, title: "N/A", description: "N/A"}
];

try {
    return(
        <div className='taskContainer'>
        <ul className='taskList'>
        {tasks.map((task) => (
            <li  key={task.id} id="tasks">
                {task.title}
                <Link to={`/task/${task.id}`}>Task Detail</Link>
            </li>
            
            
    ))}
    </ul>
    </div>
    );
}catch (err){
        throw new Error("Task not found.");
}
}



export default TaskList;

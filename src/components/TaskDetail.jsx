import React from 'react'
import TaskList from './TaskList';
import { Link } from 'react-router'
import { useParams } from 'react-router';

function TaskDetail() {
    const { id } = useParams();
    const tasks = [
        { id: 1, title: "Dishes", description: "Wash and Dry the Dishes" },
        { id: 2, title: "Laundry", description: "Wash, dry and fold the laundry" },
        { id: 3, title: "Vacuum", description: "Vacuum the living room" },
        { id: null, title: "N/A", description: "N/A" }
    ];
    let task;

    try {

        task = tasks.find(task => task.id === Number(id))

        if (!task) {
            throw new Error("Task not found");
        }
    } catch (err) {
        return (
        <div>
            <p>Task Not Found</p>
            <Link to="/">Back to Task List</Link>
        </div>
        )
    }

    return (
        <div>
            <p><strong>Details:</strong>{task.description}</p>
            <Link to="/">Back to Task List</Link>
        </div>
    )



}



export default TaskDetail;
import React,{useState} from 'react';
import './style.css';

export default function App() {
  const [task,setTask]=useState('');
  const [todos,setTodos]=useState([]);
  const addTask=(e)=>{
    e.preventDefault();
    if (task.trim()==='') return ;
    const newTodo={ id:Date.now(), text:task,completed:false};
    setTodos([...todos,newTodo]);
    setTask('');
  };
  const toggleComplete=(id)=>{
    setTodos(
      todos.map((item)=> item.id ===id ?{...item,completed:!item.completed}:item)
    );
  };
  const deleteTask =(id) =>{
    setTodos(todos.filter((item)=>item.id !==id));
  }
  return (
    <div className="app-container" >
      <div className="todo-card">
        <h2> To-Do List</h2>
        <form onSubmit={addTask} className="input-group">
          <input type="text" placeholder="enter your tasks" value={task} onChange={(e)=>setTask(e.target.value)}/>
          <button type="submit">connect</button>
        </form>
        <ul className="todo-list">
        {todos.length===0?(<p className="empty-msg">no tasks added yet!</p>):(
          todos.map((item)=>(
            <li key={item.id} className={item.completed ?'completed':''} >
            <span onClick={()=>toggleComplete(item.id)}>
              {item.completed ?'✅':'✓'}{item.text}
            </span>
            <button className="delete-btn"
              onClick={()=>deleteTask(item.id)}>
                x
            </button>
            </li>
          ))
        )}
        </ul>
      </div>
     
    </div>
  );

}

'use client'
import { IconTrash } from '@tabler/icons-react';
import React, { useState } from 'react'

const Todolist = () => {
  // let count=0;
  //const [count, setCount] = useState(0);
  const [taskList, setTaskList] = useState([]);

  const addTask = (e) => {
    if (e.code === 'Enter') {
      console.log(e.target.value);
      const newTask = { text: e.target.value, completed: false };
      setTaskList([newTask, ...taskList,]);
      e.target.value = ''; // Clear the input field after adding the task
    }
  }
  const deleteTask = (index) => {
    console.log(index);
    const temp = taskList;
    temp.splice(index, 1);
    setTaskList([...temp]);


  }
  return (
    <div className='bg-gray-200 min-h-screen py-10'>
      {/* <button className='border p-3'
        onClick={()=>{ setCount(count+1); console.log(count);  }}
        >Add Count  </button>
        <h1 className='text-5xl font-bold'>{count}</h1> */}
      <h1 className='text-5xl font-bold text-center my-10'>Todo List</h1>
      <div className='conatainer mx-auto rounded-lg shadow-lg'>
        <div className='p-5'>
          <input type="text"
            onKeyDown={addTask}
            placeholder='Enter Your Task Here'
            className='border rounded p-3 w-full block' />
        </div>
        <div className='border-t p-5'>
          {
            taskList.map((task, index) => {
              return <div style={{ borderColor: task.completed ? 'green' : 'red'}} className='border rounded-md p-4 mb-3 flex justify-between items-center'>
                <div>
                  <input
                  checked={task.completed}
                    onChange={(e) => {
                      const temp = taskList;
                      temp[index].completed = e.target.checked;
                      setTaskList([...temp]);
                    }}
                    type="checkbox" />
                  <p>{task.text}</p>
                </div>
                <button
                  onClick={() => deleteTask(index)}
                  className='bg-red-500 text-white rounded p-2'>
                  <IconTrash />
                </button>
              </div>
            })
          }

        </div>
      </div>
    </div>
  )
}

export default Todolist;
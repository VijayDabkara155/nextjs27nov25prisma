'use client'
// import area
import React, { useEffect, useState } from 'react';
import axios from 'axios';

// defination area
function page() {
    const [todos, setTodos] = useState([]);

  // You have to call the API
  useEffect(() => {
    try {
        axios.get('http://localhost:3000/api/todos')
        .then((response) => {
            // handle success
            console.log(response.data);
            setTodos(response.data.todos);
            console.log('todos >>>>>>',todos);
        })
        .catch(function (error) {
            // handle error
            console.log(error);
        })
        .finally(function () {
            // always executed
        });
    } catch (error) {
        
    }
  },[])
  // every function may return something
  return (
    <>
        <h1>This is an example of client side component</h1>
        <div>Todo Page</div>
        <div>Todo List</div>  
        <ul>
            {todos.length > 0 &&
            todos.map((cv) => (
                <li key={cv.id}>{cv.title}</li>
            ))
            }
        </ul>  
    </>

  )
}

//export area
export default page;
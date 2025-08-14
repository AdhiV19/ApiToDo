import React from 'react'

function Map() {
    const data = {
        "todos": [
            {
                "id": 1,
                "todo": "Do something nice for someone you care about",
                "completed": false,
                "userId": 152
            },
            {
                "id": 2,
                "todo": "Memorize a poem",
                "completed": true,
                "userId": 13
            }]
    }
  return (
    <>
         <div className="container d-flex justify-content-around">
            <div className='card w-50  my-3 '>
                <div className="card-header d-flex justify-content-between"><h2>ToDo List</h2>
                <div>
                    <button className='btn btn-primary m-1'onClick={()=>filterd(true)}>Completed</button>
                    <button className='btn btn-primary m-1'onClick={()=>filterd(false)}>Pending</button>
                    <button className='btn btn-primary m-1'onClick={()=>fetchdata()}>All</button>
                </div>
                
                </div>
                <div>{data.todos.map((todo) =>
                    <div className='card-body d-flex justify-content-between border border-3'>
                        <div key={todo.id}>
                            <em> {todo.id + ". " + todo.todo + "  "}</em>
                        </div>
                        <div>
                            <input type="checkbox" checked={todo.completed}></input>
                        </div>
                    </div >
                )}</div>
            </div>
        </div>
        </>
  )
}

export default Map


import React, { useEffect, useState } from 'react'

function Api() {
    const [data, setData] = useState([]);
    const [filterdata, setFilterdata] = useState([]);

    async function fetchdata() {
        const res = await fetch("https://dummyjson.com/todos");
        // const d=res.json();
        // setData(d);
        const d = await res.json();
        setData(d.todos);
        setFilterdata(d.todos);
    }

    function filterd(status){
        setFilterdata(data.filter((data)=>data.completed===status))
    }

    useEffect(() => {
        fetchdata();

    }, [])
    console.log(data);

    // const data = {
    //     "todos": [
    //         {
    //             "id": 1,
    //             "todo": "Do something nice for someone you care about",
    //             "completed": false,
    //             "userId": 152
    //         },
    //         {
    //             "id": 2,
    //             "todo": "Memorize a poem",
    //             "completed": true,
    //             "userId": 13
    //         }]
    // }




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
                <div>{filterdata.map((todo) =>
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

export default Api
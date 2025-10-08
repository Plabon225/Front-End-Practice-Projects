import React, {useRef} from 'react';
import {useDispatch} from "react-redux";
import {addTodo} from "../../redux/state/Todo/todoSlice";

const CreateTodo = () => {

    const dispatch = useDispatch();
    const taskInput = useRef();

    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-md-10">
                    <input ref={taskInput} type="text" placeholder="Task Name" className="form-control my-2"/>
                </div>
                <div className="col-md-2">
                    <button onClick={()=>dispatch(addTodo(taskInput.current.value))} className="btn btn-primary my-2">Add Task</button>
                </div>
            </div>
        </div>
    );
};

export default CreateTodo;
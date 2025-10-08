import React from 'react';
import {useSelector} from 'react-redux';
import {todoDeletAlert} from "./todoDeletAlert";
import {todoEditAlert} from "./todoEditAlert";

const TodoList = () => {

    const todoitems = useSelector((state) => state.Todo.value);

    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-12">
                    <table className="table table-striped table-hover">
                        <thead>
                        <tr>
                            <th>No</th>
                            <th>Task Name</th>
                            <th>Edit</th>
                            <th>Remove</th>
                        </tr>
                        </thead>
                        <tbody>
                        {todoitems.map((item,i) => {
                            return(
                                <tr key={i.toString()}>
                                    <td>{i+1}</td>
                                    <td>{item}</td>
                                    <td><button onClick={()=>todoEditAlert(i,item)} className="btn btn-warning btn-sm">Edit</button></td>
                                    <td><button onClick={()=>{todoDeletAlert(i)}} className="btn btn-danger btn-sm">Remove</button></td>
                                </tr>
                            )
                        })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TodoList;
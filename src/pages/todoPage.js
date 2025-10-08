import React from 'react';
import CreateTodo from "../components/Todo/createTodo";
import TodoList from "../components/Todo/todoList";

const TodoPage = () => {
    return (
        <div className="container my-4">
            <div className="row">
                <div className="col-12 ">
                    <div className="card">
                        <div className="card-header">
                            <h4>My Todo App</h4>
                        </div>
                        <div className="card-body">
                            <CreateTodo/>
                            <TodoList/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TodoPage;
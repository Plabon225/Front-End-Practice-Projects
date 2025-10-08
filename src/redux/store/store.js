import {configureStore} from "@reduxjs/toolkit";
import counterReducer from "../state/counter/counterSlice";
import todoReducer from "../state/Todo/todoSlice";

export default  configureStore({
    reducer: {

        counter: counterReducer,
        Todo: todoReducer,

    }
});
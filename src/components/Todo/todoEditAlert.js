import Swal from  'sweetalert2';
import store from "../../redux/store/store";
import {editTodo} from "../../redux/state/Todo/todoSlice";

export function todoEditAlert (i,item){
    const { value: text } = Swal.fire({
        title:"Update Task",
        input: "text",
        inputValue:item,
        inputValidator: (value) => {
            if (value) {
                store.dispatch(editTodo({index:i,task:value}));
            }
        },
        inputPlaceholder: "Type your message here...",
        inputAttributes: {
            "aria-label": "Type your message here"
        },
        showCancelButton: true
    });
    if (text) {
        Swal.fire(text);
    }
}
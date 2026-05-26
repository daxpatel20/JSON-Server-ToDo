import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "http://localhost:3000/todos";

export const fetchTodos = createAsyncThunk(
    "todos/fetchTodos",
    async () => {
        const res = await axios.get(BASE_URL);
        return res.data;
    }
);

export const addTodo = createAsyncThunk(
    "todos/addTodo",
    async (title) => {
        const newTodo = {
            title,
            completed: false,
        };

        const res = await axios.post(BASE_URL, newTodo);
        return res.data;
    }
);

export const deleteTodo = createAsyncThunk(
    "todos/deleteTodo",
    async (id) => {
        await axios.delete(`${BASE_URL}/${id}`);
        return id;
    }
);

export const toggleTodo = createAsyncThunk(
    "todos/toggleTodo",
    async (todo) => {
        const updatedTodo = {
            ...todo,
            completed: !todo.completed,
        };

        await axios.put(
            `${BASE_URL}/${todo.id}`,
            updatedTodo
        );

        return updatedTodo;
    }
);

export const editTodo = createAsyncThunk(
    "todos/editTodo",
    async ({ id, title, completed }) => {
        const updated = {
            id,
            title,
            completed,
        };

        const res = await axios.put(`${BASE_URL}/${id}`, updated);
        return res.data;
    }
);

const todoSlice = createSlice({
    name: "todos",
    initialState: {
        todos: [],
    },

    reducers: {},

    extraReducers: (builder) => {
        builder


            .addCase(fetchTodos.fulfilled, (state, action) => {
                state.todos = action.payload;
            })


            .addCase(addTodo.fulfilled, (state, action) => {
                state.todos.push(action.payload);
            })


            .addCase(deleteTodo.fulfilled, (state, action) => {
                state.todos = state.todos.filter(
                    (todo) => todo.id !== action.payload
                );
            })


            .addCase(toggleTodo.fulfilled, (state, action) => {
                state.todos = state.todos.map((todo) =>
                    todo.id === action.payload.id
                        ? action.payload
                        : todo
                );
            })

            .addCase(editTodo.fulfilled, (state, action) => {
                state.todos = state.todos.map((todo) =>
                    todo.id === action.payload.id ? action.payload : todo
                );
            });
    },
});

export default todoSlice.reducer;
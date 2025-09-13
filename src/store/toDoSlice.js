import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
const apiKey = import.meta.env.VITE_API_KEY;

export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  async ({ token, id }, { rejectWithValue }) => {
    try {
      const res = await axios.get(`${apiKey}/todo/getTodos/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      const todos = res.data;
      return todos;
    } catch (error) {
      console.log(error.message)
      return rejectWithValue(error.message);
    }
  }
);

export const addTodo = createAsyncThunk(
  'todos/addTodo',
  async ({ todoData, token }, { rejectWithValue }) => {
    try {
      const res = await axios.post(`${apiKey}/todo/createTodo`, todoData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      const newTodo = res.data;
      return newTodo;
    } catch (error) {
      console.log("error in add todo");
      console.log(error.message);
      return rejectWithValue(error.message);
    }
  }
);

export const deleteTodo = createAsyncThunk(
  'todos/deleteTodo',
  async ({ id, token }, { rejectWithValue }) => {
    try {
      const todo = await axios.delete(`${apiKey}/todo/deleteTodo/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      return id;
    } catch (error) {
      console.log(error.message)
      return rejectWithValue(error.message);
    }
  }
);

export const updateTodo = createAsyncThunk(
  'todos/updateTodo',
  async (updatedtodo, { rejectWithValue }) => {
    try {
      const res = await axios.put(`${apiKey}/todo/updateTodo`, updatedtodo)
      const newTodo = await res.data;
      return newTodo;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    todos: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearToDos: (state) => {
      state.todos = [];
      state.loading = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Todos
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Add Todo
      .addCase(addTodo.fulfilled, (state, action) => {
        state.todos.unshift(action.payload);
      })
      .addCase(addTodo.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Delete Todo
      .addCase(deleteTodo.fulfilled, (state, action) => {
        console.log(action.payload);
        state.todos = state.todos.filter(todo => todo._id !== action.payload);
      })
      .addCase(deleteTodo.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Update Todo
      .addCase(updateTodo.fulfilled, (state, action) => {
        state.todos = state.todos.map(todo =>
          todo._id === action.payload._id ? action.payload : todo
        );
      })
      .addCase(updateTodo.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearToDos } = todoSlice.actions;

export default todoSlice.reducer;
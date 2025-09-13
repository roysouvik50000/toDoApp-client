import { BrowserRouter, Route, Routes, HashRouter , Navigate , useNavigate } from "react-router";
import "./App.css";
import ToDoApp from "./pages/toDoApp";
import Login from "./pages/login";
import SignUp from "./pages/signUp";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { Loader } from "./components/loading";
import { setUser } from "./store/authSlice";
import dotenv from "dotenv";

function App() {
    // const navigate = useNavigate();
  const dispatch = useDispatch();
  const userDetails = useSelector((state) => state.auth.userDetails);
  const loading = useSelector((state) => state.auth.loading);

  useEffect((()=>{
    const getUserData = localStorage.getItem("user") ;
    const myUser = JSON.parse(getUserData);
    if (myUser) {
      dispatch(setUser(myUser))
    }
  }),[])


  if (loading) return <div className="min-h-screen flex justify-center items-center bg-linear-to-bl/srgb from-indigo-950 to-teal-950"><Loader/></div>

  return (
    <>
      <HashRouter>
        <Routes>
          <Route path="/" element={userDetails ? <ToDoApp /> : <Navigate to="/login" replace/>} />
          <Route path="/login" element={!userDetails ? <Login /> :<Navigate to="/toDoApp" replace/>} />
          <Route path="/signUp" element={!userDetails ? <SignUp /> : <Navigate to="/toDoApp" replace/>} />
          <Route path="/toDoApp" element={ userDetails ? <ToDoApp /> : <Navigate to="/login" replace/>} />
        </Routes>
      </HashRouter>
    </>
  );
}

export default App;

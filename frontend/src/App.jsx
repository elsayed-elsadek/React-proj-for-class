import { Route, Routes } from "react-router-dom"
import SignUp from "./pages/SignUp"
import Home from "./pages/Home"
import LogIn from "./pages/Login"
import AddProject from "./pages/AddProject"
import ProjectTasks from "./pages/ProjectTasks"
import AddTask from "./pages/AddTask"
import { Toaster } from 'react-hot-toast';

function App() {

  return (
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
        autoclose={3000}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-project" element={<AddProject />} />
        <Route path="/project/:id" element={<ProjectTasks />} />
        <Route path="/add-task" element={<AddTask />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<LogIn />} />
      </Routes>
    </>
  )
}

export default App

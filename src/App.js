import './App.css';
import {BrowserRouter,Routes,Route,} from 'react-router-dom'
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Navbar from './components/Navbar';


function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    
      <Routes>
        <Route path= "/login" element= {<Login/>}></Route>
        <Route path="/register" element={<Register/>}></Route>
        <Route path= "/dashboard" element ={<Dashboard/>}></Route>
      </Routes>
    </BrowserRouter>
  )  
}

export default App;

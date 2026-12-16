import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Projects from './pages/Projects';
function Guard(){const {user,loading}=useAuth();if(loading)return <div className="loading">Loading your workspace...</div>;return user?<Layout/>:<Navigate to="/login" replace/>;}
function AppRoutes(){return <Routes><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route element={<Guard/>}><Route index element={<Dashboard/>}/><Route path="/tasks" element={<Tasks/>}/><Route path="/projects" element={<Projects/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes>;}
export default function App(){return <BrowserRouter><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter>;}

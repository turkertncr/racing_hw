import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage.jsx';
import HomePage from './components/HomePage.jsx';
import LogPage from './components/LogPage.jsx';

export default function App() {
    const {user} = useAuth();

    return (
        <Routes>
            <Route path="/login" element={user ? <Navigate to="/" replace/> : <LoginPage/>}/>
            <Route path="/register" element={user ? <Navigate to="/" replace/> : <RegisterPage/>}/>

            <Route path="/" element={<ProtectedRoute><HomePage/></ProtectedRoute>}/>
            <Route path="/admin/logs" element={<ProtectedRoute adminOnly><LogPage/></ProtectedRoute>}/>

            <Route path="*" element={<Navigate to="/" replace/>}/>
        </Routes>
    );
}
import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { PenTool, LogOut, LogIn, UserPlus } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    InkSpace
                </Link>
                <div className="nav-links">
                    {user ? (
                        <>
                            <Link to="/create-post" className="btn btn-primary">
                                <PenTool size={16} /> Write
                            </Link>
                            <span style={{ color: 'var(--text-muted)' }}>Hello, {user.name}</span>
                            <button onClick={handleLogout} className="btn btn-ghost">
                                <LogOut size={16} /> Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-ghost">
                                <LogIn size={16} /> Login
                            </Link>
                            <Link to="/register" className="btn btn-primary">
                                <UserPlus size={16} /> Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

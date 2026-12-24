import { Bell, Search, Menu, UserCircle } from 'lucide-react';

const Navbar = ({ onMenuClick }) => {
    return (
        <header className="navbar">

            <button className="menu-button" onClick={onMenuClick} >
                <Menu size={22} />
            </button>

            <div className="navbar-search">
                <Search size={18} />

                <input
                    type="text"
                    placeholder="Search anything..."
                />
            </div>

            <div className="navbar-actions">

                <button className="icon-button">
                    <Bell size={20} />
                </button>

                <button className="profile-button">
                    <UserCircle size={22} />
                    <span>Admin</span>
                </button>

            </div>

        </header>
    );
};

export default Navbar;
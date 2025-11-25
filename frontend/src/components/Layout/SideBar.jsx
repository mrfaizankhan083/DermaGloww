import React, { useState } from 'react';
import { MessageCircle, Settings, User, Edit } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const SideBar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Mock sessions for demo
    const [sessions] = useState([
        { id: 'session-1', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
        { id: 'session-2', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
    ]);





    const handleSessionClick = ( session ) => {
        navigate( `/chat/${session.id}`, {
            state: {
                sessionId: session.id,
                isNewSession: false
            }
        } );
    };


   
    // Check if user is authenticated
    const token = localStorage.getItem( 'token' );
    const isAuthenticated = Boolean( token );

    const settingsItems = [
        {
            icon: User,
            name: 'Profile',
            path: '/profile',
        },
        {
            icon: Settings,
            name: 'Settings',
            path: '/settings',
        }
    ];

    const NavItem = ( { icon: Icon, name, path } ) => {
        const isActive = location.pathname === path;
        return (
            <Link
                to={path}
                className={`flex items-center px-3 py-2 rounded-lg mb-1 transition-colors duration-200 text-xs sm:text-sm
                    ${isActive ? 'bg-[#A2AA7B] text-white' : 'text-[#5C6748] hover:bg-[#D7E0BD]/20'}`}
            >
                <Icon size={16} className="mr-2 flex-shrink-0" />
                <span className="font-medium truncate">{name}</span>
            </Link>
        );
    };


    return (
        <aside className="relative flex flex-col h-screen w-56 sm:w-64 lg:w-72 bg-white shadow-lg border-r border-[#E7EAE5]">
            <div className="flex flex-col h-full p-2 sm:p-3">
                {/* Logo Section */}
                <Link to="/home" className="flex items-center justify-center py-2 sm:py-3 mb-2" >
                    <img
                        src="/src/assets/logo2.png"
                        alt="SkinSmart AI Logo"
                        className="h-9 sm:h-10 object-contain"
                    />
                </Link>

                {/* Chat Section */}
                <div className="flex-grow overflow-y-auto scrollbar-thin scrollbar-thumb-sage-200 scrollbar-track-transparent">
                    <div className="flex items-center justify-between mb-3 sm:mb-4 px-1 sm:px-2">
                        <h2 className="text-xs sm:text-sm font-semibold text-sage-700">Chat</h2>
                        <Link 
                            to="/assessment"
                            className="p-1.5 hover:bg-sage-100 rounded-lg transition-colors duration-200"
                        >
                            <Edit size={16} className="text-sage-600" />
                        </Link>
                    </div>

                    {/* Sessions List */}
                    <div className="space-y-1 px-1 sm:px-2">
                        {sessions.length > 0 ? (
                            sessions.map((session) => {
                                const isSessionActive = location.pathname === `/chat/${session.id}`;
                                const sessionName = `Session - ${new Date(session.createdAt).toLocaleDateString()}`;

                                return (
                                    <div
                                        key={session.id}
                                        onClick={() => handleSessionClick(session)}
                                        className={`flex items-center p-2 rounded-lg transition-all duration-200 cursor-pointer
                                              ${isSessionActive ? 'bg-[#A2AA7B] text-white' : 'hover:bg-[#D7E0BD]/10'}`}
                                    >
                                        <MessageCircle 
                                            size={16} 
                                            className={`mr-2 flex-shrink-0 ${isSessionActive ? 'text-white' : 'text-sage-500'}`} 
                                        />
                                        <span className="text-xs sm:text-sm font-medium truncate">
                                            {sessionName}
                                        </span>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="text-center py-4 px-2 rounded-lg bg-sage-50">
                                <p className="text-xs text-sage-600 mb-2">
                                    No sessions
                                </p>
                                <Link 
                                    to="/assessment"
                                    className="inline-flex items-center justify-center px-3 py-1.5 text-xs bg-sage-600 text-white rounded-lg hover:bg-sage-700 transition-colors duration-200 whitespace-nowrap"
                                >
                                    <Edit size={14} className="mr-1" />
                                    New
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Settings Section */}
                {isAuthenticated && (
                    <div className="mt-auto pt-2 sm:pt-3 border-t border-sage-200">
                        <h2 className="text-xs font-semibold text-sage-700 mb-2 px-1 sm:px-2">
                            ACCOUNT
                        </h2>
                        <div className="space-y-0.5">
                            {settingsItems.map((item, index) => (
                                <NavItem key={index} {...item} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </aside>
    );
};

export default SideBar;

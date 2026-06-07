import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { UserRole } from '../../types';
import AuthForm from '../auth/AuthForm';

const Header: React.FC = () => {
  const { user, logout, isLoginModalOpen, openLoginModal, closeLoginModal } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };
  
  const isAdmin = user?.role === UserRole.HeadAdmin || user?.role === UserRole.BranchAdmin || user?.role === UserRole.Operator;

  const NavLinks = () => (
     <nav className="flex flex-col md:flex-row md:items-center md:space-i-6 space-y-4 md:space-y-0 p-4 md:p-0">
        <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-gray-600 hover:text-orange-600 transition-colors">الرئيسية</Link>
        {user ? (
          <div className="flex flex-col md:flex-row md:items-center md:space-i-4 space-y-4 md:space-y-0">
            <span className="font-medium hidden md:inline">أهلاً, {user.name}</span>
            <Link to={isAdmin ? "/admin" : "/profile"} onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full md:w-auto">{isAdmin ? "لوحة التحكم" : "حجوزاتي"}</Button>
            </Link>
            <Button onClick={handleLogout} variant="danger" className="w-full md:w-auto">تسجيل الخروج</Button>
          </div>
        ) : (
          <Button onClick={() => { openLoginModal(); setMobileMenuOpen(false); }} className="w-full md:w-auto">تسجيل الدخول</Button>
        )}
      </nav>
  );

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/">
          <Logo />
        </Link>
        <div className="hidden md:flex">
          <NavLinks />
        </div>
        <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
            </button>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg">
            <NavLinks />
        </div>
      )}
       <Modal isOpen={isLoginModalOpen} onClose={closeLoginModal} title="تسجيل الدخول أو إنشاء حساب">
          <AuthForm onSuccess={closeLoginModal} />
      </Modal>
    </header>
  );
};

export default Header;
import { Link, useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useGetCallerUserRole } from '../hooks/useQueries';

export default function Header() {
  const { identity, clear, login, loginStatus } = useInternetIdentity();
  const { t, toggleLanguage, language } = useLanguage();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: userRole } = useGetCallerUserRole();

  const isAuthenticated = !!identity;
  const isAdmin = userRole === 'admin';

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
      navigate({ to: '/' });
    } else {
      try {
        await login();
      } catch (error: any) {
        console.error('Login error:', error);
        if (error.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const navLinks = [
    { to: '/', label: t('home') },
    { to: '/complaints', label: t('reportIssue') },
    { to: '/trees', label: t('tree') },
    { to: '/water', label: t('water') },
    { to: '/solar', label: t('solar') },
  ];

  if (isAuthenticated) {
    navLinks.push({ to: '/my-requests', label: t('myRequests') });
  }

  if (isAdmin) {
    navLinks.push({ to: '/admin', label: t('adminDashboard') });
  }

  return (
    <header className="bg-gradient-to-r from-saffron via-white to-green border-b-4 border-green shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <img
              src="/assets/generated/emblem-logo.dim_120x120.png"
              alt="Government Emblem"
              className="h-12 w-12 md:h-14 md:w-14"
            />
            <div className="flex flex-col">
              <h1 className="text-lg md:text-2xl font-bold text-green leading-tight">
                {t('platformName')}
              </h1>
              <p className="text-xs md:text-sm text-saffron font-medium">{t('platformTagline')}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium text-gray-700 hover:text-green transition-colors"
                activeProps={{ className: 'text-green font-bold' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLanguage}
              className="border-green text-green hover:bg-green hover:text-white"
            >
              {language === 'en' ? 'తెలుగు' : 'English'}
            </Button>
            <Button
              onClick={handleAuth}
              disabled={loginStatus === 'logging-in'}
              size="sm"
              className={
                isAuthenticated
                  ? 'bg-gray-600 hover:bg-gray-700 text-white'
                  : 'bg-saffron hover:bg-saffron/90 text-white'
              }
            >
              {loginStatus === 'logging-in'
                ? t('loggingIn')
                : isAuthenticated
                  ? t('logout')
                  : t('login')}
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-green"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm font-medium text-gray-700 hover:text-green transition-colors py-2"
                  activeProps={{ className: 'text-green font-bold' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-2 mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleLanguage}
                className="border-green text-green hover:bg-green hover:text-white w-full"
              >
                {language === 'en' ? 'తెలుగు' : 'English'}
              </Button>
              <Button
                onClick={handleAuth}
                disabled={loginStatus === 'logging-in'}
                size="sm"
                className={
                  isAuthenticated
                    ? 'bg-gray-600 hover:bg-gray-700 text-white w-full'
                    : 'bg-saffron hover:bg-saffron/90 text-white w-full'
                }
              >
                {loginStatus === 'logging-in'
                  ? t('loggingIn')
                  : isAuthenticated
                    ? t('logout')
                    : t('login')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

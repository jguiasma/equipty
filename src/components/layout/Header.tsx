import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, LayoutDashboard, Users, Target, Menu, Sun, Moon, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', label: 'Leaderboard', icon: Trophy },
  { path: '/teams', label: 'Équipes', icon: Users },
  { path: '/challenges', label: 'Défis', icon: Target },
  { path: '/admin', label: 'Admin', icon: LayoutDashboard },
];

export const Header = () => {
  const location = useLocation();
  const { themeMode, setThemeMode, currentUser } = useApp();

  const cycleTheme = () => {
    const modes: Array<'dark' | 'light' | 'high-contrast'> = ['dark', 'light', 'high-contrast'];
    const currentIndex = modes.indexOf(themeMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setThemeMode(modes[nextIndex]);
  };

  const getThemeIcon = () => {
    switch (themeMode) {
      case 'light': return <Sun className="h-5 w-5" />;
      case 'high-contrast': return <Eye className="h-5 w-5" />;
      default: return <Moon className="h-5 w-5" />;
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-card border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center"
            >
              <Trophy className="h-6 w-6 text-primary-foreground" />
            </motion.div>
            <span className="font-display text-xl font-bold gradient-text hidden sm:block">
              Challenge Arena
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Navigation principale">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive ? 'default' : 'ghost'}
                    className={cn(
                      'gap-2 transition-all duration-200',
                      isActive && 'neon-border'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Button>
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={cycleTheme}
              aria-label={`Changer le thème (actuellement ${themeMode})`}
            >
              {getThemeIcon()}
            </Button>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm font-bold text-primary-foreground">
                {currentUser.name.charAt(0)}
              </div>
              <div className="text-sm">
                <p className="font-medium">{currentUser.name}</p>
                <p className="text-xs text-muted-foreground capitalize">{currentUser.role}</p>
              </div>
            </div>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" aria-label="Ouvrir le menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <nav className="flex flex-col gap-2 mt-8" role="navigation" aria-label="Navigation mobile">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    
                    return (
                      <Link key={item.path} to={item.path}>
                        <Button
                          variant={isActive ? 'default' : 'ghost'}
                          className="w-full justify-start gap-3"
                          aria-current={isActive ? 'page' : undefined}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                          <span>{item.label}</span>
                        </Button>
                      </Link>
                    );
                  })}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

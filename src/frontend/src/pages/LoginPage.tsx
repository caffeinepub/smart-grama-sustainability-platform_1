import { useEffect } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetCallerUserProfile } from '../hooks/useQueries';
import ProfileSetupModal from '../components/ProfileSetupModal';

export default function LoginPage() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  useEffect(() => {
    if (isAuthenticated && userProfile !== null && isFetched) {
      navigate({ to: '/' });
    }
  }, [isAuthenticated, userProfile, isFetched, navigate]);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green/10 via-white to-saffron/10 px-4 py-12">
      <Card className="w-full max-w-md border-2 shadow-lg">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <img
              src="/assets/generated/emblem-logo.dim_120x120.png"
              alt="Government Emblem"
              className="h-20 w-20"
            />
          </div>
          <CardTitle className="text-2xl text-green">Welcome to Smart Grama</CardTitle>
          <CardDescription className="text-base">
            Login with Internet Identity to access the platform
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={handleLogin}
            disabled={loginStatus === 'logging-in' || isAuthenticated}
            className="w-full bg-saffron hover:bg-saffron/90 text-white h-12 text-base"
          >
            {loginStatus === 'logging-in'
              ? 'Logging in...'
              : isAuthenticated
                ? 'Logged In'
                : 'Login with Internet Identity'}
          </Button>

          <div className="text-center text-sm text-gray-600 space-y-2">
            <p>Secure authentication powered by Internet Computer</p>
            <p className="text-xs">No passwords required • Privacy-first • Decentralized</p>
          </div>
        </CardContent>
      </Card>

      <ProfileSetupModal open={showProfileSetup} />
    </div>
  );
}

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useSubmitSolar, useGetSolarSchemes, useClaimSolarReward } from '../hooks/useQueries';
import { toast } from 'sonner';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import StatusBadge from '../components/StatusBadge';
import { Sun } from 'lucide-react';

export default function SolarSchemePage() {
  const [description, setDescription] = useState('');
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const submitSolar = useSubmitSolar();
  const { data: solarSchemes = [], isLoading } = useGetSolarSchemes();
  const claimReward = useClaimSolarReward();

  const isAuthenticated = !!identity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please login to submit a solar scheme application');
      navigate({ to: '/login' });
      return;
    }

    if (description.trim().length < 10) {
      toast.error('Description must be at least 10 characters long');
      return;
    }

    try {
      await submitSolar.mutateAsync(description);
      toast.success('Solar scheme application submitted successfully!');
      setDescription('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit application');
    }
  };

  const handleClaimReward = async (solarId: string) => {
    try {
      const message = await claimReward.mutateAsync(solarId);
      toast.success(message);
    } catch (error: any) {
      toast.error(error.message || 'Failed to claim reward');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-green mb-2">Solar Scheme</h1>
          <p className="text-gray-600">
            Apply for solar panel installation under government schemes
          </p>
        </div>

        {/* Info Banner */}
        <Card className="mb-8 bg-yellow-50 border-yellow-200">
          <CardContent className="py-4">
            <p className="text-sm text-gray-700">
              <strong>Pradhan Mantri Surya Ghar Muft Bijli Yojana:</strong> Get subsidies for
              rooftop solar panel installation and reduce your electricity bills.
            </p>
          </CardContent>
        </Card>

        {/* Submission Form */}
        <Card className="mb-8 border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sun className="h-5 w-5 text-yellow-600" />
              Apply for Solar Installation
            </CardTitle>
            <CardDescription>
              Provide details about your property and electricity consumption
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="description">Application Details *</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your property, roof area, current electricity consumption, and requirements (minimum 10 characters)..."
                  rows={6}
                  required
                  className="resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {description.length}/10 characters minimum
                </p>
              </div>

              <Button
                type="submit"
                disabled={submitSolar.isPending || !isAuthenticated}
                className="w-full bg-yellow-600 hover:bg-yellow-700"
              >
                {submitSolar.isPending ? 'Submitting...' : 'Submit Application'}
              </Button>

              {!isAuthenticated && (
                <p className="text-sm text-center text-gray-600">
                  Please{' '}
                  <button
                    type="button"
                    onClick={() => navigate({ to: '/login' })}
                    className="text-yellow-600 hover:underline font-medium"
                  >
                    login
                  </button>{' '}
                  to submit an application
                </p>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Solar Schemes List */}
        {isAuthenticated && (
          <div>
            <h2 className="text-2xl font-bold text-green mb-4">Your Solar Applications</h2>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green mx-auto"></div>
              </div>
            ) : solarSchemes.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-gray-500">
                  No solar applications submitted yet
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {solarSchemes.map((solar) => (
                  <Card key={solar.id} className="border-l-4 border-l-yellow-600">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg">Application #{solar.id}</CardTitle>
                          <CardDescription className="mt-2">{solar.description}</CardDescription>
                        </div>
                        <div className="flex flex-col gap-2 items-end">
                          <StatusBadge isResolved={false} rewardClaimed={solar.rewardClaimed} />
                          {!solar.rewardClaimed && (
                            <Button
                              size="sm"
                              onClick={() => handleClaimReward(solar.id)}
                              disabled={claimReward.isPending}
                              className="bg-yellow-600 hover:bg-yellow-700"
                            >
                              Claim Reward
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useSubmitHarvesting, useGetHarvestings, useClaimHarvestingReward } from '../hooks/useQueries';
import { toast } from 'sonner';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import StatusBadge from '../components/StatusBadge';
import { Droplets } from 'lucide-react';

export default function RainwaterHarvestingPage() {
  const [description, setDescription] = useState('');
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const submitHarvesting = useSubmitHarvesting();
  const { data: harvestings = [], isLoading } = useGetHarvestings();
  const claimReward = useClaimHarvestingReward();

  const isAuthenticated = !!identity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please login to submit a harvesting request');
      navigate({ to: '/login' });
      return;
    }

    if (description.trim().length < 10) {
      toast.error('Description must be at least 10 characters long');
      return;
    }

    try {
      await submitHarvesting.mutateAsync(description);
      toast.success('Rainwater harvesting request submitted successfully!');
      setDescription('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit request');
    }
  };

  const handleClaimReward = async (harvestingId: string) => {
    try {
      const message = await claimReward.mutateAsync(harvestingId);
      toast.success(message);
    } catch (error: any) {
      toast.error(error.message || 'Failed to claim reward');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-green mb-2">Rainwater Harvesting</h1>
          <p className="text-gray-600">
            Apply for rainwater harvesting implementation at your property
          </p>
        </div>

        {/* Submission Form */}
        <Card className="mb-8 border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplets className="h-5 w-5 text-blue-600" />
              Request Rainwater Harvesting
            </CardTitle>
            <CardDescription>
              Describe your property and requirements for rainwater harvesting
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="description">Project Description *</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your property, roof area, and water storage requirements (minimum 10 characters)..."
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
                disabled={submitHarvesting.isPending || !isAuthenticated}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {submitHarvesting.isPending ? 'Submitting...' : 'Submit Request'}
              </Button>

              {!isAuthenticated && (
                <p className="text-sm text-center text-gray-600">
                  Please{' '}
                  <button
                    type="button"
                    onClick={() => navigate({ to: '/login' })}
                    className="text-blue-600 hover:underline font-medium"
                  >
                    login
                  </button>{' '}
                  to submit a request
                </p>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Harvestings List */}
        {isAuthenticated && (
          <div>
            <h2 className="text-2xl font-bold text-green mb-4">Your Harvesting Requests</h2>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green mx-auto"></div>
              </div>
            ) : harvestings.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-gray-500">
                  No harvesting requests submitted yet
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {harvestings.map((harvesting) => (
                  <Card key={harvesting.id} className="border-l-4 border-l-blue-600">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg">Request #{harvesting.id}</CardTitle>
                          <CardDescription className="mt-2">{harvesting.description}</CardDescription>
                        </div>
                        <div className="flex flex-col gap-2 items-end">
                          <StatusBadge isResolved={false} rewardClaimed={harvesting.rewardClaimed} />
                          {!harvesting.rewardClaimed && (
                            <Button
                              size="sm"
                              onClick={() => handleClaimReward(harvesting.id)}
                              disabled={claimReward.isPending}
                              className="bg-blue-600 hover:bg-blue-700"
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

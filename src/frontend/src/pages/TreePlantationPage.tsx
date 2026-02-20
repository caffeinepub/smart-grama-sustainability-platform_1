import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useSubmitPlantation, useGetPlantations, useClaimTreeReward } from '../hooks/useQueries';
import { toast } from 'sonner';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import StatusBadge from '../components/StatusBadge';
import { TreePine } from 'lucide-react';

export default function TreePlantationPage() {
  const [location, setLocation] = useState('');
  const [numTrees, setNumTrees] = useState('');
  const [numFruitTrees, setNumFruitTrees] = useState('');
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const submitPlantation = useSubmitPlantation();
  const { data: plantations = [], isLoading } = useGetPlantations();
  const claimReward = useClaimTreeReward();

  const isAuthenticated = !!identity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please login to submit a plantation request');
      navigate({ to: '/login' });
      return;
    }

    const trees = parseInt(numTrees);
    const fruitTrees = parseInt(numFruitTrees);

    if (trees < 10 || fruitTrees < 5) {
      toast.error('Minimum 10 trees and 5 fruit trees required');
      return;
    }

    try {
      await submitPlantation.mutateAsync({ location, numTrees: trees, numFruitTrees: fruitTrees });
      toast.success('Plantation request submitted successfully!');
      setLocation('');
      setNumTrees('');
      setNumFruitTrees('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit plantation request');
    }
  };

  const handleClaimReward = async (plantationId: string) => {
    try {
      const message = await claimReward.mutateAsync(plantationId);
      toast.success(message);
    } catch (error: any) {
      toast.error(error.message || 'Failed to claim reward');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-green mb-2">Tree Plantation</h1>
          <p className="text-gray-600">
            Request tree saplings and contribute to green cover in your village
          </p>
        </div>

        {/* Submission Form */}
        <Card className="mb-8 border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TreePine className="h-5 w-5 text-green" />
              Request Tree Saplings
            </CardTitle>
            <CardDescription>
              Minimum requirement: 10 trees and 5 fruit trees
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="location">Plantation Location *</Label>
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter location (e.g., Near Village School)"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="numTrees">Number of Trees * (min: 10)</Label>
                  <Input
                    id="numTrees"
                    type="number"
                    min="10"
                    value={numTrees}
                    onChange={(e) => setNumTrees(e.target.value)}
                    placeholder="10"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="numFruitTrees">Number of Fruit Trees * (min: 5)</Label>
                  <Input
                    id="numFruitTrees"
                    type="number"
                    min="5"
                    value={numFruitTrees}
                    onChange={(e) => setNumFruitTrees(e.target.value)}
                    placeholder="5"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={submitPlantation.isPending || !isAuthenticated}
                className="w-full bg-green hover:bg-green/90"
              >
                {submitPlantation.isPending ? 'Submitting...' : 'Submit Request'}
              </Button>

              {!isAuthenticated && (
                <p className="text-sm text-center text-gray-600">
                  Please{' '}
                  <button
                    type="button"
                    onClick={() => navigate({ to: '/login' })}
                    className="text-green hover:underline font-medium"
                  >
                    login
                  </button>{' '}
                  to submit a request
                </p>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Plantations List */}
        {isAuthenticated && (
          <div>
            <h2 className="text-2xl font-bold text-green mb-4">Your Plantation Requests</h2>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green mx-auto"></div>
              </div>
            ) : plantations.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-gray-500">
                  No plantation requests submitted yet
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {plantations.map((plantation) => (
                  <Card key={plantation.id} className="border-l-4 border-l-green">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg">Request #{plantation.id}</CardTitle>
                          <CardDescription className="mt-2 space-y-1">
                            <div>Location: {plantation.location}</div>
                            <div>Trees: {plantation.numTrees.toString()}</div>
                            <div>Fruit Trees: {plantation.numFruitTrees.toString()}</div>
                          </CardDescription>
                        </div>
                        <div className="flex flex-col gap-2 items-end">
                          <StatusBadge isResolved={false} rewardClaimed={plantation.rewardClaimed} />
                          {!plantation.rewardClaimed && (
                            <Button
                              size="sm"
                              onClick={() => handleClaimReward(plantation.id)}
                              disabled={claimReward.isPending}
                              className="bg-green hover:bg-green/90"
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

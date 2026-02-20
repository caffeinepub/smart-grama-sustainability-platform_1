import ProtectedRoute from '../components/ProtectedRoute';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetComplaints, useGetPlantations, useGetHarvestings, useGetSolarSchemes } from '../hooks/useQueries';
import StatusBadge from '../components/StatusBadge';
import { FileText, TreePine, Droplets, Sun } from 'lucide-react';
import type { Complaint, Plantation, RainwaterHarvesting, SolarScheme } from '../backend';

type RequestWithType =
  | (Complaint & { type: 'complaint'; icon: typeof FileText; color: string })
  | (Plantation & { type: 'plantation'; icon: typeof TreePine; color: string })
  | (RainwaterHarvesting & { type: 'harvesting'; icon: typeof Droplets; color: string })
  | (SolarScheme & { type: 'solar'; icon: typeof Sun; color: string });

function MyRequestsContent() {
  const { data: complaints = [], isLoading: complaintsLoading } = useGetComplaints();
  const { data: plantations = [], isLoading: plantationsLoading } = useGetPlantations();
  const { data: harvestings = [], isLoading: harvestingsLoading } = useGetHarvestings();
  const { data: solarSchemes = [], isLoading: solarLoading } = useGetSolarSchemes();

  const isLoading = complaintsLoading || plantationsLoading || harvestingsLoading || solarLoading;

  const allRequests: RequestWithType[] = [
    ...complaints.map((c) => ({ ...c, type: 'complaint' as const, icon: FileText, color: 'red' })),
    ...plantations.map((p) => ({ ...p, type: 'plantation' as const, icon: TreePine, color: 'green' })),
    ...harvestings.map((h) => ({ ...h, type: 'harvesting' as const, icon: Droplets, color: 'blue' })),
    ...solarSchemes.map((s) => ({ ...s, type: 'solar' as const, icon: Sun, color: 'yellow' })),
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-green mb-2">My Requests</h1>
          <p className="text-gray-600">View all your submitted complaints and applications</p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your requests...</p>
          </div>
        ) : allRequests.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500 mb-4">You haven't submitted any requests yet</p>
              <p className="text-sm text-gray-400">
                Start by reporting an issue or applying for a sustainability initiative
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {allRequests.map((request) => {
              const Icon = request.icon;
              const borderColor =
                request.color === 'red'
                  ? 'border-l-red-500'
                  : request.color === 'green'
                    ? 'border-l-green'
                    : request.color === 'blue'
                      ? 'border-l-blue-600'
                      : 'border-l-yellow-600';

              return (
                <Card key={`${request.type}-${request.id}`} className={`border-l-4 ${borderColor}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon className={`h-5 w-5 text-${request.color}-600`} />
                          <CardTitle className="text-lg capitalize">
                            {request.type} #{request.id}
                          </CardTitle>
                        </div>
                        <CardDescription>
                          {request.type === 'complaint' && request.description}
                          {request.type === 'plantation' && (
                            <>
                              Location: {request.location} | Trees: {request.numTrees.toString()} |
                              Fruit Trees: {request.numFruitTrees.toString()}
                            </>
                          )}
                          {request.type === 'harvesting' && request.description}
                          {request.type === 'solar' && request.description}
                        </CardDescription>
                      </div>
                      <div>
                        {request.type === 'complaint' ? (
                          <StatusBadge isResolved={request.isResolved} />
                        ) : (
                          <StatusBadge isResolved={false} rewardClaimed={request.rewardClaimed} />
                        )}
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function MyRequestsPage() {
  return (
    <ProtectedRoute>
      <MyRequestsContent />
    </ProtectedRoute>
  );
}

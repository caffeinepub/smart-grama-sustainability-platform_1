import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useSubmitComplaint, useGetComplaints } from '../hooks/useQueries';
import { toast } from 'sonner';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import StatusBadge from '../components/StatusBadge';
import { FileText } from 'lucide-react';

export default function ComplaintPage() {
  const [description, setDescription] = useState('');
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const submitComplaint = useSubmitComplaint();
  const { data: complaints = [], isLoading } = useGetComplaints();

  const isAuthenticated = !!identity;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please login to submit a complaint');
      navigate({ to: '/login' });
      return;
    }

    if (description.trim().length < 10) {
      toast.error('Description must be at least 10 characters long');
      return;
    }

    try {
      await submitComplaint.mutateAsync(description);
      toast.success('Complaint submitted successfully!');
      setDescription('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit complaint');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-green mb-2">Report an Issue</h1>
          <p className="text-gray-600">
            Submit complaints about garbage, street lights, drainage, and other civic issues
          </p>
        </div>

        {/* Submission Form */}
        <Card className="mb-8 border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-saffron" />
              Submit New Complaint
            </CardTitle>
            <CardDescription>Describe the issue you're facing in your area</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="description">Complaint Description *</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue in detail (minimum 10 characters)..."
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
                disabled={submitComplaint.isPending || !isAuthenticated}
                className="w-full bg-saffron hover:bg-saffron/90"
              >
                {submitComplaint.isPending ? 'Submitting...' : 'Submit Complaint'}
              </Button>

              {!isAuthenticated && (
                <p className="text-sm text-center text-gray-600">
                  Please{' '}
                  <button
                    type="button"
                    onClick={() => navigate({ to: '/login' })}
                    className="text-saffron hover:underline font-medium"
                  >
                    login
                  </button>{' '}
                  to submit a complaint
                </p>
              )}
            </form>
          </CardContent>
        </Card>

        {/* Complaints List */}
        {isAuthenticated && (
          <div>
            <h2 className="text-2xl font-bold text-green mb-4">Your Complaints</h2>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green mx-auto"></div>
              </div>
            ) : complaints.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center text-gray-500">
                  No complaints submitted yet
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {complaints.map((complaint) => (
                  <Card key={complaint.id} className="border-l-4 border-l-red-500">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-lg">Complaint #{complaint.id}</CardTitle>
                          <CardDescription className="mt-2">{complaint.description}</CardDescription>
                        </div>
                        <StatusBadge isResolved={complaint.isResolved} />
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

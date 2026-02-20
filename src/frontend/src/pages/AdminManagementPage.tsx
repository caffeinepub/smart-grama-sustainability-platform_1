import ProtectedRoute from '../components/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useGetComplaints, useResolveComplaint } from '../hooks/useQueries';
import { toast } from 'sonner';
import StatusBadge from '../components/StatusBadge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

function AdminManagementContent() {
  const { data: complaints = [], isLoading } = useGetComplaints();
  const resolveComplaint = useResolveComplaint();

  const handleResolve = async (complaintId: string) => {
    try {
      await resolveComplaint.mutateAsync(complaintId);
      toast.success('Complaint marked as resolved');
    } catch (error: any) {
      toast.error(error.message || 'Failed to resolve complaint');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-green mb-2">Manage Submissions</h1>
        <p className="text-gray-600">Review and update status of all citizen submissions</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Complaints</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green mx-auto"></div>
            </div>
          ) : complaints.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No complaints submitted yet</p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {complaints.map((complaint) => (
                    <TableRow key={complaint.id}>
                      <TableCell className="font-medium">#{complaint.id}</TableCell>
                      <TableCell className="max-w-md">
                        <p className="truncate">{complaint.description}</p>
                      </TableCell>
                      <TableCell>
                        <StatusBadge isResolved={complaint.isResolved} />
                      </TableCell>
                      <TableCell>
                        {!complaint.isResolved && (
                          <Button
                            size="sm"
                            onClick={() => handleResolve(complaint.id)}
                            disabled={resolveComplaint.isPending}
                            className="bg-green hover:bg-green/90"
                          >
                            Mark Resolved
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdminManagementPage() {
  return (
    <ProtectedRoute requireAdmin>
      <AdminManagementContent />
    </ProtectedRoute>
  );
}

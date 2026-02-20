import ProtectedRoute from '../components/ProtectedRoute';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetComplaints, useGetPlantations, useGetHarvestings, useGetSolarSchemes } from '../hooks/useQueries';
import { FileText, TreePine, Droplets, Sun } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

function AdminDashboardContent() {
  const { data: complaints = [] } = useGetComplaints();
  const { data: plantations = [] } = useGetPlantations();
  const { data: harvestings = [] } = useGetHarvestings();
  const { data: solarSchemes = [] } = useGetSolarSchemes();

  const stats = [
    {
      title: 'Total Complaints',
      value: complaints.length,
      icon: FileText,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'Tree Plantations',
      value: plantations.length,
      icon: TreePine,
      color: 'text-green',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Water Projects',
      value: harvestings.length,
      icon: Droplets,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Solar Installations',
      value: solarSchemes.length,
      icon: Sun,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
  ];

  const resolvedComplaints = complaints.filter((c) => c.isResolved).length;
  const pendingComplaints = complaints.length - resolvedComplaints;

  const statusData = [
    { name: 'Resolved', value: resolvedComplaints, color: '#138808' },
    { name: 'Pending', value: pendingComplaints, color: '#FFC107' },
  ];

  const moduleData = [
    { name: 'Complaints', value: complaints.length },
    { name: 'Trees', value: plantations.length },
    { name: 'Water', value: harvestings.length },
    { name: 'Solar', value: solarSchemes.length },
  ];

  const totalTrees = plantations.reduce((sum, p) => sum + Number(p.numTrees), 0);
  const totalFruitTrees = plantations.reduce((sum, p) => sum + Number(p.numFruitTrees), 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-green mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Overview of all platform activities and statistics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
                <div className={`${stat.bgColor} p-2 rounded-lg`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Submissions by Module</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={moduleData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#138808" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Complaint Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tree Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Trees:</span>
              <span className="font-bold text-green">{totalTrees}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Fruit Trees:</span>
              <span className="font-bold text-green">{totalFruitTrees}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Requests:</span>
              <span className="font-bold text-green">{plantations.length}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Complaint Resolution</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Total:</span>
              <span className="font-bold">{complaints.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Resolved:</span>
              <span className="font-bold text-green">{resolvedComplaints}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pending:</span>
              <span className="font-bold text-yellow-600">{pendingComplaints}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Sustainability Impact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Water Projects:</span>
              <span className="font-bold text-blue-600">{harvestings.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Solar Homes:</span>
              <span className="font-bold text-yellow-600">{solarSchemes.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Green Cover:</span>
              <span className="font-bold text-green">Growing</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <ProtectedRoute requireAdmin>
      <AdminDashboardContent />
    </ProtectedRoute>
  );
}

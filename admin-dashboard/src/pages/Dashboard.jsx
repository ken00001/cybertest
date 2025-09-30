import React from 'react';
import { Users, Star, School, GraduationCap, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { StatsCard } from '../components/dashboard/StatsCard';
import { LineChartComponent } from '../components/charts/LineChart';
import { BarChartComponent } from '../components/charts/BarChart';
import { PieChartComponent } from '../components/charts/PieChart';

// Mock data - replace with real API calls
const dashboardData = {
  stats: [
    {
      title: 'Total Users',
      value: '12,543',
      change: { value: 12.5, type: 'increase' },
      icon: Users,
      color: 'primary'
    },
    {
      title: 'Total Ratings',
      value: '45,231',
      change: { value: 8.2, type: 'increase' },
      icon: Star,
      color: 'green'
    },
    {
      title: 'Schools',
      value: '1,234',
      change: { value: 3.1, type: 'increase' },
      icon: School,
      color: 'orange'
    },
    {
      title: 'Degrees',
      value: '5,678',
      change: { value: 2.4, type: 'decrease' },
      icon: GraduationCap,
      color: 'purple'
    }
  ],
  userGrowthData: [
    { name: 'Jan', users: 4000, ratings: 12000 },
    { name: 'Feb', users: 4200, ratings: 13500 },
    { name: 'Mar', users: 4500, ratings: 15000 },
    { name: 'Apr', users: 4800, ratings: 16500 },
    { name: 'May', users: 5200, ratings: 18000 },
    { name: 'Jun', users: 5600, ratings: 19500 },
    { name: 'Jul', users: 6000, ratings: 21000 },
  ],
  ratingDistributionData: [
    { name: '5 Stars', value: 45, color: '#10b981' },
    { name: '4 Stars', value: 30, color: '#3b82f6' },
    { name: '3 Stars', value: 15, color: '#f59e0b' },
    { name: '2 Stars', value: 7, color: '#f97316' },
    { name: '1 Star', value: 3, color: '#ef4444' },
  ],
  topSchoolsData: [
    { name: 'Harvard University', value: 1250 },
    { name: 'MIT', value: 1100 },
    { name: 'Stanford University', value: 980 },
    { name: 'Yale University', value: 850 },
    { name: 'Princeton University', value: 720 },
  ]
};

export const Dashboard = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-secondary-900">Dashboard</h1>
        <p className="text-secondary-600 mt-1">Welcome to your admin dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardData.stats.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <LineChartComponent
              data={dashboardData.userGrowthData}
              dataKey="users"
              color="#3b82f6"
              height={300}
            />
          </CardContent>
        </Card>

        {/* Rating Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Rating Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <PieChartComponent
              data={dashboardData.ratingDistributionData}
              height={300}
            />
          </CardContent>
        </Card>
      </div>

      {/* Top Schools */}
      <Card>
        <CardHeader>
          <CardTitle>Top Schools by Users</CardTitle>
        </CardHeader>
        <CardContent>
          <BarChartComponent
            data={dashboardData.topSchoolsData}
            dataKey="value"
            color="#10b981"
            height={300}
          />
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Ratings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'John Doe rated Sarah Smith', time: '2 minutes ago', rating: '5.0' },
                { name: 'Jane Wilson rated Mike Johnson', time: '5 minutes ago', rating: '4.5' },
                { name: 'Alex Brown rated Emma Davis', time: '10 minutes ago', rating: '4.8' },
                { name: 'Chris Lee rated Taylor Swift', time: '15 minutes ago', rating: '4.2' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                  <div>
                    <p className="font-medium text-secondary-900">{activity.name}</p>
                    <p className="text-sm text-secondary-500">{activity.time}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-500">★</span>
                    <span className="font-medium">{activity.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <button className="w-full p-3 text-left bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-primary-600" />
                  <span className="font-medium text-primary-900">View All Users</span>
                </div>
              </button>
              <button className="w-full p-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-green-900">Review Ratings</span>
                </div>
              </button>
              <button className="w-full p-3 text-left bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <School className="h-5 w-5 text-orange-600" />
                  <span className="font-medium text-orange-900">Manage Schools</span>
                </div>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from "react";
import {
  Users,
  Star,
  School,
  GraduationCap,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/common/Card";
import { StatsCard } from "../components/dashboard/StatsCard";
import { LineChartComponent } from "../components/charts/LineChart";
import { BarChartComponent } from "../components/charts/BarChart";
import { PieChartComponent } from "../components/charts/PieChart";
import { FullScreenLoader } from "../components/common/Loader";
import { useApi } from "../hooks/useApi";
import apiService from "../services/api";

export const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    stats: [
      {
        title: "Total Users",
        value: "0",
        change: { value: 0, type: "increase" },
        icon: Users,
        color: "primary",
      },
      {
        title: "Total Ratings",
        value: "0",
        change: { value: 0, type: "increase" },
        icon: Star,
        color: "green",
      },
      {
        title: "Schools",
        value: "0",
        change: { value: 0, type: "increase" },
        icon: School,
        color: "orange",
      },
      {
        title: "Degrees",
        value: "0",
        change: { value: 0, type: "increase" },
        icon: GraduationCap,
        color: "purple",
      },
    ],
    userGrowthData: [
      { name: "Jan", users: 0, ratings: 0 },
      { name: "Feb", users: 0, ratings: 0 },
      { name: "Mar", users: 0, ratings: 0 },
      { name: "Apr", users: 0, ratings: 0 },
      { name: "May", users: 0, ratings: 0 },
      { name: "Jun", users: 0, ratings: 0 },
      { name: "Jul", users: 0, ratings: 0 },
    ],
    ratingDistributionData: [
      { name: "5 Stars", value: 0, color: "#10b981" },
      { name: "4 Stars", value: 0, color: "#3b82f6" },
      { name: "3 Stars", value: 0, color: "#f59e0b" },
      { name: "2 Stars", value: 0, color: "#f97316" },
      { name: "1 Star", value: 0, color: "#ef4444" },
    ],
    topSchoolsData: [{ name: "No Data", value: 0 }],
  });

  const { execute, loading } = useApi();

  useEffect(() => {
    const fetchDashboardData = async () => {
      await execute(() => apiService.getDashboardData(), {
        showLoading: false,
        showError: true,
        onSuccess: (data) => {
          setDashboardData((prev) => ({
            ...prev,
            stats: [
              {
                ...prev.stats[0],
                value: data.totalUsers?.toString() || "0",
              },
              {
                ...prev.stats[1],
                value: data.totalRankings?.toString() || "0",
              },
              {
                ...prev.stats[2],
                value: data.totalSchools?.toString() || "0",
              },
              {
                ...prev.stats[3],
                value: data.totalDegrees?.toString() || "0",
              },
            ],
          }));
        },
      });
    };

    fetchDashboardData();
  }, [execute]);

  if (loading) {
    return <FullScreenLoader text="Loading dashboard data..." />;
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-secondary-900">Dashboard</h1>
        <p className="text-secondary-600 mt-1">
          Comprehensive overview of your platform's performance and analytics
        </p>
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

      {/* Analytics Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
              Platform Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Active Users</span>
                <span className="font-semibold text-lg">1,234</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Avg Rating</span>
                <span className="font-semibold text-lg">4.2/5</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Completion Rate</span>
                <span className="font-semibold text-lg">87%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Star className="h-5 w-5 mr-2 text-yellow-600" />
              Rating Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Ratings</span>
                <span className="font-semibold text-lg">5,678</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">This Month</span>
                <span className="font-semibold text-lg">892</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Avg per User</span>
                <span className="font-semibold text-lg">4.6</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <School className="h-5 w-5 mr-2 text-blue-600" />
              School Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Schools</span>
                <span className="font-semibold text-lg">156</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Active Schools</span>
                <span className="font-semibold text-lg">142</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Avg Students</span>
                <span className="font-semibold text-lg">36</span>
              </div>
            </div>
          </CardContent>
        </Card>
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
                {
                  name: "John Doe rated Sarah Smith",
                  time: "2 minutes ago",
                  rating: "5.0",
                },
                {
                  name: "Jane Wilson rated Mike Johnson",
                  time: "5 minutes ago",
                  rating: "4.5",
                },
                {
                  name: "Alex Brown rated Emma Davis",
                  time: "10 minutes ago",
                  rating: "4.8",
                },
                {
                  name: "Chris Lee rated Taylor Swift",
                  time: "15 minutes ago",
                  rating: "4.2",
                },
              ].map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-secondary-900">
                      {activity.name}
                    </p>
                    <p className="text-sm text-secondary-500">
                      {activity.time}
                    </p>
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
                  <span className="font-medium text-primary-900">
                    View All Users
                  </span>
                </div>
              </button>
              <button className="w-full p-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-green-900">
                    Review Ratings
                  </span>
                </div>
              </button>
              <button className="w-full p-3 text-left bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <School className="h-5 w-5 text-orange-600" />
                  <span className="font-medium text-orange-900">
                    Manage Schools
                  </span>
                </div>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

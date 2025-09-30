import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Star, School, GraduationCap, TrendingUp, Users } from "lucide-react";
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
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState({
    stats: [
      {
        title: "Total Users",
        value: "0",
        icon: Users,
        color: "primary",
        route: "/users",
      },
      {
        title: "Total Ratings",
        value: "0",
        icon: Star,
        color: "green",
        route: "/ratings",
      },
      {
        title: "Schools",
        value: "0",
        icon: School,
        color: "orange",
        route: "/schools",
      },
      {
        title: "Degrees",
        value: "0",
        icon: GraduationCap,
        color: "purple",
        route: "/degrees",
      },
    ],
    analytics: {
      avgRating: "0.0",
      completionRate: 0,
      recentRatings: [],
      ratingDistribution: [
        { name: "5 Stars", value: 0, color: "#10b981" },
        { name: "4 Stars", value: 0, color: "#3b82f6" },
        { name: "3 Stars", value: 0, color: "#f59e0b" },
        { name: "2 Stars", value: 0, color: "#f97316" },
        { name: "1 Star", value: 0, color: "#ef4444" },
      ],
      topSchools: [],
    },
  });

  const { execute, loading } = useApi();

  useEffect(() => {
    const fetchDashboardData = async () => {
      await execute(() => apiService.getAnalyticsData(), {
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
            analytics: {
              avgRating: data.avgRating || "0.0",
              completionRate: data.completionRate || 0,
              recentRatings: data.recentRatings || [],
              ratingDistribution:
                data.ratingDistribution || prev.analytics.ratingDistribution,
              topSchools: data.topSchools || [],
            },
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
            icon={stat.icon}
            color={stat.color}
            onClick={() => navigate(stat.route)}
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
                <span className="text-sm text-gray-600">Total Users</span>
                <span className="font-semibold text-lg">
                  {dashboardData.stats[0].value}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Avg Rating</span>
                <span className="font-semibold text-lg">
                  {dashboardData.analytics.avgRating}/5
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Completion Rate</span>
                <span className="font-semibold text-lg">
                  {dashboardData.analytics.completionRate}%
                </span>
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
                <span className="font-semibold text-lg">
                  {dashboardData.stats[1].value}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Avg Rating</span>
                <span className="font-semibold text-lg">
                  {dashboardData.analytics.avgRating}/5
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Completion Rate</span>
                <span className="font-semibold text-lg">
                  {dashboardData.analytics.completionRate}%
                </span>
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
                <span className="font-semibold text-lg">
                  {dashboardData.stats[2].value}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Degrees</span>
                <span className="font-semibold text-lg">
                  {dashboardData.stats[3].value}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Top Schools</span>
                <span className="font-semibold text-lg">
                  {dashboardData.analytics.topSchools.length}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Schools Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Top Schools by Users</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChartComponent
              data={dashboardData.analytics.topSchools}
              dataKey="value"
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
              data={dashboardData.analytics.ratingDistribution}
              height={300}
            />
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Ratings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dashboardData.analytics.recentRatings.length > 0 ? (
                dashboardData.analytics.recentRatings.map((activity, index) => (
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
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Star className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>No recent ratings available</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

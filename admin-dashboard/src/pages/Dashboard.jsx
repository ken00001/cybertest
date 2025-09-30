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
        { name: "6 Stars", value: 0, color: "#8b5cf6" },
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
              Platform Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Users</span>
                  <span className="font-semibold text-lg">
                    {dashboardData.stats[0].value}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Ratings</span>
                  <span className="font-semibold text-lg">
                    {dashboardData.stats[1].value}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Avg Rating</span>
                  <span className="font-semibold text-lg">
                    {dashboardData.analytics.avgRating}/6
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Completion Rate</span>
                  <span className="font-semibold text-lg">
                    {dashboardData.analytics.completionRate}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Highest Rating</span>
                  <span className="font-semibold text-lg">
                    {dashboardData.analytics.highestRating || "6"}/6
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Rating Range</span>
                  <span className="font-semibold text-lg">
                    {dashboardData.analytics.ratingRange || "1-6"}
                  </span>
                </div>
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
            <LineChartComponent
              data={dashboardData.analytics.topSchools}
              dataKey="value"
              color="#3b82f6"
              height={400}
            />
          </CardContent>
        </Card>

        {/* Rating Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Rating Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChartComponent
              data={dashboardData.analytics.ratingDistribution}
              dataKey="value"
              color="#3b82f6"
              height={400}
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
            <div className="overflow-x-auto">
              {dashboardData.analytics.recentRatings.length > 0 ? (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 px-3 font-medium text-gray-600">
                        Name
                      </th>
                      <th className="text-left py-2 px-3 font-medium text-gray-600">
                        Time
                      </th>
                      <th className="text-center py-2 px-3 font-medium text-gray-600">
                        Technical
                      </th>
                      <th className="text-center py-2 px-3 font-medium text-gray-600">
                        Soft
                      </th>
                      <th className="text-center py-2 px-3 font-medium text-gray-600">
                        Motivation
                      </th>
                      <th className="text-center py-2 px-3 font-medium text-gray-600">
                        Professional
                      </th>
                      <th className="text-center py-2 px-3 font-medium text-gray-600">
                        Team
                      </th>
                      <th className="text-center py-2 px-3 font-medium text-gray-600">
                        Want Student
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboardData.analytics.recentRatings.map(
                      (activity, index) => (
                        <tr
                          key={index}
                          className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                          onClick={() => navigate(`/ratings/${activity.id}`)}
                        >
                          <td className="py-3 px-3">
                            <div className="font-medium text-gray-900">
                              {activity.name}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-gray-500">
                            {activity.time}
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span className="font-medium">
                              {activity.skills.technical}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span className="font-medium">
                              {activity.skills.soft}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span className="font-medium">
                              {activity.skills.motivation}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span className="font-medium">
                              {activity.skills.professional}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span className="font-medium">
                              {activity.skills.team}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span className="font-medium">
                              {activity.skills.wantStudent}
                            </span>
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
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

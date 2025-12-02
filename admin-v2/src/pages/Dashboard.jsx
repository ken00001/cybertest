import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Star, School, GraduationCap, TrendingUp, Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import { StatsCard } from "../components/dashboard/StatsCard";
import { LineChartComponent } from "../components/charts/LineChart";
import { BarChartComponent } from "../components/charts/BarChart";
import { PieChartComponent } from "../components/charts/PieChart";
import { FullScreenLoader } from "../components/ui/Loader";
import { getAllRatings, getAllSchools, getAllDegrees, getStudents } from "../services/api.service";
import { useToastContext } from "../context/ToastContext";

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
        { name: "6 Stars", value: 0, color: "#5938CC" },
        { name: "5 Stars", value: 0, color: "#10b981" },
        { name: "4 Stars", value: 0, color: "#3b82f6" },
        { name: "3 Stars", value: 0, color: "#f59e0b" },
        { name: "2 Stars", value: 0, color: "#f97316" },
        { name: "1 Star", value: 0, color: "#ef4444" },
      ],
      topSchools: [],
    },
  });

  const [loading, setLoading] = useState(true);
  const toast = useToastContext();

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        // Fetch all data in parallel
        const [ratingsResponse, schoolsResponse, degreesResponse, studentsResponse] =
          await Promise.all([
            getAllRatings(),
            getAllSchools(),
            getAllDegrees(),
            getStudents(),
          ]);

        if (ratingsResponse.error) throw ratingsResponse.error;
        if (schoolsResponse.error) throw schoolsResponse.error;
        if (degreesResponse.error) throw degreesResponse.error;
        if (studentsResponse.error) throw studentsResponse.error;

        const ratings = ratingsResponse.data || [];
        const schools = schoolsResponse.data || [];
        const degrees = degreesResponse.data || [];
        const students = studentsResponse.data || [];

        // Calculate statistics
        const totalUsers = students.length;
        const totalRatings = ratings.length;
        const totalSchools = schools.length;
        const totalDegrees = degrees.length;

        // Calculate average rating
        let avgRating = 0;
        if (ratings.length > 0) {
          const totalRatingSum = ratings.reduce((sum, r) => {
            const skills = [
              r.rate1 || 0,
              r.rate2 || 0,
              r.rate3 || 0,
              r.rate4 || 0,
              r.rate5 || 0,
              r.rate6 || 0,
            ];
            return sum + skills.reduce((s, skill) => s + skill, 0);
          }, 0);
          avgRating = totalRatingSum / (ratings.length * 6);
        }

        // Calculate rating distribution
        const distribution = [0, 0, 0, 0, 0, 0]; // 1-6 stars
        ratings.forEach((r) => {
          const skills = [
            r.rate1 || 0,
            r.rate2 || 0,
            r.rate3 || 0,
            r.rate4 || 0,
            r.rate5 || 0,
            r.rate6 || 0,
          ];
          const avg = skills.reduce((s, skill) => s + skill, 0) / 6;
          const rounded = Math.round(avg);
          if (rounded >= 1 && rounded <= 6) {
            distribution[rounded - 1]++;
          }
        });

        const ratingDistribution = [
          { name: "6 Stars", value: distribution[5], color: "#5938CC" },
          { name: "5 Stars", value: distribution[4], color: "#10b981" },
          { name: "4 Stars", value: distribution[3], color: "#3b82f6" },
          { name: "3 Stars", value: distribution[2], color: "#f59e0b" },
          { name: "2 Stars", value: distribution[1], color: "#f97316" },
          { name: "1 Star", value: distribution[0], color: "#ef4444" },
        ];

        // Calculate top schools by user count
        const schoolUserCount = new Map();
        students.forEach((student) => {
          if (student.school_id) {
            const count = schoolUserCount.get(student.school_id) || 0;
            schoolUserCount.set(student.school_id, count + 1);
          }
        });

        const topSchools = Array.from(schoolUserCount.entries())
          .map(([schoolId, count]) => {
            const school = schools.find((s) => s.id === schoolId);
            return {
              name: school?.name || "Unknown",
              value: count,
            };
          })
          .sort((a, b) => b.value - a.value)
          .slice(0, 10);

        // Get recent ratings (last 10)
        const recentRatings = ratings
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          .slice(0, 10)
          .map((rating) => {
            const student = rating.students || {};
            const school = schools.find((s) => s.id === student.school_id);
            const degree = degrees.find((d) => d.id === student.degree_id);
            
            return {
              id: rating.user_id, // For navigation
              name: `${rating.first_name || ""} ${rating.last_name || ""}`.trim() || "Unknown",
              time: new Date(rating.created_at).toLocaleString(),
              skills: {
                criticalThinking: rating.rate1 || 0,
                professional: rating.rate2 || 0,
                team: rating.rate3 || 0,
                motivation: rating.rate4 || 0,
                leadership: rating.rate5 || 0,
                companyPerson: rating.rate6 || 0,
              },
            };
          });

        // Calculate completion rate (students with at least one rating)
        const studentsWithRatings = new Set(ratings.map((r) => r.user_id).filter(Boolean));
        const completionRate = totalUsers > 0
          ? Math.round((studentsWithRatings.size / totalUsers) * 100)
          : 0;

        // Update dashboard data
        setDashboardData((prev) => ({
          ...prev,
          stats: [
            {
              ...prev.stats[0],
              value: totalUsers.toString(),
            },
            {
              ...prev.stats[1],
              value: totalRatings.toString(),
            },
            {
              ...prev.stats[2],
              value: totalSchools.toString(),
            },
            {
              ...prev.stats[3],
              value: totalDegrees.toString(),
            },
          ],
          analytics: {
            avgRating: avgRating.toFixed(1),
            completionRate,
            recentRatings,
            ratingDistribution,
            topSchools,
          },
        }));
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        toast.error(error.message || "Failed to fetch dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [toast]);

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
                        Analytical Thinking
                      </th>
                      <th className="text-center py-2 px-3 font-medium text-gray-600">
                        Professional
                      </th>
                      <th className="text-center py-2 px-3 font-medium text-gray-600">
                        Team
                      </th>
                      <th className="text-center py-2 px-3 font-medium text-gray-600">
                        Motivation
                      </th>
                      <th className="text-center py-2 px-3 font-medium text-gray-600">
                        Leadership
                      </th>
                      <th className="text-center py-2 px-3 font-medium text-gray-600">
                        Work Enviroment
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
                              {activity.skills.criticalThinking}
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
                              {activity.skills.motivation}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span className="font-medium">
                              {activity.skills.leadership}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span className="font-medium">
                              {activity.skills.companyPerson}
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

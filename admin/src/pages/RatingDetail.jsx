import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Users,
  School,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/common/Card";
import { Button } from "../components/common/Button";
import { InlineLoader } from "../components/common/Loader";
import { Stars } from "../components/common/Stars";
import apiService from "../services/api";

export const RatingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(null);
  const [allStudentRatings, setAllStudentRatings] = useState([]);
  const [aggregatedRatings, setAggregatedRatings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [studentStatus, setStudentStatus] = useState(null);

  useEffect(() => {
    const fetchRatingDetail = async () => {
      if (!id) {
        navigate("/ratings");
        return;
      }

      setLoading(true);
      try {
        // First get the specific rating to get student info
        const response = await apiService.getRankingUserData(id);
        if (response.success && response.data) {
          setRating(response.data);

          // Now fetch all ratings for this student to calculate averages
          const allRatingsResponse = await apiService.getRankings();
          if (allRatingsResponse.success && allRatingsResponse.data) {
            console.log(allRatingsResponse.data, response.data);
            const studentRatings = allRatingsResponse.data.filter(
              (r) =>
                r.first_name === response.data.first_name &&
                r.last_name === response.data.last_name &&
                r.school_id === response.data.school_id &&
                r.degree_id === response.data.degree_id &&
                r.class_year === response.data.class_year
            );

            setAllStudentRatings(studentRatings);
            calculateAggregatedRatings(studentRatings);

            // Compute student's status relative to all students (top/middle/bottom)
            try {
              const allRatings = allRatingsResponse.data || [];
              // Group by student key as used in Ratings page
              const groups = {};
              allRatings.forEach((r) => {
                const key = `${r.first_name}_${r.last_name}_${r.school_id}_${r.degree_id}_${r.class_year}`;
                if (!groups[key]) {
                  groups[key] = [];
                }
                groups[key].push(r);
              });

              const aggregated = Object.entries(groups).map(
                ([key, ratings]) => {
                  const raterCount = ratings.length;
                  const totalSkills = ratings.reduce((sum, rr) => {
                    const skills = [
                      rr.critical_thinking_skill || 0,
                      rr.professional_skill || 0,
                      rr.team_skill || 0,
                      rr.motivation_skill || 0,
                      rr.leadership_skill || 0,
                      rr.company_person || 0,
                    ];
                    return sum + skills.reduce((s, sk) => s + sk, 0);
                  }, 0);
                  const avgOverall =
                    raterCount > 0 ? totalSkills / (raterCount * 6) : 0;
                  return { key, avgOverall };
                }
              );

              // Sort desc by average
              aggregated.sort((a, b) => b.avgOverall - a.avgOverall);

              const targetKey = `${response.data.first_name}_${response.data.last_name}_${response.data.school_id}_${response.data.degree_id}_${response.data.class_year}`;
              const idx = aggregated.findIndex((s) => s.key === targetKey);
              if (idx !== -1 && aggregated.length > 0) {
                const percentile = ((idx + 1) / aggregated.length) * 100;
                if (percentile <= 20) {
                  setStudentStatus({
                    label: "Top Student",
                    color: "bg-green-100 text-green-700",
                  });
                } else if (percentile <= 80) {
                  setStudentStatus({
                    label: "Average Student",
                    color: "bg-yellow-100 text-yellow-800",
                  });
                } else {
                  setStudentStatus({
                    label: "Low Ranking Student",
                    color: "bg-red-100 text-red-700",
                  });
                }
              }
            } catch (e) {
              console.error("Error computing student status:", e);
            }
          }
        } else {
          navigate("/ratings");
        }
      } catch (error) {
        console.error("Error fetching rating detail:", error);
        navigate("/ratings");
      } finally {
        setLoading(false);
      }
    };

    fetchRatingDetail();
  }, [id, navigate]);

  const calculateAggregatedRatings = (ratings) => {
    if (!ratings || ratings.length === 0) return;

    const raterCount = ratings.length;

    // Calculate average for each skill
    const criticalThinkingAvg =
      ratings.reduce((sum, r) => sum + (r.critical_thinking_skill || 0), 0) /
      raterCount;
    const professionalSkillAvg =
      ratings.reduce((sum, r) => sum + (r.professional_skill || 0), 0) /
      raterCount;
    const teamSkillAvg =
      ratings.reduce((sum, r) => sum + (r.team_skill || 0), 0) / raterCount;
    const motivationSkillAvg =
      ratings.reduce((sum, r) => sum + (r.motivation_skill || 0), 0) /
      raterCount;
    const leadershipSkillAvg =
      ratings.reduce((sum, r) => sum + (r.leadership_skill || 0), 0) /
      raterCount;
    const companyPersonAvg =
      ratings.reduce((sum, r) => sum + (r.company_person || 0), 0) / raterCount;

    // Calculate overall average
    const overallAvg =
      (criticalThinkingAvg +
        professionalSkillAvg +
        teamSkillAvg +
        motivationSkillAvg +
        leadershipSkillAvg +
        companyPersonAvg) /
      6;

    setAggregatedRatings({
      criticalThinking: criticalThinkingAvg,
      professionalSkill: professionalSkillAvg,
      teamSkill: teamSkillAvg,
      motivationSkill: motivationSkillAvg,
      leadershipSkill: leadershipSkillAvg,
      companyPerson: companyPersonAvg,
      overall: overallAvg,
      raterCount,
    });
  };

  const handleBack = () => {
    navigate("/ratings");
  };

  // Helper function to format rating with max 2 decimal places
  const formatRating = (rating) => {
    const rounded = Math.round(rating * 100) / 100;
    return rounded % 1 === 0
      ? rounded.toString()
      : rounded.toFixed(2).replace(/\.?0+$/, "");
  };

  // Pagination logic
  const totalPages = Math.ceil(allStudentRatings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedRatings = allStudentRatings.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1); // Reset to first page when changing items per page
  };

  if (loading) {
    return <InlineLoader text="Loading rating details..." />;
  }

  if (!rating) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Rating Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The rating you're looking for doesn't exist.
          </p>
          <Button onClick={handleBack} variant="primary">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Ratings
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={handleBack} className="flex items-center p-2">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-secondary-900">
              Rating Details
            </h1>
            <p className="text-secondary-600 mt-1">
              View detailed information about this rating
            </p>
          </div>
        </div>
      </div>

      {/* Student Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="h-5 w-5 mr-2 text-primary" />
              Student Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  First Name
                </label>
                <p className="text-lg font-semibold text-gray-900">
                  {rating.first_name || "N/A"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Last Name
                </label>
                <div className="flex items-center space-x-3">
                  <p className="text-lg font-semibold text-gray-900">
                    {rating.last_name || "N/A"}
                  </p>
                  {studentStatus && (
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${studentStatus.color}`}
                    >
                      {studentStatus.label}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Academic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <School className="h-5 w-5 mr-2 text-primary" />
              Academic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">
                School
              </label>
              <p className="text-lg font-semibold text-gray-900">
                {rating.school_name || "N/A"}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">
                Degree
              </label>
              <p className="text-lg font-semibold text-gray-900">
                {rating.degree_name || "N/A"}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">
                Class Year
              </label>
              <p className="text-lg font-semibold text-gray-900">
                {rating.class_year || "N/A"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Overall Rating Summary */}
      {aggregatedRatings && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Star className="h-5 w-5 mr-2 text-primary" />
              Overall Rating Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-blue-50 p-6 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-blue-900">
                    {formatRating(aggregatedRatings.overall)} / 6.0
                  </h3>
                  <p className="text-blue-700">
                    Average rating from {aggregatedRatings.raterCount}{" "}
                    {aggregatedRatings.raterCount === 1 ? "rater" : "raters"}
                  </p>
                </div>
                <div className="text-right">
                  <Stars value={aggregatedRatings.overall} max={6} size="lg" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Detailed Skill Ratings */}
      {aggregatedRatings && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Star className="h-5 w-5 mr-2 text-primary" />
              Detailed Skill Ratings (Averages)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  Analytical Thinking Skill
                </label>
                <div className="mt-1">
                  <Stars
                    value={aggregatedRatings.criticalThinking}
                    max={6}
                    size="lg"
                  />
                  <p className="text-sm text-gray-600 mt-1">
                    {formatRating(aggregatedRatings.criticalThinking)} / 6.0
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">
                  Leadership Skill
                </label>
                <div className="mt-1">
                  <Stars
                    value={aggregatedRatings.leadershipSkill}
                    max={6}
                    size="lg"
                  />
                  <p className="text-sm text-gray-600 mt-1">
                    {formatRating(aggregatedRatings.leadershipSkill)} / 6.0
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">
                  Motivation Skill
                </label>
                <div className="mt-1">
                  <Stars
                    value={aggregatedRatings.motivationSkill}
                    max={6}
                    size="lg"
                  />
                  <p className="text-sm text-gray-600 mt-1">
                    {formatRating(aggregatedRatings.motivationSkill)} / 6.0
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">
                  Professional Skill
                </label>
                <div className="mt-1">
                  <Stars
                    value={aggregatedRatings.professionalSkill}
                    max={6}
                    size="lg"
                  />
                  <p className="text-sm text-gray-600 mt-1">
                    {formatRating(aggregatedRatings.professionalSkill)} / 6.0
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">
                  Team Skill
                </label>
                <div className="mt-1">
                  <Stars
                    value={aggregatedRatings.teamSkill}
                    max={6}
                    size="lg"
                  />
                  <p className="text-sm text-gray-600 mt-1">
                    {formatRating(aggregatedRatings.teamSkill)} / 6.0
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">
                  Work Enviroment
                </label>
                <div className="mt-1">
                  <Stars
                    value={aggregatedRatings.companyPerson}
                    max={6}
                    size="lg"
                  />
                  <p className="text-sm text-gray-600 mt-1">
                    {formatRating(aggregatedRatings.companyPerson)} / 6.0
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Individual Ratings Breakdown */}
      {allStudentRatings.length > 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Users className="h-5 w-5 mr-2 text-primary" />
                Individual Ratings Breakdown ({allStudentRatings.length}{" "}
                ratings)
              </div>
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium text-gray-700">
                  Show:
                </label>
                <select
                  value={itemsPerPage}
                  onChange={(e) =>
                    handleItemsPerPageChange(Number(e.target.value))
                  }
                  className="border border-gray-300 rounded-md px-2 py-1 text-sm"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                </select>
                <span className="text-sm text-gray-500">per page</span>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {paginatedRatings.map((individualRating, index) => (
                <div key={index} className="border rounded-lg p-4 bg-gray-50">
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    <div className="col-span-1 md:col-span-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Analytical Thinking
                        </label>
                        <div className="flex items-center space-x-2">
                          <Stars
                            value={
                              individualRating.critical_thinking_skill || 0
                            }
                            max={6}
                            size="sm"
                          />
                          <span className="text-sm">
                            {individualRating.critical_thinking_skill || 0}
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Professional Skill
                        </label>
                        <div className="flex items-center space-x-2">
                          <Stars
                            value={individualRating.professional_skill || 0}
                            max={6}
                            size="sm"
                          />
                          <span className="text-sm">
                            {individualRating.professional_skill || 0}
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Team Skill
                        </label>
                        <div className="flex items-center space-x-2">
                          <Stars
                            value={individualRating.team_skill || 0}
                            max={6}
                            size="sm"
                          />
                          <span className="text-sm">
                            {individualRating.team_skill || 0}
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Motivation Skill
                        </label>
                        <div className="flex items-center space-x-2">
                          <Stars
                            value={individualRating.motivation_skill || 0}
                            max={6}
                            size="sm"
                          />
                          <span className="text-sm">
                            {individualRating.motivation_skill || 0}
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Leadership Skill
                        </label>
                        <div className="flex items-center space-x-2">
                          <Stars
                            value={individualRating.leadership_skill || 0}
                            max={6}
                            size="sm"
                          />
                          <span className="text-sm">
                            {individualRating.leadership_skill || 0}
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Work Enviroment
                        </label>
                        <div className="flex items-center space-x-2">
                          <Stars
                            value={individualRating.company_person || 0}
                            max={6}
                            size="sm"
                          />
                          <span className="text-sm">
                            {individualRating.company_person || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                    {individualRating.feedback && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">
                          Feedback
                        </label>
                        <p className="text-sm text-gray-800 italic break-words">
                          {individualRating.feedback}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="mt-2 text-xs text-gray-500">
                    Rating ID: {individualRating.ranking_user_id} | Created:{" "}
                    {new Date(individualRating.createtime).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
                <div className="text-sm text-gray-700">
                  Showing {startIndex + 1} to{" "}
                  {Math.min(endIndex, allStudentRatings.length)} of{" "}
                  {allStudentRatings.length} ratings
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Previous page"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center space-x-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`px-3 py-1 text-sm border rounded-md ${
                            currentPage === page
                              ? "bg-primary text-white border-primary"
                              : "border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          {page}
                        </button>
                      )
                    )}
                  </div>

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Next page"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

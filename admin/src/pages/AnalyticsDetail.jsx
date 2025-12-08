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
} from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { InlineLoader } from "../components/ui/Loader";
import { Stars } from "../components/ui/Stars";
import { getRatingsByStudent, getAllRatings, getAllSchools, getAllDegrees } from "../services/api.service";
import { useToastContext } from "../context/ToastContext";

export const AnalyticsDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(null);
  const [allStudentRatings, setAllStudentRatings] = useState([]);
  const [aggregatedRatings, setAggregatedRatings] = useState(null);
  const [classVoteCount, setClassVoteCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [level, setLevel] = useState(null);
  const toast = useToastContext();

  // Helper function to transform rating data
  const transformRatingData = (ratingData, schoolsData, degreesData) => {
    const schoolsMap = new Map(schoolsData.map(s => [s.id, s.name]));
    const degreesMap = new Map(degreesData.map(d => [d.id, d.name]));
    const student = ratingData.students || {};
    const schoolId = student.school_id;
    const degreeId = student.degree_id;

    return {
      id: ratingData.id,
      email: ratingData.email,
      user_id: ratingData.user_id,
      ranking_user_id: ratingData.user_id,
      first_name: ratingData.first_name,
      last_name: ratingData.last_name,
      is_another: ratingData.is_another,
      is_personally: ratingData.is_personally,
      critical_thinking_skill: ratingData.rate1 || 0,
      professional_skill: ratingData.rate2 || 0,
      team_skill: ratingData.rate3 || 0,
      motivation_skill: ratingData.rate4 || 0,
      leadership_skill: ratingData.rate5 || 0,
      company_person: ratingData.rate6 || 0,
      feedback: ratingData.feedback,
      created_at: ratingData.created_at,
      updated_at: ratingData.updated_at,
      createtime: ratingData.created_at,
      school_id: schoolId,
      degree_id: degreeId,
      class_year: student.class_year,
      school_name: schoolId ? schoolsMap.get(schoolId) : null,
      degree_name: degreeId ? degreesMap.get(degreeId) : null,
    };
  };

  useEffect(() => {
    const fetchRatingDetail = async () => {
      if (!id) {
        navigate("/analytics");
        return;
      }

      setLoading(true);
      try {
        // Decode the composite key from URL
        const decodedKey = decodeURIComponent(id);
        const keyParts = decodedKey.split('_');
        
        if (keyParts.length !== 6) {
          throw new Error("Invalid rating identifier format");
        }

        const [first_name, last_name, school_id, degree_id, class_year, level] = keyParts;

        // Fetch ratings for this specific student, all ratings, schools and degrees
        const [ratingsResponse, allRatingsResponse, schoolsResponse, degreesResponse] =
          await Promise.all([
            getRatingsByStudent(first_name, last_name, school_id, degree_id, class_year),
            getAllRatings(),
            getAllSchools(),
            getAllDegrees(),
          ]);

        if (ratingsResponse.error) throw ratingsResponse.error;
        if (allRatingsResponse.error) throw allRatingsResponse.error;
        if (schoolsResponse.error) throw schoolsResponse.error;
        if (degreesResponse.error) throw degreesResponse.error;

        const schoolsData = schoolsResponse.data || [];
        const degreesData = degreesResponse.data || [];
        const ratingsData = ratingsResponse.data || [];
        const allRatingsData = allRatingsResponse.data || [];

        // Transform ratings for this student
        const studentRatings = ratingsData.map(r => 
          transformRatingData(r, schoolsData, degreesData)
        );

        // Calculate total class votes (all ratings in the same class)
        const classKey = `${school_id}_${degree_id}_${class_year}`;
        const transformedAllRatings = allRatingsData.map(r => {
          const student = r.students || {};
          return {
            school_id: student.school_id,
            degree_id: student.degree_id,
            class_year: student.class_year,
          };
        });

        const totalClassVotes = transformedAllRatings.filter(r => 
          `${r.school_id}_${r.degree_id}_${r.class_year}` === classKey
        ).length;

        setClassVoteCount(totalClassVotes);

        if (studentRatings.length > 0) {
          // Use the first rating as the main rating (they all have the same student info)
          const transformedRating = studentRatings[0];
          setRating(transformedRating);

          setAllStudentRatings(studentRatings);
          calculateAggregatedRatings(studentRatings);
          setLevel(level);
        } else {
          navigate("/analytics");
        }
      } catch (error) {
        console.error("Error fetching rating detail:", error);
        toast.error(error.message || "Failed to fetch rating details");
        navigate("/analytics");
      } finally {
        setLoading(false);
      }
    };

    fetchRatingDetail();
  }, [id, navigate, toast]);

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
    navigate("/analytics");
  };

  // Helper function to format rating - whole numbers as integers, decimals with up to 2 places (removes trailing zeros)
  const formatRating = (rating) => {
    const rounded = Math.round(rating * 100) / 100;
    if (rounded % 1 === 0) {
      return rounded.toString(); // Whole number: "1", "5", etc.
    }
    // Remove trailing zeros: "4.30" -> "4.3", "4.83" -> "4.83"
    return rounded.toFixed(2).replace(/\.?0+$/, "");
  };

  // Helper function to get level badge info
  const getLevelBadge = (level) => {
    if (!level) return null;
    
    const levelLower = level.toLowerCase();
    if (levelLower === 'top') {
      return {
        label: "Top Student",
        color: "bg-green-100 text-green-700"
      };
    } else if (levelLower === 'average') {
      return {
        label: "Average Student",
        color: "bg-yellow-100 text-yellow-800"
      };
    } else if (levelLower === 'low') {
      return {
        label: "Low Student",
        color: "bg-red-100 text-red-700"
      };
    }
    return null;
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
    return <InlineLoader text="Loading analytics details..." />;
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
            Back to Analytics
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
              Analytics Details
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
                  {level && getLevelBadge(level) && (
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium ${getLevelBadge(level).color}`}
                    >
                      {getLevelBadge(level).label}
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
                  <p className="text-blue-700 mt-1">
                    Total class ratings: {classVoteCount}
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


import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  School,
  Star,
  Users,
  CheckCircle,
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
import { useApi } from "../hooks/useApi";
import apiService from "../services/api";

export const RatingDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRatingDetail = async () => {
      if (!id) {
        navigate("/ratings");
        return;
      }

      setLoading(true);
      try {
        const response = await apiService.getRankingUserData(id);
        if (response.success && response.data) {
          setRating(response.data);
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

  const handleBack = () => {
    navigate("/ratings");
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

      {/* Rating Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="h-5 w-5 mr-2 text-primary" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">
                  User ID
                </label>
                <p className="text-lg font-semibold text-gray-900">
                  {rating.user_id || "N/A"}
                </p>
              </div>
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
                <p className="text-lg font-semibold text-gray-900">
                  {rating.last_name || "N/A"}
                </p>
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

      {/* Skill Ratings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Star className="h-5 w-5 mr-2 text-primary" />
            Skill Ratings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-500">
                Critical Thinking Skill
              </label>
              <div className="mt-1">
                <Stars
                  value={rating.critical_thinking_skill || 0}
                  max={6}
                  size="lg"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-500">
                Leadership Skill
              </label>
              <div className="mt-1">
                <Stars value={rating.leadership_skill || 0} max={6} size="lg" />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-500">
                Motivation Skill
              </label>
              <div className="mt-1">
                <Stars value={rating.motivation_skill || 0} max={6} size="lg" />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-500">
                Professional Skill
              </label>
              <div className="mt-1">
                <Stars
                  value={rating.professional_skill || 0}
                  max={6}
                  size="lg"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-500">
                Team Skill
              </label>
              <div className="mt-1">
                <Stars value={rating.team_skill || 0} max={6} size="lg" />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-500">
                Want This Student
              </label>
              <div className="mt-1">
                <Stars
                  value={rating.want_this_student || 0}
                  max={6}
                  size="lg"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="h-5 w-5 mr-2 text-primary" />
            Company & Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-500">
                Company Person Rating
              </label>
              <div className="mt-1">
                <Stars value={rating.company_person || 0} max={6} size="lg" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">
                Same School
              </label>
              <p className="text-lg font-semibold text-gray-900">
                {rating.same_school === "yes" ? (
                  <span className="flex items-center text-green-600">
                    <CheckCircle className="h-5 w-5 mr-1" />
                    Yes
                  </span>
                ) : (
                  <span className="text-red-600">No</span>
                )}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">
                Minority Group
              </label>
              <p className="text-lg font-semibold text-gray-900">
                {rating.check_minority_group || "Not specified"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Stars } from "../components/common/Stars";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/common/Card";
import { InlineLoader } from "../components/common/Loader";
import { DataTable } from "../components/common/DataTable";
import { TextField } from "../components/common/TextField";
import { Button } from "../components/common/Button";
import { Select } from "../components/common/Select";
import { ConfirmModal } from "../components/common/ConfirmModal";
import { useApi } from "../hooks/useApi";
import apiService from "../services/api";

export const Ratings = () => {
  const navigate = useNavigate();
  const [ratings, setRatings] = useState([]);
  const [allRatings, setAllRatings] = useState([]);
  const [aggregatedRatings, setAggregatedRatings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({
    school: "",
    degree: "",
    year: "",
    ratingType: "all",
  });
  const [personSearch, setPersonSearch] = useState({
    firstName: "",
    lastName: "",
  });
  const [schools, setSchools] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const { execute, loading } = useApi();
  const filterButtonRef = useRef(null);

  const getRatingColor = (rating, totalRatings) => {
    if (totalRatings === 0) return "text-gray-500";

    // Calculate percentile based on ranking position
    // Since ratings are sorted in descending order, lower rank = higher rating
    const currentIndex = aggregatedRatings.findIndex(
      (r) => r.rating === rating
    );
    if (currentIndex === -1) return "text-gray-500";

    const percentile = ((currentIndex + 1) / totalRatings) * 100;

    // Top 20% = green, middle 60% = yellow, bottom 20% = red
    if (percentile <= 20) return "text-green-500";
    if (percentile <= 80) return "text-yellow-500";
    return "text-red-500";
  };

  const getRatingColorName = (rating, totalRatings) => {
    if (totalRatings === 0) return "gray";

    // Calculate percentile based on ranking position
    const currentIndex = aggregatedRatings.findIndex(
      (r) => r.rating === rating
    );
    if (currentIndex === -1) return "gray";

    const percentile = ((currentIndex + 1) / totalRatings) * 100;

    // Top 20% = green, middle 60% = yellow, bottom 20% = red
    if (percentile <= 20) return "green";
    if (percentile <= 80) return "yellow";
    return "red";
  };

  // Helper function to format rating with max 2 decimal places
  const formatRating = (rating) => {
    const rounded = Math.round(rating * 100) / 100;
    return rounded % 1 === 0
      ? rounded.toString()
      : rounded.toFixed(2).replace(/\.?0+$/, "");
  };

  const renderStars = (rating, totalRatings) => {
    const colorName = getRatingColorName(rating, totalRatings);
    return (
      <Stars
        value={rating}
        max={6}
        size="sm"
        showValue={false}
        color={colorName}
      />
    );
  };

  // Define table columns for aggregated view
  const aggregatedColumns = [
    {
      key: "name",
      header: "Name More Info",
      render: (value, row) => (
        <span
          className={`font-medium ${getRatingColor(
            row.rating,
            aggregatedRatings.length
          )}`}
        >
          {row.rank}. {row.firstName} {row.lastName}
        </span>
      ),
    },
    {
      key: "rating",
      header: "Rating",
      render: (value, row) => (
        <div className="flex items-center space-x-2">
          <div className="flex">
            {renderStars(row.rating, aggregatedRatings.length)}
          </div>
          <span
            className={`font-medium ${getRatingColor(
              row.rating,
              aggregatedRatings.length
            )}`}
          >
            {formatRating(row.rating)}
          </span>
        </div>
      ),
    },
    {
      key: "raterCount",
      header: "# of people who rated them",
      render: (value, row) => (
        <span
          className={`font-medium ${getRatingColor(
            row.rating,
            aggregatedRatings.length
          )}`}
        >
          {row.raterCount}
        </span>
      ),
    },
  ];

  // Define table columns for person search
  const personSearchColumns = [
    {
      key: "name",
      header: "Name More Info",
      render: (value, row) => (
        <span className="font-medium text-gray-900">
          {row.firstName} {row.lastName}
        </span>
      ),
    },
    {
      key: "university",
      header: "University",
      render: (value, row) => row.schoolName || "N/A",
    },
    {
      key: "degree",
      header: "Degree",
      render: (value, row) => row.degreeName || "N/A",
    },
    {
      key: "class",
      header: "Class",
      render: (value, row) => row.classYear || "N/A",
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      // Fetch ratings, schools, and degrees in parallel
      await execute(
        async () => {
          const [ratingsResponse, schoolsResponse, degreesResponse] =
            await Promise.all([
              apiService.getRankings(),
              apiService.getSchools(),
              apiService.getDegrees(),
            ]);

          const ratingsData = Array.isArray(ratingsResponse.data)
            ? ratingsResponse.data
            : [];
          const schoolsData = Array.isArray(schoolsResponse.data)
            ? schoolsResponse.data
            : [];
          const degreesData = Array.isArray(degreesResponse.data)
            ? degreesResponse.data
            : [];

          setAllRatings(ratingsData);
          setRatings(ratingsData);
          setSchools(schoolsData);
          setDegrees(degreesData);

          // Calculate aggregated ratings
          calculateAggregatedRatings(ratingsData);
        },
        {
          showLoading: false,
          showError: true,
        }
      );
    };

    fetchData();
  }, [execute]);

  const calculateAggregatedRatings = (
    ratingsData,
    ratingType = appliedFilters.ratingType
  ) => {
    // Group ratings by student (first_name + last_name + school_id + degree_id + class_year)
    const studentGroups = {};

    ratingsData.forEach((rating) => {
      const key = `${rating.first_name}_${rating.last_name}_${rating.school_id}_${rating.degree_id}_${rating.class_year}`;

      if (!studentGroups[key]) {
        studentGroups[key] = {
          firstName: rating.first_name,
          lastName: rating.last_name,
          schoolName: rating.school_name,
          degreeName: rating.degree_name,
          classYear: rating.class_year,
          schoolId: rating.school_id,
          degreeId: rating.degree_id,
          ratings: [],
        };
      }

      studentGroups[key].ratings.push(rating);
    });

    // Calculate aggregated ratings for each student
    const aggregated = Object.values(studentGroups).map((student) => {
      const ratings = student.ratings;
      const raterCount = ratings.length;

      // Calculate average rating based on selected rating type
      let averageRating;
      if (ratingType === "analytical_thinking") {
        averageRating =
          ratings.reduce(
            (sum, r) => sum + (r.critical_thinking_skill || 0),
            0
          ) / raterCount;
      } else if (ratingType === "professional_skill") {
        averageRating =
          ratings.reduce((sum, r) => sum + (r.professional_skill || 0), 0) /
          raterCount;
      } else if (ratingType === "team_skill") {
        averageRating =
          ratings.reduce((sum, r) => sum + (r.team_skill || 0), 0) / raterCount;
      } else if (ratingType === "motivation_skill") {
        averageRating =
          ratings.reduce((sum, r) => sum + (r.motivation_skill || 0), 0) /
          raterCount;
      } else if (ratingType === "leadership_skill") {
        averageRating =
          ratings.reduce((sum, r) => sum + (r.leadership_skill || 0), 0) /
          raterCount;
      } else if (ratingType === "company_person") {
        averageRating =
          ratings.reduce((sum, r) => sum + (r.company_person || 0), 0) /
          raterCount;
      } else {
        // All skills average - calculate total of all skills across all raters
        const totalSkills = ratings.reduce((sum, r) => {
          const skills = [
            r.critical_thinking_skill || 0,
            r.professional_skill || 0,
            r.team_skill || 0,
            r.motivation_skill || 0,
            r.leadership_skill || 0,
            r.company_person || 0,
          ];
          return sum + skills.reduce((s, skill) => s + skill, 0);
        }, 0);
        averageRating = totalSkills / (raterCount * 6);
      }

      return {
        ...student,
        rating: averageRating,
        raterCount,
        ranking_user_id: ratings[0].ranking_user_id, // Use first rating's ID for navigation
      };
    });

    // Sort by rating (descending) and add rank
    const sorted = aggregated
      .sort((a, b) => b.rating - a.rating)
      .map((student, index) => ({
        ...student,
        rank: index + 1,
      }));

    setAggregatedRatings(sorted);
  };

  // Handle click outside to close filter dialog
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        filterButtonRef.current &&
        !filterButtonRef.current.contains(event.target)
      ) {
        setIsFilterModalOpen(false);
      }
    };

    if (isFilterModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isFilterModalOpen]);

  const handleViewRating = (rating) => {
    navigate(`/ratings/${rating.ranking_user_id}`);
  };

  const handleConfirmDelete = async () => {
    if (!pendingAction) return;

    const { rating } = pendingAction;

    await execute(() => apiService.deleteRankingUser(rating.ranking_user_id), {
      showLoading: true,
      showSuccess: true,
      showError: true,
      successMessage: "Rating deleted successfully",
      onSuccess: () => {
        const updatedRatings = ratings.filter(
          (r) => r.ranking_user_id !== rating.ranking_user_id
        );
        setRatings(updatedRatings);
        setAllRatings(updatedRatings);
      },
    });
    setIsConfirmModalOpen(false);
    setPendingAction(null);
  };

  const applyFilters = async (filters) => {
    setAppliedFilters(filters);

    // If no filters are applied, show all data
    if (!filters.school && !filters.degree && !filters.year) {
      setRatings(allRatings);
      calculateAggregatedRatings(allRatings);
      return;
    }

    // Use client-side filtering
    let filteredData = Array.isArray(allRatings) ? [...allRatings] : [];

    if (filters.school) {
      filteredData = filteredData.filter((rating) => {
        return rating.school_id === parseInt(filters.school);
      });
    }

    if (filters.degree) {
      filteredData = filteredData.filter((rating) => {
        return rating.degree_id === parseInt(filters.degree);
      });
    }

    if (filters.year) {
      filteredData = filteredData.filter((rating) => {
        const yearMatch =
          rating.class_year === parseInt(filters.year) ||
          rating.class_year === filters.year;
        return yearMatch;
      });
    }

    setRatings(filteredData);
    calculateAggregatedRatings(filteredData);
  };

  const handlePersonSearch = () => {
    if (!personSearch.firstName && !personSearch.lastName) {
      setAggregatedRatings([]);
      return;
    }

    const filtered = allRatings.filter((rating) => {
      const firstNameMatch = personSearch.firstName
        ? rating.first_name
            ?.toLowerCase()
            .includes(personSearch.firstName.toLowerCase())
        : true;
      const lastNameMatch = personSearch.lastName
        ? rating.last_name
            ?.toLowerCase()
            .includes(personSearch.lastName.toLowerCase())
        : true;
      return firstNameMatch && lastNameMatch;
    });

    calculateAggregatedRatings(filtered);
  };

  const handleRatingTypeChange = (ratingType) => {
    setAppliedFilters((prev) => ({ ...prev, ratingType }));
    calculateAggregatedRatings(ratings, ratingType);
  };

  const clearFilters = () => {
    setAppliedFilters({
      school: "",
      degree: "",
      year: "",
      ratingType: "all",
    });
    setPersonSearch({
      firstName: "",
      lastName: "",
    });
    setRatings(Array.isArray(allRatings) ? allRatings : []);
    calculateAggregatedRatings(allRatings);
  };

  const filteredRatings = Array.isArray(ratings)
    ? ratings.filter((rating) => {
        const matchesSearch =
          (rating.ranking_user_id || "").toString().includes(searchTerm) ||
          (rating.first_name || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (rating.last_name || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (rating.school_name || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (rating.degree_name || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (rating.class_year || "").toString().includes(searchTerm);
        return matchesSearch;
      })
    : [];

  if (loading) {
    return <InlineLoader text="Loading ratings..." />;
  }

  // Rating type options
  const ratingTypeOptions = [
    { value: "all", label: "All" },
    { value: "analytical_thinking", label: "Analytical Thinking" },
    { value: "professional_skill", label: "Professional Skill" },
    { value: "team_skill", label: "Team Skill" },
    { value: "motivation_skill", label: "Motivation Skill" },
    { value: "leadership_skill", label: "Leadership Skill" },
    { value: "company_person", label: "Work Enviroment" },
  ];

  // School options
  const schoolOptions = schools.map((school) => ({
    value: school.school_id,
    label: school.school_name,
  }));

  // Degree options
  const degreeOptions = degrees.map((degree) => ({
    value: degree.degree_id,
    label: degree.degree_name,
  }));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Ratings</h1>
          <p className="text-secondary-600 mt-1">
            Manage and monitor user rankings
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">
            {aggregatedRatings.length}
          </div>
          <div className="text-sm text-gray-500">Total Students</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {/* Class Search */}
        <Card>
          <CardHeader>
            <CardTitle>Class Search</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  University
                </label>
                <Select
                  value={appliedFilters.school}
                  onChange={(value) =>
                    setAppliedFilters((prev) => ({ ...prev, school: value }))
                  }
                  placeholder="Select University"
                  options={schoolOptions}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Degree
                </label>
                <Select
                  value={appliedFilters.degree}
                  onChange={(value) =>
                    setAppliedFilters((prev) => ({ ...prev, degree: value }))
                  }
                  placeholder="Select Degree"
                  options={degreeOptions}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Year
                </label>
                <TextField
                  type="text"
                  placeholder="Enter Year"
                  value={appliedFilters.year}
                  onChange={(e) =>
                    setAppliedFilters((prev) => ({
                      ...prev,
                      year: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rating
                </label>
                <Select
                  value={appliedFilters.ratingType}
                  onChange={handleRatingTypeChange}
                  placeholder="Select Rating Type"
                  options={ratingTypeOptions}
                />
              </div>
            </div>
            <div className="flex justify-end mt-4 space-x-2">
              <Button variant="outline" onClick={clearFilters}>
                Clear
              </Button>
              <Button onClick={() => applyFilters(appliedFilters)}>
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Person Search */}
        <Card>
          <CardHeader>
            <CardTitle>Person Search</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                <TextField
                  type="text"
                  placeholder="Enter First Name"
                  value={personSearch.firstName}
                  onChange={(e) =>
                    setPersonSearch((prev) => ({
                      ...prev,
                      firstName: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                <TextField
                  type="text"
                  placeholder="Enter Last Name"
                  value={personSearch.lastName}
                  onChange={(e) =>
                    setPersonSearch((prev) => ({
                      ...prev,
                      lastName: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
            <div className="flex justify-end mt-4 space-x-2">
              <Button
                variant="outline"
                onClick={() => {
                  setPersonSearch({ firstName: "", lastName: "" });
                  setAggregatedRatings([]);
                }}
              >
                Clear
              </Button>
              <Button onClick={handlePersonSearch}>Search</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Results Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            <span>
              {personSearch.firstName || personSearch.lastName
                ? `Person Search Results (${aggregatedRatings.length} students)`
                : `Class Rankings (${aggregatedRatings.length} students)`}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={aggregatedRatings}
            columns={
              personSearch.firstName || personSearch.lastName
                ? personSearchColumns
                : aggregatedColumns
            }
            loading={loading && aggregatedRatings.length === 0}
            onView={handleViewRating}
            pagination={true}
            pageSize={10}
            showPageSizeOptions={true}
          />
        </CardContent>
      </Card>

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={() => {
          setIsConfirmModalOpen(false);
          setPendingAction(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Rating"
        message={`Are you sure you want to delete the rating for "${pendingAction?.rating?.first_name} ${pendingAction?.rating?.last_name}"? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
        loading={loading}
      />
    </div>
  );
};

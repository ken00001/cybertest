import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Filter } from "lucide-react";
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
import { FilterModal } from "./FilterModal";
import { useApi } from "../hooks/useApi";
import apiService from "../services/api";

export const Ratings = () => {
  const navigate = useNavigate();
  const [ratings, setRatings] = useState([]);
  const [allRatings, setAllRatings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({
    school: "",
    degree: "",
    year: "",
  });
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const { execute, loading } = useApi();
  const filterButtonRef = useRef(null);

  // Define table columns
  const columns = [
    {
      key: "ranking_user_id",
      header: "ID",
    },
    {
      key: "first_name",
      header: "First Name",
    },
    {
      key: "last_name",
      header: "Last Name",
    },
    {
      key: "school_name",
      header: "School",
    },
    {
      key: "degree_name",
      header: "Degree",
    },
    {
      key: "class_year",
      header: "Year",
    },
    {
      key: "createtime",
      header: "Create Date & Time",
      render: (value) => {
        if (!value) return <span className="text-sm text-gray-500">N/A</span>;

        const date = new Date(value);
        const dateStr = date.toLocaleDateString();
        const timeStr = date.toLocaleTimeString();

        return (
          <div className="text-sm">
            <div className="font-medium text-gray-900">{dateStr}</div>
            <div className="text-gray-500">{timeStr}</div>
          </div>
        );
      },
    },
  ];

  useEffect(() => {
    const fetchRatings = async () => {
      await execute(() => apiService.getRankings(), {
        showLoading: false,
        showError: true,
        onSuccess: (response) => {
          const ratingsData = Array.isArray(response.data) ? response.data : [];
          setAllRatings(ratingsData);
          setRatings(ratingsData);
        },
      });
    };

    fetchRatings();
  }, [execute]);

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

  const handleDeleteRating = (rating) => {
    setPendingAction({ rating, action: "delete" });
    setIsConfirmModalOpen(true);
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
      return;
    }

        // Use backend API for filtering (like old admin panel)
        try {
          const formData = new FormData();
          // Server expects IDs but uses parameter names school_name/degree_name
          formData.append("school_name", filters.school || "");
          formData.append("degree_name", filters.degree || "");
          formData.append("class_year", filters.year || "");

          const response = await execute(
            () => apiService.getDegreeSchoolSearch(formData),
            {
              showLoading: true,
              showError: true,
              onSuccess: (response) => {
                if (response.success && response.data && response.data.success && Array.isArray(response.data.data)) {
                  setRatings(response.data.data);
                } else {
                  setRatings([]);
                }
              },
              onError: () => {
                // Fallback to client-side filtering if API fails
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
              },
            }
          );
    } catch (error) {
      console.error("Filter error:", error);
      setRatings(allRatings);
    }
  };

  const clearFilters = () => {
    setAppliedFilters({
      school: "",
      degree: "",
      year: "",
    });
    setRatings(Array.isArray(allRatings) ? allRatings : []);
  };

  const filteredRatings = Array.isArray(ratings) ? ratings.filter((rating) => {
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
  }) : [];

  if (loading) {
    return <InlineLoader text="Loading ratings..." />;
  }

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
            {ratings.length}
          </div>
          <div className="text-sm text-gray-500">Total Ratings</div>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <TextField
                type="text"
                placeholder="Search ratings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
                iconPosition="left"
              />
            </div>
            <div
              className="flex items-center space-x-2 relative"
              ref={filterButtonRef}
            >
              <Button
                variant={
                  Object.values(appliedFilters).some((filter) => filter !== "")
                    ? "primary"
                    : "outline"
                }
                size="lg"
                onClick={() => setIsFilterModalOpen(!isFilterModalOpen)}
                className="border-gray-300 w-12 p-2"
                title={
                  Object.values(appliedFilters).some((filter) => filter !== "")
                    ? "Filters Applied"
                    : "Filter Ratings"
                }
              >
                <Filter className="h-4 w-4" />
                {Object.values(appliedFilters).some(
                  (filter) => filter !== ""
                ) && (
                  <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full"></span>
                )}
              </Button>
              <FilterModal
                isOpen={isFilterModalOpen}
                onClose={() => setIsFilterModalOpen(false)}
                onApply={applyFilters}
                onClear={clearFilters}
                appliedFilters={appliedFilters}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Ratings Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            <span>
              Rating List ({filteredRatings.length} ratings
              {Object.values(appliedFilters).some((filter) => filter !== "") &&
                ` of ${allRatings.length} total`}
              )
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={filteredRatings}
            columns={columns}
            loading={loading && ratings.length === 0}
            onView={handleViewRating}
            onDelete={handleDeleteRating}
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

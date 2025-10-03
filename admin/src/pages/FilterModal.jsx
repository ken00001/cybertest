import React, { useState, useEffect, useRef } from "react";
import { Button } from "../components/common/Button";
import { Select } from "../components/common/Select";
import { School, GraduationCap, Calendar } from "lucide-react";
import apiService from "../services/api";

const FilterModal = ({ isOpen, onClose, onApply, onClear, appliedFilters }) => {
  const [schools, setSchools] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [filters, setFilters] = useState({
    school: "",
    degree: "",
    year: "",
  });
  const [loading, setLoading] = useState(false);

  // Generate year options (2000-2100)
  const yearOptions = Array.from({ length: 101 }, (_, i) => {
    const year = 2000 + i;
    return { value: year.toString(), label: year.toString() };
  });

  useEffect(() => {
    if (isOpen) {
      fetchFilterData();
      // Set current applied filters when opening
      setFilters(appliedFilters);
    }
  }, [isOpen, appliedFilters]);

  const fetchFilterData = async () => {
    setLoading(true);
    try {
      const [schoolsResponse, degreesResponse] = await Promise.all([
        apiService.getSchools(),
        apiService.getDegrees(),
      ]);

      const schoolOptions = (schoolsResponse.data || []).map((school) => ({
        value: school.school_id, // Use school_id (server expects ID but parameter name is school_name)
        label: school.school_name,
      }));

      const degreeOptions = (degreesResponse.data || []).map((degree) => ({
        value: degree.degree_id, // Use degree_id (server expects ID but parameter name is degree_name)
        label: degree.degree_name,
      }));

      setSchools(schoolOptions);
      setDegrees(degreeOptions);
    } catch (error) {
      console.error("Error fetching filter data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const handleClear = () => {
    setFilters({
      school: "",
      degree: "",
      year: "",
    });
    onClear();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="absolute top-full right-0 mt-2 w-80 bg-white border border-gray-300 rounded-lg shadow-xl z-50"
      style={{ zIndex: 9999, position: "absolute" }}
    >
      <div className="p-4 space-y-4">
        {/* School Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            School
          </label>
          <Select
            value={filters.school}
            onChange={(value) => handleFilterChange("school", value)}
            placeholder="Select School"
            options={schools}
            icon={School}
            disabled={loading}
          />
        </div>

        {/* Degree Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Degree
          </label>
          <Select
            value={filters.degree}
            onChange={(value) => handleFilterChange("degree", value)}
            placeholder="Select Degree"
            options={degrees}
            icon={GraduationCap}
            disabled={loading}
          />
        </div>

        {/* Year Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Year
          </label>
          <Select
            value={filters.year}
            onChange={(value) => handleFilterChange("year", value)}
            placeholder="Select Year"
            options={yearOptions}
            icon={Calendar}
            disabled={loading}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-2 pt-3 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleClear}
            disabled={loading}
          >
            Clear
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleApply}
            disabled={loading}
          >
            {loading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent mr-1" />
                Loading...
              </div>
            ) : (
              "Apply"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export { FilterModal };

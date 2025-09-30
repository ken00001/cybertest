import React, { useState, useEffect } from "react";
import { Modal } from "../components/common/Modal";
import { Button } from "../components/common/Button";
import { TextField } from "../components/common/TextField";
import { School } from "lucide-react";
import { useApi } from "../hooks/useApi";
import apiService from "../services/api";

const AddSchoolModal = ({ isOpen, onClose, onSave }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [schoolName, setSchoolName] = useState("");
  const [error, setError] = useState("");
  const { execute } = useApi();

  useEffect(() => {
    if (isOpen) {
      setSchoolName("");
      setError("");
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation
    if (!schoolName.trim()) {
      setError("School name is required");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      await execute(() => apiService.addSchool({ school_name: schoolName }), {
        showLoading: true,
        showSuccess: true,
        showError: true,
        successMessage: "School created successfully",
        onSuccess: (response) => {
          onSave(response.data || response);
          onClose();
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New School" size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* School Name */}
        <TextField
          id="school_name"
          name="school_name"
          type="text"
          label="School Name"
          required
          value={schoolName}
          onChange={(e) => setSchoolName(e.target.value)}
          icon={School}
          placeholder="Enter school name"
          error={error}
        />

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                Creating...
              </div>
            ) : (
              "Create School"
            )}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export { AddSchoolModal };

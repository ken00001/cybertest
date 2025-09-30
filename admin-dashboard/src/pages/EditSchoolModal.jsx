import React, { useState, useEffect } from "react";
import { Modal } from "../components/common/Modal";
import { Button } from "../components/common/Button";
import { TextField } from "../components/common/TextField";
import { School } from "lucide-react";
import { useApi } from "../hooks/useApi";
import { useForm } from "../hooks/useForm";
import { validationSchemas } from "../utils/validation";
import apiService from "../services/api";

const EditSchoolModal = ({ isOpen, onClose, school, onSave }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { execute } = useApi();

  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateForm,
    setFormValues,
  } = useForm(
    {
      school_name: "",
    },
    validationSchemas.school
  );

  useEffect(() => {
    if (school && isOpen) {
      setFormValues({
        school_name: school.school_name || "",
      });
    }
  }, [school, isOpen, setFormValues]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await execute(() => apiService.editSchool(school.school_id, values), {
        showLoading: true,
        showSuccess: true,
        showError: true,
        successMessage: "School updated successfully",
        onSuccess: (response) => {
          onSave({
            ...school,
            ...values,
          });
          onClose();
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!school) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit School" size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* School Name */}
        <TextField
          id="school_name"
          name="school_name"
          type="text"
          label="School Name"
          required
          value={values.school_name}
          onChange={handleChange}
          onBlur={handleBlur}
          icon={School}
          placeholder="Enter school name"
          error={touched.school_name && errors.school_name}
        />

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-4">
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
                Updating...
              </div>
            ) : (
              "Update School"
            )}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export { EditSchoolModal };

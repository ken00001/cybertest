import React from "react";
import { Modal } from "../components/common/Modal";
import { Badge } from "../components/common/Badge";
import { School, MapPin, Calendar, Hash, Users } from "lucide-react";

const SchoolDetailsModal = ({ isOpen, onClose, school }) => {
  if (!school) return null;

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const getStatusBadge = (activeFlag) => {
    return (
      <Badge variant={activeFlag === 1 ? "success" : "secondary"}>
        {activeFlag === 1 ? "Active" : "Inactive"}
      </Badge>
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="School Details" size="lg">
      <div className="space-y-6">
        {/* School Header */}
        <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
          <div className="h-16 w-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
            <School className="h-8 w-8 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900">
              {school.school_name}
            </h3>
            <p className="text-gray-600">School #{school.school_id}</p>
            <div className="mt-2">{getStatusBadge(school.active_flag)}</div>
          </div>
        </div>

        {/* School Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">
              Basic Information
            </h4>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Hash className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">School ID</p>
                  <p className="font-medium text-gray-900">{school.school_id}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <School className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">School Name</p>
                  <p className="font-medium text-gray-900">
                    {school.school_name || "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-medium text-gray-900">
                    {school.address || "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">
              Account Information
            </h4>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="h-4 w-4 flex items-center justify-center">
                  <div
                    className={`h-2 w-2 rounded-full ${
                      school.active_flag === 1 ? "bg-green-500" : "bg-gray-400"
                    }`}
                  ></div>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Account Status</p>
                  <p className="font-medium text-gray-900">
                    {school.active_flag === 1 ? "Active" : "Inactive"}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Created Date</p>
                  <p className="font-medium text-gray-900">
                    {formatDate(school.createtime)}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Users className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">School Type</p>
                  <p className="font-medium text-gray-900">Educational Institution</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        {school.description && (
          <div className="space-y-4">
            <h4 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">
              Description
            </h4>
            <div className="flex items-start space-x-3">
              <School className="h-4 w-4 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-500">About</p>
                <p className="font-medium text-gray-900">{school.description}</p>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-end pt-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

export { SchoolDetailsModal };

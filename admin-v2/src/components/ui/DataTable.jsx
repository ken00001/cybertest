import React, { memo, useState, useMemo } from "react";
import { Button } from "./Button";
import {
  Eye,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  XCircle,
} from "lucide-react";

const DataTable = memo(
  ({
    data = [],
    columns = [],
    loading = false,
    onEdit,
    onDelete,
    onView,
    onToggle,
    className = "",
    pagination = true,
    pageSize = 10,
    showPageSizeOptions = true,
  }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(pageSize);

    // Calculate pagination
    const totalItems = data.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalItems);

    const paginatedData = useMemo(() => {
      if (!pagination) return data;
      return data.slice(startIndex, endIndex);
    }, [data, startIndex, endIndex, pagination]);

    const handlePageChange = (page) => {
      setCurrentPage(Math.max(1, Math.min(page, totalPages)));
    };

    const handlePageSizeChange = (newSize) => {
      setItemsPerPage(newSize);
      setCurrentPage(1); // Reset to first page when changing page size
    };

    const pageSizeOptions = [10, 25, 50, 100];
    if (loading) {
      return (
        <div className="flex items-center justify-center py-8">
          <div className="text-gray-500">Loading...</div>
        </div>
      );
    }

    if (!data || data.length === 0) {
      return (
        <div className="flex items-center justify-center py-8">
          <div className="text-gray-500">No data available</div>
        </div>
      );
    }

    return (
      <div className={className}>
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                {columns.map((column, index) => (
                  <th
                    key={index}
                    className="text-left py-3 px-4 font-medium text-gray-600"
                  >
                    {column.header}
                  </th>
                ))}
                {(onEdit || onDelete || onView) && (
                  <th className="text-left py-3 px-4 font-medium text-gray-600">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((row, rowIndex) => (
                <tr
                  key={row.id || rowIndex}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  {columns.map((column, colIndex) => (
                    <td key={colIndex} className="py-4 px-4">
                      {column.render
                        ? column.render(row[column.key], row, rowIndex)
                        : row[column.key] || "N/A"}
                    </td>
                  ))}
                  {(onEdit || onDelete || onView || onToggle) && (
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        {onView && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onView(row)}
                            title="View"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        )}
                        {onEdit && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEdit(row)}
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        )}
                        {onToggle && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              const isActive = row.status === "active" || row.status === "Active";
                              onToggle(row, isActive ? "inactive" : "active");
                            }}
                            className={
                              (row.status === "active" || row.status === "Active")
                                ? "text-red-600 hover:text-red-700"
                                : "text-green-600 hover:text-green-700"
                            }
                            title={
                              (row.status === "active" || row.status === "Active") ? "Deactivate" : "Activate"
                            }
                          >
                            {(row.status === "active" || row.status === "Active") ? (
                              <XCircle className="h-4 w-4" />
                            ) : (
                              <CheckCircle className="h-4 w-4" />
                            )}
                          </Button>
                        )}
                        {onDelete && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700"
                            onClick={() => onDelete(row)}
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pagination && totalPages > 1 && (
          <div className="mt-4 px-4 py-3 border-t border-gray-200">
            {/* Mobile Layout */}
            <div className="block sm:hidden space-y-3">
              {/* Mobile: Page size selector */}
              {showPageSizeOptions && (
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-sm text-gray-700">Show:</span>
                  <select
                    value={itemsPerPage}
                    onChange={(e) =>
                      handlePageSizeChange(Number(e.target.value))
                    }
                    className="px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    {pageSizeOptions.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                  <span className="text-sm text-gray-700">entries</span>
                </div>
              )}

              {/* Mobile: Pagination info */}
              <div className="text-center">
                <span className="text-sm text-gray-700">
                  {startIndex + 1}-{endIndex} of {totalItems}
                </span>
              </div>

              {/* Mobile: Page navigation */}
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>

                <span className="text-sm text-gray-700 font-medium">
                  {currentPage} / {totalPages}
                </span>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden sm:flex items-center justify-between">
              {/* Desktop: Page size selector */}
              {showPageSizeOptions && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-700">Show:</span>
                  <select
                    value={itemsPerPage}
                    onChange={(e) =>
                      handlePageSizeChange(Number(e.target.value))
                    }
                    className="px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    {pageSizeOptions.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                  <span className="text-sm text-gray-700">entries</span>
                </div>
              )}

              {/* Desktop: Pagination info and navigation */}
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">
                  Showing {startIndex + 1} to {endIndex} of {totalItems} entries
                </span>

                {/* Desktop: Page navigation */}
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>

                  <span className="text-sm text-gray-700">
                    Page {currentPage} of {totalPages}
                  </span>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
);

DataTable.displayName = "DataTable";

export { DataTable };

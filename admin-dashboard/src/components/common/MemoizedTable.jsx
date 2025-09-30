import React, { memo } from "react";

const TableRow = memo(({ user, onDelete, onToggleStatus }) => {
  const statusColors = {
    active: "bg-green-100 text-green-800",
    inactive: "bg-gray-100 text-gray-800",
    suspended: "bg-red-100 text-red-800",
  };

  return (
    <tr className="border-b border-secondary-100 hover:bg-secondary-50">
      <td className="py-4 px-4">
        <div>
          <p className="font-medium text-secondary-900">{user.name || "N/A"}</p>
          <p className="text-sm text-secondary-500">{user.email || "N/A"}</p>
        </div>
      </td>
      <td className="py-4 px-4">
        <div>
          <p className="font-medium text-secondary-900">
            {user.school_name || "N/A"}
          </p>
          <p className="text-sm text-secondary-500">
            {user.degree_name || "N/A"} • {user.class_year || "N/A"}
          </p>
        </div>
      </td>
      <td className="py-4 px-4">
        <span
          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
            statusColors[user.status] || statusColors.inactive
          }`}
        >
          {user.status || "inactive"}
        </span>
      </td>
      <td className="py-4 px-4">
        <span className="font-medium text-secondary-900">
          {user.total_ratings || 0}
        </span>
      </td>
      <td className="py-4 px-4">
        <span className="text-sm text-secondary-500">
          {user.last_active || "N/A"}
        </span>
      </td>
      <td className="py-4 px-4">
        <div className="flex items-center space-x-2">
          <button className="p-1 text-gray-400 hover:text-gray-600">
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
              />
            </svg>
          </button>
          <button
            className="p-1 text-gray-400 hover:text-gray-600"
            onClick={() => onToggleStatus(user.id, user.status)}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
          <button
            className="p-1 text-red-400 hover:text-red-600"
            onClick={() => onDelete(user.id)}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </td>
    </tr>
  );
});

TableRow.displayName = "TableRow";

export const MemoizedTable = memo(({ users, onDelete, onToggleStatus }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-secondary-200">
            <th className="text-left py-3 px-4 font-medium text-secondary-600">
              User
            </th>
            <th className="text-left py-3 px-4 font-medium text-secondary-600">
              School
            </th>
            <th className="text-left py-3 px-4 font-medium text-secondary-600">
              Status
            </th>
            <th className="text-left py-3 px-4 font-medium text-secondary-600">
              Ratings
            </th>
            <th className="text-left py-3 px-4 font-medium text-secondary-600">
              Last Active
            </th>
            <th className="text-left py-3 px-4 font-medium text-secondary-600">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <TableRow
              key={user.id}
              user={user}
              onDelete={onDelete}
              onToggleStatus={onToggleStatus}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
});

MemoizedTable.displayName = "MemoizedTable";

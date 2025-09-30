import React, { useState } from 'react';
import { Search, Filter, MoreHorizontal, Edit, Trash2, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

// Mock data
const users = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@harvard.edu',
    school: 'Harvard University',
    degree: 'Computer Science',
    classYear: '2024',
    joinDate: '2023-01-15',
    status: 'active',
    totalRatings: 25,
    lastActive: '2024-01-15'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@mit.edu',
    school: 'MIT',
    degree: 'Engineering',
    classYear: '2025',
    joinDate: '2023-02-20',
    status: 'active',
    totalRatings: 18,
    lastActive: '2024-01-14'
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.johnson@stanford.edu',
    school: 'Stanford University',
    degree: 'Business',
    classYear: '2023',
    joinDate: '2022-09-10',
    status: 'inactive',
    totalRatings: 42,
    lastActive: '2023-12-20'
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    email: 'sarah.wilson@yale.edu',
    school: 'Yale University',
    degree: 'Medicine',
    classYear: '2026',
    joinDate: '2023-03-05',
    status: 'active',
    totalRatings: 12,
    lastActive: '2024-01-15'
  },
  {
    id: '5',
    name: 'Alex Brown',
    email: 'alex.brown@princeton.edu',
    school: 'Princeton University',
    degree: 'Physics',
    classYear: '2024',
    joinDate: '2022-11-18',
    status: 'suspended',
    totalRatings: 8,
    lastActive: '2024-01-10'
  }
];

const statusColors = {
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-gray-100 text-gray-800',
  suspended: 'bg-red-100 text-red-800'
};

export const Users = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.school.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Users</h1>
          <p className="text-secondary-600 mt-1">Manage and monitor user accounts</p>
        </div>
        <Button>
          Add User
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-secondary-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-secondary-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>User List ({filteredUsers.length} users)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-secondary-200">
                  <th className="text-left py-3 px-4 font-medium text-secondary-600">User</th>
                  <th className="text-left py-3 px-4 font-medium text-secondary-600">School</th>
                  <th className="text-left py-3 px-4 font-medium text-secondary-600">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-secondary-600">Ratings</th>
                  <th className="text-left py-3 px-4 font-medium text-secondary-600">Last Active</th>
                  <th className="text-left py-3 px-4 font-medium text-secondary-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-secondary-100 hover:bg-secondary-50">
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-secondary-900">{user.name}</p>
                        <p className="text-sm text-secondary-500">{user.email}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-secondary-900">{user.school}</p>
                        <p className="text-sm text-secondary-500">{user.degree} • {user.classYear}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${statusColors[user.status]}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium text-secondary-900">{user.totalRatings}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-secondary-500">{user.lastActive}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

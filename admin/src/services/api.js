// API Configuration
const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || "http://localhost:5001",
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
};

// API Endpoints
const ENDPOINTS = {
  // Authentication
  AUTH: {
    SIGNIN: "/admin/signin/",
    PROFILE: "/admin/get_admin_profile",
    EDIT_PROFILE: "/admin/editprofile",
    CHANGE_PASSWORD: "/admin/changepassword",
  },

  // Dashboard
  DASHBOARD: {
    USERS: "/admin/getdashboarddata/user/",
    SCHOOLS: "/admin/getdashboarddata/school/",
    DEGREES: "/admin/getdashboarddata/degree/",
    RANKINGS: "/admin/getdashboarddata/ranking/",
  },

  // Users
  USERS: {
    LIST: "/admin/showuserlist/",
    DETAILS: "/admin/viewgetgankeduser/",
    DELETE: "/admin/deleteUser/",
    ACTIVATE_DEACTIVATE: "/admin/active_deactive",
  },

  // Schools
  SCHOOLS: {
    LIST: "/admin/showschoollist/",
    ADD: "/admin/addnewschool",
    EDIT: "/admin/editschoolname",
    DELETE: "/admin/delete_school",
    ACTIVATE_DEACTIVATE: "/admin/active_deactive_school",
  },

  // Degrees
  DEGREES: {
    LIST: "/admin/showdegreelist",
    ADD: "/admin/addnewdegree",
    EDIT: "/admin/editdegreename",
    DELETE: "/admin/delete_degree",
  },

  // Rankings
  RANKINGS: {
    LIST: "/admin/showrankinglist",
    USER_DATA: "/admin/getrankinguserdata/",
    RANKED_PEOPLE: "/admin/viewrankedpeople/",
    DELETE_USER: "/admin/delete_ranking_user",
  },

  // Content
  CONTENT: {
    GET: "/admin/getcontent",
    UPDATE: "/admin/updatecontent",
  },

  // Search
  SEARCH: {
    DEGREE_SCHOOL: "/admin/getDegreeSchoolSearch",
    SCHOOL_YEAR_DEGREE: "/admin/getschoolyeardegree",
  },
};

// HTTP Methods
const HTTP_METHODS = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  DELETE: "DELETE",
  PATCH: "PATCH",
};

// Response status codes
const STATUS_CODES = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

class ApiService {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.TIMEOUT;
  }

  // Get authentication headers
  getAuthHeaders() {
    const token = localStorage.getItem("admin_token");
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  // Get form data headers (for file uploads)
  getFormDataHeaders() {
    const token = localStorage.getItem("admin_token");
    return {
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  // Generic request method with retry logic
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      method: HTTP_METHODS.GET,
      headers: this.getAuthHeaders(),
      ...options,
    };

    // Remove Content-Type for FormData
    if (options.body instanceof FormData) {
      delete config.headers["Content-Type"];
    }

    let lastError;

    for (let attempt = 1; attempt <= API_CONFIG.RETRY_ATTEMPTS; attempt++) {
      try {
        const response = await fetch(url, config);
        const data = await response.json();

        if (!response.ok) {
          throw new ApiError(
            data.message || `HTTP ${response.status}: ${response.statusText}`,
            response.status,
            data
          );
        }

        return data;
      } catch (error) {
        lastError = error;

        // Don't retry on client errors (4xx)
        if (error.status >= 400 && error.status < 500) {
          throw error;
        }

        // Wait before retry
        if (attempt < API_CONFIG.RETRY_ATTEMPTS) {
          await this.delay(API_CONFIG.RETRY_DELAY * attempt);
        }
      }
    }

    throw lastError;
  }

  // Delay utility
  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // Authentication methods
  async signin(email, password, otp = null) {
    const body = {
      action: "sign-in",
      email,
      password,
      user_type: 0,
    };
    
    // Add OTP if provided (for step 2)
    if (otp) {
      body.otp = otp;
    }
    
    return this.request(ENDPOINTS.AUTH.SIGNIN, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify(body),
    });
  }

  async getProfile(userId) {
    const userIdToUse = userId || localStorage.getItem("userId");
    return this.request(`${ENDPOINTS.AUTH.PROFILE}?user_id=${userIdToUse}`);
  }

  async editProfile(profileData) {
    let formData;
    let headers = {};

    if (profileData instanceof FormData) {
      formData = profileData;
      headers = this.getFormDataHeaders();
    } else {
      Object.entries(profileData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });
      headers = this.getFormDataHeaders();
    }

    return this.request(ENDPOINTS.AUTH.EDIT_PROFILE, {
      method: HTTP_METHODS.POST,
      headers,
      body: formData,
    });
  }

  async changePassword(passwordData) {
    return this.request(ENDPOINTS.AUTH.CHANGE_PASSWORD, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify(passwordData),
    });
  }

  // Dashboard methods
  async getDashboardData() {
    const [users, schools, degrees, rankings] = await Promise.all([
      this.request(ENDPOINTS.DASHBOARD.USERS),
      this.request(ENDPOINTS.DASHBOARD.SCHOOLS),
      this.request(ENDPOINTS.DASHBOARD.DEGREES),
      this.request(ENDPOINTS.DASHBOARD.RANKINGS),
    ]);

    return {
      totalUsers: users.data || 0,
      totalSchools: schools.data || 0,
      totalDegrees: degrees.data || 0,
      totalRankings: rankings.data || 0,
    };
  }

  // Get detailed analytics data
  async getAnalyticsData() {
    try {
      // Get all data in parallel
      const [users, schools, degrees, rankings] = await Promise.all([
        this.request(ENDPOINTS.USERS.LIST),
        this.request(ENDPOINTS.SCHOOLS.LIST),
        this.request(ENDPOINTS.DEGREES.LIST),
        this.request(ENDPOINTS.RANKINGS.LIST),
      ]);

      // Calculate analytics
      const totalUsers = users.data?.length || 0;
      const totalSchools = schools.data?.length || 0;
      const totalDegrees = degrees.data?.length || 0;
      const totalRankings = rankings.data?.length || 0;

      // Calculate average rating
      const ratings = rankings.data || [];
      console.log("Ratings data:", ratings);
      const avgRating =
        ratings.length > 0
          ? ratings.reduce((sum, rating) => {
              const totalSkill =
                (rating.critical_thinking_skill || 0) +
                (rating.leadership_skill || 0) +
                (rating.motivation_skill || 0) +
                (rating.professional_skill || 0) +
                (rating.team_skill || 0) +
                (rating.want_this_student || 0);
              return sum + totalSkill / 6;
            }, 0) / ratings.length
          : 0;

      const recentRatingsData = ratings
        .sort((a, b) => new Date(b.createtime) - new Date(a.createtime))
        .slice(0, 5)
        .map((rating) => {
          return {
            id: rating.ranking_user_id,
            name: `${rating.first_name} ${rating.last_name}`,
            time: this.getTimeAgo(rating.createtime),
            skills: {
              criticalThinking: rating.critical_thinking_skill || 0,
              professional: rating.professional_skill || 0,
              team: rating.team_skill || 0,
              motivation: rating.motivation_skill || 0,
              leadership: rating.leadership_skill || 0,
              companyPerson: rating.company_person || 0
            }
          };
        });

      // Calculate rating distribution
      const ratingDistribution = this.calculateRatingDistribution(ratings);
      console.log("Rating distribution calculated:", ratingDistribution);

      // Get top schools
      const schoolStats = this.calculateSchoolStats(
        ratings,
        schools.data || []
      );

      return {
        totalUsers,
        totalSchools,
        totalDegrees,
        totalRankings,
        avgRating: (() => {
          const rounded = Math.round(avgRating * 100) / 100;
          return rounded % 1 === 0 ? rounded.toString() : rounded.toFixed(2).replace(/\.?0+$/, '');
        })(),
        completionRate:
          totalUsers > 0 ? Math.round((totalRankings / totalUsers) * 100) : 0,
        recentRatings: recentRatingsData,
        ratingDistribution,
        topSchools: schoolStats,
      };
    } catch (error) {
      console.error("Error fetching analytics data:", error);
      return {
        totalUsers: 0,
        totalSchools: 0,
        totalDegrees: 0,
        totalRankings: 0,
        avgRating: "0.0",
        completionRate: 0,
        recentRatings: [],
        ratingDistribution: [],
        topSchools: [],
      };
    }
  }

  // Helper method to calculate time ago
  getTimeAgo(dateString) {
    const now = new Date();
    const date = new Date(dateString);
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));

    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    if (diffInMinutes < 1440)
      return `${Math.floor(diffInMinutes / 60)} hours ago`;
    return `${Math.floor(diffInMinutes / 1440)} days ago`;
  }

  // Helper method to calculate rating distribution
  calculateRatingDistribution(ratings) {
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

    ratings.forEach((rating) => {
      const totalSkill =
        (rating.critical_thinking_skill || 0) +
        (rating.leadership_skill || 0) +
        (rating.motivation_skill || 0) +
        (rating.professional_skill || 0) +
        (rating.team_skill || 0) +
        (rating.want_this_student || 0);
      const avgRating = Math.round(totalSkill / 6);
      if (avgRating >= 1 && avgRating <= 6) {
        distribution[avgRating]++;
      }
    });

    return [
      { name: "6 Stars", value: distribution[6], color: "#5938CC" },
      { name: "5 Stars", value: distribution[5], color: "#10b981" },
      { name: "4 Stars", value: distribution[4], color: "#3b82f6" },
      { name: "3 Stars", value: distribution[3], color: "#f59e0b" },
      { name: "2 Stars", value: distribution[2], color: "#f97316" },
      { name: "1 Star", value: distribution[1], color: "#ef4444" },
    ];
  }

  // Helper method to calculate school stats
  calculateSchoolStats(ratings, schools) {
    const schoolCounts = {};

    ratings.forEach((rating) => {
      const schoolName = rating.school_name;
      if (schoolName) {
        schoolCounts[schoolName] = (schoolCounts[schoolName] || 0) + 1;
      }
    });

    return Object.entries(schoolCounts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }

  // User management methods
  async getUsers() {
    return this.request(ENDPOINTS.USERS.LIST);
  }

  async getUserById(userId) {
    return this.request(`${ENDPOINTS.USERS.DETAILS}${userId}`);
  }

  async deleteUser(userId) {
    return this.request(`${ENDPOINTS.USERS.DELETE}${userId}`, {
      method: HTTP_METHODS.DELETE,
    });
  }

  async activateDeactivateUser(userId, status) {
    return this.request(ENDPOINTS.USERS.ACTIVATE_DEACTIVATE, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify({ user_id: userId, active_flag: status }),
    });
  }

  // School management methods
  async getSchools() {
    return this.request(ENDPOINTS.SCHOOLS.LIST);
  }

  async addSchool(schoolData) {
    return this.request(ENDPOINTS.SCHOOLS.ADD, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify(schoolData),
    });
  }

  async editSchool(schoolId, schoolData) {
    return this.request(ENDPOINTS.SCHOOLS.EDIT, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify({ school_id: schoolId, ...schoolData }),
    });
  }

  async deleteSchool(schoolId) {
    return this.request(ENDPOINTS.SCHOOLS.DELETE, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify({ school_id: schoolId }),
    });
  }

  async activateDeactivateSchool(schoolId, status) {
    return this.request(ENDPOINTS.SCHOOLS.ACTIVATE_DEACTIVATE, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify({ school_id: schoolId, status }),
    });
  }

  // Degree management methods
  async getDegrees() {
    return this.request(ENDPOINTS.DEGREES.LIST);
  }

  async addDegree(degreeData) {
    return this.request(ENDPOINTS.DEGREES.ADD, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify(degreeData),
    });
  }

  async editDegree(degreeId, degreeData) {
    return this.request(ENDPOINTS.DEGREES.EDIT, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify({ degree_id: degreeId, ...degreeData }),
    });
  }

  async deleteDegree(degreeId) {
    return this.request(ENDPOINTS.DEGREES.DELETE, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify({ degree_id: degreeId }),
    });
  }

  // Ranking management methods
  async getRankings() {
    return this.request(ENDPOINTS.RANKINGS.LIST);
  }

  async getRankingUserData(rankingUserId) {
    return this.request(`${ENDPOINTS.RANKINGS.USER_DATA}${rankingUserId}`);
  }

  async getRankedPeople(userId) {
    return this.request(`${ENDPOINTS.RANKINGS.RANKED_PEOPLE}${userId}`);
  }

  async deleteRankingUser(rankingUserId) {
    return this.request(ENDPOINTS.RANKINGS.DELETE_USER, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify({ ranking_user_id: rankingUserId }),
    });
  }

  // Content management methods
  async getContent() {
    return this.request(ENDPOINTS.CONTENT.GET);
  }

  async updateContent(contentData) {
    return this.request(ENDPOINTS.CONTENT.UPDATE, {
      method: HTTP_METHODS.POST,
      body: JSON.stringify(contentData),
    });
  }

  // Search methods
  async getDegreeSchoolSearch(formData) {
    const url = `${this.baseURL}${ENDPOINTS.SEARCH.DEGREE_SCHOOL}`;
    const authHeaders = this.getAuthHeaders();

    const data = {
      school_name: formData.get("school_name") || "",
      degree_name: formData.get("degree_name") || "",
      class_year: formData.get("class_year") || "",
    };

    const config = {
      method: HTTP_METHODS.POST,
      headers: {
        ...authHeaders,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const responseData = await response.json();
      return { success: true, data: responseData };
    } catch (error) {
      console.error("API call error on getDegreeSchoolSearch:", error);
      return { success: false, message: error.message };
    }
  }

  async getSchoolYearDegree() {
    return this.request(ENDPOINTS.SEARCH.SCHOOL_YEAR_DEGREE);
  }
}

// Custom error class
class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

// Create and export singleton instance
const apiService = new ApiService();
export default apiService;
export { ApiError };

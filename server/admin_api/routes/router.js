const express = require("express");

const router = express.Router();

const upload = require("../uplode/multer");

const multer = require("multer");

// Import authentication middleware
const { authenticateAdmin } = require("../middleware/auth");

// const upload = multer();

const {
  uploadMiddleware,

  signin,

  forgotPasswordController,

  getProfile,

  editProfile,

  changePassword,

  showUserList,

  ViewGetRankedUser,

  deleteUser,

  showSchoolList,

  addNewSchool,

  deleteSchool,

  editSchoolName,

  addNewDegree,

  getRankingUserData,

  showDegreeList,

  editDegreeName,

  showRankingList,

  getContent,

  updateContent,

  deleteDegree,

  deleteRankingUser,

  activateDactivate,

  getOnlyEmail,

  ViewRankedPeople,

  getTotalUser,

  getTotalSchool,

  getTotalDegree,

  getTotalRanking,

  resetPasswordController,

  getSchoolYearDegree,

  getdegreeSchoolSearch,
} = require("../controllers/user_controller");

router.post(
  "/admin/getdegreeSchoolSearch",
  upload.none(),
  getdegreeSchoolSearch
);

router.post("/admin/signin/", signin);

router.post("/admin/getonlyemail/", getOnlyEmail);

router.post("/admin/forgot_password", forgotPasswordController);

// Protected admin routes - require authentication
router.get("/admin/get_admin_profile", authenticateAdmin, getProfile);

router.get(
  "/admin/getrankinguserdata/:ranking_user_id",
  authenticateAdmin,
  getRankingUserData
);

router.post(
  "/admin/editprofile",
  authenticateAdmin,
  uploadMiddleware.single("image"),
  editProfile
);

router.post(
  "/admin/changepassword",
  authenticateAdmin,
  upload.none(),
  changePassword
);

router.get("/admin/showuserlist/", authenticateAdmin, showUserList);

router.get(
  "/admin/viewgetgankeduser/:user_id",
  authenticateAdmin,
  ViewGetRankedUser
);

router.delete("/admin/deleteUser/:user_id", authenticateAdmin, deleteUser);

router.get("/admin/showschoollist/", authenticateAdmin, showSchoolList);

router.post("/admin/addnewschool/", authenticateAdmin, addNewSchool);

router.post("/admin/editschoolname/", authenticateAdmin, editSchoolName);

router.post("/admin/addnewdegree/", authenticateAdmin, addNewDegree);

router.delete(
  "/admin/deleteSchool/:school_id",
  authenticateAdmin,
  deleteSchool
);

router.get("/admin/showdegreelist/", authenticateAdmin, showDegreeList);

router.post("/admin/editdegreename/", authenticateAdmin, editDegreeName);

router.get("/admin/showrankinglist/", authenticateAdmin, showRankingList);

router.get("/admin/getcontent", authenticateAdmin, getContent);

router.post(
  "/admin/updatecontent",
  authenticateAdmin,
  upload.none(),
  updateContent
);

router.post(
  "/admin/delete_degree",
  authenticateAdmin,
  upload.none(),
  deleteDegree
);

router.post(
  "/admin/delete_school",
  authenticateAdmin,
  upload.none(),
  deleteSchool
);

router.post(
  "/admin/delete_ranking_user",
  authenticateAdmin,
  upload.none(),
  deleteRankingUser
);

router.post("/admin/delete_user", authenticateAdmin, upload.none(), deleteUser);

router.post(
  "/admin/active_deactive",
  authenticateAdmin,
  upload.none(),
  activateDactivate
);

router.get(
  "/admin/viewrankedpeople/:user_id",
  authenticateAdmin,
  ViewRankedPeople
);

router.get("/admin/getdashboarddata/user/", authenticateAdmin, getTotalUser);

router.get(
  "/admin/getdashboarddata/school/",
  authenticateAdmin,
  getTotalSchool
);

router.get(
  "/admin/getdashboarddata/school/",
  authenticateAdmin,
  getTotalSchool
);

router.get(
  "/admin/getdashboarddata/degree/",
  authenticateAdmin,
  getTotalDegree
);

router.get(
  "/admin/getdashboarddata/ranking/",
  authenticateAdmin,
  getTotalRanking
);

router.get(
  "/admin/getschoolyeardegree",
  authenticateAdmin,
  getSchoolYearDegree
);

router.post(
  "/admin/reset_password",

  upload.none(),

  resetPasswordController
);

module.exports = router;

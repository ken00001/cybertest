const express = require('express');

const router = express.Router();

const upload = require("../uplode/multer");

const multer = require('multer');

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



} = require('../controllers/user_controller');


router.post("/admin/getdegreeSchoolSearch",upload.none(), getdegreeSchoolSearch);


router.post("/admin/signin/", signin);



router.post("/admin/getonlyemail/", getOnlyEmail);



router.post("/admin/forgot_password", forgotPasswordController);



router.get("/admin/get_admin_profile", getProfile);



router.get("/admin/getrankinguserdata/:ranking_user_id", getRankingUserData);



router.post("/admin/editprofile", uploadMiddleware.single("image"), editProfile);



router.post("/admin/changepassword", upload.none(), changePassword);



router.get("/admin/showuserlist/", showUserList)



router.get("/admin/viewgetgankeduser/:user_id", ViewGetRankedUser)



router.delete('/admin/deleteUser/:user_id', deleteUser);



router.get("/admin/showschoollist/", showSchoolList)



router.post("/admin/addnewschool/", addNewSchool)



router.post("/admin/editschoolname/", editSchoolName)



router.post("/admin/addnewdegree/", addNewDegree)



router.delete('/admin/deleteSchool/:school_id', deleteSchool);



router.get("/admin/showdegreelist/", showDegreeList)



router.post("/admin/editdegreename/", editDegreeName)



router.get("/admin/showrankinglist/", showRankingList)



router.get("/admin/getcontent", getContent);



router.post("/admin/updatecontent", upload.none(), updateContent);



router.post("/admin/delete_degree", upload.none(), deleteDegree);



router.post("/admin/delete_school", upload.none(), deleteSchool);



router.post("/admin/delete_ranking_user", upload.none(), deleteRankingUser);



router.post("/admin/delete_user", upload.none(), deleteUser);



router.post("/admin/active_deactive", upload.none(), activateDactivate);



router.get("/admin/viewrankedpeople/:user_id", ViewRankedPeople);



router.get("/admin/getdashboarddata/user/", getTotalUser);



router.get("/admin/getdashboarddata/school/", getTotalSchool);



router.get("/admin/getdashboarddata/school/", getTotalSchool);



router.get("/admin/getdashboarddata/degree/", getTotalDegree);



router.get("/admin/getdashboarddata/ranking/", getTotalRanking);


router.get("/admin/getschoolyeardegree", getSchoolYearDegree);




router.post(

  "/admin/reset_password",

  upload.none(),

  resetPasswordController

);







module.exports = router;
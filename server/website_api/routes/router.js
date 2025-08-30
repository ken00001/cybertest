const express = require('express');
const router = express.Router();

const { 
    getSchoolList,
    getDegreeList,
    getPrivacy,
    getPeople,
    getRankingDetails,
    updateRanking,
    ranknow,
    school,
    login,
    sendOtp,
    getRankfinalDetails,
    getPreviouslyRatedStudents,
    // signup,


    // Admi API 
    showUserList,
    showSchoolList,
    addNewSchool,

 } = require('../controllers/user_controller');


router.get("/ranknow/api/getschoollist/", getSchoolList);

router.get("/ranknow/api/getdegreelist/", getDegreeList);

router.get("/ranknow/api/getprivacy/", getPrivacy);

router.get("/ranknow/api/getpeople/", getPeople);

router.post("/ranknow/api/login/", login);

router.post("/ranknow/api/ranknow/", ranknow);

router.get("/ranknow/api/details/:ranking_user_id", getRankingDetails);

router.put("/ranknow/api/update/:ranking_user_id", updateRanking);

router.post("/ranknow/api/sendotp/", sendOtp);

router.post("/ranknow/api/school/", school);

router.post("/ranknow/api/getRankfinalDetails/", getRankfinalDetails);

router.get("/ranknow/api/getpreviouslyratedstudents/", getPreviouslyRatedStudents);

// *****************************************Frontend API'S End Now*********************************************************************************

router.get("/admin/showuserlist/", showUserList )

router.get("/admin/showschoollist/", showSchoolList )

router.post("/admin/addnewschool/", addNewSchool )



module.exports = router;




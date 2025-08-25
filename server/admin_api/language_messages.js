// language_messages.js




const messages = {
    loginSuccessfully: ["Login successfully"],
    allFieldsRequired: ['All fields are required'],
    msg_empty_param: ['Please send data'],
    msg_empty_otp: ['Please send OTP'],
    internalServerError: ['Internal Server Error'],
    invalidCredentials: ['Invalid email or password'],
    msgDataFound: ['Data Found'],

    msgAllFieldReqired: ["All field are required!"],

    msgDataNotFound: ['Data not Found'],
    msgEmailPasswordNotExist: ["Email address or password are not correct,please try again"],
    msgUserNotFound: ['User not Found'],
    accountdeactivated: ['Your account has been deactivated by admin'],
    notificationStatusYes: ['yes'],
    notificationStatusNo: ['no'],
    errorFetchingUserDetails: ['Error fetching user details:'],
    errorFetchingNotificationStatus: ['Error fetching notification status'],
    errorInsertingNotification: ['Error inserting notification:'],
    deleteAccountUn: ['Account deleted unsuccessfully'],
    postUpdateUnsuccessfully: ['Post updated unsuccessfully'],
    postUpdateSuccessfully: ['Post updated successfully'],
    postDeleteSuccessfully: ['Post deleted successfully'],
    postDeleteUnsuccessfully: ['Post deleted unsuccessfully'],
    reportsuccessfully: ["Report submitted successfully"],
    reportunsuccessfully: ["Report unsuccessfully"],
    signupSuccessfully: ["Signup successfully"],
    otpsend: ["Otp sent successfully"],
    emailAlreadyExists: ["Email address already being in use"],
    FailedtosendOTP: ["Failed to send OTP"],
    otpResendSuccess: ["Otp resent successfully"],
    wrongotp: ["Wrong/Invalid otp"],
    otpverifysuccess: ["Otp verified successfully"],
    createProfileSuccess: ["Profile created successfully"],
    profileUpdateSuccessfully: ["Profile updated successfully"],
    userimagenotexist: ["User image does not exist"],
    mobileandPasswordNotCorrect: ["Mobile number and password do not match"],
    emailandPasswordNotCorrect: ["Email and password do not match"],
    forgotNewpasswordUpdate: ["Password updated successfully"],
    newOldPassword: ["Current password not corrected"],
    contactUsMsg: ["Thank you for contacting us. We will get back to you soon"],
    announcementNotFound: ["Announcement not Found"],
    imageAddedSuccess: ["Image added successfully"],
    notificationNotFound: ["Notification not found"],
    notificationDelete: ["Notification deleted successfully"],
    subscriptionsuccessfully: ["Subscription purchased successfully"],
    cancleSubscription: ["Subscription canceled successfully"],
    notcanclesabscription: ["Subscription cancellation unsuccessfully"],
    accountUpdateUnsuccess: ["Account updated unsuccessfully"],
    accountAddedUnsuccess: ["Account addition unsuccessfully"],
    accountAddedSuccess: ["Account added successfully"],
    accountUpdateSuccess: ["Account updated successfully"],
    getBankUnsuccess: ["Fetching account details unsuccessfully"],
    fileUploadSuccess: ["File uploaded successfully"],
    invitation_otpWorng: ["Invitation OTP incorrect"],
    otpsendUnSuccess : ["Otp send unsuccessfully"],
    deleteAccount : ["Account deleted successfully"],
    emailNotFound : ["Email address is not registered with us"],
    playlistcreatesuccessfully : ["Playl created successfully"],
    seasoncreatesuccessfully : ["Season created successfully"],
    socialidaddsuccessfully : ["Social media added successfully"],
    viewCountSuccessfully : ["view Count successfully"],
    postarchievesuccessfully : ["Post archieved successfully"],
    postunarchievesuccessfully : ["post unarchieved successfully"],
    announcementarchievesuccessfully : ["announcement archieved successfully"],
    announcementunarchievesuccessfully : ["announcement unarchieved successfully"],
    videoSaveUnsuccessfully : ["Video unSaved successfully"],
    videoSaveSuccessfully : ["Video Saved Successfully"],
    notificationonSuccessfully : ["Notification on successfully"],
    postLikeSuccessfully : ["post liked successfully"],
    postUnlikeSuccessfully :["Post Unliked sistuccessfully"],
    commentnotfound : ["Comment not found"],
    commentLikeSuccessfully : ["Comment liked successfully"],
    commentLikeUnsuccessfully : ["Comment unliked successfully"],
    unfollowSuccessfully : ["UnFollow successfully"],
  
    announcementdeletesuccessfully : ["Announcement deleted successfully"],
    addVideoSuccessfully : ["Video Add Successfully"],
    alreadyAddedVideo : ["Video Already Added"],
    followFirst : ["Follow First "],
    commentUnlikeSuccessfully :  ['Comment unliked successfully'],
    commentLikesuccessfully : ["Comment liked successfully"],
    subscriptionCancleSuccessfully : ["Subscription cancled successfully"],
    titleotp : "otp sent",
    APP_NAME_WEBSERVISE : ["Ranking EyeRL App"],
    APP_LOGO_WEBSERVISE : ["https://youngdecade.org//2024/ranking_eyerl/website/static/media/EyeRL.f49845d4ee3e3e633a5d.png"],
    otpVerifyMessage : ["OTP Verification Code"],
    cinemaOtp : ["Your Rnaking app otp is : "],
    SchoolDeletedSuccessfully : ["School deleted successfully."],
    UserDeletedSuccessfully : ["User deleted successfully."],
    
};

module.exports = messages;







const msgAction = ["Invalid action!"];

const msgInvalidToken = ["Invalid token!"];

const msgExpiredToken = ["Session has been expired!"];

const msgValidToken = ["Valid token"];

const msgServerError = ["Internal Server error!"];

const msgDataFound = ["Data found!"];

const msgDataNotFound = ["Data not Found!"];

const msgAllFieldReqired = ["All field are required!"];

const msgSubscriptionAddedSuccess = ["Subscription added successfully"];

const msgSubscriptionNotAddedSuccess = [
  "Subscription not added,please try again",
];

const msgEmailNotExist = ["Entered email address is not registered with us"];

const msgEmailPasswordNotExist = [
  "Email address or password are not correct,please try again",
];

const msgLoginSuccess = ["Login Successfully."];

const msgUserNotExist = ["User not found!."];

const msgPasswordResetLinkSendError = [
  "Password reset link has been not sent Successfully.",
];
const PasswrodNotCorrect = ["Password is not correct"];
const EmailNotCorrect = ["Email is not correct"];

const msgPasswordResetLinkSendSuccess = [
  "Password reset link has been sent Successfully.",
];

const msgProfileUpdateError = ["Profile not updated Successfully."];

const msgProfileUpdateSuccess = ["Profile updated Successfully."];

const msgOldPasswordWrong = ["Old password is not correct."];

const msgPasswordUpdateSuccess = ["Password updated successfully."];

const msgPasswordUpdateError = ["Password does not updated successfully."];

const msgApproveStatusUpdateError = [
  "Your account has been not approved successfully.",
];

const msgApproveStatusUpdateSuccess = [
  "Your account has been approved successfully.",
];

const msgActiveDeactivateStatusUpdateError = [
  "Your account has been not active/deactive successfully.",
];

const errorResetPassword = ["Reset password link is invalid or expired", ""];
const ResetPasswordSuccessfully = ["Password reset successfully", ""];

//User has been deactivated / activated successfully.

const msgDeactiveStatusUpdateSuccess = [
  "User has been deactivated successfully.",
];

const msgActiveStatusUpdateSuccess = ["User has been activated successfully."];

const msgTestStatusNoUpdateSuccess = ["Test status make no successfully."];

const msgTestStatusYesUpdateSuccess = ["Test status make yes successfully."];

const msgTestStatusUpdateError = [
  "Test status make yes/no error successfully.",
];

const msgDeleteStatusNoUpdateSuccess = ["User deleted successfully."];

const msgDeleteStatusYesUpdateSuccess = ["User regenerated successfully."];

const msgDeleteStatusUpdateError = ["User not deleted successfully."];

const msgUserActivatederror = [
  "User active unsuccessfully, please try again",
  "",
];
const msgUserDeactivatederror = [
  "User deactive unsuccessfully, please try again",
  "",
];

const msgContentUpdateSuccess = ["Content updated successfully."];

const msgContentUpdateError = ["Content not updated successfully."];

const msgFaqAddError = ["Help and Support not added successfully."];

const msgFaqAddSuccess = ["Help and Support added successfully."];

const msgFaqUpdateError = ["Help and Support not updated successfully."];

const msgFaqUpdateSuccess = ["Help and Support updated successfully."];

const msgFaqDeleteError = ["Help and Support not deleted successfully."];

const msgFaqDeleteSuccess = ["Help and Support deleted successfully."];

const msgFaqNotExist = ["Help and Support not found!."];

const msgContactusNotExist = ["Contactus not found!."];

const msgContactusDeleteError = ["Contactus not deleted successfully."];

const msgContactusDeleteSuccess = ["Contactus deleted successfully."];

const msgContactusUpdateError = ["Contactus not updated successfully."];

const msgContactusUpdateSuccess = ["Contactus updated successfully."];

const msgNotificationSendSuccess = ["Broadcast message sent successfully."];

// mail function

const mailSubjectForgotPassword = ["Forgot Password"];
const mailHeadingForgotPassword = ["Forgot Your Password"];
const mailHeaderGreetingForgotPassword = ["Hello"];
const mailContentForgotPassword = [
  "Recently a request was submitted to reset a password for your account. If this was a mistake, just ignore this email and nothing will happen.<br/>To reset your password, visit the following link:",
];
const mailResetButtonForgotPassword = ["Reset Password"];
const mailFooterGreeting = ["Regards"];
const mailFooterDescription = [
  "ALL right reserved. Disclaimers can be made up out of statements covering different legal aspects. Below are some sample disclaimer statements that can be used for each aspect independently.",
];

const msgGuestSendMailError = [
  "Mail sent unsuccessfully, please try again",
  "",
];
const msgGuestSendMailSuccess = ["Mail sent successfully", ""];
//error
const internalServerError = ["Internal Server Error"];
const msgDeleteVehicleNoUpdateSuccess = ["Vehicle deleted successfully."];
const msgDeleteVehicleUpdateError = ["Vehicle not deleted successfully."];
const msgUserNotFound = ["User not Found"];
const msgBannerNotFound = ["Banner not Found"];
const msgFAQNotFound = ["FAQs not Found"];
const msgQuestionNotFound = ["Question not Found"];
const msgCategoryNotFound = ["Category not Found"];
const accountdeactivated = ["Your account has been deactive by admin"];

const contactUsDeleteSuccessfully = ["Contact Us deleted successfully", ""];
const errorDeleteContactUs = [
  "Contact Us deleted unsuccessfully, please try again",
  "",
];

const subscriptionDeleteSuccessfully = [
  "Supscription deleted successfully",
  "",
];
const errorDeletesubscription = [
  "Supscription deleted unsuccessfully, please try again",
  "",
];

const msgSubscriptionUpdatedSuccess = ["Subscription updated successfully"];

const msgSubscriptionNotUpdatedSuccess = [
  "Subscription not updated,please try again",
];
const bannerDeleteSuccessfully = ["Banner deleted successfully", ""];
const CategoryDeleteSuccessfully = ["Category deleted successfully", ""];
const msgBannerAlreadyExist = ["Blog title Already Exist"];
const msgQuestonAlreadyExist = ["Question name Already Exist"];
const msgCategoryAlreadyExist = ["Category name Already Exist"];
const msgQuestionAdded = ["Question Added successfully"];
const msgQuestonNotAdded = [
  "Question not Added successfully,please try again",
];
const msgCategoryAdded = ["Category Added successfully"];
const msgCategoryNotAdded = [
  "Category not Added successfully,please try again",
];
const msgBrandAdded = ["Brand Added successfully"];

const msgBrandNotAdded = ["Brand not Added successfully,please try again"];

const msgFAQAdded = ["FAQ's Added successfully"];

const msgFAQNotAdded = ["FAQ's not Added successfully,please try again"];

const msgBannerUpdatedSuccess = ["Blog updated successfully"];

const msgBannerNotUpdatedSuccess = ["Blog not updated,please try again"];

const msgCategoryUpdatedSuccess = ["Category updated successfully"];

const msgCategoryNotUpdatedSuccess = ["Category not updated,please try again"];

const errorDeletebanner = [
  "Banner deleted unsuccessfully, please try again",
  "",
];
const errorDeleteCategory = [
  "Category deleted unsuccessfully, please try again",
  "",
];
const errorDeletemodel = ["Model deleted unsuccessfully, please try again", ""];
const ModelDeleteSuccessfully = ["Model deleted successfully", ""];
const msgModelAlreadyExist = ["Model Name Already Exist"];
const msgModelAdded = ["Model Added successfully"];

const msgFaqUpdatedSuccess = ["Faq`s updated successfully"];

const msgFaqNotUpdatedSuccess = ["Faq`s not updated,please try again"];

const msgModelNotAdded = ["Model not Added successfully,please try again"];
const msgModelUpdatedSuccess = ["Model updated successfully"];

const msgModelNotUpdatedSuccess = ["Model not updated,please try again"];
const msgTripdelete = ["Trip deleted successfully"];
const msgTripNotdelete = ["Trip not deleted successfully,please try again"];

const msgFAQdelete = ["FAQ`s deleted successfully"];
const msgFAQNotdelete = ["FAQ`s not deleted successfully,please try again"];



module.exports = {
 
  msgFAQNotdelete,
  msgFAQdelete,
  msgFaqNotUpdatedSuccess,
  msgFaqUpdatedSuccess,
  msgFAQNotAdded,
  msgFAQAdded,
  msgTripNotdelete,
  msgTripdelete,
  msgModelNotUpdatedSuccess,
  msgModelUpdatedSuccess,
  msgModelNotAdded,
  msgModelAdded,
  msgModelAlreadyExist,
  ModelDeleteSuccessfully,
  errorDeletemodel,
  bannerDeleteSuccessfully,
  errorDeletebanner,
  msgBannerNotFound,

  msgBrandNotAdded,

  msgBrandAdded,

  msgAction,

  msgServerError,

  msgDataFound,

  msgDataNotFound,

  msgAllFieldReqired,

  msgEmailNotExist,

  msgEmailPasswordNotExist,

  msgLoginSuccess,

  msgInvalidToken,

  msgExpiredToken,

  msgValidToken,

  msgUserNotExist,

  msgPasswordResetLinkSendError,

  msgPasswordResetLinkSendSuccess,

  msgProfileUpdateError,
  msgFAQNotFound,
  msgProfileUpdateSuccess,
  PasswrodNotCorrect,
  EmailNotCorrect,

  msgOldPasswordWrong,

  msgPasswordUpdateSuccess,

  msgPasswordUpdateError,

  msgActiveStatusUpdateSuccess,

  msgDeactiveStatusUpdateSuccess,

  msgActiveDeactivateStatusUpdateError,

  msgApproveStatusUpdateSuccess,

  msgApproveStatusUpdateError,

  msgContentUpdateError,

  msgContentUpdateSuccess,

  msgNotificationSendSuccess,

  msgFaqAddError,

  msgFaqAddSuccess,

  msgFaqUpdateSuccess,

  msgFaqUpdateError,

  msgFaqDeleteError,

  msgFaqDeleteSuccess,

  msgFaqNotExist,
  msgBannerAlreadyExist,
  msgContactusDeleteSuccess,

  msgContactusDeleteError,

  msgContactusNotExist,

  msgContactusUpdateSuccess,

  msgContactusUpdateError,

  msgTestStatusUpdateError,

  msgTestStatusYesUpdateSuccess,

  msgTestStatusNoUpdateSuccess,

  msgDeleteStatusUpdateError,

  msgDeleteStatusNoUpdateSuccess,

  msgDeleteStatusYesUpdateSuccess,
  msgCategoryNotUpdatedSuccess,
  msgCategoryUpdatedSuccess,
  mailSubjectForgotPassword,
  mailHeadingForgotPassword,
  mailHeaderGreetingForgotPassword,
  mailContentForgotPassword,
  mailResetButtonForgotPassword,
  mailFooterGreeting,
  mailFooterDescription,
  internalServerError,
  msgUserNotFound,
  accountdeactivated,
  msgUserDeactivatederror,
  msgUserActivatederror,
  msgDeleteVehicleUpdateError,
  msgDeleteVehicleNoUpdateSuccess,
  msgGuestSendMailSuccess,
  msgGuestSendMailError,
  errorDeleteContactUs,
  contactUsDeleteSuccessfully,
  msgCategoryNotFound,
  msgQuestionNotFound,
  msgSubscriptionNotAddedSuccess,
  msgSubscriptionAddedSuccess,
  msgSubscriptionNotUpdatedSuccess,
  msgSubscriptionUpdatedSuccess,
  subscriptionDeleteSuccessfully,
  errorDeletesubscription,
  msgBannerUpdatedSuccess,
  msgBannerNotUpdatedSuccess,
  ResetPasswordSuccessfully,
  errorResetPassword,
  errorDeleteCategory,
  CategoryDeleteSuccessfully,
  msgCategoryAlreadyExist,
  msgCategoryAdded,
  msgCategoryNotAdded,
  msgQuestonAlreadyExist,
  msgQuestionAdded,
  msgQuestonNotAdded
};


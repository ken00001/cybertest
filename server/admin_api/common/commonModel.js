
require('dotenv').config();
const moment = require('moment');
const crypto = require('crypto');
const con = require('../db');



// console.log(process.env.PORT);


module.exports = {



    //========================================== get user details function start =========================================

    async getUserDetails(user_id) {

        console.log('user_id',user_id);

        return new Promise((resolve, reject) => {



            con.query('SELECT  `user_id`, `login_type`, `login_type_first`, `user_type`, `email`, `password`, `username`, `f_name`, `l_name`, `name`, `dob`, `age`, `phone_code`, `mobile`, `otp`, `otp_verify`, `image`, `gender`, `address`, `latitude`, `longitude`, `zipcode`, `bio`,  `active_flag`, `approve_flag`, `profile_complete`, `language_id`, `facebook_id`, `google_id`, `twitter_id`, `instagram_id`, `apple_id`, `notification_status`, `delete_flag`, `delete_reason`, `createtime`, `updatetime`, `mysqltime`, `signup_step`, `avatar_id`, `currect_location_permanent`, `about` FROM user_master WHERE  user_id = ?', [user_id], function (err, result, fields) {

                if (err) {

                    console.log('data base error in user details get ', err)

                    reject(err);

                }
               
                if (!result || result.length === 0) {

                    resolve("NA");

                } else {


                    const {
                        user_id, login_type, login_type_first, user_type, email, password, username, f_name, l_name, name, dob, age, phone_code, mobile, otp, otp_verify, image, gender, address, latitude, longitude, zipcode, bio,  active_flag, approve_flag, profile_complete, language_id, facebook_id, google_id, twitter_id, instagram_id, apple_id, notification_status, delete_flag, delete_reason, createtime, updatetime, mysqltime, signup_step, avatar_id, currect_location_permanent, about
                    } = result[0];

                    

                    const socialTypeArr = ['app', 'google', 'apple', 'facebook', 'twitter', 'instagram'];

                    const loginType = socialTypeArr[login_type];

                    const loginTypeFirst = socialTypeArr[login_type_first];



                    // Check and assign default values for social IDs

                    const defaultSocialId = (id) => id ? id : "NA";

                    const facebookId = defaultSocialId(facebook_id);

                    const googleId = defaultSocialId(google_id);

                    const twitterId = defaultSocialId(twitter_id);

                    const instagramId = defaultSocialId(instagram_id);

                    const appleId = defaultSocialId(apple_id);

                 

                    // Handle null values for device ID and image

                    // const deviceId = device_id || "NA";

                    const userImage = image || "NA";



                    // Handle null values for date of birth and calculate age

                    let userDob = "NA";

                    let userAge = 0;

                    if (dob && dob !== '0000-00-00') {

                        userDob = moment(dob).format('DD-MM-YYYY');

                        userAge = moment().diff(moment(dob, 'DD-MM-YYYY'), 'years');

                    }


                    
                    // Format date of birth for display

                    const dobShow = moment(userDob, 'DD-MM-YYYY').format('YYYY-MM-DD');

                    
                    const userArr = {

                        user_id: user_id,

                        user_type: user_type,

                        login_type: loginType,

                        login_type_first: loginTypeFirst,

                        name: name,

                        f_name: f_name,

                        l_name: l_name,

                        mobile: mobile,

                        phone_code: phone_code,

                        email: email,

                        password: password,

                        username: username,

                        age: age,

                        avatar_id: avatar_id,

                        currect_location_permanent: currect_location_permanent,

                        about: about,

                        otp: otp,

                        otp_verify: otp_verify,

                        image: userImage,

                        profile_complete: profile_complete,

                        active_flag: active_flag,

                        approve_flag: approve_flag,

                        notification_status: notification_status,

                        delete_flag: delete_flag,

                        latitude: latitude,

                        longitude: longitude,

                        address: address,

                        facebook_id: facebookId,

                        google_id: googleId,

                        twitter_id: twitterId,

                        instagram_id: instagramId,

                        apple_id: appleId,

                        delete_reason: delete_reason,

                        createtime: createtime,

                        updatetime: updatetime,

                        signup_step: signup_step,

                        gender: gender,

                        zipcode: zipcode,

                        about_me: about,

                        bio: bio,

                        language_id: language_id,

                        dob_show: dobShow,

                        status: false,

                    };

                     

                    resolve(userArr);

                }

            });

        });



    },

    //========================================== get user details function end =========================================

    async checkAccountActivateDeactivate(user_id) {

        return new Promise((resolve, reject) => {

            mysqlcon.query('SELECT active_flag FROM user_master WHERE user_id = ?',

                [user_id], (error, rows) => {

                    if (error) {

                        console.log('database active check error', error)

                        resolve('NA');

                    } else {

                        if (rows.length > 0) {

                            const { active_flag } = rows[0];

                            resolve(active_flag === '1' ? '1' : '0');

                        } else {

                            resolve('0');

                        }

                    }

                });

        });



    },



    async getAdminDetail() {

        return new Promise((resolve, reject) => {

            mysqlcon.query('SELECT user_id, email, name, image,mobile FROM user_master WHERE delete_flag = 0 AND user_type = 0 and profile_complete=1', (error, rows) => {

                if (error) {

                    console.log('database admin check error', error)

                    resolve('NA');

                } else {

                    if (result.length > 0) {

                        const { user_id, email, name, image, mobile } = result[0];

                        const addmin_arr = { admin_id: user_id, admin_email: email, admin_name: name, admin_image: image, admin_mobile: mobile };

                        resolve(addmin_arr);

                    } else {

                        resolve('NA');

                    }

                }

            });

        });



    },



    async md5(password) {

        const hash = crypto.createHash('md5');

        hash.update(password);

        return hash.digest('hex');

    },

    async dateFormate(date) {

        return moment(date).format('DD MMMM YYYY, HH:mm')


    },

    // async getAllUsers() {

    //     return new Promise((resolve, reject) => {

    //         mysqlcon.query('SELECT * FROM user_master', (error, rows) => {

    //             if (error) {

    //                 reject(error); // Reject the promise with the error

    //             } else {

    //                 resolve(rows); // Resolve the promise with the rows

    //             }

    //         });

    //     });



    // },



    //================ check User function start ============================



    async checkUserOldPassword(oldpassword, user_id) {

        return new Promise((resolve, reject) => {



            mysqlcon.query('SELECT user_id FROM user_master where delete_flag= 0 and user_type=0 and profile_complete=1 and BINARY password = ? and user_id = ?', [oldpassword, user_id], (error, rows) => {

                if (error) {

                    console.log('database user check old pass error ')

                    reject(error);       // Reject the promise with the error

                } else {

                    if (rows.length > 0) {

                        // Email exists, resolve with user_id

                        resolve(1); // Resolve with user_id

                    } else {

                        // Email does not exist, resolve with 0

                        resolve(0);       // Resolve with 0

                    }

                }

            });

        });



    },

    //===================dashboard ================================================

  

    async getAllUserCount() {

        return new Promise((resolve, reject) => {

            con.query('SELECT user_id FROM user_master WHERE delete_flag = 0 and user_type =1 ', (error, rows) => {

                if (error) {

                    console.log('database getAllUserCount check error', error)

                    resolve('NA');

                } else {

                    if (rows.length > 0) {

                        resolve(rows.length);

                    } else {

                        resolve('0');

                    }

                }

            });

        });



    },

    //get all count vehicle
    async getAllVehicleCount() {

        return new Promise((resolve, reject) => {

            con.query('SELECT user_vehicle_id FROM user_vehicle_master WHERE delete_flag = 0', (error, rows) => {

                if (error) {

                    console.log('database vehicle_id check error', error)

                    resolve('NA');

                } else {

                    if (rows.length > 0) {

                        resolve(rows.length);

                    } else {

                        resolve('0');

                    }

                }

            });

        });



    },

     // getAllContactUsCount
     async getAllContactUsCount() {

         return new Promise((resolve, reject) => {
            

            con.query('SELECT contact_id FROM contact_us_master WHERE delete_flag = 0', (error, rows) => {

                if (error) {

                    console.log('database contact_id check error', error)

                    resolve('NA');

                } else {

                    if (rows.length > 0) {

                        resolve(rows.length);

                    } else {

                        resolve('0');

                    }

                }

            });

        });



    },
     
     
      // getAllSubscriptionCount
      async getAllSubscriptionCount() {

        return new Promise((resolve, reject) => {
           

           con.query('SELECT user_subscription_id FROM user_subscription_master WHERE delete_flag = 0', (error, rows) => {

               if (error) {

                   console.log('database contact_id check error', error)

                   resolve('NA');

               } else {

                   if (rows.length > 0) {

                       resolve(rows.length);

                   } else {

                       resolve('0');

                   }

               }

           });

       });



   },
     
    async getAllBookingCount() {

        return new Promise((resolve, reject) => {

            mysqlcon.query('SELECT booking_id FROM booking_master WHERE delete_flag = 0', (error, rows) => {

                if (error) {

                    console.log('database booking_id check error', error)

                    resolve('NA');

                } else {

                    if (rows.length > 0) {

                        resolve(rows.length);

                    } else {

                        resolve('0');

                    }

                }

            });

        });



    },

    //===================content_arr ================================================

    async getAllContent() {

        return new Promise((resolve, reject) => {

            mysqlcon.query('SELECT `content_id`, `content_type`, `content_1`, `content_2`, `delete_flag` FROM `content_master` WHERE delete_flag = 0 ', (error, rows) => {

                if (error) {

                    console.log('database content_type get all error ')

                    reject(error); // Reject the promise with the error

                } else {

                    let content_arr = '';

                    if (rows.length > 0) {



                        content_arr = rows;

                    } else {

                        content_arr = [];

                    }

                    resolve(content_arr); // Resolve the promise with the rows

                }

            });

        });



    },



    //=======================================================update content 

    async updateContent(language_id, content_id, content) {

        return new Promise((resolve, reject) => {

            const updatetime = moment().format('YYYY-MM-DD HH:mm:ss');

            let query = '';

            if (language_id === 1) {

                query = 'UPDATE content_master SET content_2 = ?,updatetime=? WHERE delete_flag=0 and  content_id = ? ';

            } else {

                query = 'UPDATE content_master SET content_1 = ?,updatetime=? WHERE delete_flag=0 and  content_id = ? ';

            }

            mysqlcon.query(query, [content, updatetime, content_id], (error, rows) => {

                if (error) {

                    console.log('database update content error ')

                    reject(error);       // Reject the promise with the error

                } else {

                    if (rows.affectedRows > 0) {

                        // Email exists, resolve with user_id

                        resolve(rows.affectedRows); // Resolve with user_id

                    } else {

                        // Email does not exist, resolve with 0

                        resolve(0);       // Resolve with 0

                    }

                }

            });

        });



    },


   
   

 




  

    async getAllNotificationUsers(userType) {



        let s_no = 0;

        let query = '';



        if (userType === 'user') {

            query = 'SELECT  `user_id`, `user_type`, `name`, `image`, `mobile`,  `createtime`  FROM `user_master` WHERE  delete_flag = 0 and active_flag !=0 and user_type =1  order by user_id desc';

        } else if (userType === 'driver') {

            query = 'SELECT  `user_id`, `user_type`, `name`, `image`, `mobile`,  `createtime`  FROM `user_master` WHERE  delete_flag = 0 and active_flag !=0 and user_type =2  order by user_id desc';

        } else if (userType === 'client') {

            query = 'SELECT  `user_id`, `user_type`, `name`, `image`, `mobile`,  `createtime`  FROM `user_master` WHERE  delete_flag = 0 and active_flag !=0 and user_type =3  order by user_id desc';

        } else {

            query = 'SELECT  `user_id`, `user_type`, `name`, `image`, `mobile`,  `createtime`  FROM `user_master` WHERE  delete_flag = 0 and active_flag !=0 and user_type !=0  order by user_id desc';

        }

        return new Promise((resolve, reject) => {





            con.query(query, (error, rows) => {

                if (error) {

                    console.log('database user get all error ')

                    reject(error); // Reject the promise with the error

                } else {

                    let user_arr = '';

                    if (rows.length > 0) {

                        rows.forEach(row => {

                            s_no++;

                            row.s_no = s_no;

                            row.createtime = moment(row.createtime).format('DD-MM-YYYY h:mm A');

                            row.user_id = Buffer.from(row.user_id.toString()).toString('base64');

                            if (row.user_type === 1) {

                                row.user_type = 'user';

                            } else if (row.user_type === 2) {

                                row.user_type = 'driver';



                            } else {

                                row.user_type = 'client';

                            }

                            // row.replied_date_time = moment(row.replied_date_time).format('DD-MM-YYYY h:mm A');



                        });

                        user_arr = rows;

                    } else {

                        user_arr = [];

                    }

                    resolve(user_arr); // Resolve the promise with the rows

                }

            });

        });



    },

    async getNotifications() {

        let s_no = 0;



        return new Promise((resolve, reject) => {



            con.query('SELECT unm.notification_message_id, unm.user_id, unm.other_user_id, unm.action, unm.action_id, unm.title, unm.title_2, unm.message, unm.message_2, unm.read_status, unm.createtime, un.user_notification_id, un.device_type, un.player_id, un.inserttime,um.name, um.image, umo.name AS other_name, umo.image AS other_image FROM user_notification_message unm LEFT JOIN user_notification un ON unm.user_id = un.user_id LEFT JOIN user_master um ON unm.user_id = um.user_id LEFT JOIN user_master umo ON unm.other_user_id = umo.user_id WHERE unm.delete_flag = 0 order by notification_message_id desc', (error, rows) => {

                if (error) {

                    console.log('database faqs get all error ')

                    reject(error); // Reject the promise with the error

                } else {

                    let notification_arr = '';

                    if (rows.length > 0) {

                        rows.forEach(row => {

                            s_no++;

                            row.s_no = s_no;

                            // row.createtime = moment(row.createtime).format('DD-MM-YYYY h:mm A');

                            // row.inserttime = moment(row.inserttime).format('DD-MM-YYYY h:mm A');

                            // row.user_id = Buffer.from(row.user_id.toString()).toString('base64');                        



                            // row.replied_date_time = moment(row.replied_date_time).format('DD-MM-YYYY h:mm A');



                        });

                        notification_arr = rows;

                    } else {

                        notification_arr = [];

                    }

                    resolve(notification_arr); // Resolve the promise with the rows

                }

            });

        });



    },

    async getUserAnalyticalReports(type, current_year, current_month, get_by_type) {

        console.log("current_month:", current_month);

        return new Promise((resolve, reject) => {
            let where = '';
    
            if (type === 'monthly') {
                if (get_by_type === 'All') {
                    where = `AND YEAR(createtime) = ${current_year} AND MONTH(createtime) = ${current_month}`;
                }
            } else if (type === 'yearly') {
                if (get_by_type === 'All') {
                    where = `AND YEAR(createtime) = ${current_year}`;
                }
            }
    
            const query = `SELECT user_id FROM user_master WHERE profile_complete = 1 AND delete_flag = 0 AND user_type = 1 ${where} ORDER BY user_id DESC`;
    
            con.query(query, (error, rows) => {
                if (error) {
                    console.log('database user get all error:', error);
                    return reject(error); // Reject the promise with the error
                }
    
                const user_arr = rows.length > 0 ? rows.length : 0;
                resolve(user_arr); // Resolve the promise with the rows
            });
        });

    },


    async getUserVehicleAnalyticalReports(type, current_year, current_month, get_by_type) {

        console.log("current_month:", current_month);

        return new Promise((resolve, reject) => {
            let where = '';
    
            if (type === 'monthly') {
                if (get_by_type === 'All') {
                    where = `AND YEAR(createtime) = ${current_year} AND MONTH(createtime) = ${current_month}`;
                }
            } else if (type === 'yearly') {
                if (get_by_type === 'All') {
                    where = `AND YEAR(createtime) = ${current_year}`;
                }
            }
           
            const query = `SELECT user_vehicle_id FROM user_vehicle_master  WHERE delete_flag = 0  ${where} ORDER BY user_vehicle_id DESC`;
    
            con.query(query, (error, rows) => {
                if (error) {
                    console.log('database user get all error:', error);
                    return reject(error); // Reject the promise with the error
                }
    
                const user_arr = rows.length > 0 ? rows.length : 0;
                resolve(user_arr); // Resolve the promise with the rows
            });
        });

    },


    async getTripAnalyticalReports(type, current_year, current_month, get_by_type) {

        console.log("current_month:", current_month);

        return new Promise((resolve, reject) => {
            let where = '';
    
            if (type === 'monthly') {
                if (get_by_type === 'All') {
                    where = `AND YEAR(createtime) = ${current_year} AND MONTH(createtime) = ${current_month}`;
                }
            } else if (type === 'yearly') {
                if (get_by_type === 'All') {
                    where = `AND YEAR(createtime) = ${current_year}`;
                }
            }
           
           
            
            const query = `SELECT trip_id FROM trip_master  WHERE delete_flag = 0  ${where} ORDER BY trip_id DESC`;
    
            con.query(query, (error, rows) => {
                if (error) {
                    console.log('database user get all error:', error);
                    return reject(error); // Reject the promise with the error
                }
    
                const user_arr = rows.length > 0 ? rows.length : 0;
                resolve(user_arr); // Resolve the promise with the rows
            });
        });

    },
};
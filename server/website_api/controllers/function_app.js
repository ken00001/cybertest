const connection = require("../db/config");
const { executeQuery } = require("../db/queryHelper");

const languageMessages = require("../language_messages");



function fetchUserData(userId, callback){

    const query = "SELECT `user_id`, `login_type`, `login_type_first`, `user_type`, `email`, `password`, `f_name`, `l_name`, `name`, `dob`, `age`, `height`, `phone_code`, `mobile`, `otp`, `otp_verify`, `image`, `gender`, `address`, `latitude`, `longitude`, `zipcode`, `bio`, `active_flag`, `approve_flag`, `profile_complete`, `language_id`, `facebook_id`, `google_id`, `twitter_id`, `instagram_id`, `apple_id`, `location`, `location_status`, `notification_status`, `delete_flag`, `delete_reason`, `createtime`, `updatetime`, `mysqltime`, `signup_step`, `previlages` FROM `user_master` WHERE user_id = ? AND delete_flag =0";

  

    executeQuery(query, [userId], async(error, results) => {

        if(error)

        {

            callback(error, null);

            return;

        }

        if(results.length > 0) 

        {

            const userData = results[0];

            var social_links = await getSocialLinks(userData.user_id);



            let login_type_name = 'NA';

            let login_type_first_name = 'NA';

            if(userData.login_type == 0)

            {

                login_type_name = 'app';

            }

            else if(userData.login_type == 1)

            {

                login_type_name = 'google';

            }

            else if(userData.login_type == 2)

            {

                login_type_name = 'apple';

            }

            if(userData.login_type_first == 0)

            {

                login_type_first_name = 'app';

            }

            else if(userData.login_type_first == 1 )

            {

                login_type_first_name = 'google';

            }

            else if(userData.login_type_first  == 2)

            {

                login_type_first_name = 'apple';

            }



            const userDataArray = {



                user_id: userData.user_id,

                facebook_url :(social_links != "NA") ? social_links.facebook_url :null,

                instagram_url :(social_links != "NA") ? social_links.instagram_url:null,

                tik_tok_url :(social_links != "NA") ?social_links.tik_tok_url:null,

                x_url :(social_links != "NA") ?social_links.x_url:null,

                discord_url : (social_links != "NA")  ? social_links.discord_url:null,

                telegram_url : (social_links != "NA") ?  social_links.telegram_url : null,

                reddit_url: (social_links != "NA") ? social_links.reddit_url:null,

                social_email : (social_links != "NA") ? social_links.email :null,

                login_type: login_type_name,

                login_type_first: login_type_first_name,

                user_type: userData.user_type,

                email: userData.email,

                f_name: userData.f_name,

                l_name: userData.l_name,

                name: userData.name,

                phone_code: userData.phone_code,

                mobile: userData.mobile,

                otp: userData.otp,

                otp_verify: userData.otp_verify,

                image: userData.image,

                gender_label: '1=men,2=women,3=other',

                gender: userData.gender,

                address: userData.address,

                latitude: userData.latitude,

                longitude: userData.longitude,

                active_flag: userData.active_flag,

                approve_flag: userData.approve_flag,

                profile_complete: userData.profile_complete,

                language_id: userData.language_id,

                facebook_id: userData.facebook_id,

                google_id: userData.google_id,

                apple_id: userData.apple_id,

                notification_status: userData.notification_status,

                delete_reason: userData.delete_reason,

                createtime: userData.createtime,

                updatetime: userData.updatetime,

                bio : userData.bio,

                signup_step: userData.signup_step, 

            };

            callback(null, userDataArray);

        }

        else{

            callback(null, null);

        }



    });

}



async function getSocialLinks(user_id) {



    var sqlstatus = "SELECT social_media_id, user_id, email, facebook_url, instagram_url, tik_tok_url, x_url, discord_url, telegram_url, reddit_url FROM social_media_master WHERE user_id = ? AND  delete_flag = 0";

    return new Promise((resolve, reject) => {

        executeQuery(sqlstatus, [user_id], (err, result) => {

            if(err){

                reject(err);

            }

            else{

                if(result.length > 0){

                    resolve(result[0]);

                }

                else{

                    resolve("NA");

                }

            }

        } );

    })

}





module.exports = {

    fetchUserData,

    getSocialLinks,

}

export const BASE_URL = import.meta.env.VITE_API_URL
export const API_PATHS ={
    AUTH:{
        REGISTER:"/api/user/register",//done
        LOGIN:"/api/user/login",//done
        GET_PROFILE:"/api/user/profile",//done
        UPDATE_PROFILE:"/api/user/update", //done
        GET_CODE:(email)=>`api/user/code/${email}`,
        UPDATE_PASSWORD:'/api/user/updatePassword',
        CHANGE_PASSWORD:'/api/user/changePassword'

    },
    IMAGE:{
        UPLOAD_IMAGE:"/api/user/uploadImage",//done
        DELETE_IMAGE:"/api/deleteImage",
    },
    LUGGAGE:{
        POST_LUGGAGE:"/api/luggage/create",//done
        UPDATE_LUGGAGE:(luggageId)=>`/api/luggage/update/${luggageId}`,//done
        DELETE_LUGGAGE:(luggageId)=>`/api/luggage/delete/${luggageId}`,//done
        GET_MY_LUGGAGE:`/api/luggage/get`,//done
        // GET_MY_LUGGAGE_BY_ID:(luggageId)=>`/api/luggage/Luggage/${luggageId}`,//useless
        GET_ALL_LUGGAGE:`/api/luggage/allLuggage`,//done
        FILTERED_LUGGAGE:'/api/luggage/filteredLuggage'
    },
    TRAVEL:{
        POST_TRAVEL:"/api/travel/create",//done
        UPDATE_TRAVEL:(travelId)=>`/api/travel/update/${travelId}`,
        DELETE_TRAVEL:(travelId)=>`/api/travel/delete/${travelId}`,
        GET_MY_TRAVEL:"/api/travel/getMyTravel",
        FITERED_TRAVEL:'/api/travel/filteredTravel',

    },
    PAYMENT:{
        COLLATERAL_ORDER:'/api/payment/collateralOrder',
        COLLATERAL_PAYMENT:'api/payment/collateralPayment',
        LUGGAGE_ORDER:'api/payment/luggageOrder',
        LUGGAGE_PAYMENT:'api/payment/luggagePayment',
    },
    MATCHED:{
        GET_LUGGAGE_BY_TRAVEL_ID:(travelId)=>`/api/matched/getLuggageByTravelId/${travelId}`,
        GET_LUGGAGE_BY_USER_ID:(userId)=>`/api/matched/getLuggageByUserId/${userId}`,
    }

}
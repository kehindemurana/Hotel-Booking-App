import logo from './logo.png'
import searchIcon from './search.png'
// import userIcon from './userIcon.png'
import calenderIcon from './calender icon.png'
import locationIcon from './locationIcon.png'
import starIconFilled from './star.png'
import arrowIcon from './arrowIcon.jpg'
// import starIconOutlined from './starIconOutlined.png'
import instagramIcon from './instagram1.jpg'
import facebookIcon from './facebook.png'
import twitterIcon from './twitter.jpg'
import linkedinIcon from './linkedin.png'
import freewifiIcon from './freewifiIcon.jpg'
import freeBreakfast from './freeBreakfast.jpg'
import roomServiceIcon from './roomServiceIcon.png'
import mountainIcon from './mountainIcon.jpg'
import poolAccess from './poolAccess.jpg'
import homeIcon from './Home.png'
import checkIcon from './checkIcon.png'
// import closeIcon from './close.png'
import locationFilledIcon from './locationFilled.jpg'
import heartIcon from './heart.png'
import badgeIcon from './badge.png'
import menuIcon from './menu icon.png'
// import closeMenuIcon from './closeMenu.png'
import guestIcon from './guestIcon.png'
import user_profileIcon from './user_profileIcon.png'
import roomImg1 from './k1.jpg'
import roomImg2 from './k2.jpg'
import roomImg3 from './k3.jpg'
import roomImg4 from './k4.jpg'
import exclusiveOfferCardImg1 from './exclusiveOfferCardimg1.jpg'
import exclusiveOfferCardImg2 from './exclusiveOfferCardImg2.jpg'
import exclusiveOfferCardImg3 from './exclusiveOfferCardImg3.jpg'
import addIcon from './addIcon.png'
import listIcon from './listIcon.png'
import dashboardIcon from './dashboardIcon.png'
// import uploadIcon from './uploadIcon.png'
import totalBookingIcon from './totalBookingIcon.png'
import totalRevenueIcon from './totalRevenueIcon.png'
import regImage from './regImage.jpg'
import closeIcon from './closeIcon.png'

export const assets = {
    logo,
    searchIcon,
    // userIcon,
    calenderIcon,
    locationIcon,
    starIconFilled,
    arrowIcon,
    guestIcon,
    regImage,
    // starIconOutlined,
    user_profileIcon,
    instagramIcon,
    facebookIcon,
     twitterIcon,
    linkedinIcon,
    freewifiIcon,
     freeBreakfast,
    roomServiceIcon,
    mountainIcon,
    poolAccess,
    homeIcon,
    closeIcon,
    locationFilledIcon,
    heartIcon,
    badgeIcon,
    menuIcon,
    checkIcon,
    // closeMenuIcon,
    // guestIcon,
    roomImg1,
    roomImg2,
    roomImg3,
    roomImg4,
    exclusiveOfferCardImg1,
    exclusiveOfferCardImg2,
    exclusiveOfferCardImg3,
    addIcon,
    listIcon,
    dashboardIcon,
    // uploadIcon,
    totalBookingIcon,
    totalRevenueIcon,
}
export const cities = [
    "Dubai",
    "NewYork",
    "London",
    "Singapore"
];

export const exclusiveOffers = [
    {_id:1, title:"Summer Escape Package",
    description:"Enjoy a complimentary night and daily breakfast",
priceOff:25, expiryDate:"Aug,31",image:exclusiveOfferCardImg1},
    {_id:2, title:"Romantic Gateway",
    description:"Special couple package including a spa treatment",
priceOff:20, expiryDate:"Sep,20",image:exclusiveOfferCardImg2},
    {_id:3, title:"Luxury Retreat",
    description:"Book sixty days in advance and save on your stay at any of our luxury properties worldwide",
priceOff:30, expiryDate:"Jan,31",image:exclusiveOfferCardImg3},
];

export const testimonials = [
    {id:1, name:"Kehinde Murana", address:"Barcelona, spain",
        image:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d29tYW58ZW58MHx8MHx8fDA%3D",
          rating:5,
          review:"Amazing Service! I always find the best luxury accomadations through Quickstay.Their recommendation never dissapoint!"  
    },
      {id:2, name:"Liam Johnson", address:"New York, USA",
        image:"https://images.unsplash.com/photo-1592621385612-4d7129426394?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29tYW58ZW58MHx8MHx8fDA%3D",
          rating:5,
          review:"Quickstay exceeded my expectations. The booking process wasseamless, and the hotel were absolutely top-notch. Highly recommended!"  
    },
      {id:3, name:"william Johnson", address:"Toronto, canada",
        image:"https://images.unsplash.com/photo-1508341591423-4347099e1f19?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWFufGVufDB8fDB8fHww",
          rating:5,
          review:"Quickstay exceeded my expectations. The booking process wasseamless, and the hotel were absolutely top-notch. Highly recommended!"  
    },
]

// Facility Icon
export const facilityIcons = {
    "Free Wifi":assets.freewifiIcon,
     "Free Breakfast":assets.freeBreakfast,
      "Room Service":assets.roomServiceIcon,
      "Mountain View":assets.mountainIcon,
       "Pool Access":assets.poolAccess,
}
// Rooms Detail Page
export const roomCommonData = [
    {icon:assets.homeIcon, title:"clean and safe stay",
        description:"A well-maintained and hygenic space just for you"
    },
    {
        icon:assets.checkIcon,title:"Enhanced Cleaning standards"
    },
    {
        icon:assets.locationFilledIcon, title:"Excellent Location",description:"90% of guests rated the location 5 star."
    },
    {
        icon:assets.heartIcon, title:"smooth check-In", description:"100% of guests gave check-in a 5-star rating."
    }
]
//Hotel Dummy Data
export const hotelDummyData = {
    "_id":"67f76393197ac559e4089b72",
    "name":"The Grand Resort",
    "address":"Main Road 123 Street, 23 Colony",
    "contact":"+234 7063408089",
    "owner":user_profileIcon,
    "city":"New York",
    "createdAt":"2025-06-10T06:22:11.6632"
}


// Rooms Dummy Data
export const roomsDummyData = [
    {
        "_id":"67f7647c197c559e4089b96",
        "hotel":hotelDummyData,
        "roomType":"Double Bed",
        "pricePerNight":400,
        "amenities":["Room Service","Mountain View", 
            "Pool Access","Free Breakfast","Free Wifi"],
        "Images":[roomImg1],
        "isAvailable":true,
         "createdAt":"2025-06-10T06:22:11.6632",
          "updatedAt":"2025-06-10T06:22:11.6632",
          "_V":0
    },
        {
        "_id":"67f7647c197c559e4089b8e",
        "hotel":hotelDummyData,
        "roomType":"Double Bed",
        "pricePerNight":200,
        "amenities":["Room Service","Mountain View",
             "Pool Access","Free Breakfast","Free Wifi"],
        "Images":[roomImg2],
        "isAvailable":true,
         "createdAt":"2025-06-10T06:22:11.6632",
          "updatedAt":"2025-06-10T06:22:11.6632",
          "_V":0
    },
        {
        "_id":"67f7647c197c559e4089b97a",
        "hotel":hotelDummyData,
        "roomType":"Double Bed",
        "pricePerNight":500,
        "amenities":["Room Service","Mountain View",
             "Pool Access","Free Breakfast","Free Wifi"],
        "Images":[roomImg3],
        "isAvailable":true,
         "createdAt":"2025-06-10T06:22:11.6632",
          "updatedAt":"2025-06-10T06:22:11.6632",
          "_V":0
    },
        {
        "_id":"67f7647c197c559e4089b96f",
        "hotel":hotelDummyData,
        "roomType":"Single Bed",
        "pricePerNight":100,
        "amenities":["Room Service","Mountain View",
             "Pool Access","Free Breakfast","Free Wifi"],
        "Images":[roomImg4],
        "isAvailable":true,
         "createdAt":"2025-06-10T06:22:11.6632",
          "updatedAt":"2025-06-10T06:22:11.6632",
          "_V":0
    },
]
// User Dummy Data
export const userDummyData = {
    "_id":"user_2ungyL4diJFP1E3pIBnasc7w8hP",
    "username":"The Kehinde Murana",
    "email":"kehindemurana326@gmail.com",
    "image":"https://lh3.googleusercontent.com/ogw/AF2bZyhZqO6RV-hvEoQDVjcbNuA8N7EtGpyBXrj0sf4UL--XqQ=s64-c-mo",
    "role":"hotelOwner",
    "createdAt":"2025-06-10T06:22:11.367Z",
     "createdAt":"2025-07-10T06:22:11.719Z",
     "__v":1,
     "recentSearchedCities":[
        "New York"
     ]
}

// User Booking Dummy Data
export const userBookingsDummyData = [
    {
        "_id":"67f76839994a731e97d3b8ce",
        "user":userDummyData,
        "room":roomsDummyData[1],
        "hotel":hotelDummyData,
        "checkInDate":"2025-04-30T00:00:00.000Z",
        "checkOutDate":"2025-05-01T00:00:00.000Z",
        "totalPrice":299,
        "guests":1,
        "status":"pending",
        "paymentMethod":"Stripe",
        "isPaid":true,
        "createdAt":"2025-04-10T06:42:01.529Z",
         "updatedAt":"2025-04-10T06:42:01.529Z"


    },
    {
        "_id":"67f76839994a731e97d3b8c3",
        "user":userDummyData,
        "room":roomsDummyData[0],
        "hotel":hotelDummyData,
        "checkInDate":"2025-04-27T00:00:00.000Z",
        "checkOutDate":"2025-05-28T00:00:00.000Z",
        "totalPrice":399,
        "guests":1,
        "status":"pending",
        "paymentMethod":"Pay At Hotel",
        "isPaid":false,
        "createdAt":"2025-04-10T06:41:45.873Z",
         "updatedAt":"2025-04-10T06:41:45.873Z"


    },
    {
        "_id":"67f76839994a731e97d3b8b4",
        "user":userDummyData,
        "room":roomsDummyData[3],
        "hotel":hotelDummyData,
        "checkInDate":"2025-04-11T00:00:00.000Z",
        "checkOutDate":"2025-04-12T00:00:00.000Z",
        "totalPrice":199,
        "guests":1,
        "status":"pending",
        "paymentMethod":"Pay At Hotel",
        "isPaid":true,
        "createdAt":"2025-04-10T06:42:01.529Z",
         "updatedAt":"2025-04-10T06:42:01.529Z"


    },

] 

// Dashboard DummyData
export const dashboardDummyData = {
    "totalBookings":20,
    "totalRevenue":12,
    "bookings":[
        {
        
         "user":userDummyData,
         "room":"single bed",
          "totalPrice":15,
          "isPaid":false
         
    },
           {
       " _id":"room2",
         "user":userDummyData,
           "room":"double bed",
            "totalPrice":13,
                "isPaid":true
         
    },
           {
       " _id":"room3",
         "user":userDummyData,
           "room":"double bed",
            "totalPrice":17,
             "isPaid":true
         
    },
]
   
    
}
// Dashboard Data
// export const dashboardData = 
// {
//        "totalBookings":20,
//     "totalRevenue":12,
//     "bookings":[
//         {
//        " _id":1,
//         "user":userDummyData,
//     },
//           {
//        " _id":2,
//         "user":userDummyData,
//     },
//           {
//        " _id":3,
//         "user":userDummyData,
//     },

// ]

    
    
// }






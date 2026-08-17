const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title : {
        type:String,
        required:true
    },
    description : String,
    image :{
        filename:{
            type : String,
        },
        url:{
            type : String,
            default : "https://unsplash.com/photos/a-house-with-a-car-parked-in-front-of-it-4LLHJHyXQVk",
            set : (v)=> v === "" ? "https://unsplash.com/photos/a-house-with-a-car-parked-in-front-of-it-4LLHJHyXQVk":v,
        },
    }, 
    price : Number,
    location : String,
    country : String
});

const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;
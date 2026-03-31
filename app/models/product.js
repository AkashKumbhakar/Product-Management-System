const mongoose=require('mongoose')
const Schema=mongoose.Schema

const productSchema= Schema({
    productName:{
        type:String,
        required:true,
    },
    description:{
        type:String,
    },
    price:{
        type:Number,
        required:true,
    },
    productImage: {
        type: String,
        default: 'https://media.istockphoto.com/id/1396814518/vector/image-coming-soon-no-photo-no-thumbnail-image-available-vector-illustration.jpg?s=2048x2048&w=is&k=20&c=b9S9F5NT9TWeFZE8XGGdIu3FucUa2Nm9MAXIgkj-FnA='
    },
    inStock:{
        type:Boolean,
        default:true
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
    categoryId:{
        type:Schema.Types.ObjectId,
        ref:"category"  
    },
    createOn:{
        type: Date,
        default:new Date()
    },
    updateOn:{
        type: Date,
        default:new Date()
    }
})

const productModel=mongoose.model("product",productSchema)
module.exports=productModel
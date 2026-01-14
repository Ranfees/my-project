const mongoose=require('mongoose')

async function dbConnect(){
    try {
        await mongoose.connect(process.env.DB)
        console.log('db connected')
    } catch (e) {
        console.log('e')
        console.log('db connection failed')
    }
}

module.exports=dbConnect;
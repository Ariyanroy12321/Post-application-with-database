const mongoose= require('mongoose')
const dns=require('dns')

dns.setServers([
    '1.1.1.1',
    '8.8.8.8'
])

async function connectdb() {

    await mongoose.connect(process.env.MONGO_URL)
    console.log("database connected ...")
}

module.exports = connectdb
const {ImageKit}= require("@imagekit/nodejs")
const image = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})

async function fileupload(buffer) {
    console.log(buffer)

    const url = await image.files.upload({
        file: buffer.toString("base64"),
        fileName:"image.jpg"
    })

    return url
}

module.exports = fileupload
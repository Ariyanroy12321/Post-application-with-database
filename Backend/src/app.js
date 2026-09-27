const express=require('express')
const multer=require('multer')
const fileupload=require('./service/imagekit')
const postModel=require('./model/postModel')
const cors=require('cors')

const app=express()
app.use(cors())
app.use(express.json())

const upload = multer({Storage: multer.memoryStorage()})

app.post("/post",upload.single("image"), async (req,res)=>{

    console.log(req.body)
    console.log(req.file)

    const data=req.body;

    const abc= await fileupload(req.file.buffer)

    console.log(abc.url)

    const post =await postModel.create({
        image: abc.url,
        caption: data.caption
    })

    res.status(201).json({
        message:"post uploaded successfully"
    })
})

app.get("/post",async (req,res)=>{
    
    const post =await postModel.find({})

    res.status(200).json({
        message: "post fetched successfully",
        post: post
    })
})

module.exports= app
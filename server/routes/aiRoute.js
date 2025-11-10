import { upload } from "../configs/multer.js"
import { generateArticles, generateBlogTitle, generateImage, removeImageBackground, removeImageObject, resumeReview } from "../controllers/aiConteoller.js"
import { auth } from "../middlewares/auth.js"
import express from "express"



const aiRouter = express.Router()
aiRouter.post("/generate-article", auth , generateArticles)
aiRouter.post("/generate-blog-title", auth , generateBlogTitle)
aiRouter.post("/generate-image", auth , generateImage)
aiRouter.post("/remove-image-background", auth , upload.single('image') , removeImageBackground)
aiRouter.post("/remove-image-object", auth , upload.single('image') , removeImageObject)
aiRouter.post("/resume-review", auth , upload.single('resume') , resumeReview)


export default aiRouter;
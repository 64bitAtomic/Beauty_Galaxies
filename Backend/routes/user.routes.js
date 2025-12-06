const { registerUser, userLogin, userSignUp, googleOAuth, getUserProfile, uploadAvatar, updateUserProfile } = require("../controllers/userController");
const authUser = require("../middlewares/authUser");
const upload = require("../middlewares/uploadMiddleware");

const userRouter = require("express").Router();

userRouter.get("/profile",authUser,getUserProfile);

userRouter.post("/login", userLogin);
userRouter.post("/signup", userSignUp);
userRouter.post("/google-auth", googleOAuth);
userRouter.post("/update-profile",authUser, updateUserProfile);
userRouter.post("/upload-avatar",authUser,upload.single("avatar"), uploadAvatar);

module.exports = userRouter;


const express = require('express');
const router = express.Router();
const { saveBasicInfo, saveServices, savePortfolio, uploadPortfolio, upload, getProfileById, getServiceProviderProfileById } = require('../controllers/profileController');
const authServiceProvider = require('../middlewares/authServiceProvider');



router.post('/basic', upload.single('profile_picture'), saveBasicInfo);
router.post('/services', saveServices);
router.post('/portfolio', uploadPortfolio, savePortfolio);
router.get("/service-provider-data",authServiceProvider,getServiceProviderProfileById);
router.get('/:id',authServiceProvider, getProfileById);



module.exports = router;

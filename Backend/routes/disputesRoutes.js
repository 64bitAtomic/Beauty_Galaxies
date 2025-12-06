const { postDispute, getAllDisputesByClientId, getAllDisputesForAdmiin } = require("../controllers/disputeController");
const authUser = require("../middlewares/authUser");

const disputesRouter = require("express").Router();

disputesRouter.post("/client",authUser,postDispute);
disputesRouter.get("/client",authUser,getAllDisputesByClientId);
disputesRouter.get("/admin/all-disputes",getAllDisputesForAdmiin);

module.exports = disputesRouter;
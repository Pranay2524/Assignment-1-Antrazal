import express from "express"
import { activePolicies, canceledPolicies, cancelPolicy, createPolicy, expiredPolicies, expiryingIn30Days, getAllPolicies, getPoliciesByPatient, renewPolicy, statusOfPolicies } from "../controllers/policies.controller.js";

const router = express.Router();

router.post("/createPolicy",createPolicy);
router.get("/",getAllPolicies);
router.get("/:id",getPoliciesByPatient);
router.get("/activePolicy",activePolicies);
router.get("/canceledPolicies",canceledPolicies);
router.get("/expiredPolicies",expiredPolicies);
router.get("/policiesExpiry",expiryingIn30Days);
router.get("/statusofpolicis",statusOfPolicies);
router.put("/:id/cancel",cancelPolicy);
router.put("/:id/renew",renewPolicy);

export default router;
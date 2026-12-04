import express from "express";
import { createConsent } from "../controllers/consentController.js";
import { verifyRecaptcha } from "../middleware/recaptchaMiddleware.js";

const router = express.Router();

// Public consent form
router.post("/", verifyRecaptcha, createConsent);

export default router;

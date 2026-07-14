"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_health_1 = require("../controllers/controllers.health");
const router = (0, express_1.Router)();
router.get("/health", controllers_health_1.controllerHealth);
exports.default = router;

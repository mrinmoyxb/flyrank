"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.controllerHealth = controllerHealth;
function controllerHealth(req, res) {
    try {
        res.status(200).json({ msg: "server is running 🚀" });
    }
    catch (error) {
        res.status(500).json({ msg: "internal server error" });
    }
}

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const routes_health_1 = __importDefault(require("../src/routes/routes.health"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 2009;
app.use(express_1.default.json());
app.use("/", routes_health_1.default);
app.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`);
});

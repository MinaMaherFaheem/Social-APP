"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_path_1 = require("node:path");
const dotenv_1 = require("dotenv");
(0, dotenv_1.config)({ path: (0, node_path_1.resolve)("./config/.env.development") });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = require("express-rate-limit");
const modules_1 = require("./modules");
const error_reponse_1 = require("./utils/response/error.reponse");
const connection_database_1 = __importDefault(require("./DB/connection.database"));
const node_util_1 = require("node:util");
const node_stream_1 = require("node:stream");
const s3_config_1 = require("./utils/multer/s3.config");
const chat_1 = require("./modules/chat");
const express_2 = require("graphql-http/lib/use/express");
const authentication_middleware_1 = require("./middleware/authentication.middleware");
const createS3WriteStreamPipe = (0, node_util_1.promisify)(node_stream_1.pipeline);
const limiter = (0, express_rate_limit_1.rateLimit)({
    windowMs: 60 * 60000,
    limit: 2000,
    message: { error: "to many request please try again later" },
    statusCode: 429
});
const bootstarp = async () => {
    const port = process.env.PORT || 5000;
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)());
    app.use(express_1.default.json());
    app.use((0, helmet_1.default)());
    app.use(limiter);
    app.get("/", (req, res) => {
        res.json({ message: `welcome to ${process.env.APPLICATION_NAME} backend landing page 💖🍀` });
    });
    app.use("/auth", modules_1.authRouter);
    app.use("/user", modules_1.userRouter);
    app.use("/post", modules_1.postRouter);
    app.use("/chat", chat_1.chatRouter);
    app.all("/graphql", (0, authentication_middleware_1.authentication)(), (0, express_2.createHandler)({ schema: modules_1.schema, context: (req) => ({ user: req.raw.user }) }));
    app.get("/upload/*path", async (req, res) => {
        const { downloadName, download = "false" } = req.query;
        const { path } = req.params;
        const Key = path.join("/");
        const s3Responce = await (0, s3_config_1.getFile)({ Key });
        console.log(s3Responce.Body);
        if (!s3Responce?.Body) {
            throw new error_reponse_1.BadRequestException("fail to fetch this asset");
        }
        res.set("Corss-Origin-Resource-Policy", "corss-origin");
        res.setHeader("Content-type", `${s3Responce.ContentType || "application/octet-stream"}`);
        if (download === "true") {
            res.setHeader("Content-Disposition", `attachment; filename="${downloadName || Key.split("/").pop()}"`);
        }
        return await createS3WriteStreamPipe(s3Responce.Body, res);
    });
    app.get("/upload/pre-signed/*path", async (req, res) => {
        const { downloadName, download = "false", expiresIn = 120 } = req.query;
        const { path } = req.params;
        const Key = path.join("/");
        const url = await (0, s3_config_1.createGetPresignedLink)({ Key, downloadName: downloadName, download, expiresIn });
        return res.json({ message: "Done", data: { url } });
    });
    app.use("{/*dummy}", (req, res) => {
        return res.status(404).json({ message: "In-valid application routing please check the method and url ❌" });
    });
    app.use(error_reponse_1.globalErrorHandlind);
    await (0, connection_database_1.default)();
    const httpServer = app.listen(port, () => {
        console.log(`Server is running on port :::${port}`);
    });
    (0, modules_1.initio)(httpServer);
};
exports.default = bootstarp;
//# sourceMappingURL=app.controller.js.map
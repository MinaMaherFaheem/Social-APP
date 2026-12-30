"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.graphAuthorization = exports.authorization = exports.authentication = void 0;
const token_security_1 = require("../utils/security/token.security");
const error_reponse_1 = require("../utils/response/error.reponse");
const graphql_1 = require("graphql");
const authentication = (tokenType = token_security_1.TokenEnum.access) => {
    return async (req, res, next) => {
        if (!req.headers.authorization) {
            throw new error_reponse_1.BadRequestException("validation error", {
                key: "headers",
                issues: [{ path: "authorization", message: "missing authorization" }],
            });
        }
        const { decoded, user } = await (0, token_security_1.decodeToken)({
            authorization: req.headers.authorization,
            tokenType,
        });
        req.user = user;
        req.decoded = decoded;
        next();
    };
};
exports.authentication = authentication;
const authorization = (accessRoles = [], tokenType = token_security_1.TokenEnum.access) => {
    return async (req, res, next) => {
        if (!req.headers.authorization) {
            throw new error_reponse_1.BadRequestException("validation error", {
                key: "headers",
                issues: [{ path: "authorization", message: "missing authorization" }],
            });
        }
        const { decoded, user } = await (0, token_security_1.decodeToken)({
            authorization: req.headers.authorization,
            tokenType,
        });
        if (!accessRoles.includes(user.role)) {
            throw new error_reponse_1.ForbiddenException("Not authorized account");
        }
        req.user = user;
        req.decoded = decoded;
        next();
    };
};
exports.authorization = authorization;
const graphAuthorization = async (accessRoles = [], role) => {
    if (!accessRoles.includes(role)) {
        throw new graphql_1.GraphQLError("Not authorized account", { extensions: { statusCode: 403 } });
    }
};
exports.graphAuthorization = graphAuthorization;
//# sourceMappingURL=authentication.middleware.js.map
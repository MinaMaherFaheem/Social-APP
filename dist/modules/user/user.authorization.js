"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.endpoint = void 0;
const user_model_1 = require("../../models/user.model");
exports.endpoint = {
    welcome: [user_model_1.RoleEnum.user, user_model_1.RoleEnum.admin],
    profile: [user_model_1.RoleEnum.user],
    restoreAccount: [user_model_1.RoleEnum.admin],
    hardDelete: [user_model_1.RoleEnum.admin],
    dashboard: [user_model_1.RoleEnum.admin, user_model_1.RoleEnum.superAdmin],
};
//# sourceMappingURL=user.authorization.js.map
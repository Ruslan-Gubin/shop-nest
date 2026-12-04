"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.responseData = void 0;
const responseData = (data, status, errors, messageText) => {
    return {
        data,
        status,
        errors,
        message: messageText instanceof Error &&
            typeof messageText.message === 'string' &&
            messageText.message.length > 0
            ? messageText.message
            : typeof messageText === 'string' && messageText.length > 0
                ? messageText
                : 'Ошибка на стороне сервера',
    };
};
exports.responseData = responseData;
//# sourceMappingURL=response.js.map
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
var React = __importStar(require("react"));
var react_native_svg_1 = __importStar(require("react-native-svg"));
var SvgEndCall = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M8 13.4783L8 12.8618C8 12.8618 8 11.3964 12 11.3964C16 11.3964 16 12.8618 16 12.8618V13.2501C16 14.2065 16.7227 15.0193 17.7004 15.1626L19.7004 15.4557C20.9105 15.633 22 14.7268 22 13.5431V11.4184C22 10.8314 21.8162 10.2543 21.3703 9.85613C20.2296 8.83744 17.4208 7.00012 12 7.00012C6.25141 7.00012 3.44027 9.58281 2.44083 10.789C2.1247 11.1706 2 11.6526 2 12.1416L2 14.0645C2 15.3625 3.29561 16.2921 4.57997 15.9157L6.57997 15.3296C7.42329 15.0825 8 14.3306 8 13.4783Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgEndCall;

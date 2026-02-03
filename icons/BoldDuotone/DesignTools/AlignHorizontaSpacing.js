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
var SvgAlignHorizontaSpacing = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} fillRule="evenodd" clipRule="evenodd" d="M20.9998 22.75C20.5855 22.75 20.2498 22.4142 20.2498 22L20.2498 2C20.2498 1.58579 20.5855 1.25 20.9998 1.25C21.414 1.25 21.7498 1.58579 21.7498 2L21.7498 22C21.7498 22.4142 21.414 22.75 20.9998 22.75ZM2.99976 22.75C2.58554 22.75 2.24976 22.4142 2.24976 22L2.24976 2C2.24976 1.58579 2.58554 1.25 2.99976 1.25C3.41397 1.25 3.74976 1.58579 3.74976 2L3.74976 22C3.74976 22.4142 3.41397 22.75 2.99976 22.75Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M12.0002 20C13.8859 20 14.8287 20 15.4145 19.4142C16.0002 18.8284 16.0002 17.8856 16.0002 16L16.0002 8C16.0002 6.11438 16.0002 5.17157 15.4145 4.58579C14.8287 4 13.8859 4 12.0002 4C10.1146 4 9.17182 4 8.58603 4.58579C8.00024 5.17157 8.00024 6.11438 8.00024 8L8.00024 16C8.00024 17.8856 8.00024 18.8284 8.58603 19.4142C9.17182 20 10.1146 20 12.0002 20Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgAlignHorizontaSpacing;

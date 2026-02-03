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
var SvgLeaf = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M11.25 2.08252C11.0066 2.13678 10.7675 2.21776 10.5371 2.32548C6.55332 4.18752 4 9.39446 4 13.8566C4 18.0966 7.18341 21.5797 11.25 21.9646V2.08252Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M12.75 21.9646C16.8166 21.5797 20 18.0966 20 13.8566C20 13.4506 19.9789 13.0384 19.9374 12.6232L12.75 19.8106V21.9646Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M18.2597 7.17958C17.8707 6.45476 17.4222 5.76809 16.92 5.14062L12.75 9.31059V12.6893L18.2597 7.17958Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M15.9084 4.03082C15.1732 3.32559 14.3538 2.74189 13.4629 2.32548C13.2325 2.21776 12.9934 2.13678 12.75 2.08252V7.18927L15.9084 4.03082Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M18.9364 8.62415L12.75 14.8106V17.6893L19.5 10.9393L19.6319 10.8073C19.458 10.0697 19.2246 9.33627 18.9364 8.62415Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgLeaf;

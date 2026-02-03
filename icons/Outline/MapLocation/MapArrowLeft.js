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
var SvgMapArrowLeft = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M22.0126 2.95325C21.328 2.29971 20.2449 2.01313 19.1972 2.48035L2.68746 9.84285C0.770992 10.6975 0.770992 13.3032 2.68746 14.1579L19.1972 21.5204C20.2449 21.9876 21.328 21.701 22.0126 21.0475C22.7029 20.3884 23.0217 19.3122 22.4707 18.2802L19.3187 12.3765L18.6571 12.7298L19.3187 12.3765C19.1914 12.1381 19.1914 11.8626 19.3187 11.6242L22.4707 5.72049C23.0217 4.68853 22.7029 3.6123 22.0126 2.95325ZM20.9768 4.03821C21.2509 4.29996 21.3375 4.65823 21.1475 5.01402L21.8091 5.36725L21.1475 5.01402L17.9955 10.9177C17.6325 11.5976 17.6325 12.4031 17.9955 13.083L21.1475 18.9867C21.3375 19.3425 21.2509 19.7008 20.9768 19.9625C20.6968 20.2298 20.2563 20.3503 19.8081 20.1504L3.29838 12.7879C2.56735 12.4619 2.56735 11.5388 3.29838 11.2128L19.8081 3.8503C20.2563 3.65045 20.6968 3.77096 20.9768 4.03821Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgMapArrowLeft;

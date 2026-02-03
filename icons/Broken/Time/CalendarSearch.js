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
var SvgCalendarSearch = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M22 14V12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4M14 22H10C6.22876 22 4.34315 22 3.17157 20.8284C2 19.6569 2 17.7712 2 14V12C2 8.22876 2 6.34315 3.17157 5.17157C4.34315 4 6.22876 4 10 4" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
    <react_native_svg_1.Path d="M7 4V2.5" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
    <react_native_svg_1.Path d="M17 4V2.5" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
    <react_native_svg_1.Circle cx={18} cy={18} r={3} stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path d="M20.5 20.5L22 22" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
    <react_native_svg_1.Path d="M21.5 9H16.625H10.75M2 9H5.875" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
  </react_native_svg_1.default>); };
exports.default = SvgCalendarSearch;

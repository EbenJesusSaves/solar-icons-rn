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
var SvgBoltCircle = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M9.21249 10.1735L11.2275 8.56885C12.5301 7.5316 13.1813 7.01298 13.5907 7.26913C14 7.52528 13.7875 8.31846 13.3624 9.90481L13.3223 10.0544C13.169 10.6266 13.0923 10.9126 13.2271 11.1411L13.2343 11.153C13.374 11.3787 13.6717 11.4584 14.2672 11.618C15.3389 11.9051 15.8747 12.0487 15.9687 12.4222C15.9702 12.4284 15.9717 12.4346 15.9731 12.4409C16.0556 12.8167 15.6329 13.1533 14.7874 13.8266L12.7724 15.4312C11.4698 16.4684 10.8186 16.9871 10.4092 16.7309C9.99991 16.4748 10.2125 15.6816 10.6375 14.0952L10.6776 13.9457C10.8309 13.3735 10.9076 13.0874 10.7729 12.859L10.7657 12.8471C10.626 12.6214 10.3282 12.5416 9.73271 12.3821C8.66108 12.0949 8.12526 11.9514 8.03126 11.5778C8.0297 11.5716 8.02824 11.5654 8.02688 11.5592C7.94436 11.1834 8.36707 10.8468 9.21249 10.1735Z" stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path opacity={0.5} d="M2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12Z" stroke={props.primaryColor} strokeWidth={1.5}/>
  </react_native_svg_1.default>); };
exports.default = SvgBoltCircle;

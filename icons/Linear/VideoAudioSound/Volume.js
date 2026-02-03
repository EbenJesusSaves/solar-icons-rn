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
var SvgVolume = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M5.03479 10.9714C5.10847 9.76255 5.14531 9.15814 5.45854 8.57679C5.74473 8.04563 6.2923 7.53042 6.83988 7.27707C7.43921 6.99979 8.12617 6.99979 9.50008 6.99979C10.0122 6.99979 10.2682 6.99979 10.5162 6.95791C10.7614 6.9165 11.0005 6.84478 11.2279 6.74438C11.4581 6.64283 11.6718 6.50189 12.0993 6.22002L12.3183 6.07566C14.8612 4.39898 16.1327 3.56063 17.2001 3.92487C17.4047 3.9947 17.6028 4.09551 17.7797 4.21984C18.7024 4.86829 18.7725 6.37699 18.9127 9.3944C18.9646 10.5117 19 11.4679 19 11.9998C19 12.5317 18.9646 13.4879 18.9127 14.6052C18.7725 17.6226 18.7024 19.1313 17.7797 19.7797C17.6028 19.9041 17.4047 20.0049 17.2001 20.0747C16.1327 20.4389 14.8612 19.6006 12.3183 17.9239L12.0993 17.7796C11.6718 17.4977 11.4581 17.3567 11.2279 17.2552C11.0005 17.1548 10.7614 17.0831 10.5162 17.0417C10.2682 16.9998 10.0122 16.9998 9.50008 16.9998C8.12617 16.9998 7.43921 16.9998 6.83988 16.7225C6.2923 16.4692 5.74473 15.9539 5.45854 15.4228C5.14531 14.8414 5.10847 14.237 5.03479 13.0282C5.01299 12.6706 5 12.3222 5 11.9998C5 11.6774 5.01299 11.329 5.03479 10.9714Z" stroke={props.primaryColor} strokeWidth={1.5}/>
  </react_native_svg_1.default>); };
exports.default = SvgVolume;

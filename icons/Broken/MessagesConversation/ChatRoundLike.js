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
var SvgChatRoundLike = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M10.0286 14.9416L9.54259 15.5129L9.54259 15.5129L10.0286 14.9416ZM12 9.49971L11.4641 10.0244C11.6052 10.1685 11.7983 10.2497 12 10.2497C12.2017 10.2497 12.3948 10.1685 12.5359 10.0244L12 9.49971ZM13.9714 14.9416L13.4855 14.3704L13.4855 14.3704L13.9714 14.9416ZM12 15.993L12 15.243L12 15.243L12 15.993ZM10.5145 14.3704C9.93292 13.8756 9.34909 13.3026 8.91635 12.7099C8.47476 12.1052 8.25 11.5611 8.25 11.1083H6.75C6.75 12.024 7.18465 12.882 7.70492 13.5945C8.23403 14.3191 8.91448 14.9785 9.54259 15.5129L10.5145 14.3704ZM8.25 11.1083C8.25 10.0006 8.74454 9.41729 9.25333 9.22704C9.77052 9.03365 10.5951 9.13687 11.4641 10.0244L12.5359 8.975C11.38 7.79446 9.95456 7.3634 8.72797 7.82205C7.49299 8.28383 6.75 9.53888 6.75 11.1083H8.25ZM14.4574 15.5129C15.0855 14.9786 15.766 14.3191 16.2951 13.5945C16.8154 12.882 17.25 12.024 17.25 11.1083H15.75C15.75 11.5611 15.5252 12.1052 15.0837 12.7099C14.6509 13.3026 14.0671 13.8756 13.4855 14.3704L14.4574 15.5129ZM17.25 11.1083C17.25 9.53887 16.507 8.28383 15.272 7.82204C14.0454 7.3634 12.62 7.79446 11.4641 8.975L12.5359 10.0244C13.4049 9.13687 14.2295 9.03365 14.7467 9.22704C15.2555 9.41728 15.75 10.0006 15.75 11.1083H17.25ZM9.54259 15.5129C10.3221 16.176 10.9428 16.743 12 16.743L12 15.243C11.586 15.243 11.3828 15.109 10.5145 14.3704L9.54259 15.5129ZM13.4855 14.3704C12.6172 15.109 12.414 15.243 12 15.243L12 16.743C13.0572 16.743 13.6779 16.176 14.4574 15.5129L13.4855 14.3704Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M17 3.33782C15.5291 2.48697 13.8214 2 12 2C6.47715 2 2 6.47715 2 12C2 13.5997 2.37562 15.1116 3.04346 16.4525C3.22094 16.8088 3.28001 17.2161 3.17712 17.6006L2.58151 19.8267C2.32295 20.793 3.20701 21.677 4.17335 21.4185L6.39939 20.8229C6.78393 20.72 7.19121 20.7791 7.54753 20.9565C8.88837 21.6244 10.4003 22 12 22C17.5228 22 22 17.5228 22 12C22 10.1786 21.513 8.47087 20.6622 7" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
  </react_native_svg_1.default>); };
exports.default = SvgChatRoundLike;

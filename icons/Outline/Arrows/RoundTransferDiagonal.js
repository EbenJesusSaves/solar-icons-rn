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
var SvgRoundTransferDiagonal = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M6.20679 4.78839C4.09895 6.48382 2.75 9.08438 2.75 12C2.75 17.1086 6.89137 21.25 12 21.25C13.6437 21.25 15.1872 20.8213 16.5249 20.0696L10.6284 13.8755V16.5C10.6284 16.9142 10.2926 17.25 9.87843 17.25C9.46422 17.25 9.12843 16.9142 9.12843 16.5V12C9.12843 11.6932 9.31518 11.4174 9.59997 11.3036C9.88475 11.1897 10.2102 11.2607 10.4216 11.4828L17.7852 19.218C19.8977 17.5227 21.25 14.9193 21.25 12C21.25 6.89137 17.1086 2.75 12 2.75C10.3512 2.75 8.80314 3.1814 7.46256 3.93747L13.1284 10.0807V7.50011C13.1284 7.0859 13.4642 6.75011 13.8784 6.75011C14.2926 6.75011 14.6284 7.0859 14.6284 7.50011V12.0001C14.6284 12.309 14.4391 12.5863 14.1514 12.6987C13.8637 12.8111 13.5365 12.7356 13.3271 12.5086L6.20679 4.78839ZM1.25 12C1.25 6.06294 6.06294 1.25 12 1.25C17.9371 1.25 22.75 6.06294 22.75 12C22.75 17.9371 17.9371 22.75 12 22.75C6.06294 22.75 1.25 17.9371 1.25 12Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgRoundTransferDiagonal;

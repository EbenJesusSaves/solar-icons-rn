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
var SvgDoubleAltArrowLeft = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M17.4879 4.43057C17.8024 4.70014 17.8388 5.17361 17.5693 5.48811L11.9876 12L17.5693 18.5119C17.8388 18.8264 17.8024 19.2999 17.4879 19.5695C17.1734 19.839 16.6999 19.8026 16.4304 19.4881L10.4304 12.4881C10.1896 12.2072 10.1896 11.7928 10.4304 11.5119L16.4304 4.51192C16.6999 4.19743 17.1734 4.161 17.4879 4.43057ZM13.488 4.43067C13.8025 4.70024 13.8389 5.17372 13.5694 5.48821L7.98772 12.0001L13.5694 18.512C13.8389 18.8265 13.8025 19.3 13.488 19.5696C13.1735 19.8391 12.7 19.8027 12.4305 19.4882L6.43047 12.4882C6.18972 12.2073 6.18972 11.7929 6.43047 11.512L12.4305 4.51202C12.7 4.19753 13.1735 4.16111 13.488 4.43067Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgDoubleAltArrowLeft;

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
var SvgDumbbellSmall = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M2 12C2 11.068 2.63744 10.285 3.50011 10.063L3.50011 13.937C2.63744 13.715 2 12.932 2 12Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M22 12C22 12.9319 21.3626 13.715 20.4999 13.937V10.063C21.3626 10.285 22 11.0681 22 12Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M19 9V15C19 15.465 19 15.6975 18.9489 15.8882C18.8102 16.4059 18.4059 16.8102 17.8882 16.9489C17.6975 17 17.465 17 17 17C16.535 17 16.3025 17 16.1118 16.9489C15.5941 16.8102 15.1898 16.4059 15.0511 15.8882C15 15.6975 15 15.465 15 15V12.75H9V15C9 15.465 9 15.6975 8.94889 15.8882C8.81019 16.4059 8.40587 16.8102 7.88823 16.9489C7.69748 17 7.46499 17 7 17C6.53501 17 6.30252 17 6.11177 16.9489C5.59413 16.8102 5.18981 16.4059 5.05111 15.8882C5 15.6975 5 15.465 5 15L5 9C5 8.53501 5 8.30252 5.05111 8.11177C5.18981 7.59413 5.59413 7.18981 6.11177 7.05111C6.30252 7 6.53501 7 7 7C7.46499 7 7.69748 7 7.88823 7.05111C8.40587 7.18981 8.81019 7.59413 8.94889 8.11177C9 8.30252 9 8.53501 9 9V11.25H15V9C15 8.53501 15 8.30252 15.0511 8.11177C15.1898 7.59413 15.5941 7.18981 16.1118 7.05111C16.3025 7 16.535 7 17 7C17.465 7 17.6975 7 17.8882 7.05111C18.4059 7.18981 18.8102 7.59413 18.9489 8.11177C19 8.30252 19 8.53501 19 9Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgDumbbellSmall;

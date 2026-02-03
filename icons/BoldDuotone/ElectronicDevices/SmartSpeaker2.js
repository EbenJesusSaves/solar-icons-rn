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
var SvgSmartSpeaker2 = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M18.0476 3.43536C18.0691 3.51861 18.0814 3.60345 18.0849 3.68959C18.1421 5.10574 15.8124 6.87468 12.648 7.75482C9.29104 8.6885 6.26588 8.26841 5.89109 6.81651C5.85892 6.69189 5.84732 6.56372 5.85513 6.43293C5.85667 6.40709 5.85897 6.38114 5.86202 6.3551C6.02325 4.9776 8.27889 3.33475 11.2908 2.49705C14.6477 1.56337 17.6729 1.98346 18.0476 3.43536Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M12.648 7.75469C9.29106 8.68837 6.2659 8.26827 5.89111 6.81638C5.85894 6.69176 5.84735 6.56358 5.85515 6.4328L5.24609 13.3087C5.80507 13.8701 7.49022 14.9997 11.9996 14.9997C16.6277 14.9997 18.2809 13.8098 18.7949 13.2656L18.0849 3.68945C18.1421 5.10561 15.8124 6.87454 12.648 7.75469Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path opacity={0.5} d="M7.02989 21.4129C8.00563 21.9999 9.34227 21.9999 12.0156 21.9999C14.6588 21.9999 15.9804 21.9999 16.9506 21.4216C17.6678 20.9942 18.2472 20.3563 18.6162 19.5881C19.1153 18.5488 19.0377 17.1793 18.8825 14.4403L18.7949 13.2656C18.2809 13.8098 16.6277 14.9997 11.9996 14.9997C7.49022 14.9997 5.80507 13.8701 5.24609 13.3087L5.15426 14.3509C4.9638 17.1187 4.86856 18.5027 5.36308 19.5547C5.72853 20.3322 6.3088 20.9791 7.02989 21.4129Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgSmartSpeaker2;

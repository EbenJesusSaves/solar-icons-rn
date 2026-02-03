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
var SvgMapArrowDown = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M21.0471 1.98744C21.7007 2.67201 21.9872 3.75513 21.52 4.80282L14.1575 21.3125C13.3029 23.229 10.6971 23.229 9.84248 21.3125L2.47998 4.80282C2.01277 3.75513 2.29935 2.67201 2.95289 1.98744C3.61193 1.2971 4.68817 0.978305 5.72013 1.52928L5.36689 2.19088L5.72013 1.52928L11.6238 4.68131L11.2706 5.34291L11.6238 4.68131C11.8623 4.8086 12.1377 4.8086 12.3762 4.68131L18.2799 1.52928L18.6331 2.19088L18.2799 1.52928C19.3118 0.978304 20.3881 1.2971 21.0471 1.98744ZM18.9863 2.85249L18.6357 2.19572L18.9863 2.85249L13.0826 6.00452C12.4027 6.36753 11.5973 6.36753 10.9174 6.00452L5.01366 2.85249C4.65787 2.66253 4.2996 2.74905 4.03785 3.02323C3.77059 3.30317 3.65008 3.74374 3.84993 4.19189L11.2124 20.7016C11.5384 21.4327 12.4616 21.4327 12.7876 20.7016L20.1501 4.19189C20.3499 3.74374 20.2294 3.30317 19.9621 3.02323C19.7004 2.74905 19.3421 2.66253 18.9863 2.85249Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgMapArrowDown;

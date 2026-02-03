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
var SvgBlackHole2 = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Circle cx={12} cy={12} r={2} stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path opacity={0.5} d="M10.1418 10.3628C13.6876 6.81707 21.9137 15.6105 16.5242 21" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeDasharray="2 2"/>
    <react_native_svg_1.Path opacity={0.5} d="M13.8582 13.6372C10.3124 17.1829 2.08634 8.38952 7.47584 3.00001" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeDasharray="2 2"/>
    <react_native_svg_1.Path opacity={0.5} d="M10.3628 13.8579C6.81707 10.3122 15.6105 2.08609 21 7.4756" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeDasharray="2 2"/>
    <react_native_svg_1.Path opacity={0.5} d="M13.6372 10.1421C17.1829 13.6878 8.38952 21.9139 3.00002 16.5244" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeDasharray="2 2"/>
  </react_native_svg_1.default>); };
exports.default = SvgBlackHole2;

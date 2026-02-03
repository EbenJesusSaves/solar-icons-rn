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
var SvgRoundAltArrowUp = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M21.9998 12C21.9998 6.47715 17.5226 2 11.9998 2C6.47691 2 1.99976 6.47715 1.99976 12C1.99976 17.5228 6.47691 22 11.9998 22C17.5226 22 21.9998 17.5228 21.9998 12Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M8.46943 12.9697C8.17653 13.2626 8.17653 13.7374 8.46943 14.0303C8.76232 14.3232 9.23719 14.3232 9.53009 14.0303L11.9998 11.5607L14.4694 14.0303C14.7623 14.3232 15.2372 14.3232 15.5301 14.0303C15.823 13.7374 15.823 13.2626 15.5301 12.9697L12.5301 9.96967C12.2372 9.67678 11.7623 9.67678 11.4694 9.96967L8.46943 12.9697Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgRoundAltArrowUp;

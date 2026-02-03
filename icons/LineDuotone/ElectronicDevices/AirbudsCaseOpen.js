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
var SvgAirbudsCaseOpen = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M3 12.8333C3 12.0515 3 11.6605 3.20665 11.3912C3.25985 11.3219 3.32191 11.2598 3.39124 11.2066C3.66055 11 4.05147 11 4.83333 11H19.1667C19.9485 11 20.3395 11 20.6088 11.2066C20.6781 11.2598 20.7402 11.3219 20.7934 11.3912C21 11.6605 21 12.0515 21 12.8333V13C21 16.7497 21 18.6246 20.0451 19.9389C19.7367 20.3634 19.3634 20.7367 18.9389 21.0451C17.6246 22 15.7497 22 12 22C8.25027 22 6.3754 22 5.06107 21.0451C4.6366 20.7367 4.26331 20.3634 3.95491 19.9389C3 18.6246 3 16.7497 3 13V12.8333Z" stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path opacity={0.5} d="M3.5 5.94143V4.625C3.5 3.17525 4.67525 2 6.125 2C8.54125 2 10.5 3.95875 10.5 6.375V11H6.79412V9.23555C6.79412 8.78072 6.42541 8.41202 5.97059 8.41202C4.60612 8.41202 3.5 7.3059 3.5 5.94143Z" stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path opacity={0.5} d="M20.5 5.94143V4.625C20.5 3.17525 19.3247 2 17.875 2C15.4588 2 13.5 3.95875 13.5 6.375V11H17.2059V9.23555C17.2059 8.78072 17.5746 8.41202 18.0294 8.41202C19.3939 8.41202 20.5 7.3059 20.5 5.94143Z" stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path opacity={0.5} d="M8 11C8 12.1046 8.89543 13 10 13H14C15.1046 13 16 12.1046 16 11" stroke={props.primaryColor} strokeWidth={1.5}/>
  </react_native_svg_1.default>); };
exports.default = SvgAirbudsCaseOpen;

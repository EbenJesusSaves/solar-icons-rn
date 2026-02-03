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
var SvgWashingMachineMinimalistic = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M3 10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H13C16.7712 2 18.6569 2 19.8284 3.17157C21 4.34315 21 6.22876 21 10V14C21 17.7712 21 19.6569 19.8284 20.8284C18.6569 22 16.7712 22 13 22H11C7.22876 22 5.34315 22 4.17157 20.8284C3 19.6569 3 17.7712 3 14V10Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M7.25 6C7.25 5.58579 7.58579 5.25 8 5.25H16C16.4142 5.25 16.75 5.58579 16.75 6C16.75 6.41421 16.4142 6.75 16 6.75H8C7.58579 6.75 7.25 6.41421 7.25 6Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M17.7138 14.6485C17.7377 14.4356 17.75 14.2193 17.75 14C17.75 10.8244 15.1756 8.25 12 8.25C8.82436 8.25 6.25 10.8244 6.25 14C6.25 17.1756 8.82436 19.75 12 19.75C14.796 19.75 17.1259 17.7544 17.643 15.1098L17.7338 14.6622L17.7138 14.6485ZM8.11547 13.7919C8.00236 13.7191 7.88681 13.6452 7.77104 13.5744C7.98453 11.427 9.79642 9.75 12 9.75C14.3472 9.75 16.25 11.6528 16.25 14L16.25 14.0055C16.1169 13.9816 15.9793 13.9603 15.8461 13.9397L15.8305 13.9373C15.6688 13.9122 15.5091 13.8875 15.3451 13.858C14.6442 13.7317 14.0781 13.7828 13.5869 13.964C13.1303 14.1325 12.786 14.3997 12.5321 14.5969L12.5084 14.6153C12.233 14.8289 12.0529 14.9623 11.83 15.0445C11.6273 15.1193 11.3371 15.168 10.857 15.0814C10.1533 14.9546 9.52387 14.6552 8.9424 14.312C8.69352 14.1652 8.46278 14.0161 8.23511 13.8691L8.11547 13.7919Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgWashingMachineMinimalistic;

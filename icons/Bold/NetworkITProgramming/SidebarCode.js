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
var SvgSidebarCode = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M2 11C2 7.22877 2 5.34315 3.17157 4.17158C4.34315 3.00001 6.22876 3.00001 10 3.00001H14H14.25L14.25 21H14H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11ZM15.75 20.9944L15.75 3.0056C18.3859 3.03321 19.8541 3.19725 20.8284 4.17158C22 5.34315 22 7.22877 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.8541 20.8028 18.3859 20.9668 15.75 20.9944ZM9.96967 15.4697C10.2626 15.1768 10.7374 15.1768 11.0303 15.4697L12.0303 16.4697C12.3232 16.7626 12.3232 17.2374 12.0303 17.5303L11.0303 18.5303C10.7374 18.8232 10.2626 18.8232 9.96967 18.5303C9.67678 18.2374 9.67678 17.7626 9.96967 17.4697L10.4393 17L9.96967 16.5303C9.67678 16.2374 9.67678 15.7626 9.96967 15.4697ZM9.70225 14.2633C9.84769 13.8755 9.65118 13.4432 9.26334 13.2978C8.8755 13.1523 8.44319 13.3488 8.29775 13.7367L6.79775 17.7367C6.65231 18.1245 6.84882 18.5568 7.23666 18.7023C7.6245 18.8477 8.05681 18.6512 8.20225 18.2633L9.70225 14.2633ZM6.53033 13.4697C6.82322 13.7626 6.82322 14.2374 6.53033 14.5303L6.06066 15L6.53033 15.4697C6.82322 15.7626 6.82322 16.2374 6.53033 16.5303C6.23744 16.8232 5.76256 16.8232 5.46967 16.5303L4.46967 15.5303C4.17678 15.2374 4.17678 14.7626 4.46967 14.4697L5.46967 13.4697C5.76256 13.1768 6.23744 13.1768 6.53033 13.4697Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgSidebarCode;

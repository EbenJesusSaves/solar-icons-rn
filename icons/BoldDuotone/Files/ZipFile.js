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
var SvgZipFile = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H12L9.5 2.00338C6.70613 2.02377 5.17628 2.16686 4.17157 3.17157Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M13.5 8H12V9C12 9.4714 12 9.70711 12.1464 9.85355C12.2929 10 12.5286 10 13 10H13.5C13.9714 10 14.2071 10 14.3536 9.85355C14.5 9.70711 14.5 9.4714 14.5 9C14.5 8.5286 14.5 8.29289 14.3536 8.14645C14.2071 8 13.9714 8 13.5 8Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M9.64645 6.14645C9.5 6.29289 9.5 6.5286 9.5 7C9.5 7.4714 9.5 7.70711 9.64645 7.85355C9.79289 8 10.0286 8 10.5 8H12V6H10.5C10.0286 6 9.79289 6 9.64645 6.14645Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M13.5 4H12V6H13.5C13.9714 6 14.2071 6 14.3536 5.85355C14.5 5.70711 14.5 5.4714 14.5 5C14.5 4.5286 14.5 4.29289 14.3536 4.14645C14.2071 4 13.9714 4 13.5 4Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M12 4V3V2L9.5 2.00338V3C9.5 3.4714 9.5 3.70711 9.64645 3.85355C9.79289 4 10.0286 4 10.5 4H12Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M9.5 13V12.875C9.5 12.3918 9.89175 12 10.375 12H13.625C14.1082 12 14.5 12.3918 14.5 12.875V13C14.5 14.3807 13.3807 15.5 12 15.5C10.6193 15.5 9.5 14.3807 9.5 13Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgZipFile;

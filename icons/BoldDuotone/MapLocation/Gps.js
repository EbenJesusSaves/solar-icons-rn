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
var SvgGps = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M12.0001 8.51172C10.0735 8.51172 8.51172 10.0735 8.51172 12.0001C8.51172 13.9267 10.0735 15.4885 12.0001 15.4885C13.9267 15.4885 15.4885 13.9267 15.4885 12.0001C15.4885 10.0735 13.9267 8.51172 12.0001 8.51172Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M12.75 2C12.75 1.58579 12.4142 1.25 12 1.25C11.5858 1.25 11.25 1.58579 11.25 2V4.03469C11.4969 4.01174 11.7471 4 12 4C12.2529 4 12.5031 4.01174 12.75 4.03469V2Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M19.9653 12.75C19.9883 12.5031 20 12.2529 20 12C20 11.7471 19.9883 11.4969 19.9653 11.25H22C22.4142 11.25 22.75 11.5858 22.75 12C22.75 12.4142 22.4142 12.75 22 12.75H19.9653Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M11.25 19.9653C11.4969 19.9883 11.7471 20 12 20C12.2529 20 12.5031 19.9883 12.75 19.9653V22C12.75 22.4142 12.4142 22.75 12 22.75C11.5858 22.75 11.25 22.4142 11.25 22V19.9653Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M4.03469 11.25C4.01174 11.4969 4 11.7471 4 12C4 12.2529 4.01174 12.5031 4.03469 12.75H2C1.58579 12.75 1.25 12.4142 1.25 12C1.25 11.5858 1.58579 11.25 2 11.25H4.03469Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgGps;

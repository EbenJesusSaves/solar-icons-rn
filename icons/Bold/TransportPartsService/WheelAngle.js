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
var SvgWheelAngle = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M21 12C21 17.5228 18.9277 22 16.3714 22H8.65714C9.5236 21.4385 10.3126 20.4506 10.8562 19.2763C11.73 17.3884 12.2571 14.8154 12.2571 12C12.2571 9.18462 11.73 6.61163 10.8562 4.72375C10.3126 3.54939 9.5236 2.56147 8.65714 2H16.3714C18.9277 2 21 6.47715 21 12Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M4.31038 5.13411C3.50898 6.86553 3 9.29254 3 12C3 14.7075 3.50898 17.1345 4.31038 18.8659C5.1335 20.6442 6.16457 21.5 7.11429 21.5C8.064 21.5 9.09507 20.6442 9.91819 18.8659C10.7196 17.1345 11.2286 14.7075 11.2286 12C11.2286 9.29254 10.7196 6.86553 9.91819 5.13411C9.09507 3.35577 8.064 2.5 7.11429 2.5C6.16457 2.5 5.1335 3.35577 4.31038 5.13411ZM5.57143 12C5.57143 15.3137 6.26219 18 7.11429 18C7.90107 18 8.5503 15.7097 8.64521 12.75H7.62857C7.20252 12.75 6.85714 12.4142 6.85714 12C6.85714 11.5858 7.20252 11.25 7.62857 11.25H8.64521C8.5503 8.29027 7.90107 6 7.11429 6C6.26219 6 5.57143 8.68629 5.57143 12Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgWheelAngle;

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
var SvgSquareTransferVertical = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M3.46447 20.5355C4.92893 22 7.28595 22 12 22C16.714 22 19.0711 22 20.5355 20.5355C22 19.0711 22 16.714 22 12C22 7.28595 22 4.92893 20.5355 3.46447C19.0711 2 16.714 2 12 2C7.28595 2 4.92893 2 3.46447 3.46447C2 4.92893 2 7.28595 2 12C2 16.714 2 19.0711 3.46447 20.5355Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M13.25 7.00003C13.25 6.6874 13.4439 6.40756 13.7367 6.29779C14.0294 6.18801 14.3595 6.27134 14.5651 6.50688L17.5651 9.94438C17.8374 10.2565 17.8052 10.7302 17.4932 11.0026C17.1811 11.275 16.7073 11.2428 16.4349 10.9307L14.75 9.00003L14.75 17C14.75 17.4142 14.4142 17.75 14 17.75C13.5858 17.75 13.25 17.4142 13.25 17L13.25 7.00003Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M7.56508 13.0694C7.29272 12.7573 6.81894 12.7251 6.50686 12.9975C6.19478 13.2698 6.16258 13.7436 6.43494 14.0557L9.43494 17.4932C9.64051 17.7287 9.97063 17.8121 10.2634 17.7023C10.5561 17.5925 10.75 17.3127 10.75 17V7.00003C10.75 6.58582 10.4142 6.25003 10 6.25003C9.5858 6.25003 9.25001 6.58582 9.25001 7.00003V15L7.56508 13.0694Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgSquareTransferVertical;

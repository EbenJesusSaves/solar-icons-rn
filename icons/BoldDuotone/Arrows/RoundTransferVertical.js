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
var SvgRoundTransferVertical = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M7.56508 13.0693C7.29272 12.7572 6.81894 12.725 6.50686 12.9974C6.19478 13.2698 6.16258 13.7435 6.43494 14.0556L9.43494 17.4931C9.64051 17.7287 9.97063 17.812 10.2634 17.7022C10.5561 17.5924 10.75 17.3126 10.75 17L10.75 6.99997C10.75 6.58575 10.4142 6.24997 10 6.24997C9.5858 6.24997 9.25001 6.58575 9.25001 6.99997L9.25001 15L7.56508 13.0693Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M14.75 17L14.75 8.99997L16.4349 10.9306C16.7073 11.2427 17.1811 11.2749 17.4932 11.0025C17.8052 10.7302 17.8374 10.2564 17.5651 9.94431L14.5651 6.50681C14.3595 6.27127 14.0294 6.18795 13.7367 6.29772C13.4439 6.40749 13.25 6.68733 13.25 6.99997L13.25 12L13.25 17C13.25 17.4142 13.5858 17.75 14 17.75C14.4142 17.75 14.75 17.4142 14.75 17Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgRoundTransferVertical;

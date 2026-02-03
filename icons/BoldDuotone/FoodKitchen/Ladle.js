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
var SvgLadle = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M15.9997 17C19.0537 17 21.9997 15.8807 21.9997 14.5C21.9997 13.1193 19.0537 12 15.9997 12C12.9458 12 9.36816 13.1193 9.36816 14.5C9.36816 15.8807 12.9458 17 15.9997 17Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M6.43421 2.5C4.81369 2.5 3.5 3.81369 3.5 5.43421C3.5 5.84842 3.16421 6.18421 2.75 6.18421C2.33579 6.18421 2 5.84842 2 5.43421C2 2.98526 3.98526 1 6.43421 1C8.88316 1 10.8684 2.98526 10.8684 5.43421V13.0024C9.97125 13.4148 9.38248 13.9258 9.36842 14.4797V5.43421C9.36842 3.81369 8.05473 2.5 6.43421 2.5Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M9.36842 14.5203C9.37662 14.8432 9.58011 15.1515 9.92615 15.4342C11.0498 16.3522 13.6763 17 15.9997 17C19.0537 17 21.9997 15.8807 21.9997 14.5V15.6842C21.9997 19.1723 19.1721 22 15.684 22C12.1958 22 9.36816 19.1723 9.36816 15.6842V14.5C9.36816 14.5068 9.36825 14.5135 9.36842 14.5203Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgLadle;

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
var SvgPointOnMapPerspective = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M21.1213 21.1213C22 20.2426 22 18.8284 22 16C22 13.1716 22 11.7574 21.1213 10.8787M21.1213 21.1213C20.2426 22 18.8284 22 16 22H8C5.17157 22 3.75736 22 2.87868 21.1213M21.1213 21.1213C21.1213 21.1213 21.1213 21.1213 21.1213 21.1213ZM21.1213 10.8787C20.2426 10 18.8284 10 16 10L8 10C5.17157 10 3.75736 10 2.87868 10.8787M21.1213 10.8787C21.1213 10.8787 21.1213 10.8787 21.1213 10.8787ZM2.87868 10.8787C2 11.7574 2 13.1716 2 16C2 18.8284 2 20.2426 2.87868 21.1213M2.87868 10.8787C2.87868 10.8787 2.87868 10.8787 2.87868 10.8787ZM2.87868 21.1213C2.87868 21.1213 2.87868 21.1213 2.87868 21.1213Z" stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path d="M21 21L3 11" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
    <react_native_svg_1.Path d="M3.5 21L12 16" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
    <react_native_svg_1.Circle cx={17} cy={5} r={3} stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path d="M17 13L17 8" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
  </react_native_svg_1.default>); };
exports.default = SvgPointOnMapPerspective;

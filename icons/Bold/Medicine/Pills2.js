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
var SvgPills2 = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M12.0261 9.96544C12.6382 9.13578 13 8.11014 13 7C13 4.23858 10.7614 2 8 2C6.88986 2 5.86422 2.36179 5.03456 2.9739L12.0261 9.96544Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M10.9654 11.0261C10.1358 11.6382 9.11014 12 8 12C5.23858 12 3 9.76142 3 7C3 5.88986 3.36179 4.86422 3.9739 4.03456L10.9654 11.0261Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M21.9438 16.25C21.79 15.2305 21.3206 14.2495 20.5356 13.4645C18.5829 11.5118 15.4171 11.5118 13.4645 13.4645C12.6795 14.2495 12.2101 15.2305 12.0563 16.25H21.9438Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M21.9438 17.75H12.0563C12.2101 18.7695 12.6795 19.7505 13.4645 20.5355C15.4171 22.4882 18.5829 22.4882 20.5356 20.5355C21.3206 19.7505 21.79 18.7695 21.9438 17.75Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgPills2;

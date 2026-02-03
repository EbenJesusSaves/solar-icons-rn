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
var SvgShield = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M11.25 2.07342C10.6437 2.18652 9.93159 2.43028 8.83772 2.80472L8.26491 3.00079C5.25832 4.02996 3.75503 4.54454 3.37752 5.08241C3.00825 5.60853 3.00018 7.14974 3 10.2094L11.25 7.45943V2.07342Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M11.25 9.04057L3 11.7906V11.9914C3 17.6294 7.23896 20.3655 9.89856 21.5273C10.4093 21.7504 10.7392 21.8945 11.25 21.9597V9.04057Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M12.75 21.9597V9.04057L21 11.7906V11.9914C21 17.6294 16.761 20.3655 14.1014 21.5273C13.5907 21.7504 13.2608 21.8945 12.75 21.9597Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M12.75 7.45943V2.07342C13.3563 2.18652 14.0684 2.43028 15.1623 2.80472L15.7351 3.00079C18.7417 4.02996 20.245 4.54454 20.6225 5.08241C20.9918 5.60853 20.9998 7.14974 21 10.2094L12.75 7.45943Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgShield;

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
var SvgRewindForwardCircle = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M13.4365 7.46105C13.0994 7.22029 12.631 7.29836 12.3902 7.63542C12.1495 7.97248 12.2276 8.44089 12.5646 8.68165L15.7862 10.9828C16.4841 11.4813 16.4841 12.5186 15.7862 13.0171L12.5646 15.3182C12.2276 15.5589 12.1495 16.0274 12.3902 16.3644C12.631 16.7015 13.0994 16.7795 13.4365 16.5388L16.658 14.2377C18.1935 13.1409 18.1935 10.8589 16.658 9.76215L13.4365 7.46105Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M7.50049 15.1318V8.86887C7.50049 8.07017 8.39063 7.59378 9.05519 8.03682L13.7524 11.1683C14.3461 11.5641 14.3461 12.4366 13.7524 12.8324L9.05519 15.9639C8.39063 16.4069 7.50049 15.9305 7.50049 15.1318Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgRewindForwardCircle;

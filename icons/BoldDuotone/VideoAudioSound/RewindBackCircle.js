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
var SvgRewindBackCircle = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M10.5636 7.46105C10.9006 7.22029 11.369 7.29836 11.6098 7.63542C11.8506 7.97248 11.7725 8.44089 11.4354 8.68165L8.21388 10.9828C7.51594 11.4813 7.51594 12.5186 8.21388 13.0171L11.4354 15.3182C11.7725 15.5589 11.8506 16.0274 11.6098 16.3644C11.369 16.7015 10.9006 16.7795 10.5636 16.5388L7.34202 14.2377C5.80656 13.1409 5.80656 10.8589 7.34202 9.76215L10.5636 7.46105Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M16.4996 15.1318V8.86887C16.4996 8.07017 15.6094 7.59378 14.9449 8.03682L10.2476 11.1683C9.6539 11.5641 9.6539 12.4366 10.2476 12.8324L14.9449 15.9639C15.6094 16.4069 16.4996 15.9305 16.4996 15.1318Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgRewindBackCircle;

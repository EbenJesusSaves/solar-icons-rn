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
    <react_native_svg_1.Path d="M17 2C15.3431 2 14 3.34315 14 5C14 6.39788 14.9561 7.57246 16.25 7.90549L16.25 13C16.25 13.4142 16.5858 13.75 17 13.75C17.4142 13.75 17.75 13.4142 17.75 13V7.90549C19.0439 7.57245 20 6.39788 20 5C20 3.34315 18.6569 2 17 2Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M8 22H16C18.4822 22 19.8752 22 20.773 21.4061L12.2591 16.7234L4.21578 21.8034C5.08705 22 6.28293 22 8 22Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M10.7576 15.8976L2.51112 11.3621C2 12.2633 2 13.6389 2 16C2 18.6657 2 20.0752 2.73557 20.9642L10.7576 15.8976Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M22 16C22 13.1716 22 11.7574 21.1213 10.8787C20.6314 10.3888 19.9751 10.172 19 10.0761V13C19 14.1046 18.1046 15 17 15C15.8954 15 15 14.1046 15 13V10H8C5.95512 10 4.64944 10 3.75091 10.332L21.6868 20.1968C22 19.3 22 18.0055 22 16Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgPointOnMapPerspective;

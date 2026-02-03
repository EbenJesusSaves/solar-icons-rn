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
var SvgPlanet4 = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M18 14C18 18.4183 14.4183 22 10 22C5.58172 22 2 18.4183 2 14C2 9.58172 5.58172 6 10 6C14.4183 6 18 9.58172 18 14Z" stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path opacity={0.5} d="M3 11.0051C3 11.0051 5.28446 13 8.78446 13C11.1667 13 12.4311 11.8179 13.5 11.5038C15.5089 10.9135 17 11.0051 17 11.0051" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
    <react_native_svg_1.Path opacity={0.5} d="M3 16.0051C3 16.0051 4.60066 15.9135 6.75723 16.5038C7.90471 16.8179 9.26205 18 11.8193 18C14.1272 18 15.9427 17.2473 17 16.6667" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
    <react_native_svg_1.Path opacity={0.5} fillRule="evenodd" clipRule="evenodd" d="M20.5301 4.04472C20.4935 3.95062 20.4493 3.8581 20.3972 3.76795C20.3452 3.6778 20.2872 3.59323 20.224 3.51446C20.5504 3.42371 20.7726 3.41806 20.8302 3.51795C20.8879 3.61784 20.7719 3.80745 20.5301 4.04472ZM17.1064 6.02144C16.78 6.11219 16.5578 6.11784 16.5001 6.01795C16.4425 5.91806 16.5584 5.72844 16.8002 5.49117C16.8369 5.58528 16.8811 5.6778 16.9331 5.76795C16.9852 5.8581 17.0432 5.94267 17.1064 6.02144ZM17.1064 6.02144C17.5614 5.89492 18.2189 5.60297 18.9152 5.20096C19.6115 4.79895 20.1931 4.37553 20.5301 4.04472C20.8822 4.94913 20.5316 5.99976 19.6652 6.5C18.7988 7.00024 17.7136 6.7785 17.1064 6.02144ZM16.8002 5.49117C16.4482 4.58677 16.7988 3.53613 17.6652 3.0359C18.5316 2.53566 19.6168 2.7574 20.224 3.51446C19.769 3.64098 19.1115 3.93293 18.4152 4.33494C17.7189 4.73695 17.1373 5.16037 16.8002 5.49117Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgPlanet4;

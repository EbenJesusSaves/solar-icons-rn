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
var SvgFlipHorizontal = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M2 18.1134V5.88616C2 4.18402 2 3.33294 2.54242 3.05381C3.08484 2.77467 3.77738 3.26934 5.16247 4.25869L6.74371 5.38815C7.35957 5.82805 7.6675 6.048 7.83375 6.37105C8 6.69411 8 7.07252 8 7.82935V16.1702C8 16.927 8 17.3055 7.83375 17.6285C7.6675 17.9516 7.35957 18.1715 6.74372 18.6114L5.16248 19.7409C3.77738 20.7302 3.08484 21.2249 2.54242 20.9458C2 20.6666 2 19.8156 2 18.1134Z" stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path d="M22 18.1134V5.88616C22 4.18402 22 3.33294 21.4576 3.05381C20.9152 2.77467 20.2226 3.26934 18.8375 4.25869L17.2563 5.38815C16.6404 5.82805 16.3325 6.048 16.1662 6.37105C16 6.69411 16 7.07252 16 7.82935V16.1702C16 16.927 16 17.3055 16.1662 17.6285C16.3325 17.9516 16.6404 18.1715 17.2563 18.6114L18.8375 19.7409C20.2226 20.7302 20.9152 21.2249 21.4576 20.9458C22 20.6666 22 19.8156 22 18.1134Z" stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path opacity={0.5} d="M12 14V10" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
    <react_native_svg_1.Path opacity={0.5} d="M12 6V2" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
    <react_native_svg_1.Path opacity={0.5} d="M12 22V18" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
  </react_native_svg_1.default>); };
exports.default = SvgFlipHorizontal;

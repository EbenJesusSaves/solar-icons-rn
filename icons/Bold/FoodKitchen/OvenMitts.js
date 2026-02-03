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
var SvgOvenMitts = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M4.0188 16.5368L7.58758 20.0262C8.93345 21.3421 9.60638 22 10.4426 22C10.9565 22 11.4087 21.7515 11.9933 21.2546C12.3511 20.9505 12.53 20.7984 12.5379 20.5781C12.5458 20.3578 12.3693 20.1846 12.0164 19.8381L4.10649 12.0731C3.86619 11.8372 3.74603 11.7192 3.61375 11.6863C3.52387 11.664 3.43638 11.6662 3.34776 11.6931C3.21732 11.7327 3.10127 11.8589 2.86916 12.1112C2.28972 12.7412 2 13.2089 2 13.7454C2 14.563 2.67293 15.221 4.0188 16.5368Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M20.0783 13.3965C22.6406 10.8913 22.6406 6.82951 20.0783 4.32429C17.516 1.81908 13.3618 1.81908 10.7995 4.32429L10.3341 4.77929C9.91482 3.15159 8.66759 1.97843 7.21305 2.0003C5.44093 2.02694 4.03217 3.81732 4.06648 5.99923L4.03319 9.45651C4.03098 9.67483 4.02988 9.78399 4.06886 9.87822C4.10784 9.97245 4.1843 10.0475 4.3372 10.1976L13.1253 18.8247C13.4555 19.1488 13.6205 19.3109 13.8247 19.3111C14.0288 19.3113 14.1942 19.1496 14.525 18.8261L20.0783 13.3965Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgOvenMitts;

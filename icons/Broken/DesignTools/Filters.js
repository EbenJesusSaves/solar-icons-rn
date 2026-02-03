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
var SvgFilters = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M12 20.2832C13.0615 21.2333 14.4633 21.811 16 21.811C19.3137 21.811 22 19.1247 22 15.811C22 13.0152 20.0878 10.6661 17.5 10" stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path d="M9 2.80269C9.88252 2.29218 10.9071 2 12 2C15.3137 2 18 4.68629 18 8C18 11.3137 15.3137 14 12 14C8.68629 14 6 11.3137 6 8C6 7.29873 6.12031 6.62556 6.34141 6" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
    <react_native_svg_1.Path d="M8 21.9999L8 21.2499H8L8 21.9999ZM2 15.9999L1.25 15.9999L1.25 15.9999L2 15.9999ZM2.15349 19.3755C2.3609 19.734 2.81969 19.8566 3.17824 19.6491C3.53678 19.4417 3.65931 18.9829 3.4519 18.6244L2.15349 19.3755ZM6.24993 20.9514C5.8594 20.8134 5.43091 21.0181 5.29287 21.4086C5.15484 21.7991 5.35953 22.2276 5.75007 22.3657L6.24993 20.9514ZM13.25 15.9999C13.25 18.8994 10.8995 21.2499 8 21.2499V22.7499C11.7279 22.7499 14.75 19.7279 14.75 15.9999H13.25ZM2.75 15.9999C2.75 13.5547 4.42242 11.4981 6.68694 10.9153L6.31306 9.46264C3.4019 10.2119 1.25 12.8537 1.25 15.9999H2.75ZM12.9058 14.1256C13.1279 14.7067 13.25 15.3382 13.25 15.9999H14.75C14.75 15.1523 14.5934 14.3394 14.3069 13.59L12.9058 14.1256ZM3.4519 18.6244C3.00564 17.853 2.75 16.9574 2.75 15.9999L1.25 15.9999C1.25 17.2282 1.57872 18.3819 2.15349 19.3755L3.4519 18.6244ZM8 21.2499C7.38505 21.2499 6.79634 21.1445 6.24993 20.9514L5.75007 22.3657C6.45478 22.6147 7.21241 22.7499 8 22.7499L8 21.2499Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgFilters;

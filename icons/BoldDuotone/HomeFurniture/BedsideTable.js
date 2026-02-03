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
var SvgBedsideTable = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} fillRule="evenodd" clipRule="evenodd" d="M2 10C2 9.55807 2.00189 8.39203 2.00377 8H22C22.0019 8.39203 22 9.55807 22 10V12C22 12.4419 22 13.608 21.9981 14H2.00189C2 13.608 2 12.4419 2 12V10Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M13 11C13 11.5523 12.5523 12 12 12C11.4477 12 11 11.5523 11 11C11 10.4477 11.4477 10 12 10C12.5523 10 13 10.4477 13 11Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M2.02588 7.25C2.09201 5.22882 2.32819 4.01511 3.17174 3.17157C4.34331 2 6.22893 2 10.0002 2H14.0002C17.7714 2 19.657 2 20.8286 3.17157C21.6721 4.01511 21.9083 5.22882 21.9744 7.25L22 8H2L2.02588 7.25ZM12 6C12.5523 6 13 5.55228 13 5C13 4.44771 12.5523 4 12 4C11.4477 4 11 4.44771 11 5C11 5.55228 11.4477 6 12 6Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M2.02588 14.75C2.09201 16.7712 2.32819 17.9849 3.17174 18.8284C3.47615 19.1328 3.82878 19.3582 4.25016 19.5249V22C4.25016 22.4142 4.58595 22.75 5.00016 22.75C5.41438 22.75 5.75016 22.4142 5.75016 22V19.8713C6.82005 20 8.1938 20 10.0002 20H14.0002C15.8065 20 17.1803 20 18.2502 19.8713V22C18.2502 22.4142 18.5859 22.75 19.0002 22.75C19.4144 22.75 19.7502 22.4142 19.7502 22V19.5249C20.1715 19.3582 20.5242 19.1328 20.8286 18.8284C21.6721 17.9849 21.9083 16.7712 21.9744 14.75V14H2L2.02588 14.75ZM12.0002 18C12.5524 18 13.0002 17.5523 13.0002 17C13.0002 16.4477 12.5524 16 12.0002 16C11.4479 16 11.0002 16.4477 11.0002 17C11.0002 17.5523 11.4479 18 12.0002 18Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgBedsideTable;

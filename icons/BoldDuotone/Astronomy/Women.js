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
var SvgWomen = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Circle opacity={0.5} cx={12} cy={9} r={7} fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M11.25 15.9604V17.7502H9.5C9.08579 17.7502 8.75 18.0859 8.75 18.5002C8.75 18.9144 9.08579 19.2502 9.5 19.2502H11.25V22.0002C11.25 22.4144 11.5858 22.7502 12 22.7502C12.4142 22.7502 12.75 22.4144 12.75 22.0002V19.2502H14.5C14.9142 19.2502 15.25 18.9144 15.25 18.5002C15.25 18.0859 14.9142 17.7502 14.5 17.7502L12.75 17.7502V15.9604C12.5036 15.9867 12.2534 16.0002 12 16.0002C11.7466 16.0002 11.4964 15.9867 11.25 15.9604Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgWomen;

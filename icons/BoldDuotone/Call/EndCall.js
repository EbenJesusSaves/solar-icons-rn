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
var SvgEndCall = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M8 12.8619L8 13.4784C8 14.3306 7.42329 15.0825 6.57997 15.3296L4.57997 15.9157C3.29561 16.2921 2 15.3625 2 14.0645L2 12.1416C2 11.6527 2.1247 11.1706 2.44083 10.7891C3.17325 9.9051 4.87862 8.28193 8 7.4777V12.8619ZM16 12.8619V13.2501C16 14.2065 16.7227 15.0194 17.7004 15.1626L19.7004 15.4557C20.9105 15.6331 22 14.7269 22 13.5431V11.4184C22 10.8315 21.8162 10.2543 21.3703 9.85616C20.5528 9.12609 18.8785 7.97555 16 7.3822V12.8619Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path opacity={0.5} d="M12 11.3965C16 11.3965 16 12.862 16 12.862V7.3823C14.862 7.14773 13.5359 7.00024 12 7.00024C10.4641 7.00024 9.13797 7.1846 8 7.4778V12.862C8 12.862 8 11.3965 12 11.3965Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgEndCall;

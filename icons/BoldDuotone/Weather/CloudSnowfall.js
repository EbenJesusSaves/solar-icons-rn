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
var SvgCloudSnowfall = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M12.001 14.25C12.4153 14.25 12.751 14.5858 12.751 15V17.1633L14.6241 16.0819C14.9828 15.8748 15.4415 15.9977 15.6486 16.3564C15.8557 16.7152 15.7328 17.1739 15.3741 17.381L13.501 18.4624L15.3767 19.5453C15.7354 19.7524 15.8583 20.2111 15.6512 20.5698C15.4441 20.9285 14.9854 21.0514 14.6267 20.8443L12.751 19.7614V22C12.751 22.4142 12.4153 22.75 12.001 22.75C11.5868 22.75 11.251 22.4142 11.251 22V19.7614L9.37537 20.8443C9.01665 21.0514 8.55796 20.9285 8.35085 20.5698C8.14374 20.2111 8.26665 19.7524 8.62537 19.5453L10.501 18.4624L8.62799 17.381C8.26927 17.1739 8.14636 16.7152 8.35347 16.3564C8.56058 15.9977 9.01927 15.8748 9.37799 16.0819L11.251 17.1633V15C11.251 14.5858 11.5868 14.25 12.001 14.25Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path opacity={0.5} d="M16.2857 19C19.4416 19 22 16.4717 22 13.3529C22 10.8811 20.393 8.78024 18.1551 8.01498C17.8371 5.19371 15.4159 3 12.4762 3C9.32028 3 6.7619 5.52827 6.7619 8.64706C6.7619 9.33687 6.88706 9.9978 7.11616 10.6089C6.8475 10.5567 6.56983 10.5294 6.28571 10.5294C3.91878 10.5294 2 12.4256 2 14.7647C2 17.1038 3.91878 19 6.28571 19H16.2857Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgCloudSnowfall;

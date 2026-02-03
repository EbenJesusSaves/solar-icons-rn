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
var SvgText = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M8 2L7.93417 2C7.04769 1.99995 6.28387 1.99991 5.67221 2.08215C5.0167 2.17028 4.38835 2.36902 3.87868 2.87868C3.36902 3.38835 3.17028 4.0167 3.08215 4.67221C2.99991 5.28387 2.99995 6.04769 3 6.93418L3 7.00001V7.95C3 8.50229 3.44772 8.95 4 8.95C4.55229 8.95 5 8.50229 5 7.95V7.00001C5 6.02893 5.00213 5.40122 5.06431 4.93871C5.12263 4.50497 5.21677 4.36902 5.2929 4.2929C5.36902 4.21677 5.50497 4.12263 5.93871 4.06431C6.40122 4.00213 7.02893 4 8 4H11H13H16C16.9711 4 17.5988 4.00213 18.0613 4.06431C18.495 4.12263 18.631 4.21677 18.7071 4.2929C18.7832 4.36902 18.8774 4.50497 18.9357 4.93871C18.9979 5.40122 19 6.02893 19 7.00001V7.95C19 8.50229 19.4477 8.95 20 8.95C20.5523 8.95 21 8.50229 21 7.95L21 6.9342C21.0001 6.0477 21.0001 5.28388 20.9179 4.67221C20.8297 4.0167 20.631 3.38835 20.1213 2.87868C19.6117 2.36902 18.9833 2.17028 18.3278 2.08215C17.7161 1.99991 16.9523 1.99995 16.0658 2L8 2Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path opacity={0.5} d="M13 4H11V20H13V4Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M6 21C6 20.4477 6.44772 20 7 20H17C17.5523 20 18 20.4477 18 21C18 21.5523 17.5523 22 17 22H7C6.44772 22 6 21.5523 6 21Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgText;

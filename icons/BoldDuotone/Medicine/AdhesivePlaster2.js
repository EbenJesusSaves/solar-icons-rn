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
var SvgAdhesivePlaster2 = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M20.4155 12.765L11.235 3.58447C9.12233 1.47184 5.69709 1.47184 3.58447 3.58447C1.47184 5.69709 1.47184 9.12233 3.58447 11.235L12.765 20.4155C14.8777 22.5282 18.3029 22.5282 20.4155 20.4155C22.5282 18.3029 22.5282 14.8777 20.4155 12.765Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M19.8849 12.2345L20.4155 12.7651C20.5953 12.945 20.7599 13.1344 20.9091 13.3316L13.3315 20.9092C13.1342 20.76 12.9448 20.5955 12.765 20.4156L12.2344 19.885L19.8849 12.2345C19.8848 12.2346 19.885 12.2345 19.8849 12.2345Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M10.6678 3.09045C10.8653 3.2398 11.0549 3.40449 11.2349 3.58452L11.765 4.11462C11.7651 4.11453 11.7649 4.1147 11.765 4.11462L4.11449 11.7651L3.5844 11.235C3.40437 11.055 3.23968 10.8654 3.09033 10.6679L10.6678 3.09045Z" fill={props.primaryColor}/>
    <react_native_svg_1.Circle cx={9.17154} cy={12} r={1} transform="rotate(-45 9.17154 12)" fill={props.primaryColor}/>
    <react_native_svg_1.Circle cx={11.9999} cy={14.8284} r={1} transform="rotate(-45 11.9999 14.8284)" fill={props.primaryColor}/>
    <react_native_svg_1.Circle cx={11.9999} cy={9.17163} r={1} transform="rotate(-45 11.9999 9.17163)" fill={props.primaryColor}/>
    <react_native_svg_1.Circle cx={14.8285} cy={12} r={1} transform="rotate(-45 14.8285 12)" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgAdhesivePlaster2;

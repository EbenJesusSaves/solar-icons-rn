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
var SvgAsteroid = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M12 2C6.47715 2 2 6.47715 2 12C2 12.4447 2.02903 12.8826 2.0853 13.312C2.6866 13.1097 3.33065 13 4.00015 13C7.31386 13 10.0002 15.6863 10.0002 19C10.0002 19.9529 9.77789 20.8538 9.38261 21.654C10.2169 21.8796 11.0944 22 12 22C16.8786 22 20.9413 18.5064 21.8227 13.8845C19.0727 13.3374 17 10.9108 17 8.00008C17 6.58023 17.4932 5.27547 18.3176 4.24796C16.5954 2.84273 14.3961 2 12 2Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M2.08496 13.312C2.61288 17.3405 5.53856 20.6144 9.38227 21.654C9.77755 20.8538 9.99981 19.9529 9.99981 19C9.99981 15.6863 7.31352 13 3.99981 13C3.33031 13 2.68626 13.1097 2.08496 13.312Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M21.8227 13.8846C21.9391 13.2743 22 12.6443 22 12.0001C22 8.87334 20.565 6.08177 18.3176 4.24805C17.4932 5.27556 17 6.58031 17 8.00017C17 10.9109 19.0727 13.3375 21.8227 13.8846Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M16 16C16 16.5523 15.5523 17 15 17C14.4477 17 14 16.5523 14 16C14 15.4477 14.4477 15 15 15C15.5523 15 16 15.4477 16 16Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M13 8.5C13 9.88071 11.8807 11 10.5 11C9.11929 11 8 9.88071 8 8.5C8 7.11929 9.11929 6 10.5 6C11.8807 6 13 7.11929 13 8.5Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgAsteroid;

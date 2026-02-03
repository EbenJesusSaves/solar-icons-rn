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
var SvgRoute = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.G clipPath="url(#clip0_1648_2867)">
      <react_native_svg_1.Path d="M19.0711 4.92871C22.4044 8.26204 24.0711 9.92871 24.0711 11.9998C24.0711 14.0708 22.4044 15.7375 19.0711 19.0708C15.7378 22.4042 14.0711 24.0708 12 24.0708C9.92896 24.0708 8.26229 22.4042 4.92896 19.0708C1.59562 15.7375 -0.0710449 14.0708 -0.0710449 11.9998C-0.0710449 9.92871 1.59562 8.26204 4.92896 4.92871C8.26229 1.59538 9.92896 -0.0712891 12 -0.0712891C13.3771 -0.0712887 14.5754 0.665556 16.2037 2.13925" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round"/>
      <react_native_svg_1.Path d="M16 11.5L13.3333 9M16 11.5L13.3333 14M16 11.5L10.6667 11.5C9.77778 11.5 8 12 8 14" stroke={props.primaryColor} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </react_native_svg_1.G>
    <react_native_svg_1.Defs>
      <react_native_svg_1.ClipPath id="clip0_1648_2867">
        <react_native_svg_1.Rect width={24} height={24} fill={props.secondaryColor}/>
      </react_native_svg_1.ClipPath>
    </react_native_svg_1.Defs>
  </react_native_svg_1.default>); };
exports.default = SvgRoute;

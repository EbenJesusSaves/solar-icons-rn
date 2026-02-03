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
var SvgBombEmoji = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M12 16.75C12.4142 16.75 12.75 16.4142 12.75 16C12.75 15.5858 12.4142 15.25 12 15.25H10C9.58579 15.25 9.25 15.5858 9.25 16C9.25 16.4142 9.58579 16.75 10 16.75H12Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M14 12.5C14 13.3284 13.5523 14 13 14C12.4477 14 12 13.3284 12 12.5C12 11.6716 12.4477 11 13 11C13.5523 11 14 11.6716 14 12.5Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M9 14C9.55229 14 10 13.3284 10 12.5C10 11.6716 9.55229 11 9 11C8.44772 11 8 11.6716 8 12.5C8 13.3284 8.44772 14 9 14Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M19.7166 2.07799C19.2812 0.974002 17.7188 0.974002 17.2834 2.07799L16.6596 3.6596L15.078 4.28338C13.974 4.71879 13.974 6.28121 15.078 6.71662L15.8989 7.0404L14.7793 8.16005C13.3487 6.96747 11.5081 6.25 9.5 6.25C4.94365 6.25 1.25 9.94365 1.25 14.5C1.25 19.0563 4.94365 22.75 9.5 22.75C14.0563 22.75 17.75 19.0563 17.75 14.5C17.75 12.4919 17.0325 10.6513 15.84 9.22071L16.9596 8.10106L17.2834 8.92201C17.7188 10.026 19.2812 10.026 19.7166 8.92201L20.3404 7.3404L21.922 6.71662C23.026 6.28121 23.026 4.71879 21.922 4.28338L20.3404 3.6596L19.7166 2.07799ZM18.0244 4.28758L18.5 3.08162L18.9756 4.28758C19.1086 4.62464 19.3754 4.89144 19.7124 5.02438L20.9184 5.5L19.7124 5.97562C19.3754 6.10856 19.1086 6.37536 18.9756 6.71242L18.5 7.91838L18.0244 6.71242C17.8914 6.37536 17.6246 6.10856 17.2876 5.97562L16.0816 5.5L17.2876 5.02438C17.6246 4.89144 17.8914 4.62464 18.0244 4.28758ZM2.75 14.5C2.75 10.7721 5.77208 7.75 9.5 7.75C13.2279 7.75 16.25 10.7721 16.25 14.5C16.25 18.2279 13.2279 21.25 9.5 21.25C5.77208 21.25 2.75 18.2279 2.75 14.5Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgBombEmoji;

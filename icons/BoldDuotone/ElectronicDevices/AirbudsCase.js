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
var SvgAirbudsCase = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M3.00156 9.75C3 10.1421 3 10.558 3 11V13C3 16.7497 3 18.6246 3.95491 19.9389C4.26331 20.3634 4.6366 20.7367 5.06107 21.0451C6.3754 22 8.25027 22 12 22C15.7497 22 17.6246 22 18.9389 21.0451C19.3634 20.7367 19.7367 20.3634 20.0451 19.9389C21 18.6246 21 16.7497 21 13V11C21 10.558 21 10.1421 20.9984 9.75H17.6465C17.32 10.9043 16.2588 11.75 15 11.75H9C7.74122 11.75 6.67998 10.9043 6.35352 9.75H3.00156Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path opacity={0.5} d="M3.02148 8.25H6.35371C6.68017 7.09575 7.74141 6.25 9.00019 6.25H15.0002C16.259 6.25 17.3202 7.09575 17.6467 8.25H20.9789C20.9245 6.23924 20.7314 5.00546 20.0453 4.06107C19.7369 3.6366 19.3636 3.26331 18.9391 2.95491C17.6248 2 15.7499 2 12.0002 2C8.25046 2 6.37559 2 5.06126 2.95491C4.63679 3.26331 4.2635 3.6366 3.95511 4.06107C3.26897 5.00546 3.07584 6.23924 3.02148 8.25Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path opacity={0.7} d="M7.75 9C7.75 8.30964 8.30964 7.75 9 7.75H15C15.6904 7.75 16.25 8.30964 16.25 9C16.25 9.69036 15.6904 10.25 15 10.25H9C8.30964 10.25 7.75 9.69036 7.75 9Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgAirbudsCase;

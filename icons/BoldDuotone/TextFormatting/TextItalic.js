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
var SvgTextItalic = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M9 0.999775H14.9768C14.992 0.999425 15.0072 0.999423 15.0225 0.999775H21C21.5523 0.999775 22 1.44749 22 1.99977C22 2.55206 21.5523 2.99977 21 2.99977H15.744H13.656H9C8.44772 2.99977 8 2.55206 8 1.99977C8 1.44749 8.44772 0.999775 9 0.999775ZM8.25597 20.9998H3C2.44772 20.9998 2 21.4475 2 21.9998C2 22.5521 2.44772 22.9998 3 22.9998H8.97753C8.99281 23.0001 9.00805 23.0001 9.02325 22.9998H15C15.5523 22.9998 16 22.5521 16 21.9998C16 21.4475 15.5523 20.9998 15 20.9998H10.344H8.25597Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path opacity={0.5} d="M13.6559 3L8.25586 21H10.3439L15.7439 3H13.6559Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgTextItalic;

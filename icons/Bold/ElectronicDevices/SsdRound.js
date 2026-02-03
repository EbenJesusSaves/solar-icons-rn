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
var SvgSsdRound = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M18.8421 13.3763C19.9675 13.3763 20.9827 13.8287 21.7332 14.5574L19.3684 5.17819C18.8421 3.54455 17.8995 3 16.7368 3H7.26316C6.10045 3 5.15789 3.54455 4.63158 5.17819L2.26675 14.5574C3.01734 13.8287 4.03248 13.3763 5.15789 13.3763H18.8421Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M5.15789 14.4049C3.991 14.4049 2.95755 15.0684 2.40873 16.0789C2.14918 16.5568 2 17.1102 2 17.7025C2 19.5517 3.44178 21 5.15789 21H18.8421C20.5582 21 22 19.5517 22 17.7025C22 17.1102 21.8508 16.5568 21.5913 16.0789C21.0425 15.0684 20.009 14.4049 18.8421 14.4049H5.15789ZM11.2105 17.4003C11.2105 16.9742 10.8571 16.6288 10.4211 16.6288C9.98504 16.6288 9.63158 16.9742 9.63158 17.4003V18.4289C9.63158 18.8549 9.98504 19.2003 10.4211 19.2003C10.8571 19.2003 11.2105 18.8549 11.2105 18.4289V17.4003ZM13.0526 16.6288C13.4886 16.6288 13.8421 16.9742 13.8421 17.4003V18.4289C13.8421 18.8549 13.4886 19.2003 13.0526 19.2003C12.6166 19.2003 12.2632 18.8549 12.2632 18.4289V17.4003C12.2632 16.9742 12.6166 16.6288 13.0526 16.6288ZM16.4737 17.4003C16.4737 16.9742 16.1202 16.6288 15.6842 16.6288C15.2482 16.6288 14.8947 16.9742 14.8947 17.4003V18.4289C14.8947 18.8549 15.2482 19.2003 15.6842 19.2003C16.1202 19.2003 16.4737 18.8549 16.4737 18.4289V17.4003ZM19.1053 17.4003C19.1053 16.9742 18.7518 16.6288 18.3158 16.6288C17.8798 16.6288 17.5263 16.9742 17.5263 17.4003V18.4289C17.5263 18.8549 17.8798 19.2003 18.3158 19.2003C18.7518 19.2003 19.1053 18.8549 19.1053 18.4289V17.4003Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgSsdRound;

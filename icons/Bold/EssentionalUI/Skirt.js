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
var SvgSkirt = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M16.1083 2H7.8917C6.92337 2 6.4392 2 6.13838 2.29289C5.83756 2.58579 5.83756 3.05719 5.83756 4V4.75H18.1624V4C18.1624 3.05719 18.1624 2.58579 17.8616 2.29289C17.5608 2 17.0766 2 16.1083 2Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M2.08066 17.9529L5.61129 6.25H9.03434L7.14735 21.4073C7.14337 21.4393 7.14146 21.471 7.14153 21.5024C5.04603 21.0409 3.60091 20.3491 2.7345 19.8293C2.08222 19.4379 1.86473 18.6686 2.08066 17.9529Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M8.59323 21.7655C9.60634 21.9115 10.7401 22 12 22C13.2598 22 14.3935 21.9115 15.4066 21.7655C15.386 21.7109 15.3715 21.6531 15.3639 21.5927L13.4539 6.25H10.5459L8.63586 21.5927C8.62833 21.6531 8.61382 21.7109 8.59323 21.7655Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M14.9655 6.25L16.8524 21.4073C16.8564 21.4393 16.8583 21.4711 16.8583 21.5025C18.9539 21.041 20.3991 20.3491 21.2655 19.8293C21.9178 19.4379 22.1353 18.6686 21.9193 17.9529L18.3887 6.25H14.9655Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgSkirt;

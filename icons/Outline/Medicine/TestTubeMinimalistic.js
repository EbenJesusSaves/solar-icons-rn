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
var SvgTestTubeMinimalistic = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M13.6523 2.4685C13.9459 2.17625 14.4208 2.1773 14.713 2.47084L21.5315 9.31951C21.8237 9.61305 21.8227 10.0879 21.5292 10.3802C21.2356 10.6724 20.7607 10.6714 20.4685 10.3778L20.2387 10.147L10.0199 20.411C8.24241 22.1963 5.35919 22.1963 3.58173 20.411C1.80609 18.6275 1.80609 15.7372 3.58173 13.9538L6.26423 11.2594C6.26735 11.2562 6.27051 11.253 6.2737 11.2499L13.8052 3.68504L13.65 3.52916C13.3578 3.23562 13.3588 2.76075 13.6523 2.4685ZM14.8635 4.74805L8.41892 11.2212C9.6666 11.4744 10.6219 12.51 10.7641 13.7955C10.822 14.318 11.154 14.7673 11.6312 14.9744L12.8232 15.4692L19.1803 9.08398L14.8635 4.74805ZM11.6791 16.6184L11.0421 16.354C10.0649 15.9333 9.39027 15.0183 9.27324 13.9604C9.19793 13.2796 8.66373 12.746 7.99183 12.671L7.0771 12.5689L4.64473 15.0121C3.45176 16.2103 3.45176 18.1544 4.64473 19.3527C5.83588 20.5491 7.76573 20.5491 8.95688 19.3527L11.6791 16.6184Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgTestTubeMinimalistic;

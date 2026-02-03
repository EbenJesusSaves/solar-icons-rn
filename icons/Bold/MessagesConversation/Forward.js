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
var SvgForward = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M13.9549 5.18341L18.9328 9.60815C19.8634 10.4353 20.3286 10.8489 20.5001 11.3373C20.6507 11.7662 20.6507 12.2335 20.5001 12.6624C20.3286 13.1508 19.8634 13.5644 18.9328 14.3916L13.9549 18.8163C13.5326 19.1917 13.3215 19.3794 13.1422 19.3861C12.9864 19.3919 12.8367 19.3247 12.7376 19.2044C12.6235 19.0659 12.6235 18.7834 12.6235 18.2184V15.4284C10.1954 15.4284 7.63081 16.2083 5.75819 17.5926C4.7833 18.3133 4.29583 18.6737 4.11017 18.6595C3.92919 18.6456 3.81434 18.575 3.72044 18.4196C3.62411 18.2603 3.70919 17.7624 3.87936 16.7666C4.98434 10.3004 9.43431 8.57129 12.6235 8.57129V5.78134C12.6235 5.21632 12.6235 4.93381 12.7376 4.79531C12.8367 4.67498 12.9864 4.6078 13.1422 4.61363C13.3215 4.62034 13.5326 4.80803 13.9549 5.18341Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgForward;

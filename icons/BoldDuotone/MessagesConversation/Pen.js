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
var SvgPen = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path opacity={0.5} d="M20.8482 8.71306C22.3839 7.17735 22.3839 4.68748 20.8482 3.15178C19.3125 1.61607 16.8226 1.61607 15.2869 3.15178L14.3999 4.03882C14.412 4.0755 14.4246 4.11268 14.4377 4.15035C14.7628 5.0875 15.3763 6.31601 16.5303 7.47002C17.6843 8.62403 18.9128 9.23749 19.85 9.56262C19.8875 9.57563 19.9245 9.58817 19.961 9.60026L20.8482 8.71306Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M14.4386 4.00098L14.4004 4.03917C14.4125 4.07585 14.4251 4.11304 14.4382 4.15071C14.7633 5.08785 15.3768 6.31636 16.5308 7.47037C17.6848 8.62439 18.9133 9.23784 19.8505 9.56297C19.8876 9.57587 19.9243 9.58831 19.9606 9.6003L11.4001 18.1608C10.823 18.7379 10.5343 19.0265 10.2162 19.2747C9.84082 19.5674 9.43469 19.8184 9.00498 20.0232C8.6407 20.1968 8.25351 20.3259 7.47918 20.584L3.39584 21.9451C3.01478 22.0721 2.59466 21.973 2.31063 21.6889C2.0266 21.4049 1.92743 20.9848 2.05445 20.6037L3.41556 16.5204C3.67368 15.7461 3.80273 15.3589 3.97634 14.9946C4.18114 14.5649 4.43213 14.1588 4.7249 13.7834C4.97307 13.4652 5.26165 13.1767 5.83874 12.5996L14.4386 4.00098Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgPen;

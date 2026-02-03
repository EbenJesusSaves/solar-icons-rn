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
var SvgFloorLampMinimalistic = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M14.5987 3C14.08 2.4022 13.1104 2 12 2C10.8896 2 9.92008 2.4022 9.40137 3H14.5987Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M12.7485 7.95549C14.7473 7.71547 16.3589 6.52893 16.8475 4.98449C17.0141 4.45792 16.5524 4 16.0001 4H8.00009C7.4478 4 6.98608 4.45792 7.15266 4.98449C7.64122 6.5288 9.25258 7.71527 11.2511 7.95543C11.2503 7.97017 11.2498 7.98504 11.2498 8V14.407C11.1276 14.2895 10.9987 14.178 10.8634 14.073L10.8517 14.0639L6.96472 11.2856L6.88855 11.2285C7.26391 10.297 7.16361 9.23463 6.62892 8.39297C6.32414 7.91321 5.66094 7.99544 5.31133 8.44299L2.77924 11.6845C2.42963 12.132 2.50535 12.8018 3.03889 12.9888C4.04436 13.341 5.17814 13.142 6.00834 12.4433L6.07892 12.4962L9.95475 15.2666C10.7617 15.8983 11.2397 16.8694 11.2498 17.9033V21.25H8.99984C8.58563 21.25 8.24984 21.5858 8.24984 22C8.24984 22.4142 8.58563 22.75 8.99984 22.75H14.9998C15.4141 22.75 15.7498 22.4142 15.7498 22C15.7498 21.5858 15.4141 21.25 14.9998 21.25H12.7498V19.0159L12.75 19V17.9368L12.7498 17.8966V8C12.7498 7.98506 12.7494 7.97021 12.7485 7.95549Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M2.15682 10.8569L4.36852 8.02563C3.66061 7.91202 2.91429 8.17791 2.43904 8.7863C1.96379 9.39469 1.88194 10.189 2.15682 10.8569Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgFloorLampMinimalistic;

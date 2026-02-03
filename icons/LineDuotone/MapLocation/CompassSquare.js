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
var SvgCompassSquare = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M13.0241 14.5601C10.7143 15.484 9.55942 15.946 8.89976 15.4977C8.74336 15.3914 8.60846 15.2565 8.50218 15.1001C8.05392 14.4405 8.51588 13.2856 9.43979 10.9758C9.63686 10.4831 9.73539 10.2368 9.90486 10.0435C9.94804 9.99429 9.99441 9.94792 10.0437 9.90474C10.2369 9.73527 10.4832 9.63673 10.9759 9.43966C13.2857 8.51575 14.4406 8.0538 15.1002 8.50206C15.2566 8.60834 15.3915 8.74324 15.4978 8.89964C15.9461 9.5593 15.4841 10.7142 14.5602 13.024C14.3631 13.5166 14.2646 13.763 14.0951 13.9562C14.052 14.0055 14.0056 14.0518 13.9563 14.095C13.7631 14.2645 13.5168 14.363 13.0241 14.5601Z" stroke={props.primaryColor} strokeWidth={1.5}/>
    <react_native_svg_1.Path opacity={0.5} d="M2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12Z" stroke={props.primaryColor} strokeWidth={1.5}/>
  </react_native_svg_1.default>); };
exports.default = SvgCompassSquare;

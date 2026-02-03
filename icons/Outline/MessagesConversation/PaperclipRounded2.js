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
var SvgPaperclipRounded2 = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M7.27651 3.89276C10.8163 0.369079 16.554 0.369079 20.0938 3.89276C23.6354 7.41833 23.6354 13.1358 20.0938 16.6614L16.4191 20.3194C14.5029 22.2269 11.3975 22.2269 9.48133 20.3194C7.56324 18.41 7.56324 15.3129 9.48133 13.4035L12.4211 10.4771C12.7146 10.1849 13.1895 10.186 13.4817 10.4796C13.774 10.7731 13.7729 11.248 13.4793 11.5402L10.5396 14.4666C9.21049 15.7896 9.21049 17.9333 10.5396 19.2563C11.8705 20.5812 14.0299 20.5812 15.3608 19.2563L19.0355 15.5983C21.9882 12.6591 21.9882 7.89507 19.0355 4.95584C16.081 2.01472 11.2893 2.01472 8.33476 4.95584L4.66007 8.61382C2.11331 11.149 2.11331 15.2579 4.66007 17.7931C4.95363 18.0853 4.95471 18.5602 4.66248 18.8538C4.37026 19.1473 3.89539 19.1484 3.60183 18.8562C0.466058 15.7347 0.466058 10.6723 3.60183 7.55075L7.27651 3.89276Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgPaperclipRounded2;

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
var SvgMapArrowLeft = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M9.85639 15.9621C9.72902 16.2169 9.83984 16.5264 10.1 16.6424L19.5016 20.835C20.9975 21.5021 22.549 20.0209 21.8081 18.6331L18.6561 12.7294C18.4109 12.2702 18.4109 11.7298 18.6561 11.2706L21.8081 5.36689C22.549 3.97914 20.9975 2.49789 19.5016 3.16496L15.9773 4.73662C15.5545 4.9252 15.2101 5.25466 15.003 5.6688L9.85639 15.9621Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path opacity={0.5} d="M8.46574 15.3904C8.34609 15.6297 8.05925 15.7324 7.81489 15.6235L2.99232 13.4728C1.66857 12.8825 1.66857 11.1181 2.99232 10.5278L11.8901 6.55983C12.3188 6.36864 12.7508 6.82023 12.5409 7.24008L8.46574 15.3904Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgMapArrowLeft;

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
var SvgAdhesivePlaster2 = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M20.9094 13.3319L13.3319 20.9094C15.4517 22.5128 18.4829 22.3482 20.4155 20.4155C22.3482 18.4829 22.5128 15.4517 20.9094 13.3319Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path fillRule="evenodd" clipRule="evenodd" d="M12.2347 19.8852L19.8852 12.2347L11.7653 4.1148L4.1148 11.7653L12.2347 19.8852ZM9.87864 11.2929C10.2692 11.6834 10.2692 12.3166 9.87864 12.7071C9.48812 13.0976 8.85496 13.0976 8.46443 12.7071C8.07391 12.3166 8.07391 11.6834 8.46443 11.2929C8.85496 10.9024 9.48812 10.9024 9.87864 11.2929ZM12.7073 15.5355C13.0978 15.145 13.0978 14.5118 12.7073 14.1213C12.3167 13.7307 11.6836 13.7307 11.293 14.1213C10.9025 14.5118 10.9025 15.145 11.293 15.5355C11.6836 15.926 12.3167 15.926 12.7073 15.5355ZM12.7073 8.46452C13.0978 8.85505 13.0978 9.48821 12.7073 9.87874C12.3167 10.2693 11.6836 10.2693 11.293 9.87874C10.9025 9.48821 10.9025 8.85505 11.293 8.46452C11.6836 8.074 12.3167 8.074 12.7073 8.46452ZM15.5354 12.7071C15.9259 12.3166 15.9259 11.6834 15.5354 11.2929C15.1449 10.9024 14.5117 10.9024 14.1212 11.2929C13.7306 11.6834 13.7306 12.3166 14.1212 12.7071C14.5117 13.0976 15.1449 13.0976 15.5354 12.7071Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M3.09061 10.6682L10.6682 3.09061C8.54835 1.48717 5.51714 1.65179 3.58447 3.58447C1.65179 5.51714 1.48717 8.54835 3.09061 10.6682Z" fill={props.primaryColor}/>
  </react_native_svg_1.default>); };
exports.default = SvgAdhesivePlaster2;

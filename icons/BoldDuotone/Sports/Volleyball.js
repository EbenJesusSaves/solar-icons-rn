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
var SvgVolleyball = function (props) { return (<react_native_svg_1.default width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <react_native_svg_1.Path d="M10.5766 12.3991C9.64853 13.5799 8.49484 14.54 7.19986 15.2382C5.62198 11.4341 5.51513 7.26274 6.87932 3.40893C7.93127 2.78058 9.1083 2.33995 10.3642 2.1333L10.1849 2.55914C8.86607 5.69126 9.08193 9.23982 10.7467 12.1827L10.5766 12.3991Z" fill={props.primaryColor}/>
    <react_native_svg_1.Path d="M4.8586 5.00013C3.09033 6.80389 2 9.27469 2 12.0002C2 13.6176 2.38398 15.1453 3.06576 16.4971C4.01958 16.4042 4.94937 16.1875 5.83307 15.8579C4.37799 12.3759 4.05507 8.60468 4.86431 4.9943L4.8586 5.00013Z" fill={props.primaryColor}/>
    <react_native_svg_1.G opacity={0.7}>
      <react_native_svg_1.Path d="M12.0171 12.9932C13.94 13.0388 15.7856 13.5929 17.38 14.5626C14.4914 17.598 10.3916 19.7027 6.21503 20.1574C5.33563 19.5327 4.56159 18.7693 3.9248 17.8992C7.00233 17.4189 9.8119 15.7989 11.756 13.3254L12.0171 12.9932Z" fill={props.primaryColor}/>
      <react_native_svg_1.Path d="M20.4402 17.365C18.6653 20.1514 15.5485 21.9996 12 21.9996C10.7178 21.9996 9.49189 21.7583 8.36533 21.3186C12.2684 20.4474 15.9424 18.313 18.6152 15.4387C19.2956 15.9976 19.91 16.643 20.4402 17.365Z" fill={props.primaryColor}/>
    </react_native_svg_1.G>
    <react_native_svg_1.G opacity={0.4}>
      <react_native_svg_1.Path d="M21.6242 11.3581L21.6263 11.3601L21.9966 11.7327C21.999 11.8215 22.0001 11.9106 22.0001 11.9999C22.0001 13.3876 21.7175 14.7093 21.2066 15.9105C18.9643 13.2085 15.6377 11.5871 12.0813 11.4946C11.2525 10.0502 10.8303 8.43473 10.8281 6.81111C14.8827 6.8899 18.7528 8.51769 21.6242 11.3581Z" fill={props.primaryColor}/>
      <react_native_svg_1.Path d="M10.946 5.31334C11.0639 4.5752 11.2707 3.84586 11.5675 3.14096L12.0479 2C16.6315 2.02142 20.4865 5.12669 21.6446 9.34767C18.6557 6.83888 14.8812 5.4099 10.946 5.31334Z" fill={props.primaryColor}/>
    </react_native_svg_1.G>
  </react_native_svg_1.default>); };
exports.default = SvgVolleyball;

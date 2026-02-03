"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SolarIcon = void 0;
var React = require("react");
var index_1 = require("./index");

/**
 * SolarIcon - A unified icon component for Solar Icons
 * 
 * @param {string} name - The name of the icon (e.g., "Home", "ArrowDown", "Heart")
 * @param {string} [type="linear"] - The icon style: "bold" | "bold-duotone" | "broken" | "line-duotone" | "linear" | "outline"
 * @param {number} [size=24] - Shorthand for width and height
 * @param {string} [color] - Shorthand for primaryColor
 * @param {object} props - Additional SVG props (width, height, primaryColor, secondaryColor, etc.)
 * 
 * @example
 * // Basic usage
 * <SolarIcon name="Home" />
 * 
 * // With type
 * <SolarIcon name="Home" type="bold" />
 * 
 * // With size and color shortcuts
 * <SolarIcon name="Heart" type="bold" size={32} color="#ff0000" />
 * 
 * // With full props
 * <SolarIcon name="Home" type="bold-duotone" width={24} height={24} primaryColor="#000" secondaryColor="#ccc" />
 */
var SolarIcon = function (_a) {
    var name = _a.name, _b = _a.type, type = _b === void 0 ? "linear" : _b, size = _a.size, color = _a.color, props = __rest(_a, ["name", "type", "size", "color"]);
    
    var IconComponent = (0, index_1.getIconComponent)(type, name);
    
    if (!IconComponent) {
        if (__DEV__) {
            console.warn("SolarIcon: Icon \"".concat(name, "\" not found in type \"").concat(type, "\". Please check the icon name and type."));
        }
        return null;
    }
    
    // Apply size shorthand
    var width = props.width || size || 24;
    var height = props.height || size || 24;
    
    // Apply color shorthand
    var primaryColor = props.primaryColor || color;
    
    return React.createElement(IconComponent, Object.assign({}, props, { 
        width: width, 
        height: height,
        primaryColor: primaryColor 
    }));
};

exports.SolarIcon = SolarIcon;
exports.default = SolarIcon;

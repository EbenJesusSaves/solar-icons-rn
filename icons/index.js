"use strict";
// Auto-generated global icon index and types. Do not modify directly.
var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        var desc = Object.getOwnPropertyDescriptor(m, k);
        if (
          !desc ||
          ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)
        ) {
          desc = {
            enumerable: true,
            get: function () {
              return m[k];
            },
          };
        }
        Object.defineProperty(o, k2, desc);
      }
    : function (o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        o[k2] = m[k];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (o, v) {
        Object.defineProperty(o, "default", { enumerable: true, value: v });
      }
    : function (o, v) {
        o["default"] = v;
      });
var __importStar =
  (this && this.__importStar) ||
  (function () {
    var ownKeys = function (o) {
      ownKeys =
        Object.getOwnPropertyNames ||
        function (o) {
          var ar = [];
          for (var k in o)
            if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
          return ar;
        };
      return ownKeys(o);
    };
    return function (mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null)
        for (var k = ownKeys(mod), i = 0; i < k.length; i++)
          if (k[i] !== "default") __createBinding(result, mod, k[i]);
      __setModuleDefault(result, mod);
      return result;
    };
  })();
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.iconMap = exports.IconTypes = void 0;
exports.getIconComponent = getIconComponent;
exports.IconTypes = {
  Bold: "bold",
  BoldDuotone: "bold-duotone",
  Broken: "broken",
  LineDuotone: "line-duotone",
  Linear: "linear",
  Outline: "outline",
};
var BoldIcons = __importStar(require("./Bold"));
var BoldDuotoneIcons = __importStar(require("./BoldDuotone"));
var BrokenIcons = __importStar(require("./Broken"));
var LineDuotoneIcons = __importStar(require("./LineDuotone"));
var LinearIcons = __importStar(require("./Linear"));
var OutlineIcons = __importStar(require("./Outline"));
exports.iconMap =
  ((_a = {}),
  (_a[exports.IconTypes.Bold] = BoldIcons),
  (_a[exports.IconTypes.BoldDuotone] = BoldDuotoneIcons),
  (_a[exports.IconTypes.Broken] = BrokenIcons),
  (_a[exports.IconTypes.LineDuotone] = LineDuotoneIcons),
  (_a[exports.IconTypes.Linear] = LinearIcons),
  (_a[exports.IconTypes.Outline] = OutlineIcons),
  _a);
function getIconComponent(type, name) {
  var typeModule = exports.iconMap[type];
  for (var category in typeModule) {
    if (Object.prototype.hasOwnProperty.call(typeModule, category)) {
      var icons = typeModule[category];
      if (icons && name in icons) {
        return icons[name];
      }
    }
  }
  return undefined;
}
exports.getIconComponent = getIconComponent;
// SolarIcon component
var SolarIcon_1 = require("./SolarIcon");
exports.SolarIcon = SolarIcon_1.SolarIcon;

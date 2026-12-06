
	var global = (function () { return this })();	if (!global && typeof GameGlobal !== 'undefined') global = GameGlobal;	var pluginInfoMap = {};	;	global.requirePlugin = global.requirePlugin || function(path) {		    var position = path.indexOf('/');    		var alias = '';    		var pagePath = '';    		if (position !== -1) {    		    alias = path.substr(0, position);    		    pagePath = path.substr(position + 1, path.length);    		}    		else {    		    alias = path;    		}    		if (pluginInfoMap.hasOwnProperty(alias)) {    		    var realPath = '';    		    if (pagePath.length === 0) {    		        realPath =  '__plugin__/' + pluginInfoMap[alias].appid;    		        return require(realPath);    		    } else {    		        realPath = '__plugin__/' + pluginInfoMap[alias].appid + '/' + pagePath;    		        return require(realPath);    		    }    		}    		else {    		    console.error('not found alias: ', alias);    		    throw new Error('Plugin ' + alias + ' is not defined.')    		}	};	define("subpackages/spokesperson-code-bundle/game.js", function(require, module, exports){ 			
"use strict";

require("../../@babel/runtime/helpers/Arrayincludes");
var _wrapNativeSuper2 = require("../../@babel/runtime/helpers/wrapNativeSuper");
var _slicedToArray2 = require("../../@babel/runtime/helpers/slicedToArray");
var _createForOfIteratorHelper2 = require("../../@babel/runtime/helpers/createForOfIteratorHelper");
var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _assertThisInitialized2 = require("../../@babel/runtime/helpers/assertThisInitialized");
var _classCallCheck2 = require("../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../@babel/runtime/helpers/createClass");
var _possibleConstructorReturn2 = require("../../@babel/runtime/helpers/possibleConstructorReturn");
var _get2 = require("../../@babel/runtime/helpers/get");
var _getPrototypeOf2 = require("../../@babel/runtime/helpers/getPrototypeOf");
var _inherits2 = require("../../@babel/runtime/helpers/inherits");
var _typeof2 = require("../../@babel/runtime/helpers/typeof");
function _callSuper(_this, derived, args) {
  function isNativeReflectConstruct() {
    if (typeof Reflect === "undefined" || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if (typeof Proxy === "function") return true;
    try {
      return !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
    } catch (e) {
      return false;
    }
  }
  derived = _getPrototypeOf2(derived);
  return _possibleConstructorReturn2(_this, isNativeReflectConstruct() ? Reflect.construct(derived, args || [], _getPrototypeOf2(_this).constructor) : derived.apply(_this, args));
}
window.__require = function t(e, i, o) {
  function s(r, a) {
    if (!i[r]) {
      if (!e[r]) {
        var c = r.split("/");
        if (c = c[c.length - 1], !e[c]) {
          var d = "function" == typeof __require && __require;
          if (!a && d) return d(c, !0);
          if (n) return n(c, !0);
          throw new Error("Cannot find module '" + r + "'");
        }
        r = c;
      }
      var l = i[r] = {
        exports: {}
      };
      e[r][0].call(l.exports, function (t) {
        return s(e[r][1][t] || t);
      }, l, l.exports, t, e, i, o);
    }
    return i[r].exports;
  }
  for (var n = "function" == typeof __require && __require, r = 0; r < o.length; r++) s(o[r]);
  return s;
}({
  "dialog-spokesperson-access-rule": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "a8c3eHyS11OapwNHyo7TF1u", "dialog-spokesperson-access-rule");
    var o = this && this.__decorate || function (t, e, i, o) {
      var s,
        n = arguments.length,
        r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, i, r) : s(e, i)) || r);
      return n > 3 && r && Object.defineProperty(e, i, r), r;
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var s = t("../../script-bundle/common/dialog-bese/ui-dialog-closeable"),
      n = t("../../script-bundle/common/ui-button"),
      r = t("./spokesperson-manager"),
      _cc$_decorator = cc._decorator,
      a = _cc$_decorator.ccclass,
      c = _cc$_decorator.property;
    var d = /*#__PURE__*/function (_s$default) {
      function d() {
        var _this2;
        _classCallCheck2(this, d);
        _this2 = _callSuper(this, d, arguments), _this2.confirmBtn = null;
        return _this2;
      }
      _inherits2(d, _s$default);
      return _createClass2(d, [{
        key: "onLoad",
        value: function onLoad() {
          var _this3 = this;
          _get2(_getPrototypeOf2(d.prototype), "onLoad", this).call(this), this.confirmBtn && this.confirmBtn.onClick(function () {
            return _this3.onConfirm();
          }, 1e3);
        }
      }, {
        key: "init",
        value: function init(t) {}
      }, {
        key: "onConfirm",
        value: function onConfirm() {
          r.default.instance.proceedFromAccessRule();
        }
      }]);
    }(s.default);
    o([c(n.default)], d.prototype, "confirmBtn", void 0), d = o([a], d), i.default = d, cc._RF.pop();
  }, {
    "../../script-bundle/common/dialog-bese/ui-dialog-closeable": void 0,
    "../../script-bundle/common/ui-button": void 0,
    "./spokesperson-manager": "spokesperson-manager"
  }],
  "dialog-spokesperson-activity-rule": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "4e3e0x7KoVHJq6m8J13vy3k", "dialog-spokesperson-activity-rule");
    var o = this && this.__decorate || function (t, e, i, o) {
      var s,
        n = arguments.length,
        r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, i, r) : s(e, i)) || r);
      return n > 3 && r && Object.defineProperty(e, i, r), r;
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var s = t("../../script-bundle/common/dialog-bese/ui-dialog-closeable"),
      _cc$_decorator2 = cc._decorator,
      n = _cc$_decorator2.ccclass,
      r = _cc$_decorator2.property,
      a = "<b>\u300A\u7F8A\u4E86\u4E2A\u7F8A\u300B\u65B0\u6625\u4EE3\u8A00\u4EBA\u9009\u62D4\u6D3B\u52A8\u89C4\u5219</b>\n\n\u7F8A\u4E86\u4E2A\u7F8A\u65B0\u6625\u4EE3\u8A00\u4EBA\u9009\u62D4\u5927\u8D5B\u5F00\u542F\uFF01\u5168\u4F53\u73A9\u5BB6\u540C\u53F0\u7ADE\u9009\uFF01\u63D0\u4EA4\u4F60\u7684\u6545\u4E8B\u3001\u7167\u7247\u3001\u5373\u53EF\u53C2\u8D5B\uFF0163\u4E07\u4EE3\u8A00\u57FA\u91D1\uFF0C\u6210\u4E3A\u7F8A\u4E86\u4E2A\u7F8A\u65B0\u6625\u4EE3\u8A00\u4EBA\uFF01\n\u4E3B\u529E\u5355\u4F4D\uFF1A\u5317\u4EAC\u7B80\u6E38\u79D1\u6280\u6709\u9650\u516C\u53F8\uFF08\u4EE5\u4E0B\u7B80\u79F0\u201C\u4E3B\u529E\u65B9\u201D\uFF09\n\u6D3B\u52A8\u6027\u8D28\u8BF4\u660E\uFF1A\u672C\u6D3B\u52A8\u4E3A\u300A\u7F8A\u4E86\u4E2A\u7F8A\u300B\u65B0\u6625\u4EE3\u8A00\u4EBA\u516C\u5F00\u9009\u62D4\u6D3B\u52A8\u3002\u6D3B\u52A8\u671F\u95F4\uFF0C\u7B26\u5408\u6761\u4EF6\u7684\u73A9\u5BB6\u53EF\u4EE5\u63D0\u4EA4\u672C\u4EBA\u7167\u7247\u53CA\u4E0E\u300A\u7F8A\u4E86\u4E2A\u7F8A\u300B\u76F8\u5173\u7684\u6545\u4E8B\u53C2\u4E0E\u65B0\u6625\u4EE3\u8A00\u4EBA\u9009\u62D4\u3002\u5BA1\u6838\u901A\u8FC7\u7684\u73A9\u5BB6\u8FDB\u5165\u7EDF\u4E00\u6295\u7968\u699C\u5355\uFF0C\u5E76\u6309\u7167\u6700\u7EC8\u6709\u6548\u7968\u6570\u786E\u5B9A\u6392\u540D\u3002\u6392\u540D\u524D\u5341\u540D\u7684\u73A9\u5BB6\u7ECF\u8D44\u683C\u6838\u9A8C\u5E76\u7B7E\u7F72\u300A\u4EE3\u8A00\u670D\u52A1\u5408\u540C\u300B\u540E\uFF0C\u6210\u4E3A\u300A\u7F8A\u4E86\u4E2A\u7F8A\u300B\u65B0\u6625\u4EE3\u8A00\u4EBA\u3002\n\n<b>\u4E00\u3001\u5956\u52B1\u8BBE\u7F6E</b>\n\n1.\u201C\u7F8A\u4E86\u4E2A\u7F8A\u95EA\u8000\u4EE3\u8A00\u4EBA\u201D\uFF1A\u6D3B\u52A8\u6700\u7EC8\u6709\u6548\u7968\u6570\u6392\u540D\u524D\u4E94\u540D\u7684\u73A9\u5BB6\u7ECF\u8EAB\u4EFD\u53CA\u8D44\u683C\u6838\u9A8C\u901A\u8FC7\u540E\uFF0C\u53D6\u5F97\u201C\u7F8A\u4E86\u4E2A\u7F8A\u95EA\u8000\u4EE3\u8A00\u4EBA\u201D\u62DF\u7B7E\u7EA6\u8D44\u683C\u3002\u4E3B\u529E\u65B9\u5C06\u5206\u522B\u4E0E\u5176\u7B7E\u7F72\u300A\u4EE3\u8A00\u670D\u52A1\u5408\u540C\u300B\uFF0C\u524D\u4E94\u540D\u73A9\u5BB6\u53EF\u83B7\u5F97\u6E38\u620F\u5185\u7684\u4E13\u5C5E\u5F62\u8C61\u7F8A\u5E76\u83B7\u5F97\u6E38\u620F\u5185\u66DD\u5149\u4E0E\u5BA3\u4F20\u3002\n\u5404\u540D\u6B21\u5BF9\u5E94\u7684\u7A0E\u524D\u4EE3\u8A00\u670D\u52A1\u8D39\u5982\u4E0B\uFF1A\n\u7B2C\u4E00\u540D20\u4E07\u5143\uFF0C\u7B2C\u4E8C\u540D15\u4E07\u5143\uFF0C\u7B2C\u4E09\u540D10\u4E07\u5143\uFF0C\u7B2C\u56DB\u540D8\u4E07\u5143\uFF0C\u7B2C\u4E94\u540D5\u4E07\u5143\u3002\n\n\u4E0A\u8FF0\u6B3E\u9879\u4E3A\u83B7\u9009\u73A9\u5BB6\u63D0\u4F9B\u4EE3\u8A00\u670D\u52A1\u5E76\u4F5C\u51FA\u76F8\u5173\u6388\u6743\u7684\u5408\u540C\u5BF9\u4EF7\uFF0C\u4E0D\u662F\u4EC5\u56E0\u53D6\u5F97\u7968\u6570\u6392\u540D\u800C\u65E0\u6761\u4EF6\u53D1\u653E\u7684\u5956\u91D1\u3002\u4EE3\u8A00\u670D\u52A1\u8D39\u5C06\u5728\u4EE3\u8A00\u5C65\u884C\u671F\u5185\u5206\u671F\u53D1\u653E\uFF0C\u5177\u4F53\u670D\u52A1\u5185\u5BB9\u3001\u6388\u6743\u8303\u56F4\u3001\u4ED8\u6B3E\u65F6\u95F4\u53CA\u5176\u4ED6\u4E8B\u9879\u4EE5\u300A\u4EE3\u8A00\u670D\u52A1\u5408\u540C\u300B\u7EA6\u5B9A\u4E3A\u51C6\u3002\n\n2.\u201C\u4EBA\u6C14\u63A8\u8350\u5B98\u201D\uFF1A\u6D3B\u52A8\u6700\u7EC8\u6709\u6548\u7968\u6570\u6392\u540D\u7B2C\u516D\u540D\u81F3\u7B2C\u5341\u540D\u7684\u73A9\u5BB6\u83B7\u5F97\u201C\u4EBA\u6C14\u63A8\u8350\u5B98\u201D\u79F0\u53F7\uFF0C\u7ECF\u8EAB\u4EFD\u53CA\u8D44\u683C\u6838\u9A8C\u901A\u8FC7\u540E\u53D6\u5F97\u62DF\u7B7E\u7EA6\u8D44\u683C\uFF0C\u4E3B\u529E\u65B9\u5C06\u5206\u522B\u4E0E\u5176\u7B7E\u7F72\u300A\u4EE3\u8A00\u670D\u52A1\u5408\u540C\u300B\uFF0C\u53EF\u83B7\u5F97\u7F8A\u4E86\u4E2A\u7F8A\u5468\u8FB9\u5956\u52B1+\u7A0E\u524D\u4EE3\u8A00\u670D\u52A1\u8D391\u4E07\u5143\u3002\n\u8BE51\u4E07\u5143\u540C\u6837\u4E3A\u83B7\u9009\u73A9\u5BB6\u63D0\u4F9B\u4EE3\u8A00\u670D\u52A1\u5E76\u4F5C\u51FA\u76F8\u5173\u6388\u6743\u7684\u5408\u540C\u5BF9\u4EF7\uFF0C\u4E0D\u662F\u4EC5\u56E0\u53D6\u5F97\u7968\u6570\u6392\u540D\u800C\u65E0\u6761\u4EF6\u53D1\u653E\u7684\u5956\u91D1\u3002\u4EE3\u8A00\u670D\u52A1\u8D39\u5C06\u5728\u4EE3\u8A00\u5C65\u884C\u671F\u5185\u5206\u671F\u53D1\u653E\uFF0C\u5177\u4F53\u670D\u52A1\u5185\u5BB9\u3001\u6388\u6743\u8303\u56F4\u3001\u4ED8\u6B3E\u65F6\u95F4\u3001\u5206\u671F\u8282\u70B9\u53CA\u5176\u4ED6\u4E8B\u9879\u4EE5\u300A\u4EE3\u8A00\u670D\u52A1\u5408\u540C\u300B\u7EA6\u5B9A\u4E3A\u51C6\u3002\n\n<b>\u4E8C\u3001\u6D3B\u52A8\u65F6\u95F4</b>\n\n1.\u6295\u7A3F\u5F81\u96C6\u671F\uFF1A2026\u5E7411\u670816\u65E510:00\u81F32026\u5E7411\u670825\u65E523:59\uFF1B\n2.\u5927\u4F17\u6295\u7968\u671F\uFF1A2026\u5E7411\u670826\u65E500:00\u81F32026\u5E7412\u670822\u65E523:59\uFF1B\n3.\u7ED3\u679C\u516C\u793A\u671F\uFF1A\u81EA2027\u5E741\u67081\u65E5\u8D77\u8FDB\u884C\u7968\u6570\u6838\u9A8C\u5E76\u516C\u793A\u62DF\u83B7\u9009\u540D\u5355\uFF0C\u5177\u4F53\u65F6\u95F4\u4EE5\u4E3B\u529E\u65B9\u516C\u544A\u4E3A\u51C6\uFF1B\u516C\u544A\u65F6\u95F41\u67081\u65E5\u2014\u20141\u670815\u65E5\u3002\n4.\u672C\u89C4\u5219\u6240\u79F0\u65F6\u95F4\u5747\u4E3A\u5317\u4EAC\u65F6\u95F4\u3002\n\n<b>\u4E09\u3001\u53C2\u4E0E\u6761\u4EF6\u53CA\u6295\u7A3F\u8981\u6C42</b>\n\n1.\u62A5\u540D\u73A9\u5BB6\u5E94\u5F53\u5728\u62A5\u540D\u622A\u6B62\u65E5\u524D\u5E74\u6EE118\u5468\u5C81\uFF0C\u5177\u6709\u5B8C\u5168\u6C11\u4E8B\u884C\u4E3A\u80FD\u529B\uFF0C\u5E76\u5DF2\u5B9E\u9645\u6CE8\u518C\u548C\u4F7F\u7528\u300A\u7F8A\u4E86\u4E2A\u7F8A\u300B\u6E38\u620F\uFF1B\n2.\u6BCF\u540D\u73A9\u5BB6\u4EC5\u53EF\u4F7F\u7528\u672C\u4EBA\u4E00\u4E2A\u6709\u6548\u8D26\u53F7\u62A5\u540D\uFF0C\u4E0D\u5F97\u5192\u7528\u4ED6\u4EBA\u8EAB\u4EFD\u6216\u8005\u4EE3\u66FF\u4ED6\u4EBA\u53C2\u52A0\u6D3B\u52A8\uFF1B\n3.\u73A9\u5BB6\u53EF\u4EE5\u6309\u7167\u6D3B\u52A8\u6307\u5F15\u63D0\u4EA4\u672C\u4EBA\u7167\u7247\u3001\u81EA\u6211\u4ECB\u7ECD\u53CA\u4E0E\u300A\u7F8A\u4E86\u4E2A\u7F8A\u300B\u76F8\u5173\u7684\u6545\u4E8B\uFF0C\u5185\u5BB9\u53EF\u4EE5\u5305\u62EC\u73A9\u6897\u3001COS\u3001\u6311\u6218\u901A\u5173\u3001\u521B\u610F\u4E8C\u521B\u7B49\uFF1B\n\n4.\u6295\u7A3F\u5185\u5BB9\u5E94\u5F53\u771F\u5B9E\u3001\u5065\u5EB7\u3001\u5408\u6CD5\uFF0C\u4E0D\u5F97\u542B\u6709\u8FDD\u6CD5\u8FDD\u89C4\u6216\u8005\u53EF\u80FD\u635F\u5BB3\u4ED6\u4EBA\u5408\u6CD5\u6743\u76CA\u7684\u5185\u5BB9\u3002\u4F7F\u7528\u7B2C\u4E09\u65B9\u97F3\u4E50\u3001\u5B57\u4F53\u3001\u56FE\u7247\u3001\u89C6\u9891\u7247\u6BB5\u6216\u8005\u51FA\u73B0\u5176\u4ED6\u53EF\u8BC6\u522B\u81EA\u7136\u4EBA\u7684\uFF0C\u73A9\u5BB6\u5E94\u5F53\u4E8B\u5148\u53D6\u5F97\u5FC5\u8981\u6388\u6743\uFF1B\n5.\u4E3B\u529E\u65B9\u53CA\u5176\u5173\u8054\u516C\u53F8\u7684\u5728\u804C\u5458\u5DE5\uFF0C\u4EE5\u53CA\u53C2\u4E0E\u672C\u6D3B\u52A8\u7B56\u5212\u3001\u5BA1\u6838\u3001\u8FD0\u8425\u548C\u6570\u636E\u6838\u9A8C\u7684\u76F8\u5173\u4EBA\u5458\uFF0C\u4E0D\u5F97\u53C2\u52A0\u672C\u6D3B\u52A8\u3002\n\n<b>\u56DB\u3001\u6295\u7968\u53CA\u6392\u540D\u89C4\u5219</b>\n\n1.\u5BA1\u6838\u901A\u8FC7\u7684\u73A9\u5BB6\u7EDF\u4E00\u8FDB\u5165\u6295\u7968\u699C\u5355\uFF1B\n2.\u540C\u4E00\u6709\u6548\u6E38\u620F\u8D26\u53F7\u6BCF\u65E5\u6700\u591A\u6295\u51FA10\u7968\uFF0C\u5BF9\u540C\u4E00\u53C2\u8D5B\u73A9\u5BB6\u6BCF\u65E5\u6700\u591A\u62951\u7968\uFF0C\u5F53\u65E5\u672A\u4F7F\u7528\u7968\u6570\u4E0D\u7D2F\u8BA1\u81F3\u6B21\u65E5\uFF1B\n3.\u6D3B\u52A8\u671F\u95F4\u5C55\u793A\u7684\u7968\u6570\u53CA\u6392\u540D\u4E3A\u9636\u6BB5\u6027\u6570\u636E\uFF0C\u6700\u7EC8\u6392\u540D\u4EE5\u6295\u7968\u7ED3\u675F\u540E\u7ECF\u4E3B\u529E\u65B9\u6838\u9A8C\u7684\u6709\u6548\u7968\u6570\u4E3A\u51C6\uFF1B\n\n4.\u51FA\u73B0\u6709\u6548\u7968\u6570\u76F8\u540C\u7684\uFF0C\u4F9D\u6B21\u6309\u7167\u72EC\u7ACB\u6709\u6548\u6295\u7968\u8D26\u53F7\u6570\u91CF\u8F83\u591A\u8005\u3001\u8F83\u65E9\u8FBE\u5230\u6700\u7EC8\u6709\u6548\u7968\u6570\u8005\u786E\u5B9A\u6392\u540D\uFF1B\n5.\u4E25\u7981\u4F7F\u7528\u5237\u7968\u8F6F\u4EF6\u3001\u811A\u672C\u3001\u865A\u5047\u8D26\u53F7\u3001\u6216\u8005\u5176\u4ED6\u4E0D\u6B63\u5F53\u65B9\u5F0F\u83B7\u53D6\u7968\u6570\u3002\u7ECF\u6838\u9A8C\u5C5E\u4E8E\u65E0\u6548\u7968\u7684\uFF0C\u4E3B\u529E\u65B9\u6709\u6743\u6263\u9664\n6.\u73A9\u5BB6\u4E0A\u4F20\u4F5C\u54C1\u9700\u586B\u5199\u8054\u7CFB\u65B9\u5F0F\uFF0C\u771F\u5B9E\u59D3\u540D\uFF0C\u65B9\u4FBF\u83B7\u5956\u540E\u5DE5\u4F5C\u4EBA\u5458\u8054\u7CFB\u3002\n\n<b>\u4E94\u3001\u8EAB\u4EFD\u6838\u9A8C\u53CA\u4EE3\u8A00\u5408\u4F5C</b>\n\n1.\u4E3B\u529E\u65B9\u5728\u6295\u7968\u524D\u5BF9\u6295\u7A3F\u6750\u6599\u8FDB\u884C\u521D\u6B65\u5BA1\u6838\u3002\u521D\u5BA1\u901A\u8FC7\u4E0D\u4EE3\u8868\u4E3B\u529E\u65B9\u5DF2\u7ECF\u5B8C\u6210\u5BF9\u73A9\u5BB6\u771F\u5B9E\u8EAB\u4EFD\u3001\u7167\u7247\u6765\u6E90\u53CA\u5168\u90E8\u6743\u5229\u72B6\u51B5\u7684\u5B9E\u8D28\u6838\u9A8C\uFF1B\n2.\u8FDB\u5165\u62DF\u83B7\u9009\u540D\u5355\u7684\u73A9\u5BB6\uFF08\u6392\u540D\u7B2C1-10\u540D\uFF09\u5E94\u5F53\u914D\u5408\u4E3B\u529E\u65B9\u5B8C\u6210\u8EAB\u4EFD\u8BC1\u4EF6\u6838\u9A8C\u3001\u771F\u4EBA\u89C6\u9891\u6838\u9A8C\uFF0C\u5E76\u6839\u636E\u8981\u6C42\u63D0\u4F9B\u672A\u7ECF\u5B9E\u8D28\u4FEE\u6539\u7684\u539F\u59CB\u7167\u7247\u3001\u89C6\u9891\u6216\u8005\u5176\u4ED6\u771F\u5B9E\u6027\u8BC1\u660E\uFF1B\n3.\u7ECF\u6838\u9A8C\u53D1\u73B0\u73A9\u5BB6\u4F7F\u7528\u4ED6\u4EBA\u7167\u7247\u3001\u5192\u7528\u4ED6\u4EBA\u8EAB\u4EFD\u3001\u4F7F\u7528AI\u865A\u6784\u672C\u4EBA\u5F62\u8C61\u3001\u65E0\u6CD5\u8BC1\u660E\u6295\u7A3F\u4EBA\u7269\u4E3A\u5176\u672C\u4EBA\uFF0C\u6216\u8005\u5B58\u5728\u5237\u7968\u53CA\u5176\u4ED6\u8FDD\u89C4\u884C\u4E3A\u7684\uFF0C\u4E3B\u529E\u65B9\u6709\u6743\u53D6\u6D88\u5176\u8D44\u683C\uFF0C\u5E76\u6309\u7167\u6709\u6548\u7968\u6570\u6392\u540D\u4F9D\u6B21\u9012\u8865\uFF1B\n\n4.\u62DF\u83B7\u9009\u540D\u5355\u516C\u793A\u671F\u4E3A5\u4E2A\u81EA\u7136\u65E5\u3002\u4EFB\u4F55\u5355\u4F4D\u6216\u8005\u4E2A\u4EBA\u53EF\u4EE5\u901A\u8FC7\u3010\u5B98\u65B9\u5BA2\u670D\u6E20\u9053\u3011\u63D0\u51FA\u5F02\u8BAE\u5E76\u63D0\u4EA4\u8BC1\u660E\u6750\u6599\uFF1B\n5.\u6392\u540D\u524D\u5341\u540D\u7684\u73A9\u5BB6\u5E94\u5F53\u5728\u4E3B\u529E\u65B9\u901A\u77E5\u7684\u671F\u9650\u5185\u7B7E\u7F72\u300A\u4EE3\u8A00\u670D\u52A1\u5408\u540C\u300B\u3002\u5408\u540C\u7B7E\u7F72\u540E\uFF0C\u73A9\u5BB6\u6B63\u5F0F\u6210\u4E3A\u672C\u6B21\u6D3B\u52A8\u7684\u65B0\u6625\u4EE3\u8A00\u4EBA\uFF1B\n6.\u83B7\u9009\u73A9\u5BB6\u5E94\u5F53\u6309\u7167\u300A\u4EE3\u8A00\u670D\u52A1\u5408\u540C\u300B\u7EA6\u5B9A\uFF0C\u914D\u5408\u5B8C\u6210\u65B0\u6625\u77ED\u89C6\u9891\u3001\u5BA3\u4F20\u6D77\u62A5\u3001\u76F4\u64AD\u4E92\u52A8\u3001\u4E13\u5C5E\u6E38\u620F\u5F62\u8C61\u5236\u4F5C\u53CA\u5176\u4ED6\u4EE3\u8A00\u670D\u52A1\u3002\u73A9\u5BB6\u62D2\u7EDD\u6216\u8005\u903E\u671F\u672A\u7B7E\u7F72\u5408\u540C\uFF0C\u6216\u8005\u65E0\u6CD5\u5C65\u884C\u57FA\u672C\u4EE3\u8A00\u4E49\u52A1\u7684\uFF0C\u89C6\u4E3A\u653E\u5F03\u4EE3\u8A00\u5408\u4F5C\u8D44\u683C\uFF0C\u4E3B\u529E\u65B9\u53EF\u4EE5\u6309\u7167\u6392\u540D\u4F9D\u6B21\u9012\u8865\uFF1B\n\n7.\u4EE3\u8A00\u670D\u52A1\u8D39\u4E3A\u83B7\u9009\u73A9\u5BB6\u63D0\u4F9B\u4EE3\u8A00\u670D\u52A1\u5E76\u4F5C\u51FA\u76F8\u5173\u6388\u6743\u7684\u5408\u540C\u5BF9\u4EF7\uFF0C\u987B\u4EE5\u7B7E\u7F72\u53CA\u5C65\u884C\u300A\u4EE3\u8A00\u670D\u52A1\u5408\u540C\u300B\u4E3A\u652F\u4ED8\u524D\u63D0\uFF0C\u4EE3\u8A00\u670D\u52A1\u8D39\u5C06\u5728\u4EE3\u8A00\u5C65\u884C\u671F\u5185\u5206\u671F\u53D1\u653E\uFF0C\u5177\u4F53\u4ED8\u6B3E\u6761\u4EF6\u53CA\u65F6\u95F4\u4EE5\u5408\u540C\u7EA6\u5B9A\u4E3A\u51C6\uFF1B\n8.\u672C\u89C4\u5219\u6240\u5217\u4EE3\u8A00\u670D\u52A1\u8D39\u5747\u4E3A\u7A0E\u524D\u91D1\u989D\uFF0C\u76F8\u5173\u7A0E\u8D39\u7531\u83B7\u9009\u73A9\u5BB6\u4F9D\u6CD5\u627F\u62C5\u3002\u4E3B\u529E\u65B9\u5C06\u6839\u636E\u9002\u7528\u6CD5\u5F8B\u5C65\u884C\u4EE3\u6263\u4EE3\u7F34\u4E49\u52A1\uFF0C\u5B9E\u9645\u5230\u8D26\u91D1\u989D\u4E3A\u4F9D\u6CD5\u6263\u9664\u76F8\u5173\u7A0E\u8D39\u540E\u7684\u91D1\u989D\u3002\n\n<b>\u516D\u3001\u672C\u4EBA\u5F62\u8C61\u53CAAI\u751F\u6210\u5185\u5BB9</b>\n\n1.\u73A9\u5BB6\u5E94\u5F53\u4FDD\u8BC1\u6295\u7A3F\u7167\u7247\u4E2D\u7684\u4E3B\u8981\u4EBA\u7269\u4E3A\u672C\u4EBA\uFF0C\u4E0D\u5F97\u4F7F\u7528\u4ED6\u4EBA\u7167\u7247\u6216\u8005\u8EAB\u4EFD\u4FE1\u606F\u53C2\u52A0\u6D3B\u52A8\uFF1B\n2.\u7528\u4E8E\u5C55\u793A\u73A9\u5BB6\u672C\u4EBA\u5F62\u8C61\u7684\u7167\u7247\u5E94\u5F53\u4EE5\u672C\u4EBA\u771F\u5B9E\u62CD\u6444\u7D20\u6750\u4E3A\u57FA\u7840\uFF0C\u4E0D\u5F97\u4F7F\u7528AI\u751F\u6210\u865A\u6784\u4EBA\u7269\u3001AI\u6362\u8138\u3001\u4ED6\u4EBA\u8096\u50CF\u5408\u6210\u3001\u58F0\u97F3\u514B\u9686\u6216\u8005\u5176\u4ED6\u53EF\u80FD\u4F7F\u516C\u4F17\u8BEF\u8BA4\u73A9\u5BB6\u771F\u5B9E\u8EAB\u4EFD\u7684\u6280\u672F\uFF1B\n\n3.\u6295\u7968\u671F\u95F4\uFF0C\u4EFB\u4F55\u4EBA\u53D1\u73B0\u73A9\u5BB6\u5192\u7528\u4ED6\u4EBA\u8EAB\u4EFD\u3001\u4F7F\u7528\u4ED6\u4EBA\u7167\u7247\u6216\u8005\u8FDD\u89C4\u4F7F\u7528AI\u751F\u6210\u5185\u5BB9\u7684\uFF0C\u53EF\u4EE5\u901A\u8FC7\u3010\u5B98\u65B9\u5BA2\u670D\u6E20\u9053\u3011\u6295\u8BC9\u3002\u4E3B\u529E\u65B9\u6709\u6743\u8981\u6C42\u73A9\u5BB6\u9650\u671F\u8BF4\u660E\uFF0C\u5E76\u6839\u636E\u6838\u9A8C\u60C5\u51B5\u91C7\u53D6\u6682\u7F13\u5C55\u793A\u3001\u5220\u9664\u6295\u7A3F\u6216\u8005\u53D6\u6D88\u8D44\u683C\u7B49\u63AA\u65BD\uFF1B\n4.\u56E0\u73A9\u5BB6\u5192\u7528\u4ED6\u4EBA\u8EAB\u4EFD\u3001\u8096\u50CF\uFF0C\u63D0\u4EA4\u865A\u5047\u6750\u6599\u6216\u8005\u6295\u7A3F\u5185\u5BB9\u4FB5\u72AF\u7B2C\u4E09\u65B9\u5408\u6CD5\u6743\u76CA\u4EA7\u751F\u7684\u6295\u8BC9\u3001\u7EA0\u7EB7\u53CA\u635F\u5931\uFF0C\u7531\u8BE5\u73A9\u5BB6\u4F9D\u6CD5\u627F\u62C5\u8D23\u4EFB\uFF1B\u7ED9\u4E3B\u529E\u65B9\u9020\u6210\u635F\u5931\u7684\uFF0C\u4E3B\u529E\u65B9\u6709\u6743\u4F9D\u6CD5\u8FFD\u507F\u3002\n\n<b>\u4E03\u3001\u6295\u7A3F\u6750\u6599\u53CA\u4EE3\u8A00\u4EBA\u5F62\u8C61\u4F7F\u7528</b>\n\n1.\u62A5\u540D\u73A9\u5BB6\u540C\u610F\u4E3B\u529E\u65B9\u5728\u672C\u6D3B\u52A8\u5BA1\u6838\u3001\u6295\u7A3F\u5C55\u793A\u3001\u516C\u5F00\u6295\u7968\u3001\u7ED3\u679C\u516C\u793A\u53CA\u6D3B\u52A8\u5BA3\u4F20\u6240\u5FC5\u8981\u7684\u8303\u56F4\u5185\uFF0C\u4F7F\u7528\u3001\u5C55\u793A\u548C\u4F20\u64AD\u5176\u6635\u79F0\u3001\u8096\u50CF\u3001\u58F0\u97F3\u3001\u6545\u4E8B\u3001\u7167\u7247\u3001\u89C6\u9891\u53CA\u5176\u4ED6\u6295\u7A3F\u6750\u6599\uFF1B\n2.\u6392\u540D\u524D\u5341\u540D\u7684\u83B7\u9009\u73A9\u5BB6\u5E94\u5F53\u5728\u300A\u4EE3\u8A00\u670D\u52A1\u5408\u540C\u300B\u4E2D\u53E6\u884C\u6388\u6743\u4E3B\u529E\u65B9\uFF0C\u5728\u7EA6\u5B9A\u671F\u9650\u5185\u5C06\u5176\u59D3\u540D\u3001\u6635\u79F0\u3001\u8096\u50CF\u3001\u58F0\u97F3\u3001\u6295\u7A3F\u6750\u6599\u53CA\u4EE3\u8A00\u670D\u52A1\u6210\u679C\u7528\u4E8E\u300A\u7F8A\u4E86\u4E2A\u7F8A\u300B\u6E38\u620F\u5185\u5C55\u793A\u53CA\u6E38\u620F\u5916\u5BA3\u4F20\uFF1B\n\n3.\u4E3B\u529E\u65B9\u53EF\u4EE5\u6839\u636E\u83B7\u9009\u73A9\u5BB6\u7684\u771F\u5B9E\u5F62\u8C61\u8FDB\u884C\u5FC5\u8981\u7684\u5361\u901A\u5316\u3001\u6E38\u620F\u5316\u53CA\u827A\u672F\u5316\u6539\u7F16\uFF0C\u5236\u4F5C\u4E13\u5C5E\u6E38\u620F\u5F62\u8C61\u3002\u4EE3\u8A00\u5408\u4F5C\u53CA\u5F62\u8C61\u6388\u6743\u671F\u9650\u539F\u5219\u4E0A\u4E3A\u300A\u4EE3\u8A00\u670D\u52A1\u5408\u540C\u300B\u751F\u6548\u4E4B\u65E5\u8D77\u4E00\u5E74\uFF0C\u5177\u4F53\u4F7F\u7528\u65B9\u5F0F\u53CA\u6388\u6743\u8303\u56F4\u4EE5\u5408\u540C\u7EA6\u5B9A\u4E3A\u51C6\uFF1B\n\n<b>\u516B\u3001\u5176\u4ED6</b>\n\n1.\u73A9\u5BB6\u63D0\u4EA4\u62A5\u540D\uFF0C\u5373\u8868\u793A\u5DF2\u7ECF\u9605\u8BFB\u3001\u7406\u89E3\u5E76\u540C\u610F\u9075\u5B88\u672C\u89C4\u5219\uFF1B\n2.\u672C\u89C4\u5219\u4E0E\u5176\u4ED6\u6D3B\u52A8\u5BA3\u4F20\u5185\u5BB9\u4E0D\u4E00\u81F4\u7684\uFF0C\u4EE5\u672C\u89C4\u5219\u4E3A\u51C6\uFF1B\u672C\u89C4\u5219\u672A\u5C3D\u4E8B\u9879\uFF0C\u4EE5\u4E3B\u529E\u65B9\u540E\u7EED\u516C\u544A\u53CA\u83B7\u9009\u73A9\u5BB6\u7B7E\u7F72\u7684\u300A\u4EE3\u8A00\u670D\u52A1\u5408\u540C\u300B\u4E3A\u51C6\uFF1B\n3.\u56E0\u672C\u6D3B\u52A8\u4EA7\u751F\u7684\u4E89\u8BAE\uFF0C\u53CC\u65B9\u4F18\u5148\u53CB\u597D\u534F\u5546\uFF1B\u534F\u5546\u4E0D\u6210\uFF0C\u5411\u4E3B\u529E\u65B9\u6240\u5728\u5730\u6709\u7BA1\u8F96\u6743\u7684\u4EBA\u6C11\u6CD5\u9662\u63D0\u8D77\u8BC9\u8BBC\uFF1B\n4.\u6D3B\u52A8\u54A8\u8BE2\u3001\u6295\u8BC9\u53CA\u5F02\u8BAE\u53D7\u7406\u6E20\u9053\u4E3A\uFF1A\u3010\u5B98\u65B9\u5BA2\u670D\u6E20\u9053\u3011\u3002".split("\n\n");
    var c = /*#__PURE__*/function (_s$default2) {
      function c() {
        var _this4;
        _classCallCheck2(this, c);
        _this4 = _callSuper(this, c, arguments), _this4.scrollView = null, _this4.paragraphTemplate = null, _this4.nextBlock = 0;
        return _this4;
      }
      _inherits2(c, _s$default2);
      return _createClass2(c, [{
        key: "onEnable",
        value: function onEnable() {
          this.nextBlock < a.length && this.schedule(this.appendBlock, 0);
        }
      }, {
        key: "onDisable",
        value: function onDisable() {
          this.unschedule(this.appendBlock);
        }
      }, {
        key: "appendBlock",
        value: function appendBlock() {
          var t = a[this.nextBlock++],
            e = cc.instantiate(this.paragraphTemplate.node),
            i = e.getComponent(cc.Label),
            o = t.startsWith("<b>");
          i.enableBold = o, i.string = o ? t.slice(3, -4) : t, this.scrollView.content.addChild(e), e.active = !0, this.nextBlock === a.length && this.unschedule(this.appendBlock);
        }
      }]);
    }(s.default);
    o([r(cc.ScrollView)], c.prototype, "scrollView", void 0), o([r(cc.Label)], c.prototype, "paragraphTemplate", void 0), c = o([n], c), i.default = c, cc._RF.pop();
  }, {
    "../../script-bundle/common/dialog-bese/ui-dialog-closeable": void 0
  }],
  "dialog-spokesperson-comment": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "5d7f5x/QglCfYM2nBU9J8zX", "dialog-spokesperson-comment");
    var o = this && this.__decorate || function (t, e, i, o) {
      var s,
        n = arguments.length,
        r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, i, r) : s(e, i)) || r);
      return n > 3 && r && Object.defineProperty(e, i, r), r;
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var s = t("../../script-bundle/common/dialog-bese/ui-dialog-closeable"),
      n = t("../../script-bundle/common/ui-button"),
      r = t("../../script-bundle/spokesperson_act/SpokespersonLobbyPage"),
      a = t("./spokesperson-submit-rules"),
      c = t("../../script-bundle/network/core/cancel"),
      d = t("../../script-bundle/spokesperson_act/SpokespersonRuntime"),
      l = t("../../script-bundle/spokesperson_act/SpokespersonLobbyState"),
      h = t("./spokesperson-sg-client"),
      _cc$_decorator3 = cc._decorator,
      u = _cc$_decorator3.ccclass,
      p = _cc$_decorator3.property,
      m = "\u8BC4\u8BBA\u529F\u80FD\u6682\u4E0D\u53EF\u7528",
      f = "\u8BC4\u8BBA\u8F93\u5165\u6682\u4E0D\u53EF\u7528",
      v = "\u5F53\u524D\u9636\u6BB5\u4E0D\u53EF\u64CD\u4F5C";
    function g(t) {
      switch (t) {
        case "unavailable":
          return {
            status: m,
            placeholder: f
          };
        case "blocked":
          return {
            status: v,
            placeholder: v
          };
        case "vote":
          return {
            status: m,
            placeholder: f
          };
        default:
          return t;
      }
    }
    var b = /*#__PURE__*/function (_s$default3) {
      function b() {
        var _this5;
        _classCallCheck2(this, b);
        _this5 = _callSuper(this, b, arguments), _this5.titleLabel = null, _this5.listScroll = null, _this5.content = null, _this5.itemPrefab = null, _this5.stateLayer = null, _this5.loadingNode = null, _this5.emptyNode = null, _this5.unavailableNode = null, _this5.errorNode = null, _this5.errorLabel = null, _this5.retryBtn = null, _this5.composerRoot = null, _this5.inputPlaceholderLabel = null, _this5.targetLabel = null, _this5.counterLabel = null, _this5.statusLabel = null, _this5._draft = "", _this5._replyToId = null, _this5._generation = 0, _this5._comments = [], _this5._loadState = "unavailable";
        return _this5;
      }
      _inherits2(b, _s$default3);
      return _createClass2(b, [{
        key: "init",
        value: function init(t) {
          var _this6 = this;
          var e, i, o;
          this.clearRead(), this._closed = null == t ? void 0 : t.onClose;
          var s = null === (e = r.getSpokespersonLobbyState()) || void 0 === e ? void 0 : e.activity,
            n = s && (null == t ? void 0 : t.activityId) === s.id ? s.phase : void 0,
            u = g(a.statShellMode(n, null == t ? void 0 : t.activityId, null == t ? void 0 : t.workId));
          if (this._draft = "", this._replyToId = null, this.titleLabel && (this.titleLabel.string = "\u6536\u5230\u7684\u8BC4\u8BBA", this.titleLabel.node.active = !0), this.listScroll && this.listScroll.stopAutoScroll(), this.content) {
            var _t = this.content.children.slice();
            this.content.removeAllChildren(), _t.forEach(function (t) {
              return t.destroy();
            }), this.content.height = 0, this.content.setPosition(0, 378);
          }
          if (this.listScroll && (this.listScroll.scrollToTop(0), this.listScroll.node.active = !1), this.content && (this.content.setPosition(0, 378), this.content.active = !1), this.stateLayer && (this.stateLayer.active = !1), this.loadingNode && (this.loadingNode.active = !1), this.emptyNode && (this.emptyNode.active = !1), this.errorNode && (this.errorNode.active = !1), this.errorLabel && (this.errorLabel.string = "", this.errorLabel.node.active = !1), this.retryBtn && (this.retryBtn.node.active = !1), this.unavailableNode) {
            var _t2 = this.unavailableNode.getComponent(cc.Label);
            _t2 && (_t2.string = u.status), this.unavailableNode.active = !1;
          }
          this.composerRoot && (this.composerRoot.active = !1), this.targetLabel && (this.targetLabel.string = "", this.targetLabel.node.active = !1), this.counterLabel && (this.counterLabel.string = "", this.counterLabel.node.active = !1), this.inputPlaceholderLabel && (this.inputPlaceholderLabel.string = u.placeholder, this.inputPlaceholderLabel.node.color = new cc.Color(140, 140, 140), this.inputPlaceholderLabel.node.active = !1), this.statusLabel && (this.statusLabel.string = u.status, this.statusLabel.node.active = !1);
          var p = null === (i = null == t ? void 0 : t.activityId) || void 0 === i ? void 0 : i.trim(),
            m = null === (o = null == t ? void 0 : t.workId) || void 0 === o ? void 0 : o.trim();
          if (!(p && m && /^[0-9a-fA-F]{24}$/.test(p) && /^[0-9a-fA-F]{24}$/.test(m))) return;
          var f = this._generation,
            v = d.getSpokespersonRuntime(),
            _b = v.snapshot().context;
          if (!_b || _b.activityId !== p || "submit" !== n && "vote" !== n && "publicity" !== n) return;
          var _ = new c.HttpCancelController();
          this._cancel = _, this._loadState = "loading";
          var y = v.subscribeContext(function (t) {
            l.sameSpokespersonContext(_b, t.snapshot.context) && t.snapshot.available && "activity" !== t.kind && "no-activity" !== t.kind || _this6.clearRead();
          });
          f === this._generation ? (this._unsubscribe = y, h.getSgComments(m, {
            context: _b,
            signal: _.signal
          }).then(function (t) {
            if (f !== _this6._generation || !cc.isValid(_this6.node) || !l.sameSpokespersonContext(_b, v.snapshot().context)) return;
            if (!t.ok || !Array.isArray(t.data) || t.data.length > 200) return void (_this6._loadState = "error");
            var e = t.data;
            e.some(function (t) {
              return !t || "string" != typeof t.id || !t.id || "string" != typeof t.content || "approved" !== t.status || t.workId !== m || t.activityId !== p;
            }) ? _this6._loadState = "error" : (_this6._comments = e.map(function (t) {
              return Object.freeze(Object.assign({}, t));
            }), _this6._loadState = e.length ? "ready" : "empty");
          }, function () {
            f === _this6._generation && (_this6._loadState = "error");
          })) : y();
        }
      }, {
        key: "clearRead",
        value: function clearRead() {
          this._generation++;
          var t = this._cancel;
          this._cancel = void 0, null == t || t.cancel("comment-replaced");
          var e = this._unsubscribe;
          this._unsubscribe = void 0, null == e || e(), this._comments = [], this._loadState = "unavailable";
        }
      }, {
        key: "onDisable",
        value: function onDisable() {
          this.clearRead();
          var t = this._closed;
          this._closed = void 0, null == t || t();
        }
      }, {
        key: "onDestroy",
        value: function onDestroy() {
          this.onDisable();
        }
      }]);
    }(s.default);
    o([p(cc.Label)], b.prototype, "titleLabel", void 0), o([p(cc.ScrollView)], b.prototype, "listScroll", void 0), o([p(cc.Node)], b.prototype, "content", void 0), o([p(cc.Prefab)], b.prototype, "itemPrefab", void 0), o([p(cc.Node)], b.prototype, "stateLayer", void 0), o([p(cc.Node)], b.prototype, "loadingNode", void 0), o([p(cc.Node)], b.prototype, "emptyNode", void 0), o([p(cc.Node)], b.prototype, "unavailableNode", void 0), o([p(cc.Node)], b.prototype, "errorNode", void 0), o([p(cc.Label)], b.prototype, "errorLabel", void 0), o([p(n.default)], b.prototype, "retryBtn", void 0), o([p(cc.Node)], b.prototype, "composerRoot", void 0), o([p(cc.Label)], b.prototype, "inputPlaceholderLabel", void 0), o([p(cc.Label)], b.prototype, "targetLabel", void 0), o([p(cc.Label)], b.prototype, "counterLabel", void 0), o([p(cc.Label)], b.prototype, "statusLabel", void 0), b = o([u], b), i.default = b, cc._RF.pop();
  }, {
    "../../script-bundle/common/dialog-bese/ui-dialog-closeable": void 0,
    "../../script-bundle/common/ui-button": void 0,
    "../../script-bundle/network/core/cancel": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonLobbyPage": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonLobbyState": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonRuntime": void 0,
    "./spokesperson-sg-client": "spokesperson-sg-client",
    "./spokesperson-submit-rules": "spokesperson-submit-rules"
  }],
  "dialog-spokesperson-contact": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "2f47aC3y1FIS59NuMLmAao3", "dialog-spokesperson-contact");
    var o = this && this.__decorate || function (t, e, i, o) {
        var s,
          n = arguments.length,
          r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, i, r) : s(e, i)) || r);
        return n > 3 && r && Object.defineProperty(e, i, r), r;
      },
      s = this && this.__awaiter || function (t, e, i, o) {
        return new (i || (i = Promise))(function (s, n) {
          function r(t) {
            try {
              c(o.next(t));
            } catch (e) {
              n(e);
            }
          }
          function a(t) {
            try {
              c(o.throw(t));
            } catch (e) {
              n(e);
            }
          }
          function c(t) {
            var e;
            t.done ? s(t.value) : (e = t.value, e instanceof i ? e : new i(function (t) {
              t(e);
            })).then(r, a);
          }
          c((o = o.apply(t, e || [])).next());
        });
      };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var n = t("../../script-bundle/common/dialog-bese/ui-dialog-closeable"),
      r = t("../../script-bundle/common/ui-button"),
      a = t("../../script-bundle/common/EditBoxCtrl"),
      c = t("../../script/public/data-env"),
      d = t("../../script-bundle/common/dataTs"),
      l = t("../../script-bundle/common/enumConfig"),
      h = t("../../script-bundle/spokesperson_act/SpokespersonRuntime"),
      u = t("../../script-bundle/spokesperson_act/SpokespersonSession"),
      p = t("../../script-bundle/spokesperson_act/SpokespersonLobbyPage"),
      m = t("./spokesperson-manager"),
      f = t("./spokesperson-sg-client"),
      v = t("./spokesperson-submit-rules"),
      g = t("./spokesperson-types"),
      _cc$_decorator4 = cc._decorator,
      b = _cc$_decorator4.ccclass,
      _ = _cc$_decorator4.property;
    var y = /*#__PURE__*/function (_n$default) {
      function y() {
        var _this7;
        _classCallCheck2(this, y);
        _this7 = _callSuper(this, y, arguments), _this7.nameInput = null, _this7.phoneInput = null, _this7.codeInput = null, _this7.getCodeBtn = null, _this7.getCodeLabel = null, _this7.privacyTipLabel = null, _this7.previousBtn = null, _this7.submitBtn = null, _this7.submitTipLabel = null, _this7._codeCd = 0, _this7._sendingCode = !1, _this7._submitting = !1, _this7._restoring = !1, _this7._inputsReadOnly = !1, _this7._seenDraftGen = 0, _this7._submitStopped = !1, _this7._submitStopReason = "", _this7._openGen = 0, _this7._contextOff = null, _this7._seenAccount = null, _this7._session = null, _this7._codeIdleText = "\u53D1\u9001\u9A8C\u8BC1\u7801", _this7._submitIdleText = "\u63D0\u4EA4\u5BA1\u6838", _this7._onCodeTick = function () {
          _this7._codeCd > 0 && (_this7._codeCd -= 1), _this7.applyCodeBtnState(), _this7._codeCd <= 0 && _this7.unschedule(_this7._onCodeTick);
        }, _this7.onContactTextChanged = function () {
          cc.isValid(_assertThisInitialized2(_this7), !0) && !_this7._restoring && (_this7._bindingReceipt && _this7._bindingReceipt !== _this7.readBox(_this7.phoneInput).trim() && (_this7._bindingReceipt = void 0), _this7.persistContactFields(), _this7.startCodeCountdown(m.default.instance.getCodeCountdownRemainSec(_this7.readBox(_this7.phoneInput).trim())));
        }, _this7.onNameKeyboardComplete = function () {
          cc.isValid(_assertThisInitialized2(_this7), !0) && !_this7._restoring && (_this7.persistContactFields(), m.default.instance.flushDraft());
        }, _this7.onContextEvent = function (t) {
          if (!cc.isValid(_assertThisInitialized2(_this7), !0) || "renewed" === t.kind) return;
          var e = m.default.instance,
            i = e.draftAccount(),
            o = e.getDraft().activityId;
          if (v.sameDraftAccount(i, _this7._seenAccount) && o === _this7._seenActivity) return;
          _this7._seenAccount = i, _this7._seenDraftGen = e.draftGeneration(), _this7._seenActivity = o, _this7._openGen += 1, _this7._bindingReceipt = void 0, _this7.writeBox(_this7.codeInput, "");
          var s = e.getDraft();
          _this7.writeBox(_this7.nameInput, s.name || ""), _this7.writeBox(_this7.phoneInput, s.phone || ""), _this7._codeCd = 0, _this7.unschedule(_this7._onCodeTick), _this7.restoreCodeCountdown();
        };
        return _this7;
      }
      _inherits2(y, _n$default);
      return _createClass2(y, [{
        key: "onLoad",
        value: function onLoad() {
          var _this8 = this;
          var t;
          _get2(_getPrototypeOf2(y.prototype), "onLoad", this).call(this), this.getCodeLabel && this.getCodeLabel.string && (this._codeIdleText = this.getCodeLabel.string), this.submitTipLabel && this.submitTipLabel.string && (this._submitIdleText = this.submitTipLabel.string), this.getCodeBtn && this.getCodeBtn.onClick(function () {
            return _this8.onGetCode();
          }, 1e3), null === (t = this.previousBtn) || void 0 === t || t.onClick(function () {
            return _this8.onTouchCloseBtn();
          }, 1e3), this.submitBtn && this.submitBtn.onClick(function () {
            return _this8.onSubmit();
          }, 2e3);
        }
      }, {
        key: "onEnable",
        value: function onEnable() {
          this.bindContext();
        }
      }, {
        key: "onDisable",
        value: function onDisable() {
          var t, e;
          this.persistContactFields();
          var i = m.default.instance;
          i.flushDraft(), null === (t = this._confirmationOff) || void 0 === t || t.call(this), this._confirmationOff = void 0, null === (e = this._submissionOff) || void 0 === e || e.call(this), this._submissionOff = void 0, this._prepareStamp && i.endSubmissionPreparation(this._prepareStamp), this._bindingReceipt = void 0, this.unbindContactInputs(), this.unbindContext();
        }
      }, {
        key: "onTouchCloseBtn",
        value: function onTouchCloseBtn() {
          this.persistContactFields(), this.blurInputs(), _get2(_getPrototypeOf2(y.prototype), "onTouchCloseBtn", this).call(this);
        }
      }, {
        key: "init",
        value: function init(t) {
          var _this9 = this;
          var e, i, o, s;
          this._openGen += 1, null === (e = this._confirmationOff) || void 0 === e || e.call(this), null === (i = this._submissionOff) || void 0 === i || i.call(this), this._restoring = !0, this._bindingReceipt = void 0, this.unbindContactInputs();
          var n = m.default.instance.getDraft();
          this._seenAccount = m.default.instance.draftAccount(), this._seenDraftGen = m.default.instance.draftGeneration(), this._seenActivity = n.activityId, this.writeBox(this.nameInput, (null === (s = null === (o = m.default.instance.pendingSubmission()) || void 0 === o ? void 0 : o.body) || void 0 === s ? void 0 : s.contactName) || n.name || ""), this.writeBox(this.phoneInput, n.phone || ""), this.writeBox(this.codeInput, ""), this._sendingCode = !1, this._submitting = !1, this._submitStopped = !1, this._submitStopReason = "", this._submitStopErrCode = void 0, this._session = u.getSpokespersonSession(), this.setSubmitTip(this._submitIdleText || "\u63D0\u4EA4\u5BA1\u6838"), this.privacyTipLabel && (this.privacyTipLabel.string || (this.privacyTipLabel.string = "\u4EC5\u7528\u4E8E\u6210\u529F\u5F53\u9009\u540E\u6D3B\u52A8\u8054\u7CFB\uFF0C\u4E0D\u4F1A\u5C55\u793A\u5728\u4F5C\u54C1\u5361\u7247\u4E0A")), this.restoreCodeCountdown(), this.bindContactInputs(), this._restoring = !1;
          var r = m.default.instance;
          this._submissionOff = r.subscribeSubmission(function () {
            return _this9.applySubmissionView();
          });
          var a = this._openGen;
          this._confirmationOff = r.attachConfirmationPage(function () {
            return _this9.pageLive(a);
          }), this.applySubmissionView(), r.pendingSubmission() && p.refreshSpokespersonMyStatus().then(function (t) {
            _this9.pageLive(a) && r.pendingSubmission() && t.phoneVerified && g.isPhoneValid(t.phone || "") && _this9.writeBox(_this9.phoneInput, t.phone);
          }, function () {});
        }
      }, {
        key: "onDestroy",
        value: function onDestroy() {
          var t, e;
          this.unschedule(this._onCodeTick), null === (t = this._confirmationOff) || void 0 === t || t.call(this), null === (e = this._submissionOff) || void 0 === e || e.call(this), this._confirmationOff = void 0, this._submissionOff = void 0, this.unbindContactInputs(), this.unbindContext(), _get2(_getPrototypeOf2(y.prototype), "onDestroy", this) && _get2(_getPrototypeOf2(y.prototype), "onDestroy", this).call(this);
        }
      }, {
        key: "readBox",
        value: function readBox(t) {
          return t && t.inputTxt && t.myString || "";
        }
      }, {
        key: "writeBox",
        value: function writeBox(t, e) {
          t && t.inputTxt && (t.myString = e || "");
        }
      }, {
        key: "restoreCodeCountdown",
        value: function restoreCodeCountdown() {
          var t = this.readBox(this.phoneInput).trim();
          this.startCodeCountdown(m.default.instance.getCodeCountdownRemainSec(t));
        }
      }, {
        key: "startCodeCountdown",
        value: function startCodeCountdown(t) {
          this._codeCd = t > 0 ? t : 0, this.applyCodeBtnState(), this.unschedule(this._onCodeTick), this._codeCd > 0 && this.schedule(this._onCodeTick, 1);
        }
      }, {
        key: "applyCodeBtnState",
        value: function applyCodeBtnState() {
          this.getCodeLabel && (this.getCodeLabel.string = this._codeCd > 0 ? "".concat(this._codeCd, "s") : this._codeIdleText), this.applySubmissionView();
        }
      }, {
        key: "paintSendCountdownForCapturedPhone",
        value: function paintSendCountdownForCapturedPhone(t, e) {
          var i = this.readBox(this.phoneInput).trim();
          v.shouldPaintSendCountdown(t, i, this.pageLive(e)) && this.startCodeCountdown(m.default.instance.getCodeCountdownRemainSec(t));
        }
      }, {
        key: "onGetCode",
        value: function onGetCode() {
          var t;
          return s(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee() {
            var e, i, o, s, n, r, _d, _h, _u, _b2, _2, _y;
            return _regeneratorRuntime2().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  if (!(this._sendingCode || m.default.instance.isDraftSubmitLocked())) {
                    _context.next = 2;
                    break;
                  }
                  return _context.abrupt("return");
                case 2:
                  e = m.default.instance.getDraft(), i = e.activityId;
                  if (this.checkDraftActivity(i)) {
                    _context.next = 5;
                    break;
                  }
                  return _context.abrupt("return");
                case 5:
                  o = this.readBox(this.phoneInput).trim();
                  if (g.isPhoneValid(o)) {
                    _context.next = 8;
                    break;
                  }
                  return _context.abrupt("return", void cc.game.emit(l.EMITKEY.SHOWMAINTIPS, g.TOAST_PHONE_INVALID));
                case 8:
                  this._sendingCode = !0, this.applySubmissionView();
                  s = this._session, n = this._openGen, r = m.default.instance.draftAccount();
                  _context.prev = 10;
                  _context.next = 13;
                  return p.refreshSpokespersonMyStatus();
                case 13:
                  _d = _context.sent;
                  if (!(!this.pageLive(n) || m.default.instance.isDraftSubmitLocked() || !this.checkDraftActivity(i))) {
                    _context.next = 16;
                    break;
                  }
                  return _context.abrupt("return");
                case 16:
                  _h = this.getSubmitBlockReason(null === (t = p.getSpokespersonLobbyState()) || void 0 === t ? void 0 : t.activity, _d, e.workId);
                  if (!_h) {
                    _context.next = 19;
                    break;
                  }
                  return _context.abrupt("return", void cc.game.emit(l.EMITKEY.SHOWMAINTIPS, _h));
                case 19:
                  _u = m.default.instance.getCodeCountdownRemainSec(o);
                  if (!(_u > 0)) {
                    _context.next = 22;
                    break;
                  }
                  return _context.abrupt("return", void this.startCodeCountdown(_u));
                case 22:
                  _context.next = 24;
                  return f.sendSgSms(o);
                case 24:
                  _b2 = _context.sent;
                  if (_b2.ok) {
                    _context.next = 27;
                    break;
                  }
                  return _context.abrupt("return", void this.showContactFailure("send", _b2.errCode, _b2.errMsg, _b2.cooldown, o, r, n));
                case 27:
                  _2 = "number" == typeof _b2.data.cooldown && Number.isFinite(_b2.data.cooldown) ? Math.max(0, Math.floor(_b2.data.cooldown)) : g.CODE_COUNTDOWN_SEC;
                  if (!(m.default.instance.markCodeSent(o, _2, r), !this.pageLive(n))) {
                    _context.next = 30;
                    break;
                  }
                  return _context.abrupt("return");
                case 30:
                  cc.game.emit(l.EMITKEY.SHOWMAINTIPS, g.TOAST_CODE_SENT), this.paintSendCountdownForCapturedPhone(o, n);
                  _y = v.acceptDevCode(_b2.data.devCode);
                  c.checkIsTest() && _y && this.pageLive(n) && !m.default.instance.isDraftSubmitLocked() && this.readBox(this.phoneInput).trim() === o && this.writeBox(this.codeInput, _y);
                  _context.next = 38;
                  break;
                case 35:
                  _context.prev = 35;
                  _context.t0 = _context["catch"](10);
                  this.pageLive(n) && this.showContactFailure("send", 0, _context.t0 instanceof Error ? _context.t0.message : "\u53D1\u9001\u9A8C\u8BC1\u7801\u5931\u8D25", void 0, o, r, n);
                case 38:
                  _context.prev = 38;
                  cc.isValid(this, !0) && this._session === s && this._openGen === n && (this._sendingCode = !1, this.applySubmissionView());
                  return _context.finish(38);
                case 41:
                case "end":
                  return _context.stop();
              }
            }, _callee, this, [[10, 35, 38, 41]]);
          }));
        }
      }, {
        key: "applySubmissionView",
        value: function applySubmissionView() {
          var t, e;
          if (!cc.isValid(this, !0) || this._seenDraftGen !== m.default.instance.draftGeneration()) return;
          var i = m.default.instance.submissionView();
          this._inputsReadOnly && !i.readOnly && (this._restoring = !0, this.writeBox(this.nameInput, m.default.instance.getDraft().name || ""), this._restoring = !1), this._inputsReadOnly = i.readOnly, this.setSubmitTip(i.label), null === (t = this.submitBtn) || void 0 === t || t.setState(!i.busy);
          for (var _i = 0, _arr = [this.nameInput, this.phoneInput, this.codeInput]; _i < _arr.length; _i++) {
            var _o = _arr[_i];
            (null == _o ? void 0 : _o.inputTxt) && cc.isValid(_o.inputTxt, !0) && (i.readOnly && _o.inputTxt.blur(), _o.inputTxt.enabled = !i.readOnly);
          }
          null === (e = this.getCodeBtn) || void 0 === e || e.setState(!i.readOnly && !this._sendingCode && this._codeCd <= 0);
        }
      }, {
        key: "onSubmit",
        value: function onSubmit() {
          var t, e, i, o, n, r;
          return s(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee2() {
            var _this10 = this;
            var s, a, c, h, u, v, b, _, y, S, k, _t3, _e, _t4, _e2, _i2, _h2;
            return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
              while (1) switch (_context2.prev = _context2.next) {
                case 0:
                  s = m.default.instance, a = this._openGen;
                  if (this.pageLive(a)) {
                    _context2.next = 3;
                    break;
                  }
                  return _context2.abrupt("return");
                case 3:
                  c = s.submissionView();
                  if (!("wait" === c.action)) {
                    _context2.next = 6;
                    break;
                  }
                  return _context2.abrupt("return");
                case 6:
                  if (!("query" === c.action)) {
                    _context2.next = 10;
                    break;
                  }
                  _context2.next = 9;
                  return s.confirmPending(!0);
                case 9:
                  return _context2.abrupt("return", void this.applySubmissionView());
                case 10:
                  if (!("retry" === c.action)) {
                    _context2.next = 20;
                    break;
                  }
                  _context2.prev = 11;
                  _context2.next = 14;
                  return s.retryPending();
                case 14:
                  _context2.next = 19;
                  break;
                case 16:
                  _context2.prev = 16;
                  _context2.t0 = _context2["catch"](11);
                  this.pageLive(this._openGen) && cc.game.emit(l.EMITKEY.SHOWMAINTIPS, _context2.t0 instanceof Error ? _context2.t0.message : "\u67E5\u8BE2\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5");
                case 19:
                  return _context2.abrupt("return");
                case 20:
                  _context2.next = 22;
                  return s.checkDraftImages();
                case 22:
                  if (this.pageLive(a)) {
                    _context2.next = 24;
                    break;
                  }
                  return _context2.abrupt("return");
                case 24:
                  if (!s.hasUnavailableDraftImages()) {
                    _context2.next = 26;
                    break;
                  }
                  return _context2.abrupt("return", void cc.game.emit(l.EMITKEY.SHOWMAINTIPS, "\u6295\u7A3F\u539F\u56FE\u4E0D\u53EF\u7528\uFF0C\u8BF7\u8FD4\u56DE\u4F5C\u54C1\u9875\u91CD\u65B0\u9009\u62E9"));
                case 26:
                  h = this.readBox(this.nameInput).trim(), u = this.readBox(this.phoneInput).trim(), v = this.readBox(this.codeInput).trim(), b = s.getDraft(), _ = g.collectSubmitImageUrls(b.medias), y = null === (e = null === (t = p.getSpokespersonLobbyState()) || void 0 === t ? void 0 : t.activity) || void 0 === e ? void 0 : e.agreementVersion;
                  if (!(!g.isNameValid(h) || !g.isIntroValid((b.intro || "").trim()) || !(null == _ ? void 0 : _.length))) {
                    _context2.next = 29;
                    break;
                  }
                  return _context2.abrupt("return", void cc.game.emit(l.EMITKEY.SHOWMAINTIPS, g.TOAST_INCOMPLETE));
                case 29:
                  if (g.isPhoneValid(u)) {
                    _context2.next = 31;
                    break;
                  }
                  return _context2.abrupt("return", void cc.game.emit(l.EMITKEY.SHOWMAINTIPS, g.TOAST_PHONE_INVALID));
                case 31:
                  if (this.checkDraftActivity(b.activityId)) {
                    _context2.next = 33;
                    break;
                  }
                  return _context2.abrupt("return");
                case 33:
                  if (y) {
                    _context2.next = 35;
                    break;
                  }
                  return _context2.abrupt("return", void cc.game.emit(l.EMITKEY.SHOWMAINTIPS, "\u6D3B\u52A8\u534F\u8BAE\u7248\u672C\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u8FDB\u5165"));
                case 35:
                  if (!(this._bindingReceipt !== u && !g.isCodeFormatValid(v))) {
                    _context2.next = 37;
                    break;
                  }
                  return _context2.abrupt("return", void cc.game.emit(l.EMITKEY.SHOWMAINTIPS, g.TOAST_CODE_REQUIRED));
                case 37:
                  s.setContact(h, u);
                  S = s.beginSubmissionPreparation();
                  if (S) {
                    _context2.next = 41;
                    break;
                  }
                  return _context2.abrupt("return", void cc.game.emit(l.EMITKEY.SHOWMAINTIPS, "\u8349\u7A3F\u4FDD\u5B58\u5931\u8D25\u6216\u6B63\u5728\u786E\u8BA4\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"));
                case 41:
                  this._prepareStamp = S, this._submitting = !0;
                  k = function k() {
                    return _this10.pageLive(a) && _this10._prepareStamp === S && _this10.checkDraftActivity(b.activityId);
                  };
                  _context2.prev = 43;
                  _context2.next = 46;
                  return s.submissionCapabilities();
                case 46:
                  if (k()) {
                    _context2.next = 48;
                    break;
                  }
                  return _context2.abrupt("return");
                case 48:
                  _context2.next = 50;
                  return p.refreshSpokespersonMyStatus();
                case 50:
                  _t3 = _context2.sent;
                  if (k()) {
                    _context2.next = 53;
                    break;
                  }
                  return _context2.abrupt("return");
                case 53:
                  _e = this.getSubmitBlockReason(null === (i = p.getSpokespersonLobbyState()) || void 0 === i ? void 0 : i.activity, _t3, b.workId);
                  if (!_e) {
                    _context2.next = 56;
                    break;
                  }
                  return _context2.abrupt("return", void cc.game.emit(l.EMITKEY.SHOWMAINTIPS, _e));
                case 56:
                  if (!(this._bindingReceipt !== u)) {
                    _context2.next = 73;
                    break;
                  }
                  _context2.next = 59;
                  return f.bindSgPhone(u, v);
                case 59:
                  _t4 = _context2.sent;
                  if (k()) {
                    _context2.next = 62;
                    break;
                  }
                  return _context2.abrupt("return");
                case 62:
                  if (_t4.ok) {
                    _context2.next = 64;
                    break;
                  }
                  return _context2.abrupt("return", void this.showContactFailure("bind", _t4.errCode, _t4.errMsg, void 0, u, null, a));
                case 64:
                  this._bindingReceipt = u, s.markPhoneVerified(u), this.writeBox(this.codeInput, "");
                  _context2.next = 67;
                  return p.refreshSpokespersonMyStatus();
                case 67:
                  _e2 = _context2.sent;
                  if (k()) {
                    _context2.next = 70;
                    break;
                  }
                  return _context2.abrupt("return");
                case 70:
                  _i2 = this.getSubmitBlockReason(null === (o = p.getSpokespersonLobbyState()) || void 0 === o ? void 0 : o.activity, _e2, b.workId);
                  if (!_i2) {
                    _context2.next = 73;
                    break;
                  }
                  return _context2.abrupt("return", void cc.game.emit(l.EMITKEY.SHOWMAINTIPS, _i2));
                case 73:
                  if (k()) {
                    _context2.next = 75;
                    break;
                  }
                  return _context2.abrupt("return");
                case 75:
                  if (!((null === (r = null === (n = p.getSpokespersonLobbyState()) || void 0 === n ? void 0 : n.activity) || void 0 === r ? void 0 : r.agreementVersion) !== y)) {
                    _context2.next = 77;
                    break;
                  }
                  return _context2.abrupt("return", void cc.game.emit(l.EMITKEY.SHOWMAINTIPS, "\u6D3B\u52A8\u534F\u8BAE\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u786E\u8BA4"));
                case 77:
                  _h2 = d.default.getUserData();
                  _context2.next = 80;
                  return s.sendPreparedSubmission(S, {
                    agreementVersion: y,
                    nickname: _h2.nickName,
                    avatar: _h2.avatar
                  }, "reissue" === c.action);
                case 80:
                  _context2.next = 85;
                  break;
                case 82:
                  _context2.prev = 82;
                  _context2.t1 = _context2["catch"](43);
                  this.pageLive(a) && cc.game.emit(l.EMITKEY.SHOWMAINTIPS, _context2.t1 instanceof Error ? _context2.t1.message : "\u6295\u7A3F\u72B6\u6001\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
                case 85:
                  _context2.prev = 85;
                  s.endSubmissionPreparation(S), this._prepareStamp === S && (this._prepareStamp = void 0), this.pageLive(a) && (this._submitting = !1, this.applySubmissionView());
                  return _context2.finish(85);
                case 88:
                case "end":
                  return _context2.stop();
              }
            }, _callee2, this, [[11, 16], [43, 82, 85, 88]]);
          }));
        }
      }, {
        key: "getSubmitBlockReason",
        value: function getSubmitBlockReason(t, e, i) {
          return i ? p.getSpokespersonEditBlockReason(t, e, i) : p.canStartSpokespersonWork(t, e) ? "" : "\u5F53\u524D\u65E0\u6CD5\u9996\u6B21\u6295\u7A3F\uFF0C\u8BF7\u67E5\u770B\u6211\u7684\u6295\u7A3F";
        }
      }, {
        key: "checkDraftActivity",
        value: function checkDraftActivity(t) {
          var e, i;
          return !(!this._session || this._session !== u.getSpokespersonSession() || !t || t !== (null === (i = null === (e = p.getSpokespersonLobbyState()) || void 0 === e ? void 0 : e.activity) || void 0 === i ? void 0 : i.id)) || (cc.game.emit(l.EMITKEY.SHOWMAINTIPS, "\u6D3B\u52A8\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u8FD4\u56DE\u5927\u5385\u91CD\u65B0\u8FDB\u5165"), !1);
        }
      }, {
        key: "showContactFailure",
        value: function showContactFailure(t, e, i, o, s, n, r) {
          var a = f.classifyContactFailure(t, e, i),
            c = void 0 === r ? cc.isValid(this, !0) : this.pageLive(r);
          if (a.armCooldown && n && s && "number" == typeof o && Number.isFinite(o)) {
            var _t5 = Math.max(0, Math.floor(o));
            m.default.instance.markCodeSent(s, _t5, n), c && this.readBox(this.phoneInput).trim() === s && this.startCodeCountdown(m.default.instance.getCodeCountdownRemainSec(s));
          }
          c && (a.clearCode && this.writeBox(this.codeInput, ""), a.stop && (this._submitStopped = !0, this._submitStopReason = i || a.toast, this._submitStopErrCode = e), a.toast && cc.game.emit(l.EMITKEY.SHOWMAINTIPS, a.toast));
        }
      }, {
        key: "pageLive",
        value: function pageLive(t) {
          var e = m.default.instance;
          return this._openGen === t && !!this._session && this._session === u.getSpokespersonSession() && cc.isValid(this, !0) && cc.isValid(this.node, !0) && this.node.activeInHierarchy && this._seenDraftGen === e.draftGeneration() && v.sameDraftAccount(this._seenAccount, e.draftAccount());
        }
      }, {
        key: "bindContactInputs",
        value: function bindContactInputs() {
          this.unbindContactInputs();
          var t = this.nameInput && this.nameInput.inputTxt,
            e = this.phoneInput && this.phoneInput.inputTxt;
          t && t.node.on("text-changed", this.onContactTextChanged, this), e && e.node.on("text-changed", this.onContactTextChanged, this), this.nameInput && this.nameInput.bindCompleteCb(this.onNameKeyboardComplete);
        }
      }, {
        key: "unbindContactInputs",
        value: function unbindContactInputs() {
          this.nameInput && this.nameInput.bindCompleteCb(function () {});
          var t = this.nameInput && this.nameInput.inputTxt,
            e = this.phoneInput && this.phoneInput.inputTxt;
          t && cc.isValid(t.node, !0) && t.node.off("text-changed", this.onContactTextChanged, this), e && cc.isValid(e.node, !0) && e.node.off("text-changed", this.onContactTextChanged, this);
        }
      }, {
        key: "persistContactFields",
        value: function persistContactFields() {
          var t = m.default.instance;
          this._restoring || t.isDraftSubmitLocked() || this._openGen <= 0 || this._seenDraftGen !== t.draftGeneration() || !v.sameDraftAccount(this._seenAccount, t.draftAccount()) || t.setContact(this.readBox(this.nameInput), this.readBox(this.phoneInput).trim());
        }
      }, {
        key: "blurInputs",
        value: function blurInputs() {
          var t = [this.nameInput, this.phoneInput, this.codeInput];
          for (var _e3 = 0; _e3 < t.length; _e3++) {
            var _i3 = t[_e3],
              _o2 = _i3 && _i3.inputTxt;
            _o2 && _o2.blur();
          }
        }
      }, {
        key: "bindContext",
        value: function bindContext() {
          this.unbindContext(), this._contextOff = h.getSpokespersonRuntime().subscribeContext(this.onContextEvent);
        }
      }, {
        key: "unbindContext",
        value: function unbindContext() {
          this._contextOff && (this._contextOff(), this._contextOff = null);
        }
      }, {
        key: "setSubmitTip",
        value: function setSubmitTip(t) {
          this.submitTipLabel && (this.submitTipLabel.string = t);
        }
      }]);
    }(n.default);
    o([_(a.default)], y.prototype, "nameInput", void 0), o([_(a.default)], y.prototype, "phoneInput", void 0), o([_(a.default)], y.prototype, "codeInput", void 0), o([_(r.default)], y.prototype, "getCodeBtn", void 0), o([_(cc.Label)], y.prototype, "getCodeLabel", void 0), o([_(cc.Label)], y.prototype, "privacyTipLabel", void 0), o([_(r.default)], y.prototype, "previousBtn", void 0), o([_(r.default)], y.prototype, "submitBtn", void 0), o([_(cc.Label)], y.prototype, "submitTipLabel", void 0), y = o([b], y), i.default = y, cc._RF.pop();
  }, {
    "../../script-bundle/common/EditBoxCtrl": void 0,
    "../../script-bundle/common/dataTs": void 0,
    "../../script-bundle/common/dialog-bese/ui-dialog-closeable": void 0,
    "../../script-bundle/common/enumConfig": void 0,
    "../../script-bundle/common/ui-button": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonLobbyPage": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonRuntime": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonSession": void 0,
    "../../script/public/data-env": void 0,
    "./spokesperson-manager": "spokesperson-manager",
    "./spokesperson-sg-client": "spokesperson-sg-client",
    "./spokesperson-submit-rules": "spokesperson-submit-rules",
    "./spokesperson-types": "spokesperson-types"
  }],
  "dialog-spokesperson-detail": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "89c1dwCsP1HcYs7Yu+vNPRM", "dialog-spokesperson-detail");
    var o = this && this.__decorate || function (t, e, i, o) {
        var s,
          n = arguments.length,
          r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, i, r) : s(e, i)) || r);
        return n > 3 && r && Object.defineProperty(e, i, r), r;
      },
      s = this && this.__awaiter || function (t, e, i, o) {
        return new (i || (i = Promise))(function (s, n) {
          function r(t) {
            try {
              c(o.next(t));
            } catch (e) {
              n(e);
            }
          }
          function a(t) {
            try {
              c(o.throw(t));
            } catch (e) {
              n(e);
            }
          }
          function c(t) {
            var e;
            t.done ? s(t.value) : (e = t.value, e instanceof i ? e : new i(function (t) {
              t(e);
            })).then(r, a);
          }
          c((o = o.apply(t, e || [])).next());
        });
      };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var n = t("../../script-bundle/common/dialog-bese/ui-dialog-closeable"),
      r = t("../../script-bundle/common/ui-button"),
      a = t("../../script-bundle/manager/resource-manager"),
      c = t("../../script-bundle/network/core/cancel"),
      d = t("../../script-bundle/spokesperson_act/SpokespersonRuntime"),
      l = t("../../script-bundle/spokesperson_act/SpokespersonLobbyState"),
      h = t("./spokesperson-manager"),
      u = t("../../script-bundle/common/enumConfig"),
      p = t("../../script-bundle/common/native/share"),
      m = t("../../script-bundle/common/native/share-card"),
      f = t("../../script-bundle/common/native/tt-sdk"),
      v = t("../../script-bundle/spokesperson_act/SpokespersonConfig"),
      g = t("./spokesperson-sg-client"),
      b = t("../../script/sdk/platform-utils"),
      _ = t("../../script-bundle/spokesperson_act/SpokespersonProfile"),
      y = t("../../script-bundle/spokesperson_act/SpokespersonAuthErrors"),
      S = t("./spokesperson-avatar-load"),
      _cc$_decorator5 = cc._decorator,
      k = _cc$_decorator5.ccclass,
      w = _cc$_decorator5.property;
    var I = /*#__PURE__*/function (_n$default2) {
      function I() {
        var _this11;
        _classCallCheck2(this, I);
        _this11 = _callSuper(this, I, arguments), _this11.titleLabel = null, _this11.scrollA = null, _this11.content = null, _this11.loadingNode = null, _this11.emptyNode = null, _this11.unavailableNode = null, _this11.errorNode = null, _this11.errorLabel = null, _this11.retryBtn = null, _this11.bottomBar = null, _this11.shareBtn = null, _this11.commentBtn = null, _this11.likeBtn = null, _this11.commentEditBox = null, _this11.dotOnFrame = null, _this11.dotOffFrame = null, _this11.likeIcon = null, _this11.pageB = null, _this11.imageTemplate = null, _this11.dots = null, _this11.pageLabel = null, _this11.imageErrorLabel = null, _this11.avatarSprite = null, _this11.avatarEmptyNode = null, _this11.nicknameLabel = null, _this11.contestantNoLabel = null, _this11.descLabel = null, _this11.likeValueLabel = null, _this11.commentValueLabel = null, _this11.viewValueLabel = null, _this11._shellParams = {}, _this11._generation = 0, _this11._destroyed = !1, _this11._live = !1, _this11._slots = [], _this11._eventsBound = !1, _this11._state = "unavailable", _this11._public = !1, _this11._commentSending = !1, _this11._votePending = !1, _this11._refreshing = !1, _this11._inputRevision = 0, _this11._keyboardArmed = !1, _this11._composing = !1, _this11._ignoreReturn = !1, _this11._domInput = null, _this11._background = !1, _this11._covered = !1, _this11._avatarPlaceholder = null, _this11.updateIndicator = function () {
          var t;
          var e = _this11._slots.length,
            i = _this11.pageB ? _this11.pageB.getCurrentPageIndex() : 0;
          _this11.pageLabel && (_this11.pageLabel.string = 0 === e ? "0/0" : i + 1 + "/" + e), null === (t = _this11.dots) || void 0 === t || t.children.filter(function (t) {
            return t.getComponent(cc.Sprite);
          }).forEach(function (t, o) {
            t.active = o < e;
            var s = t.getComponent(cc.Sprite);
            s && (s.spriteFrame = o === i ? _this11.dotOnFrame : _this11.dotOffFrame);
          });
        }, _this11.onEditingBegin = function () {
          var t;
          _this11._ignoreReturn = !1, _this11._domInput = null, _this11._keyboardArmed = _this11.canComment() && !_this11._commentSending, _this11._keyboardArmed || null === (t = _this11.commentEditBox) || void 0 === t || t.blur();
        }, _this11.onEditingEnd = function () {
          _this11._keyboardArmed = !1, _this11._domInput = null;
        }, _this11.onDOMFocusIn = function (t) {
          _this11._keyboardArmed && !_this11._domInput && (_this11._domInput = t.target);
        }, _this11.onTextChanged = function () {
          _this11._inputRevision++;
        }, _this11.onEditingReturn = function () {
          !_this11._keyboardArmed || _this11._composing || _this11._ignoreReturn || (_this11._keyboardArmed = !1, _this11.sendComment());
        }, _this11.onCompositionStart = function () {
          _this11._keyboardArmed && (_this11._composing = !0);
        }, _this11.onCompositionEnd = function () {
          _this11._composing = !1;
        }, _this11.onDOMKeyDown = function (t) {
          if (_this11._keyboardArmed && "Enter" === t.key && ("undefined" == typeof document || t.target === (_this11._domInput || document.activeElement))) {
            if (t.isComposing || _this11._composing || 229 === t.keyCode) return _this11._ignoreReturn = !0, void t.stopImmediatePropagation();
            _this11._ignoreReturn = !1, t.preventDefault(), t.stopImmediatePropagation(), _this11.onEditingReturn();
          }
        }, _this11.onPlatformConfirm = function (t) {
          _this11._keyboardArmed && !_this11._composing && _this11.canComment() && _this11.commentEditBox && "string" == typeof (null == t ? void 0 : t.value) && (_this11.commentEditBox.string !== t.value && (_this11.commentEditBox.string = t.value, _this11._inputRevision++), _this11.onEditingReturn());
        }, _this11.onHide = function () {
          _this11.flushView(), _this11._background = !0, _this11.updateActions();
        }, _this11.onShow = function () {
          _this11._background = !1, _this11.updateActions();
        }, _this11.retryImages = function () {
          if (_this11.validTarget()) {
            var _iterator = _createForOfIteratorHelper2(_this11._slots),
              _step;
            try {
              for (_iterator.s(); !(_step = _iterator.n()).done;) {
                var _t6 = _step.value;
                _t6.loaded || _t6.loading || !_t6.url || (_t6.status && (_t6.status.string = "\u56FE\u7247\u52A0\u8F7D\u4E2D"), _this11.loadImage(_t6, _t6.url, !1));
              }
            } catch (err) {
              _iterator.e(err);
            } finally {
              _iterator.f();
            }
            _this11.updateImageError();
          }
        }, _this11.onRegionStart = function (t) {
          var e = _this11.scrollA,
            i = _this11.pageB,
            o = t.target;
          if (!(e && i && o instanceof cc.Node && _this11.within(o, e.node) && _this11.canScroll())) return;
          if (t.stopPropagation(), _this11._gesture) return;
          _this11.suspendKeyboard(), e.stopAutoScroll(), i.stopAutoScroll();
          var s = i.getCurrentPageIndex();
          _this11._slots.length && i.scrollToPage(s, 0), _this11._gesture = {
            id: t.touch.getID(),
            start: e.node.convertToNodeSpaceAR(t.touch.getLocation()),
            offsetY: e.getScrollOffset().y,
            page: s,
            pageWidth: i.content.parent.width,
            inPicture: _this11.within(o, i.node),
            target: o,
            dx: 0,
            dy: 0
          };
        }, _this11.onRegionMove = function (t) {
          var e = _this11._gesture,
            i = _this11.scrollA,
            o = _this11.pageB;
          if (!e || !i || !o) return void _this11.blockStaleScrollEvent(t);
          if (t.stopPropagation(), t.touch.getID() !== e.id) return;
          if (!_this11.canScroll()) return void _this11.resetGesture();
          var s = i.node.convertToNodeSpaceAR(t.touch.getLocation());
          e.dx = s.x - e.start.x, e.dy = s.y - e.start.y;
          var n = Math.abs(e.dx),
            r = Math.abs(e.dy);
          if (!e.axis && Math.max(n, r) >= 12 && (r > 1.2 * n ? e.axis = "vertical" : e.inPicture && n > 1.2 * r && (e.axis = "horizontal")), "vertical" === e.axis) i.scrollToOffset(cc.v2(0, Math.max(0, Math.min(e.offsetY + e.dy, i.getMaxScrollOffset().y))), 0);else if ("horizontal" === e.axis) {
            var _t7 = Math.max(0, (_this11._slots.length - 1) * e.pageWidth);
            o.scrollToOffset(cc.v2(Math.max(0, Math.min(e.page * e.pageWidth - e.dx, _t7)), 0), 0);
          }
        }, _this11.onRegionEnd = function (t) {
          var e = _this11._gesture;
          if (e) {
            if (t.stopPropagation(), t.touch.getID() === e.id) if (_this11.canScroll()) {
              if (_this11.onRegionMove(t), _this11._gesture = void 0, "horizontal" === e.axis && _this11.pageB) {
                var _t8 = Math.max(12, Math.min(80, .2 * e.pageWidth)),
                  _i4 = Math.abs(e.dx) >= _t8 ? e.dx < 0 ? 1 : -1 : 0;
                _this11.pageB.scrollToPage(Math.max(0, Math.min(e.page + _i4, _this11._slots.length - 1)), .2), _this11.updateIndicator();
              } else !e.axis && Math.max(Math.abs(e.dx), Math.abs(e.dy)) < 12 && _this11.imageErrorLabel && _this11.within(e.target, _this11.imageErrorLabel.node) && _this11.retryImages();
            } else _this11.resetGesture();
          } else _this11.blockStaleScrollEvent(t);
        }, _this11.onRegionCancel = function (t) {
          _this11._gesture ? (t.stopPropagation(), t.touch.getID() === _this11._gesture.id && (2 === t.getEventCode() && _this11._gesture.axis ? _this11.onRegionEnd(t) : _this11.resetGesture())) : _this11.blockStaleScrollEvent(t);
        }, _this11.onWheel = function (t) {
          var e = _this11.scrollA,
            i = t.target;
          e && i instanceof cc.Node && _this11.within(i, e.node) && _this11.canScroll() && (t.stopPropagation(), _this11.resetGesture(), e.stopAutoScroll(), e.scrollToOffset(cc.v2(0, Math.max(0, Math.min(e.getScrollOffset().y - .25 * t.getScrollY(), e.getMaxScrollOffset().y))), 0));
        };
        return _this11;
      }
      _inherits2(I, _n$default2);
      return _createClass2(I, [{
        key: "onLoad",
        value: function onLoad() {
          var _this12 = this;
          var t;
          _get2(_getPrototypeOf2(I.prototype), "onLoad", this).call(this), this.retryBtn && this.retryBtn.onClick(function () {
            return _this12.reload();
          }), this.commentBtn && this.commentBtn.onClick(function () {
            return _this12.openComments();
          }, 1e3), this.likeBtn && this.likeBtn.onClick(function () {
            _this12.vote();
          }, 1e3), this.shareBtn && this.shareBtn.onClick(function () {
            return _this12.shareWork();
          }, 1e3), this._avatarPlaceholder = (null === (t = this.avatarSprite) || void 0 === t ? void 0 : t.spriteFrame) || null, this.commentEditBox && (this.commentEditBox.maxLength = 200, this.commentEditBox.returnType = cc.EditBox.KeyboardReturnType.SEND), this.disableActions();
        }
      }, {
        key: "init",
        value: function init(t) {
          if (this._destroyed) return;
          this.stopSession();
          var e = t && t.activityId,
            i = t && t.workId;
          this._shellParams = {
            activityId: this.normalizeId(e),
            workId: this.normalizeId(i),
            from: t && t.from
          }, this.titleLabel && (this.titleLabel.string = "\u4F5C\u54C1\u8BE6\u60C5", this.titleLabel.node.active = !0), this.disableActions(), this.setState("unavailable", "\u4F5C\u54C1\u8BE6\u60C5\u6682\u4E0D\u53EF\u7528"), this.bindingsValid() ? "local-draft" !== e && "local-draft" !== i && this._shellParams.workId && (void 0 === e || this._shellParams.activityId) && (this._live = !0, this._cancel = new c.HttpCancelController(), this.loadDetail(this._generation)) : this.setState("unavailable", "\u4F5C\u54C1\u8BE6\u60C5\u6682\u4E0D\u53EF\u7528\uFF1A\u5C55\u793A\u6302\u70B9\u7F3A\u5931\u6216\u7ED3\u6784\u9519\u8BEF");
        }
      }, {
        key: "loadDetail",
        value: function loadDetail(t) {
          var e, i, o, n;
          return s(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee3() {
            var _this13 = this;
            var s, _e4, _a, _c, _d2, _e5, _i5, _o3, _r, _a2, _h3;
            return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
              while (1) switch (_context3.prev = _context3.next) {
                case 0:
                  s = d.getSpokespersonRuntime();
                  _context3.prev = 1;
                  if (this.current(t)) {
                    _context3.next = 4;
                    break;
                  }
                  return _context3.abrupt("return");
                case 4:
                  _context3.t0 = !s.snapshot().available;
                  if (!_context3.t0) {
                    _context3.next = 9;
                    break;
                  }
                  _context3.next = 8;
                  return s.prepareSession(null === (e = this._cancel) || void 0 === e ? void 0 : e.signal);
                case 8:
                  _context3.t0 = !_context3.sent;
                case 9:
                  if (!_context3.t0) {
                    _context3.next = 11;
                    break;
                  }
                  return _context3.abrupt("return", void (this.current(t) && this.setState("error", "\u8BE6\u60C5\u51ED\u636E\u51C6\u5907\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")));
                case 11:
                  if (this.current(t)) {
                    _context3.next = 13;
                    break;
                  }
                  return _context3.abrupt("return");
                case 13:
                  if (null === (i = s.snapshot().context) || void 0 === i ? void 0 : i.activityId) {
                    _context3.next = 21;
                    break;
                  }
                  _context3.next = 16;
                  return s.readCurrent(null === (o = this._cancel) || void 0 === o ? void 0 : o.signal);
                case 16:
                  _e4 = _context3.sent;
                  if (this.current(t)) {
                    _context3.next = 19;
                    break;
                  }
                  return _context3.abrupt("return");
                case 19:
                  if (!("accepted" !== _e4.status)) {
                    _context3.next = 21;
                    break;
                  }
                  return _context3.abrupt("return", void this.setState("no-activity" === _e4.status ? "unavailable" : "error", "\u6682\u65E0\u53EF\u8BFB\u53D6\u6D3B\u52A8\uFF0C\u8BF7\u91CD\u8BD5"));
                case 21:
                  _a = s.snapshot(), _c = _a.context;
                  if (!(!_a.available || !_c || !_c.activityId)) {
                    _context3.next = 24;
                    break;
                  }
                  return _context3.abrupt("return");
                case 24:
                  if (!(this._shellParams.activityId && this._shellParams.activityId !== _c.activityId)) {
                    _context3.next = 26;
                    break;
                  }
                  return _context3.abrupt("return");
                case 26:
                  if (!(this._shellParams.activityId = this._shellParams.activityId || _c.activityId, this._shellParams.activityId !== _c.activityId)) {
                    _context3.next = 28;
                    break;
                  }
                  return _context3.abrupt("return");
                case 28:
                  this._live = !0, this._context = _c, this.bindEvents();
                  _d2 = s.subscribeContext(function (e) {
                    if (!_this13._live || t !== _this13._generation) return;
                    var i = e.snapshot.context;
                    e.snapshot.available && i && _this13.sameContext(_c, i) ? "activity" === e.kind && _this13._stamp && !_this13.stampValid() ? _this13.invalidateDisplay() : _this13.updateActions() : (_this13.stopSession(), _this13.setState("unavailable", "credential-rejected" === e.reason ? y.SPOKESPERSON_AUTH_ERROR_TIP : "\u4F5C\u54C1\u8BE6\u60C5\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00"));
                  });
                  if (!(!this._live || t !== this._generation)) {
                    _context3.next = 32;
                    break;
                  }
                  return _context3.abrupt("return", void _d2());
                case 32:
                  if (!(this._unsubscribe = _d2, this.setState("loading"), "mine" === this._shellParams.from)) {
                    _context3.next = 47;
                    break;
                  }
                  _e5 = l.getSpokespersonLobbyState();
                  if (!(!(null == _e5 ? void 0 : _e5.myStamp) || !_e5.myStatus || !s.isMyStatusReadStampValid(_e5.myStamp))) {
                    _context3.next = 40;
                    break;
                  }
                  _context3.next = 37;
                  return l.refreshSpokespersonMyStatus(this._shellParams.activityId, null === (n = this._cancel) || void 0 === n ? void 0 : n.signal);
                case 37:
                  if (this.current(t)) {
                    _context3.next = 39;
                    break;
                  }
                  return _context3.abrupt("return");
                case 39:
                  _e5 = l.getSpokespersonLobbyState();
                case 40:
                  _i5 = null == _e5 ? void 0 : _e5.myStatus, _o3 = 1 === (null == _i5 ? void 0 : _i5.workCount) && 1 === _i5.works.length ? _i5.works[0] : void 0, _r = null == _e5 ? void 0 : _e5.myStamp;
                  if (_o3 && _o3.id === this._shellParams.workId && _r && l.sameSpokespersonContext(_c, null == _e5 ? void 0 : _e5.context) && s.isMyStatusReadStampValid(_r)) {
                    _context3.next = 43;
                    break;
                  }
                  return _context3.abrupt("return", (this.stopSession(), void this.setState("unavailable", "\u672C\u4EBA\u4F5C\u54C1\u9884\u89C8\u5DF2\u5931\u6548\uFF0C\u8BF7\u8FD4\u56DE\u6211\u7684\u6295\u7A3F\u5237\u65B0")));
                case 43:
                  if (this.current(t)) {
                    _context3.next = 45;
                    break;
                  }
                  return _context3.abrupt("return");
                case 45:
                  _a2 = "approved" === _o3.status && _o3.revision ? _o3.revision : _o3;
                  return _context3.abrupt("return", (this._stamp = _r, this._public = "approved" === _o3.status && !_o3.revision, void this.render({
                    nickname: _o3.nickname || (null == _i5 ? void 0 : _i5.nickname) || "\u6211",
                    avatar: _o3.avatar,
                    entryNo: _o3.entryNo,
                    uid: _c.uid,
                    status: _a2.status,
                    liked: void 0,
                    likeCount: _o3.likeCount,
                    commentCount: _o3.commentCount,
                    viewCount: _o3.viewCount,
                    desc: _a2.desc || "",
                    images: (_a2.images || []).map(function (t) {
                      return Object.assign(Object.assign({}, t), {
                        status: "ready"
                      });
                    })
                  }, t)));
                case 47:
                  _h3 = this._cancel;
                  s.readWork(_c, this._shellParams.workId, _h3.signal).then(function (e) {
                    if (_this13.current(t)) if ("work-accepted" === e.status) {
                      var _i6 = s.isWorkReadStampValid(e.stamp);
                      if (!_this13.current(t)) return;
                      if (!_i6 || e.data.id !== _this13._shellParams.workId || e.data.activityId !== _this13._shellParams.activityId) return _this13.stopSession(), void _this13.setState("unavailable", "\u4F5C\u54C1\u8BE6\u60C5\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00");
                      _this13._stamp = e.stamp, _this13._public = "approved" === e.data.status, _this13.render(e.data, t);
                    } else "work-not-found" === e.status ? _this13.setState("empty", "\u4F5C\u54C1\u4E0D\u5B58\u5728") : "failed" === e.status ? _this13.setState("error", "\u4F5C\u54C1\u8BE6\u60C5\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5") : (_this13.stopSession(), _this13.setState("unavailable", "\u4F5C\u54C1\u8BE6\u60C5\u6682\u4E0D\u53EF\u7528"));
                  }, function () {
                    _this13.current(t) && _this13.setState("error", "\u4F5C\u54C1\u8BE6\u60C5\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5");
                  });
                  _context3.next = 54;
                  break;
                case 51:
                  _context3.prev = 51;
                  _context3.t1 = _context3["catch"](1);
                  this.current(t) && this.setState("error", "\u4F5C\u54C1\u8BE6\u60C5\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5");
                case 54:
                case "end":
                  return _context3.stop();
              }
            }, _callee3, this, [[1, 51]]);
          }));
        }
      }, {
        key: "reload",
        value: function reload() {
          this._destroyed || this.init(Object.assign({}, this._shellParams));
        }
      }, {
        key: "onDisable",
        value: function onDisable() {
          this.stopSession(), !this._destroyed && cc.isValid(this.content, !0) && this.setState("unavailable", "\u4F5C\u54C1\u8BE6\u60C5\u6682\u4E0D\u53EF\u7528");
        }
      }, {
        key: "onDestroy",
        value: function onDestroy() {
          this._destroyed = !0, this.stopSession();
        }
      }, {
        key: "close",
        value: function close() {
          this.stopSession(), _get2(_getPrototypeOf2(I.prototype), "close", this).call(this);
        }
      }, {
        key: "normalizeId",
        value: function normalizeId(t) {
          if ("string" != typeof t) return;
          var e = t.trim();
          return /^[0-9a-fA-F]{24}$/.test(e) ? e : void 0;
        }
      }, {
        key: "sameContext",
        value: function sameContext(t, e) {
          return t.source === e.source && t.host === e.host && t.uid === e.uid && t.principalEpoch === e.principalEpoch && t.contextGen === e.contextGen && t.activityId === e.activityId;
        }
      }, {
        key: "within",
        value: function within(t, e) {
          var i = t;
          for (; i;) {
            if (i === e) return !0;
            i = i.parent;
          }
          return !1;
        }
      }, {
        key: "bindingsValid",
        value: function bindingsValid() {
          var t = this.scrollA,
            e = this.pageB,
            i = this.content,
            o = this.imageTemplate,
            s = this.dots,
            n = this.descLabel;
          if (!(t && e && i && o && s && n && this.pageLabel && this.imageErrorLabel && this.avatarSprite && this.nicknameLabel && this.contestantNoLabel && this.likeValueLabel && this.commentValueLabel && this.titleLabel && this.loadingNode && this.emptyNode && this.unavailableNode && this.errorNode && this.errorLabel && this.retryBtn && this.bottomBar && this.shareBtn && this.commentBtn && this.likeBtn && this.commentEditBox && this.dotOnFrame && this.dotOffFrame)) return !1;
          if (t === e || t.content !== i || !e.content || !e.content.parent || o.active || this.within(o, i) || !this.within(o, this.node) || !this.within(t.node, this.node) || !this.within(e.node, i) || e.node.parent !== i || s.parent !== i || n.node.parent !== i || !o.getComponent(cc.Sprite) || !o.getChildByName("image-status") || !this.within(this.pageLabel.node, e.node) || !this.within(this.commentEditBox.node, this.bottomBar) || 9 !== s.children.filter(function (t) {
            return t.getComponent(cc.Sprite);
          }).length) return !1;
          var r = o.getChildByName("image-status");
          if (!r || !r.getComponent(cc.Label)) return !1;
          var a = i.children;
          return a.indexOf(e.node) < a.indexOf(s) && a.indexOf(s) < a.indexOf(n.node) && (0 !== this._slots.length || 0 === e.getPages().length) && e.content.parent.width > 0 && e.content.parent.height > 0;
        }
      }, {
        key: "disableActions",
        value: function disableActions() {
          this.suspendKeyboard(), this.commentEditBox && cc.isValid(this.commentEditBox, !0) && (this.commentEditBox.enabled = !1), this.syncShareButton();
          for (var _i7 = 0, _arr2 = [this.commentBtn, this.likeBtn]; _i7 < _arr2.length; _i7++) {
            var _t9 = _arr2[_i7];
            _t9 && cc.isValid(_t9, !0) && cc.isValid(_t9.node, !0) && (_t9.setState(!1), _t9.node.opacity = 160);
          }
        }
      }, {
        key: "setState",
        value: function setState(t) {
          var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
          if (this._state = t, this.loadingNode && (this.loadingNode.active = "loading" === t), this.emptyNode) {
            this.emptyNode.active = "empty" === t;
            var _e6 = this.emptyNode.getComponent(cc.Label);
            _e6 && (_e6.string = "\u4F5C\u54C1\u4E0D\u5B58\u5728");
          }
          if (this.unavailableNode) {
            this.unavailableNode.active = "unavailable" === t;
            var _i8 = this.unavailableNode.getComponent(cc.Label);
            _i8 && (_i8.string = e || "\u4F5C\u54C1\u8BE6\u60C5\u6682\u4E0D\u53EF\u7528");
          }
          if (this.errorNode && (this.errorNode.active = "error" === t), this.errorLabel && (this.errorLabel.string = "error" === t ? e : "", this.errorLabel.node.active = "error" === t), this.retryBtn && (this.retryBtn.node.active = "error" === t, this.retryBtn.setState("error" === t)), this.content && (this.content.active = "ready" === t), this.scrollA && (this.scrollA.node.active = "ready" === t), "ready" !== t) {
            this.disableActions(), this.syncBottomBar(!1);
            for (var _i9 = 0, _arr3 = [this.nicknameLabel, this.likeValueLabel, this.commentValueLabel, this.viewValueLabel]; _i9 < _arr3.length; _i9++) {
              var _t10 = _arr3[_i9];
              _t10 && (_t10.string = "--");
            }
            this.contestantNoLabel && (this.contestantNoLabel.string = "\u53C2\u8D5B\u9009\u624B\u7F16\u53F7\uFF1A--");
          }
        }
      }, {
        key: "count",
        value: function count(t) {
          return "number" == typeof t && Number.isSafeInteger(t) && t >= 0 ? String(t) : "--";
        }
      }, {
        key: "render",
        value: function render(t, e) {
          var _this14 = this;
          var i = this.pageB,
            o = this.imageTemplate,
            s = this.dots;
          if (!(i && o && s && this.current(e))) return;
          this._display = t, this.setState("ready"), this.contestantNoLabel && (this.contestantNoLabel.string = "\u53C2\u8D5B\u9009\u624B\u7F16\u53F7\uFF1A" + (t.entryNo && t.entryNo > 0 ? this.count(t.entryNo) : "--")), this.likeValueLabel && (this.likeValueLabel.string = this.count(t.likeCount)), this.commentValueLabel && (this.commentValueLabel.string = this.count(t.commentCount)), this.viewValueLabel && (this.viewValueLabel.string = this.count(t.viewCount)), this.descLabel && (this.descLabel.string = t.desc, this.descLabel.node.active = t.desc.length > 0), this.updateAuthor(t, e), this._context && t.uid === this._context.uid && _.refreshOwnSpokespersonProfile(this._context).then(function () {
            _this14.current(e) && _this14.validTarget() && _this14._display && _this14.updateAuthor(_this14._display, e);
          });
          var n = t.images.slice(0, 9);
          for (var _r2 = 0; _r2 < n.length; _r2++) {
            var _t11 = Reflect.apply(cc.instantiate, cc, [o]);
            if (!(_t11 instanceof cc.Node)) return void this.renderUnavailable();
            var _s = _t11.getComponent(cc.Sprite),
              _a3 = _t11.getChildByName("image-status"),
              _c2 = _a3 && _a3.getComponent(cc.Label);
            if (!_s || !_c2) return _t11.destroy(), void this.renderUnavailable();
            var _d3 = n[_r2],
              _l = {
                node: _t11,
                sprite: _s,
                status: _c2,
                generation: e,
                lease: void 0,
                frame: void 0,
                url: "ready" === _d3.status ? _d3.url : void 0,
                loaded: !1
              };
            this._slots.push(_l), this.detach(_l), _t11.name = "detail-image-" + _r2, _t11.active = !0;
            var _h4 = i.content.parent;
            _h4 && _t11.setContentSize(_h4.width, _h4.height), i.addPage(_t11), _c2.string = "ready" === n[_r2].status ? "\u56FE\u7247\u52A0\u8F7D\u4E2D" : "\u56FE\u7247\u52A0\u8F7D\u5931\u8D25", _c2.node.active = !0, "ready" === _d3.status && this.loadImage(_l, _d3.url, !1);
          }
          this.imageErrorLabel && (this.imageErrorLabel.string = 0 === n.length ? "\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF1A\u4F5C\u54C1\u6CA1\u6709\u53EF\u5C55\u793A\u56FE\u7247" : "", this.imageErrorLabel.node.active = 0 === n.length), i.stopAutoScroll(), n.length > 0 && i.scrollToPage(0, 0), this.updateIndicator(), this.updateLayout(), this.scrollA && this.scrollA.scrollToTop(0), this.updateActions(), this._view = {
            id: "sg-view-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2),
            ms: 0,
            images: new Set(),
            dispatched: !1
          };
        }
      }, {
        key: "renderUnavailable",
        value: function renderUnavailable() {
          this.stopSession(), this.setState("unavailable", "\u4F5C\u54C1\u8BE6\u60C5\u6682\u4E0D\u53EF\u7528\uFF1A\u56FE\u7247\u6A21\u677F\u7ED3\u6784\u9519\u8BEF");
        }
      }, {
        key: "updateAuthor",
        value: function updateAuthor(t, e) {
          var i = this._context && t.uid === this._context.uid ? _.readOwnSpokespersonProfile(this._context, {
            nickname: t.nickname,
            avatar: t.avatar
          }) : {
            nickname: t.nickname,
            avatar: t.avatar
          };
          if (this.nicknameLabel && (this.nicknameLabel.string = i.nickname || "--"), !this.avatarSprite || this._avatar && this._avatar.url === i.avatar) return;
          this._avatar && this.detach(this._avatar);
          var o = {
            node: this.avatarSprite.node,
            sprite: this.avatarSprite,
            status: null,
            generation: e,
            url: i.avatar,
            lease: void 0,
            frame: void 0
          };
          this._avatar = o, this.imageFailed(o, !0), i.avatar && this.loadImage(o, i.avatar, !0);
        }
      }, {
        key: "updateLayout",
        value: function updateLayout() {
          if (this.dots) {
            var _t12 = this.dots.getComponent(cc.Layout);
            _t12 && _t12.updateLayout();
          }
          if (this.content) {
            var _t13 = this.content.getComponent(cc.Layout);
            _t13 && _t13.updateLayout();
          }
        }
      }, {
        key: "current",
        value: function current(t) {
          return !this._destroyed && this._live && t === this._generation && cc.isValid(this, !0) && cc.isValid(this.node, !0);
        }
      }, {
        key: "owns",
        value: function owns(t, e) {
          return this.current(t.generation) && cc.isValid(t.node) && (e ? this._avatar === t : this._slots.indexOf(t) >= 0);
        }
      }, {
        key: "validSlot",
        value: function validSlot(t, e) {
          if (!this.owns(t, e) || !this._stamp) return !1;
          if (this._refreshing) return t.loading = !1, !1;
          var i = d.getSpokespersonRuntime(),
            o = "my-status-readonly" === this._stamp.kind ? i.isMyStatusReadStampValid(this._stamp) : i.isWorkReadStampValid(this._stamp);
          return !o && this.owns(t, e) && this.invalidateDisplay(), o && this.owns(t, e);
        }
      }, {
        key: "loadImage",
        value: function loadImage(t, e, i) {
          var _this15 = this;
          i ? this.loadAvatar(t, e) : t.loading || (t.loading = !0, a.default.instance.acquire({
            path: e,
            type: cc.Texture2D,
            owner: null
          }).then(function (e) {
            if (!_this15.validSlot(t, !1)) return void e.release();
            var i = e.asset;
            if (!(i instanceof cc.Texture2D)) return e.release(), void _this15.imageFailed(t, !1);
            t.lease = e, t.frame = new cc.SpriteFrame(i), t.sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM, t.sprite.spriteFrame = t.frame, t.sprite.enabled = !0, t.loading = !1, t.loaded = !0;
            var o = i.width,
              s = i.height;
            if (!(o > 0 && s > 0)) return _this15.detach(t), void _this15.imageFailed(t, !1);
            var n = _this15.pageB && _this15.pageB.content.parent;
            n && (t.sprite.node.setContentSize(n.width, n.height), _this15.contain(t, o, s, n.width, n.height)), t.status && (t.status.node.active = !1), _this15.updateImageError();
          }, function () {
            _this15.validSlot(t, !1) && _this15.imageFailed(t, !1);
          }));
        }
      }, {
        key: "loadAvatar",
        value: function loadAvatar(t, e) {
          var _this16 = this;
          if (t.loading) return;
          t.loading = !0;
          var i = t.generation,
            o = function o() {
              return _this16.owns(t, !0) && t.url === e && i === _this16._generation && _this16.validSlot(t, !0);
            };
          S.loadSpokespersonAvatar({
            node: t.node,
            url: e,
            page: "detail",
            isCurrent: o,
            currentFrame: function currentFrame() {
              return _this16.avatarFrame();
            },
            onShown: function onShown() {
              o() && (t.loading = !1, t.loaded = !0, t.shown = t.sprite.spriteFrame, t.sprite.enabled = !0, _this16.avatarEmptyNode && (_this16.avatarEmptyNode.active = !1));
            },
            onFailed: function onFailed() {
              _this16.validSlot(t, !0) && _this16.imageFailed(t, !0);
            }
          });
        }
      }, {
        key: "avatarFrame",
        value: function avatarFrame() {
          var t = this._avatar;
          return (null == t ? void 0 : t.loaded) && t.shown && t.generation === this._generation ? t.shown : this._avatarPlaceholder;
        }
      }, {
        key: "contain",
        value: function contain(t, e, i, o, s) {
          var n = t.frame;
          if (!n) return;
          var r = new cc.Node("detail-contained-image"),
            a = r.addComponent(cc.Sprite);
          a.sizeMode = cc.Sprite.SizeMode.CUSTOM, a.type = cc.Sprite.Type.SIMPLE;
          var c = Math.min(o / e, s / i);
          r.setContentSize(e * c, i * c), r.parent = t.node, r.setSiblingIndex(0), Reflect.set(t.sprite, "spriteFrame", null), t.sprite.enabled = !1, a.spriteFrame = n;
        }
      }, {
        key: "imageFailed",
        value: function imageFailed(t, e) {
          t.loading = !1, t.loaded = !1, t.sprite.enabled = !1, t.status && (t.status.string = "\u56FE\u7247\u52A0\u8F7D\u5931\u8D25", t.status.node.active = !0), e && this.avatarEmptyNode && (this.avatarEmptyNode.active = !0), e && this.avatarSprite && (this.avatarSprite.spriteFrame = this._avatarPlaceholder, this.avatarSprite.enabled = !!this._avatarPlaceholder), e || this.updateImageError();
        }
      }, {
        key: "detach",
        value: function detach(t) {
          var e = t.frame,
            i = t.lease;
          t.frame = void 0, t.lease = void 0, t.shown = void 0, cc.isValid(t.sprite, !0) && cc.isValid(t.sprite.node, !0) && (Reflect.set(t.sprite, "spriteFrame", null), t.sprite.enabled = !1);
          var o = cc.isValid(t.node, !0) ? t.node.getChildByName("detail-contained-image") : null;
          if (o) {
            var _t14 = o.getComponent(cc.Sprite);
            _t14 && Reflect.set(_t14, "spriteFrame", null), o.destroy();
          }
          e && cc.isValid(e, !0) && e.destroy(), i && i.release();
        }
      }, {
        key: "stopSession",
        value: function stopSession() {
          this.flushView(), this._generation++, this._live = !1, this.disableActions(), this._commentSending = !1, this._votePending = !1, this._refreshing = !1, this._inputRevision++, this.commentEditBox && cc.isValid(this.commentEditBox, !0) && (this.commentEditBox.string = "");
          var t = this._cancel;
          this._cancel = void 0, t && t.cancel("detail-replaced");
          var e = this._unsubscribe;
          this._unsubscribe = void 0, e && e(), this.unbindEvents(), this.scrollA && cc.isValid(this.scrollA, !0) && cc.isValid(this.scrollA.node, !0) && (this.scrollA.stopAutoScroll(), this.scrollA.horizontal = !1, this.scrollA.vertical = !1);
          var i = this.pageB && cc.isValid(this.pageB, !0) && cc.isValid(this.pageB.node, !0) ? this.pageB : null;
          i && i.stopAutoScroll();
          var o = this._slots;
          this._slots = [];
          var _iterator2 = _createForOfIteratorHelper2(o),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var _s3 = _step2.value;
              this.detach(_s3), cc.isValid(_s3.node, !0) && (i && i.removePage(_s3.node), _s3.node.destroy());
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          this._avatar && this.detach(this._avatar), this._avatar = void 0, this.avatarSprite && cc.isValid(this.avatarSprite, !0) && cc.isValid(this.avatarSprite.node, !0) && (Reflect.set(this.avatarSprite, "spriteFrame", this._avatarPlaceholder), this.avatarSprite.enabled = !!this._avatarPlaceholder), cc.isValid(this.avatarEmptyNode, !0) && (this.avatarEmptyNode.active = !0), cc.isValid(this.dots, !0) && this.dots.children.forEach(function (t) {
            cc.isValid(t, !0) && (t.active = !1);
          }), this._display = void 0, this._public = !1, this._view = void 0, this.syncBottomBar(!1), this._stamp = void 0, this._context = void 0;
          for (var _i10 = 0, _arr4 = [this.nicknameLabel, this.likeValueLabel, this.commentValueLabel, this.viewValueLabel]; _i10 < _arr4.length; _i10++) {
            var _s2 = _arr4[_i10];
            _s2 && cc.isValid(_s2, !0) && (_s2.string = "--");
          }
          this.contestantNoLabel && cc.isValid(this.contestantNoLabel, !0) && (this.contestantNoLabel.string = "\u53C2\u8D5B\u9009\u624B\u7F16\u53F7\uFF1A--"), this.descLabel && cc.isValid(this.descLabel, !0) && cc.isValid(this.descLabel.node, !0) && (this.descLabel.string = "", this.descLabel.node.active = !1), this.pageLabel && cc.isValid(this.pageLabel, !0) && (this.pageLabel.string = "0/0"), this.imageErrorLabel && cc.isValid(this.imageErrorLabel, !0) && cc.isValid(this.imageErrorLabel.node, !0) && (this.imageErrorLabel.string = "", this.imageErrorLabel.node.active = !1);
        }
      }, {
        key: "stampValid",
        value: function stampValid() {
          var t = d.getSpokespersonRuntime();
          return !!this._stamp && ("my-status-readonly" === this._stamp.kind ? t.isMyStatusReadStampValid(this._stamp) : t.isWorkReadStampValid(this._stamp));
        }
      }, {
        key: "invalidateDisplay",
        value: function invalidateDisplay() {
          this.stopSession(), this.setState("error", "\u4F5C\u54C1\u4FE1\u606F\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u8BD5");
        }
      }, {
        key: "validTarget",
        value: function validTarget() {
          var t = this._generation,
            e = d.getSpokespersonRuntime().snapshot();
          if (!(this.current(t) && this._context && e.context && e.available && this.sameContext(this._context, e.context))) return !1;
          var i = this._refreshing || this.stampValid();
          return !i && this.current(t) && this.invalidateDisplay(), i && this.current(t);
        }
      }, {
        key: "canComment",
        value: function canComment() {
          var t;
          return "ready" === this._state && this._public && !this._refreshing && !this._background && !this._covered && !!(null === (t = this.bottomBar) || void 0 === t ? void 0 : t.active) && this.validTarget() && !!this._context && g.isSgDetailWriteAllowed(this._context);
        }
      }, {
        key: "updateActions",
        value: function updateActions() {
          var t, e, i;
          (this._background || this._covered) && this.resetGesture();
          var o = d.getSpokespersonRuntime().snapshot().activity,
            s = this._live && "ready" === this._state && this._public && !!this._context && !!o && o.id === this._context.activityId && ("vote" === o.phase || "publicity" === o.phase || "ended" === o.phase && o.browsableAfterEnd),
            n = s && !this._refreshing && !this._background && !this._covered && !!this._context && g.isSgDetailWriteAllowed(this._context);
          n || this.suspendKeyboard(), this.syncBottomBar(s), this.commentEditBox && (this.commentEditBox.enabled = n && !this._commentSending, this.commentEditBox.placeholder = n ? "\u8BF4\u70B9\u4EC0\u4E48\u2026" : "\u5F53\u524D\u4E0D\u53EF\u8BC4\u8BBA"), this.commentBtn && this.commentBtn.setState(s && !this._background && !this._covered && ("vote" === (null == o ? void 0 : o.phase) || "publicity" === (null == o ? void 0 : o.phase))), this.likeBtn && this.likeBtn.setState(n && !this._votePending && !1 === (null === (t = this._display) || void 0 === t ? void 0 : t.liked) && !!this._display.uid && this._display.uid !== (null === (e = this._context) || void 0 === e ? void 0 : e.uid)), this.likeIcon && (this.likeIcon.node.color = !0 === (null === (i = this._display) || void 0 === i ? void 0 : i.liked) ? new cc.Color(255, 80, 90) : new cc.Color(255, 255, 255)), this.syncShareButton();
          for (var _i11 = 0, _arr5 = [this.commentBtn, this.likeBtn]; _i11 < _arr5.length; _i11++) {
            var _r3 = _arr5[_i11];
            _r3 && (_r3.node.opacity = _r3.enableState ? 255 : 160);
          }
        }
      }, {
        key: "syncShareButton",
        value: function syncShareButton() {
          var t;
          if (!this.shareBtn || !cc.isValid(this.shareBtn, !0) || !cc.isValid(this.shareBtn.node, !0)) return;
          var e = "submit" !== (null === (t = d.getSpokespersonRuntime().snapshot().activity) || void 0 === t ? void 0 : t.phase);
          this.shareBtn.node.active = e, e && (this.shareBtn.setState(!0), this.shareBtn.node.opacity = 255);
        }
      }, {
        key: "syncBottomBar",
        value: function syncBottomBar(t) {
          this.bottomBar && cc.isValid(this.bottomBar, !0) && (this.bottomBar.active = t);
          var e = this.scrollA && cc.isValid(this.scrollA, !0) && cc.isValid(this.scrollA.node, !0) ? this.scrollA : null,
            i = null == e ? void 0 : e.node.getComponent(cc.Widget),
            o = t ? 100 : 0;
          if (!e || !i || i.bottom === o && i.isAbsoluteBottom) return;
          this.resetGesture();
          var s = e.getScrollOffset();
          i.isAbsoluteBottom = !0, i.bottom = o, i.updateAlignment();
          var _iterator3 = _createForOfIteratorHelper2(e.node.getComponentsInChildren(cc.Widget)),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var _n = _step3.value;
              _n.updateAlignment();
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
          this.updateLayout(), e.scrollToOffset(cc.v2(0, Math.max(0, Math.min(s.y, e.getMaxScrollOffset().y))), 0);
        }
      }, {
        key: "suspendKeyboard",
        value: function suspendKeyboard() {
          var t = this.commentEditBox && cc.isValid(this.commentEditBox, !0) && cc.isValid(this.commentEditBox.node, !0) ? this.commentEditBox : null,
            e = t && Boolean(Reflect.apply(t.isFocused, t, [])),
            i = this._keyboardArmed || e;
          this._keyboardArmed = !1, this._composing = !1, this._domInput = null, i && t && t.blur();
        }
      }, {
        key: "sendComment",
        value: function sendComment() {
          var t;
          return s(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee4() {
            var e, i, o, s, n, _a4, _t15;
            return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
              while (1) switch (_context4.prev = _context4.next) {
                case 0:
                  if (!(this._commentSending || !this.canComment() || !this._context || !this.commentEditBox)) {
                    _context4.next = 2;
                    break;
                  }
                  return _context4.abrupt("return");
                case 2:
                  e = this.commentEditBox.string.trim();
                  if (!(!e || e.length > 200)) {
                    _context4.next = 5;
                    break;
                  }
                  return _context4.abrupt("return", void this.toast("\u8BF7\u8F93\u51651\u2013200\u5B57\u8BC4\u8BBA"));
                case 5:
                  i = this._generation, o = this._inputRevision, s = this._context, n = this._shellParams.workId;
                  this._commentSending = !0, this.suspendKeyboard(), this.updateActions();
                  _context4.prev = 7;
                  _context4.next = 10;
                  return g.postSgComment(n, e, void 0, {
                    context: s,
                    signal: null === (t = this._cancel) || void 0 === t ? void 0 : t.signal
                  });
                case 10:
                  _a4 = _context4.sent;
                  if (!(!this.current(i) || !this.validTarget())) {
                    _context4.next = 13;
                    break;
                  }
                  return _context4.abrupt("return");
                case 13:
                  if (!_a4.ok) {
                    _context4.next = 20;
                    break;
                  }
                  _t15 = _a4.data;
                  if (!(!_t15 || "pending" !== _t15.status || _t15.workId !== n || _t15.activityId !== s.activityId || _t15.uid !== s.uid || !_t15.id)) {
                    _context4.next = 17;
                    break;
                  }
                  return _context4.abrupt("return", void this.toast("\u8BC4\u8BBA\u7ED3\u679C\u5F85\u786E\u8BA4\uFF0C\u8BF7\u52FF\u91CD\u590D\u53D1\u9001"));
                case 17:
                  o === this._inputRevision && (this.commentEditBox.string = "", this._inputRevision++), this.toast("\u8BC4\u8BBA\u5DF2\u63D0\u4EA4\uFF0C\u5BA1\u6838\u540E\u663E\u793A");
                  _context4.next = 21;
                  break;
                case 20:
                  this.toast(_a4.errCode ? _a4.errMsg : "\u8BC4\u8BBA\u7ED3\u679C\u5F85\u786E\u8BA4\uFF0C\u8BF7\u52FF\u91CD\u590D\u53D1\u9001");
                case 21:
                  _context4.next = 26;
                  break;
                case 23:
                  _context4.prev = 23;
                  _context4.t0 = _context4["catch"](7);
                  this.current(i) && this.toast("\u8BC4\u8BBA\u7ED3\u679C\u5F85\u786E\u8BA4\uFF0C\u8BF7\u52FF\u91CD\u590D\u53D1\u9001");
                case 26:
                  _context4.prev = 26;
                  this.current(i) && (this._commentSending = !1, this.updateActions());
                  return _context4.finish(26);
                case 29:
                case "end":
                  return _context4.stop();
              }
            }, _callee4, this, [[7, 23, 26, 29]]);
          }));
        }
      }, {
        key: "openComments",
        value: function openComments() {
          var _this17 = this;
          var t;
          if (!((null === (t = this.commentBtn) || void 0 === t ? void 0 : t.enableState) && this.validTarget() && this._context && this._public)) return;
          this.suspendKeyboard();
          var e = this._generation;
          h.default.instance.openComment({
            activityId: this._context.activityId,
            workId: this._shellParams.workId,
            from: "detail",
            focusInput: !1,
            readOnly: !this.canComment(),
            onClose: function onClose() {
              _this17.current(e) && _this17.validTarget() && (_this17._covered = !1, _this17.updateActions());
            }
          }), this._covered = !0, this.updateActions();
        }
      }, {
        key: "vote",
        value: function vote() {
          var t, e, i;
          return s(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee5() {
            var o, s, n, _t16, _a5;
            return _regeneratorRuntime2().wrap(function _callee5$(_context5) {
              while (1) switch (_context5.prev = _context5.next) {
                case 0:
                  if (!(this._votePending || !(null === (t = this.likeBtn) || void 0 === t ? void 0 : t.enableState) || !this.canComment() || !this._context)) {
                    _context5.next = 2;
                    break;
                  }
                  return _context5.abrupt("return");
                case 2:
                  o = this._generation, s = this._context, n = this._shellParams.workId;
                  this._votePending = !0, this.updateActions();
                  _context5.prev = 4;
                  _context5.next = 7;
                  return g.likeSgWork(n, {
                    context: s,
                    signal: null === (e = this._cancel) || void 0 === e ? void 0 : e.signal
                  });
                case 7:
                  _t16 = _context5.sent;
                  if (!(!this.current(o) || !this.validTarget())) {
                    _context5.next = 10;
                    break;
                  }
                  return _context5.abrupt("return");
                case 10:
                  this._refreshing = !0, this.updateActions();
                  _context5.next = 13;
                  return d.getSpokespersonRuntime().readWork(s, n, null === (i = this._cancel) || void 0 === i ? void 0 : i.signal);
                case 13:
                  _a5 = _context5.sent;
                  if (this.current(o)) {
                    _context5.next = 16;
                    break;
                  }
                  return _context5.abrupt("return");
                case 16:
                  this._refreshing = !1, "work-accepted" === _a5.status && _a5.data.id === n && _a5.data.activityId === s.activityId && d.getSpokespersonRuntime().isWorkReadStampValid(_a5.stamp) ? (this._stamp = _a5.stamp, this._display = Object.assign(Object.assign({}, this._display), {
                    uid: _a5.data.uid,
                    status: _a5.data.status,
                    liked: _a5.data.liked,
                    likeCount: _a5.data.likeCount,
                    commentCount: _a5.data.commentCount,
                    viewCount: _a5.data.viewCount
                  }), this._public = "approved" === _a5.data.status, this.likeValueLabel && (this.likeValueLabel.string = this.count(_a5.data.likeCount)), this.commentValueLabel && (this.commentValueLabel.string = this.count(_a5.data.commentCount)), this._votePending = !0 !== _a5.data.liked && (_t16.ok || 0 === _t16.errCode), this.updateActions(), this.retryImages(), this.toast(_t16.ok && "OK" === _t16.data ? "\u6295\u7968\u6210\u529F" : _t16.ok ? "\u6295\u7968\u7ED3\u679C\u5F85\u786E\u8BA4" : _t16.errMsg)) : this.toast("\u6295\u7968\u7ED3\u679C\u5F85\u5237\u65B0\uFF0C\u8BF7\u52FF\u91CD\u590D\u6295\u7968");
                  _context5.next = 22;
                  break;
                case 19:
                  _context5.prev = 19;
                  _context5.t0 = _context5["catch"](4);
                  this.current(o) && (this._refreshing = !1, this.toast("\u6295\u7968\u7ED3\u679C\u5F85\u5237\u65B0\uFF0C\u8BF7\u52FF\u91CD\u590D\u6295\u7968"), this.updateActions());
                case 22:
                case "end":
                  return _context5.stop();
              }
            }, _callee5, this, [[4, 19]]);
          }));
        }
      }, {
        key: "shareWork",
        value: function shareWork() {
          var _this18 = this;
          var t;
          var e = this._generation,
            i = function i() {
              return _this18.current(e);
            };
          if (i() && "submit" !== (null === (t = d.getSpokespersonRuntime().snapshot().activity) || void 0 === t ? void 0 : t.phase)) if (b.default.isPlatform(b.Platform.wx)) try {
            p.default.shareMethod({
              placement: m.ShareCardPlacement.SpokespersonShare,
              isAlive: i,
              success: function success() {
                return void 0;
              },
              fail: function fail() {
                i() && _this18.toast("\u5206\u4EAB\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
              },
              complete: function complete() {
                return void 0;
              }
            });
          } catch (o) {
            i() && this.toast("\u5206\u4EAB\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
          } else if (b.default.isPlatform(b.Platform.tt)) {
            var _t17 = v.SpokespersonConfig.ttShareTemplateId.trim();
            if (!_t17) return void this.toast("\u5206\u4EAB\u6A21\u677F\u6682\u672A\u914D\u7F6E");
            f.default.shareTemplateCard({
              templateId: _t17,
              query: "",
              isAlive: i,
              success: function success() {
                return void 0;
              },
              fail: function fail(t) {
                i() && (/cancel/i.test((null == t ? void 0 : t.errMsg) || "") || _this18.toast("\u5206\u4EAB\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"));
              }
            });
          } else this.toast("\u4E0D\u652F\u6301\u5206\u4EAB");
        }
      }, {
        key: "toast",
        value: function toast(t) {
          cc.game.emit(u.EMITKEY.SHOWMAINTIPS, t);
        }
      }, {
        key: "isTopLayer",
        value: function isTopLayer() {
          var t = this.node.parent,
            e = null == t ? void 0 : t.parent;
          return !t || !e || e.children.filter(function (t) {
            return t.active;
          }).slice(-1)[0] === t;
        }
      }, {
        key: "update",
        value: function update(t) {
          var e, i;
          if (!this._live || "ready" !== this._state) return;
          var o = !this.isTopLayer();
          if (o !== this._covered && (this._covered = o, this.updateActions()), !this.validTarget()) return;
          if (this._background || this._covered || !this._view || this._view.dispatched || !this._public) return;
          var s = (null === (e = this.pageB) || void 0 === e ? void 0 : e.getCurrentPageIndex()) || 0;
          (null === (i = this._slots[s]) || void 0 === i ? void 0 : i.loaded) && (this._view.images.add(s), this._view.ms = Math.min(3e4, this._view.ms + 1e3 * Math.max(0, t)));
        }
      }, {
        key: "flushView",
        value: function flushView() {
          var _this19 = this;
          var t;
          var e = this._view,
            i = this._context;
          if (!e || e.dispatched || !i || !this._public || (null === (t = this._display) || void 0 === t ? void 0 : t.uid) === i.uid || 0 === e.images.size) return;
          if (e.dispatched = !0, !this.validTarget()) return;
          var o = this._generation;
          g.reportSgWorkView({
            workId: this._shellParams.workId,
            visibleMs: e.ms,
            imagesViewed: e.images.size,
            mediaKind: "image",
            sessionId: e.id
          }, {
            context: i
          }).then(function (t) {
            _this19.current(o) && _this19.validTarget() && t.ok && _this19.viewValueLabel && (_this19.viewValueLabel.string = _this19.count(t.data.viewCount));
          });
        }
      }, {
        key: "updateImageError",
        value: function updateImageError() {
          var t = this._slots.some(function (t) {
            return !t.loaded && !t.loading;
          });
          this.imageErrorLabel && (this.imageErrorLabel.string = 0 === this._slots.length ? "\u4F5C\u54C1\u6CA1\u6709\u53EF\u5C55\u793A\u56FE\u7247" : t ? "\u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u51FB\u91CD\u8BD5" : "", this.imageErrorLabel.node.active = 0 === this._slots.length || t);
        }
      }, {
        key: "bindEvents",
        value: function bindEvents() {
          var _this20 = this;
          var t, e, i, o, s, n;
          if (this._eventsBound || !this.scrollA || !this.pageB || !this.descLabel) return;
          var r = this.scrollA,
            a = this.pageB;
          r.enabled = !0, r.horizontal = !1, r.vertical = !0, r.inertia = !1, r.elastic = !1, r.cancelInnerEvents = !1, a.direction = cc.PageView.Direction.Horizontal, a.sizeMode = cc.PageView.SizeMode.Unified, a.horizontal = !0, a.vertical = !1, this.node.on(cc.Node.EventType.TOUCH_START, this.onRegionStart, this, !0), this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onRegionMove, this, !0), this.node.on(cc.Node.EventType.TOUCH_END, this.onRegionEnd, this, !0), this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onRegionCancel, this, !0), this.node.on(cc.Node.EventType.MOUSE_WHEEL, this.onWheel, this, !0), a.node.on("page-turning", this.updateIndicator, this), null === (t = this.commentEditBox) || void 0 === t || t.node.on("editing-did-began", this.onEditingBegin, this), null === (e = this.commentEditBox) || void 0 === e || e.node.on("text-changed", this.onTextChanged, this), null === (i = this.commentEditBox) || void 0 === i || i.node.on("editing-return", this.onEditingReturn, this), null === (o = this.commentEditBox) || void 0 === o || o.node.on("editing-did-ended", this.onEditingEnd, this), null === (s = this.imageErrorLabel) || void 0 === s || s.node.on(cc.Node.EventType.TOUCH_END, this.retryImages, this), cc.game.on(cc.game.EVENT_HIDE, this.onHide, this), cc.game.on(cc.game.EVENT_SHOW, this.onShow, this), "undefined" != typeof document && (document.addEventListener("focusin", this.onDOMFocusIn, !0), document.addEventListener("compositionstart", this.onCompositionStart, !0), document.addEventListener("compositionend", this.onCompositionEnd, !0), document.addEventListener("keydown", this.onDOMKeyDown, !0));
          var c = b.default.isPlatform(b.Platform.wx) ? "wx" : b.default.isPlatform(b.Platform.tt) ? "tt" : "";
          this._keyboard = c ? Reflect.get(globalThis, c) : void 0;
          var d = this._generation;
          this._platformConfirm = function (t) {
            _this20.current(d) && _this20.onPlatformConfirm(t);
          }, (null === (n = this._keyboard) || void 0 === n ? void 0 : n.onKeyboardConfirm) && this._keyboard.offKeyboardConfirm && this._keyboard.onKeyboardConfirm(this._platformConfirm), this._eventsBound = !0;
        }
      }, {
        key: "unbindEvents",
        value: function unbindEvents() {
          var t, e, i;
          if (!this._eventsBound) return;
          this.resetGesture(), this.node.off(cc.Node.EventType.TOUCH_START, this.onRegionStart, this, !0), this.node.off(cc.Node.EventType.TOUCH_MOVE, this.onRegionMove, this, !0), this.node.off(cc.Node.EventType.TOUCH_END, this.onRegionEnd, this, !0), this.node.off(cc.Node.EventType.TOUCH_CANCEL, this.onRegionCancel, this, !0), this.node.off(cc.Node.EventType.MOUSE_WHEEL, this.onWheel, this, !0), this.pageB && cc.isValid(this.pageB.node, !0) && this.pageB.node.off("page-turning", this.updateIndicator, this);
          var o = null === (t = this.commentEditBox) || void 0 === t ? void 0 : t.node;
          o && cc.isValid(o, !0) && (o.off("editing-did-began", this.onEditingBegin, this), o.off("text-changed", this.onTextChanged, this), o.off("editing-return", this.onEditingReturn, this), o.off("editing-did-ended", this.onEditingEnd, this)), this.imageErrorLabel && cc.isValid(this.imageErrorLabel.node, !0) && this.imageErrorLabel.node.off(cc.Node.EventType.TOUCH_END, this.retryImages, this), cc.game.off(cc.game.EVENT_HIDE, this.onHide, this), cc.game.off(cc.game.EVENT_SHOW, this.onShow, this), "undefined" != typeof document && (document.removeEventListener("focusin", this.onDOMFocusIn, !0), document.removeEventListener("compositionstart", this.onCompositionStart, !0), document.removeEventListener("compositionend", this.onCompositionEnd, !0), document.removeEventListener("keydown", this.onDOMKeyDown, !0)), this._platformConfirm && (null === (i = null === (e = this._keyboard) || void 0 === e ? void 0 : e.offKeyboardConfirm) || void 0 === i || i.call(e, this._platformConfirm)), this._platformConfirm = void 0, this._domInput = null, this._keyboard = void 0, this._eventsBound = !1;
        }
      }, {
        key: "canScroll",
        value: function canScroll() {
          return "ready" === this._state && !this._background && !this._covered && this.validTarget();
        }
      }, {
        key: "blockStaleScrollEvent",
        value: function blockStaleScrollEvent(t) {
          this.scrollA && t.target instanceof cc.Node && this.within(t.target, this.scrollA.node) && t.stopPropagation();
        }
      }, {
        key: "resetGesture",
        value: function resetGesture() {
          var t = this._gesture;
          this._gesture = void 0, "horizontal" === (null == t ? void 0 : t.axis) && this.pageB && cc.isValid(this.pageB, !0) && cc.isValid(this.pageB.node, !0) && this._slots.length && this.pageB.scrollToPage(t.page, 0);
        }
      }]);
    }(n.default);
    o([w(cc.Label)], I.prototype, "titleLabel", void 0), o([w(cc.ScrollView)], I.prototype, "scrollA", void 0), o([w(cc.Node)], I.prototype, "content", void 0), o([w(cc.Node)], I.prototype, "loadingNode", void 0), o([w(cc.Node)], I.prototype, "emptyNode", void 0), o([w(cc.Node)], I.prototype, "unavailableNode", void 0), o([w(cc.Node)], I.prototype, "errorNode", void 0), o([w(cc.Label)], I.prototype, "errorLabel", void 0), o([w(r.default)], I.prototype, "retryBtn", void 0), o([w(cc.Node)], I.prototype, "bottomBar", void 0), o([w(r.default)], I.prototype, "shareBtn", void 0), o([w(r.default)], I.prototype, "commentBtn", void 0), o([w(r.default)], I.prototype, "likeBtn", void 0), o([w(cc.EditBox)], I.prototype, "commentEditBox", void 0), o([w(cc.SpriteFrame)], I.prototype, "dotOnFrame", void 0), o([w(cc.SpriteFrame)], I.prototype, "dotOffFrame", void 0), o([w(cc.Sprite)], I.prototype, "likeIcon", void 0), o([w(cc.PageView)], I.prototype, "pageB", void 0), o([w(cc.Node)], I.prototype, "imageTemplate", void 0), o([w(cc.Node)], I.prototype, "dots", void 0), o([w(cc.Label)], I.prototype, "pageLabel", void 0), o([w(cc.Label)], I.prototype, "imageErrorLabel", void 0), o([w(cc.Sprite)], I.prototype, "avatarSprite", void 0), o([w(cc.Node)], I.prototype, "avatarEmptyNode", void 0), o([w(cc.Label)], I.prototype, "nicknameLabel", void 0), o([w(cc.Label)], I.prototype, "contestantNoLabel", void 0), o([w(cc.Label)], I.prototype, "descLabel", void 0), o([w(cc.Label)], I.prototype, "likeValueLabel", void 0), o([w(cc.Label)], I.prototype, "commentValueLabel", void 0), o([w(cc.Label)], I.prototype, "viewValueLabel", void 0), I = o([k], I), i.default = I, cc._RF.pop();
  }, {
    "../../script-bundle/common/dialog-bese/ui-dialog-closeable": void 0,
    "../../script-bundle/common/enumConfig": void 0,
    "../../script-bundle/common/native/share": void 0,
    "../../script-bundle/common/native/share-card": void 0,
    "../../script-bundle/common/native/tt-sdk": void 0,
    "../../script-bundle/common/ui-button": void 0,
    "../../script-bundle/manager/resource-manager": void 0,
    "../../script-bundle/network/core/cancel": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonAuthErrors": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonConfig": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonLobbyState": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonProfile": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonRuntime": void 0,
    "../../script/sdk/platform-utils": void 0,
    "./spokesperson-avatar-load": "spokesperson-avatar-load",
    "./spokesperson-manager": "spokesperson-manager",
    "./spokesperson-sg-client": "spokesperson-sg-client"
  }],
  "dialog-spokesperson-intro": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "b7baa1OYjpDJolPrkEY+yDJ", "dialog-spokesperson-intro");
    var o = this && this.__decorate || function (t, e, i, o) {
      var s,
        n = arguments.length,
        r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, i, r) : s(e, i)) || r);
      return n > 3 && r && Object.defineProperty(e, i, r), r;
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var s = t("../../script-bundle/common/dialog-bese/ui-dialog-closeable"),
      n = t("../../script-bundle/common/ui-button"),
      r = t("../../script-bundle/common/enumConfig"),
      a = t("../../script-bundle/spokesperson_act/SpokespersonLobbyState"),
      c = t("../../script-bundle/spokesperson_act/SpokespersonReport"),
      d = t("./spokesperson-manager"),
      l = t("../../script-bundle/spokesperson_act/SpokespersonRedDot"),
      _cc$_decorator6 = cc._decorator,
      h = _cc$_decorator6.ccclass,
      u = _cc$_decorator6.property;
    var p = /*#__PURE__*/function (_s$default4) {
      function p() {
        var _this21;
        _classCallCheck2(this, p);
        _this21 = _callSuper(this, p, arguments), _this21._registerText = "", _this21.ruleBtn = null, _this21.registerBtn = null;
        return _this21;
      }
      _inherits2(p, _s$default4);
      return _createClass2(p, [{
        key: "onLoad",
        value: function onLoad() {
          var _this22 = this;
          _get2(_getPrototypeOf2(p.prototype), "onLoad", this).call(this), this.registerBtn && this.registerBtn.onClick(function () {
            return _this22.onRegister();
          }, 1e3), this.ruleBtn && this.ruleBtn.onClick(function () {
            return _this22.onRuleClick();
          }, 1e3);
        }
      }, {
        key: "init",
        value: function init() {
          var _this23 = this;
          var t, e;
          var i = d.default.instance;
          i.ensureSubmissionState(), !this._registerLabel && this.registerBtn && (this._registerLabel = this.registerBtn.node.getComponentInChildren(cc.Label), this._registerText = (null === (t = this._registerLabel) || void 0 === t ? void 0 : t.string) || ""), null === (e = this._submissionOff) || void 0 === e || e.call(this), this._submissionOff = i.subscribeSubmission(function () {
            return _this23.syncAction();
          }), this.syncAction();
          var o = a.getSpokespersonLobbyState();
          this.node.activeInHierarchy && (null == o ? void 0 : o.context) && o.activity && (l.getSpokespersonRedDots().viewActivity(o.context), l.getSpokespersonRedDots().viewPublicity(o.context)), i.confirmPending(!1);
        }
      }, {
        key: "onDisable",
        value: function onDisable() {
          var t;
          null === (t = this._submissionOff) || void 0 === t || t.call(this), this._submissionOff = void 0;
        }
      }, {
        key: "syncAction",
        value: function syncAction() {
          var t = a.getSpokespersonLobbyState(),
            e = d.default.instance.pendingSubmission();
          this.registerBtn && (this.registerBtn.node.active = !!e || !!(null == t ? void 0 : t.myStatus) && a.canStartSpokespersonWork(t.activity, t.myStatus)), this._registerLabel && (this._registerLabel.string = e ? "\u786E\u8BA4\u63D0\u4EA4\u7ED3\u679C" : this._registerText);
        }
      }, {
        key: "onRegister",
        value: function onRegister() {
          var t = d.default.instance;
          if (t.pendingSubmission()) return void t.openPendingWork();
          if (t.isDraftSubmitLocked()) return void cc.game.emit(r.EMITKEY.SHOWMAINTIPS, t.submissionView().tip);
          var e = a.getSpokespersonLobbyState();
          (null == e ? void 0 : e.myStatus) && a.canStartSpokespersonWork(e.activity, e.myStatus) ? (c.reportSpokespersonSubmission(3), t.openAccessRule()) : cc.game.emit(r.EMITKEY.SHOWMAINTIPS, "\u5F53\u524D\u65E0\u6CD5\u6295\u7A3F\uFF0C\u8BF7\u8FD4\u56DE\u5927\u5385\u91CD\u8BD5");
        }
      }, {
        key: "onRuleClick",
        value: function onRuleClick() {
          c.reportSpokespersonSubmission(2), d.default.instance.openActivityRule();
        }
      }]);
    }(s.default);
    o([u(n.default)], p.prototype, "ruleBtn", void 0), o([u(n.default)], p.prototype, "registerBtn", void 0), p = o([h], p), i.default = p, cc._RF.pop();
  }, {
    "../../script-bundle/common/dialog-bese/ui-dialog-closeable": void 0,
    "../../script-bundle/common/enumConfig": void 0,
    "../../script-bundle/common/ui-button": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonLobbyState": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonRedDot": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonReport": void 0,
    "./spokesperson-manager": "spokesperson-manager"
  }],
  "dialog-spokesperson-like": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "2c97cn69xlNj7+7BY43dsUg", "dialog-spokesperson-like");
    var o = this && this.__decorate || function (t, e, i, o) {
      var s,
        n = arguments.length,
        r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, i, r) : s(e, i)) || r);
      return n > 3 && r && Object.defineProperty(e, i, r), r;
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var s = t("../../script-bundle/common/dialog-bese/ui-dialog-closeable"),
      n = t("../../script-bundle/common/ui-button"),
      r = t("../../script-bundle/spokesperson_act/SpokespersonLobbyPage"),
      a = t("./spokesperson-submit-rules"),
      _cc$_decorator7 = cc._decorator,
      c = _cc$_decorator7.ccclass,
      d = _cc$_decorator7.property,
      l = "\u83B7\u8D5E\u5217\u8868\u6682\u4E0D\u53EF\u7528",
      h = "\u5F53\u524D\u9636\u6BB5\u4E0D\u53EF\u64CD\u4F5C";
    function u(t) {
      switch (t) {
        case "unavailable":
          return l;
        case "blocked":
          return h;
        case "vote":
          return l;
        default:
          return t;
      }
    }
    var p = /*#__PURE__*/function (_s$default5) {
      function p() {
        var _this24;
        _classCallCheck2(this, p);
        _this24 = _callSuper(this, p, arguments), _this24.titleLabel = null, _this24.listScroll = null, _this24.content = null, _this24.itemPrefab = null, _this24.loadingNode = null, _this24.emptyNode = null, _this24.unavailableNode = null, _this24.errorNode = null, _this24.errorLabel = null, _this24.retryBtn = null;
        return _this24;
      }
      _inherits2(p, _s$default5);
      return _createClass2(p, [{
        key: "init",
        value: function init(t) {
          var e;
          var i = null === (e = r.getSpokespersonLobbyState()) || void 0 === e ? void 0 : e.activity,
            o = i && (null == t ? void 0 : t.activityId) === i.id ? i.phase : void 0,
            s = u(a.statShellMode(o, null == t ? void 0 : t.activityId, null == t ? void 0 : t.workId));
          if (this.titleLabel && (this.titleLabel.string = "\u6536\u5230\u7684\u8D5E", this.titleLabel.node.active = !0), this.listScroll && this.listScroll.stopAutoScroll(), this.content) {
            var _t18 = this.content.children.slice();
            this.content.removeAllChildren(), _t18.forEach(function (t) {
              return t.destroy();
            }), this.content.active = !1;
          }
          if (this.listScroll && (this.listScroll.scrollToTop(0), this.listScroll.node.active = !1), this.loadingNode && (this.loadingNode.active = !1), this.emptyNode && (this.emptyNode.active = !1), this.errorNode && (this.errorNode.active = !1), this.errorLabel && (this.errorLabel.string = "", this.errorLabel.node.active = !1), this.retryBtn && (this.retryBtn.node.active = !1), this.unavailableNode) {
            var _t19 = this.unavailableNode.getComponent(cc.Label);
            _t19 && (_t19.string = s), this.unavailableNode.active = !1;
          }
        }
      }]);
    }(s.default);
    o([d(cc.Label)], p.prototype, "titleLabel", void 0), o([d(cc.ScrollView)], p.prototype, "listScroll", void 0), o([d(cc.Node)], p.prototype, "content", void 0), o([d(cc.Prefab)], p.prototype, "itemPrefab", void 0), o([d(cc.Node)], p.prototype, "loadingNode", void 0), o([d(cc.Node)], p.prototype, "emptyNode", void 0), o([d(cc.Node)], p.prototype, "unavailableNode", void 0), o([d(cc.Node)], p.prototype, "errorNode", void 0), o([d(cc.Label)], p.prototype, "errorLabel", void 0), o([d(n.default)], p.prototype, "retryBtn", void 0), p = o([c], p), i.default = p, cc._RF.pop();
  }, {
    "../../script-bundle/common/dialog-bese/ui-dialog-closeable": void 0,
    "../../script-bundle/common/ui-button": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonLobbyPage": void 0,
    "./spokesperson-submit-rules": "spokesperson-submit-rules"
  }],
  "dialog-spokesperson-mine": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "d25778xl5REmIeEHFGAWjNN", "dialog-spokesperson-mine");
    var o = this && this.__decorate || function (t, e, i, o) {
        var s,
          n = arguments.length,
          r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, i, r) : s(e, i)) || r);
        return n > 3 && r && Object.defineProperty(e, i, r), r;
      },
      s = this && this.__awaiter || function (t, e, i, o) {
        return new (i || (i = Promise))(function (s, n) {
          function r(t) {
            try {
              c(o.next(t));
            } catch (e) {
              n(e);
            }
          }
          function a(t) {
            try {
              c(o.throw(t));
            } catch (e) {
              n(e);
            }
          }
          function c(t) {
            var e;
            t.done ? s(t.value) : (e = t.value, e instanceof i ? e : new i(function (t) {
              t(e);
            })).then(r, a);
          }
          c((o = o.apply(t, e || [])).next());
        });
      };
    Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.__mineTest = void 0;
    var n = t("../../script-bundle/common/dialog-bese/ui-dialog-closeable"),
      r = t("../../script-bundle/spokesperson_act/SpokespersonRedDot"),
      a = t("../../script-bundle/common/ui-button"),
      c = t("../../script-bundle/common/enumConfig"),
      d = t("../../script-bundle/spokesperson_act/SpokespersonLobbyState"),
      l = t("../../script-bundle/spokesperson_act/SpokespersonSession"),
      h = t("../../script-bundle/spokesperson_act/SpokespersonRuntime"),
      u = t("../../script-bundle/spokesperson_act/SpokespersonProfile"),
      p = t("../../script-bundle/spokesperson_act/SpokespersonMyStatusDto"),
      m = t("../../script-bundle/spokesperson_act/SpokespersonAuthErrors"),
      f = t("../../script-bundle/network/core/cancel"),
      v = t("../../script-bundle/manager/resource-manager"),
      g = t("./spokesperson-avatar-load"),
      b = t("./spokesperson-manager"),
      _ = t("./spokesperson-submit-rules"),
      _cc$_decorator8 = cc._decorator,
      y = _cc$_decorator8.ccclass,
      S = _cc$_decorator8.property,
      k = "\u5F53\u524D\u9636\u6BB5\u4E0D\u53EF\u6295\u7A3F",
      w = "\u4F5C\u54C1\u6B63\u5728\u5BA1\u6838\u4E2D\uFF0C\u65E0\u6CD5\u4FEE\u6539\uFF01",
      I = {
        pending: new cc.Color(0, 0, 0),
        approved: new cc.Color(58, 157, 72),
        rejected: new cc.Color(217, 75, 75),
        shelved: new cc.Color(136, 136, 136)
      };
    function C(t) {
      var e = t.workKind,
        i = t.canUpload,
        o = t.editBlockedReason,
        s = t.activeEditsLeft;
      return "none" === e ? {
        kind: "upload",
        label: "\u4E0A\u4F20\u6295\u7A3F",
        enabled: i,
        tip: i ? "" : k,
        remainVisible: !1,
        remainText: ""
      } : {
        kind: "modify",
        label: "\u4FEE\u6539\u4F5C\u54C1",
        enabled: "pending" !== e && !o,
        tip: "pending" === e ? w : o,
        remainVisible: "submit" === t.phase && "invalid" !== e,
        remainText: "\u8FD8\u6709".concat(null != s ? s : "--", "\u6B21\u4FEE\u6539\u673A\u4F1A")
      };
    }
    function E(t) {
      return "pending" === t ? "pending" : "approved" === t ? "approved" : "rejected" === t ? "rejected" : "shelved" === t ? "shelved" : "invalid";
    }
    function T(t) {
      return "string" == typeof t && !!t && t === t.trim() && "local-draft" !== t && !/[\u0000-\u001f\u007f-\u009f]/.test(t);
    }
    function x(t, e) {
      var i = function i(t) {
        return (t || "").replace(/[\r\n\u2028\u2029]+/g, " ").trim();
      };
      return i(t) || i(e);
    }
    function L(t) {
      var e, i, o, s, n;
      var r = 1 === t.works.length ? t.works[0] : void 0,
        a = "approved" === (null == r ? void 0 : r.status) && r.revision ? r.revision : r,
        c = (null == a ? void 0 : a.images) || [],
        d = r && T(r.id) && "string" == typeof (null == a ? void 0 : a.desc) && a.desc.trim() && c.length >= 1 && c.length <= 9 && c.every(function (t) {
          return p.isMyWorkImageUrl(t.url);
        }) ? {
          id: r.id,
          desc: a.desc,
          images: c.map(function (t) {
            return Object.assign({}, t);
          })
        } : null;
      return {
        nickname: (null == r ? void 0 : r.nickname) || t.nickname || "\u6211",
        avatarUrl: (null == r ? void 0 : r.avatar) || "",
        contestantNo: (null == r ? void 0 : r.entryNo) && r.entryNo > 0 ? String(r.entryNo) : "--",
        workKind: r ? E(null == a ? void 0 : a.status) : "none",
        workCount: t.workCount,
        totalLikes: t.totalLikes,
        totalComments: t.totalComments,
        totalViews: t.totalViews,
        work: r ? {
          id: r.id,
          editSource: d,
          status: E(null == a ? void 0 : a.status),
          likeCount: null !== (e = r.likeCount) && void 0 !== e ? e : null,
          commentCount: null !== (i = r.commentCount) && void 0 !== i ? i : null,
          viewCount: null !== (o = r.viewCount) && void 0 !== o ? o : null,
          rejectText: x(null == a ? void 0 : a.rejectText, null == a ? void 0 : a.rejectNote),
          thumbUrl: (null === (s = c[0]) || void 0 === s ? void 0 : s.thumbUrl) || (null === (n = c[0]) || void 0 === n ? void 0 : n.url) || "",
          imageCount: c.length
        } : null
      };
    }
    function P(t) {
      var e = t.work;
      if (e) return {
        likeCount: e.likeCount,
        commentCount: e.commentCount,
        viewCount: e.viewCount
      };
      if ("vote" !== t.phase || 0 !== t.workCount) return {
        likeCount: null,
        commentCount: null,
        viewCount: null
      };
      var i = function i(t) {
        return "number" == typeof t && Number.isSafeInteger(t) && t >= 0 ? t : null;
      };
      return {
        likeCount: i(t.totalLikes),
        commentCount: i(t.totalComments),
        viewCount: i(t.totalViews)
      };
    }
    var R = /*#__PURE__*/function (_n$default3) {
      function R() {
        var _this25;
        _classCallCheck2(this, R);
        _this25 = _callSuper(this, R, arguments), _this25.titleLabel = null, _this25.emptyTitleLabel = null, _this25.emptyTipLabel = null, _this25.businessRoot = null, _this25.nicknameLabel = null, _this25.submittedLabel = null, _this25.auditLabel = null, _this25.contestantNoLabel = null, _this25.selfOnlyTip = null, _this25.avatarSprite = null, _this25.rejectReasonBtn = null, _this25.likeBtn = null, _this25.commentBtn = null, _this25.likeValueLabel = null, _this25.commentValueLabel = null, _this25.viewValueLabel = null, _this25.emptyState = null, _this25.previewBtn = null, _this25.previewSprite = null, _this25.mediaBadge = null, _this25.mediaBadgeLabel = null, _this25.remainLabel = null, _this25.actionBtn = null, _this25.actionLabel = null, _this25.bodyScroll = null, _this25.stateLayer = null, _this25.stateLabel = null, _this25.retryBtn = null, _this25._view = null, _this25._action = null, _this25._busy = !1, _this25._reloadRunning = !1, _this25._reloadQueued = !1, _this25._submissionSucceeded = !1, _this25._loadToken = 0, _this25._viewSession = null, _this25._destroyed = !1, _this25._live = !1, _this25._rejectText = "";
        return _this25;
      }
      _inherits2(R, _n$default3);
      return _createClass2(R, [{
        key: "onLoad",
        value: function onLoad() {
          var _this26 = this;
          _get2(_getPrototypeOf2(R.prototype), "onLoad", this).call(this), this.titleLabel && (this.titleLabel.string = "\u4FFA\u7684\u6295\u7A3F"), this.avatarSprite && (this._avatar = {
            sprite: this.avatarSprite,
            placeholder: this.avatarSprite.spriteFrame
          }), this.previewSprite && (this._preview = {
            sprite: this.previewSprite,
            placeholder: this.previewSprite.spriteFrame
          }), this.showState("\u52A0\u8F7D\u4E2D\u2026", !1), this.actionBtn && this.actionBtn.onClick(function () {
            return _this26.onClickAction();
          }, 1e3), this.likeBtn && this.likeBtn.onClick(function () {
            return _this26.onClickShell("like");
          }, 1e3), this.commentBtn && this.commentBtn.onClick(function () {
            return _this26.onClickShell("comment");
          }, 1e3), this.previewBtn && this.previewBtn.onClick(function () {
            return _this26.onClickShell("detail");
          }, 1e3), this.rejectReasonBtn && (this.rejectReasonBtn.node.active = !1), this.retryBtn && this.retryBtn.onClick(function () {
            return _this26.reload();
          }, 1e3);
        }
      }, {
        key: "init",
        value: function init(t) {
          var _this27 = this;
          var e, i, o, s;
          if (this._destroyed) return;
          b.default.instance.rememberMineContainer(this.node.parent), this._submissionSucceeded = !0 === (null == t ? void 0 : t.submissionSucceeded);
          var n = null !== (e = null == t ? void 0 : t.activityId) && void 0 !== e ? e : null === (i = null == t ? void 0 : t.activity) || void 0 === i ? void 0 : i.id;
          this._activityId = void 0 === n ? null === (o = h.getSpokespersonRuntime().snapshot().context) || void 0 === o ? void 0 : o.activityId : n, this.titleLabel && (this.titleLabel.string = "\u4FFA\u7684\u6295\u7A3F"), this.reload(), null === (s = this._submissionOff) || void 0 === s || s.call(this);
          var r = b.default.instance;
          r.ensureSubmissionState(), this._submissionOff = r.subscribeSubmission(function () {
            return _this27.syncSubmissionAction();
          }), r.confirmPending(!1);
        }
      }, {
        key: "syncSubmissionAction",
        value: function syncSubmissionAction() {
          var t;
          var e = b.default.instance.pendingSubmission();
          this.actionLabel && this._action && (this.actionLabel.string = e ? "\u786E\u8BA4\u63D0\u4EA4\u7ED3\u679C" : this._action.label, this.actionLabel.node.opacity = e || this._action.enabled ? 255 : 160), this.actionBtn && this._action && (this.actionBtn.node.opacity = 255), "none" === (null === (t = this._view) || void 0 === t ? void 0 : t.workKind) && this.emptyTipLabel && (this.emptyTipLabel.string = e ? "\u63D0\u4EA4\u7ED3\u679C\u5F85\u786E\u8BA4" : "\u8BF7\u5728\u6295\u7A3F\u671F\u4E0A\u4F20\u56FE\u7247");
        }
      }, {
        key: "refreshAfterSubmit",
        value: function refreshAfterSubmit(t) {
          if (this._destroyed || !cc.isValid(this.node, !0) || !this.node.activeInHierarchy) return;
          var e = h.getSpokespersonRuntime().snapshot(),
            i = e.context;
          e.available && i && this._activityId === t.activityId && i.activityId === t.activityId && _.sameDraftAccount(t.account, i) && (this._viewContext && !_.sameDraftAccount(this._viewContext, t.account) || this.reload());
        }
      }, {
        key: "reload",
        value: function reload() {
          var t, e;
          return s(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee6() {
            var _this28 = this;
            var i, o, s, _i12, _a6, _c3, _p, _m, _f, _v, _g, _t20;
            return _regeneratorRuntime2().wrap(function _callee6$(_context6) {
              while (1) switch (_context6.prev = _context6.next) {
                case 0:
                  if (!this._destroyed) {
                    _context6.next = 2;
                    break;
                  }
                  return _context6.abrupt("return");
                case 2:
                  if (!this._reloadRunning) {
                    _context6.next = 4;
                    break;
                  }
                  return _context6.abrupt("return", (this._reloadQueued || this.stopPending(), this._reloadQueued = !0, this._live = !0, this._busy = !0, void (this._view || this.showState("\u52A0\u8F7D\u4E2D\u2026", !1))));
                case 4:
                  this._reloadRunning = !0, this.stopPending();
                  i = this._loadToken;
                  this._live = !0, this._busy = !0, this._view || this.showState("\u52A0\u8F7D\u4E2D\u2026", !1);
                  o = new f.HttpCancelController();
                  this._cancel = o;
                  s = function s() {
                    return _this28._live && i === _this28._loadToken && cc.isValid(_this28, !0) && _this28.node.activeInHierarchy;
                  };
                  _context6.prev = 10;
                  if (!(void 0 !== this._activityId && !T(this._activityId))) {
                    _context6.next = 13;
                    break;
                  }
                  throw new d.SpokespersonStatusError("unavailable");
                case 13:
                  _context6.next = 15;
                  return d.refreshSpokespersonMyStatus(this._activityId, o.signal);
                case 15:
                  _i12 = _context6.sent;
                  if (s()) {
                    _context6.next = 18;
                    break;
                  }
                  return _context6.abrupt("return");
                case 18:
                  _a6 = d.getSpokespersonLobbyState();
                  if (!(!(null == _a6 ? void 0 : _a6.activity) || !_a6.context || !_a6.myStamp || _a6.myStatus !== _i12 || this._activityId && this._activityId !== _a6.activity.id)) {
                    _context6.next = 21;
                    break;
                  }
                  throw new d.SpokespersonStatusError("unavailable");
                case 21:
                  if (!(this._activityId = _a6.activity.id, (null !== (t = _i12.workCount) && void 0 !== t ? t : 0) > 1 || _i12.works.length > 1)) {
                    _context6.next = 23;
                    break;
                  }
                  throw new d.SpokespersonStatusError("multi-work");
                case 23:
                  _c3 = L(_i12);
                  if (!("invalid" === _c3.workKind)) {
                    _context6.next = 26;
                    break;
                  }
                  throw new d.SpokespersonStatusError("error");
                case 26:
                  this._viewSession = l.getSpokespersonSession(), this._viewActivityId = _a6.activity.id, this._viewContext = _a6.context, this._viewStamp = _a6.myStamp, this._busy = !1;
                  _p = u.readOwnSpokespersonProfile(_a6.context, {
                    nickname: _c3.nickname,
                    avatar: _c3.avatarUrl
                  });
                  if (!(this.applyView(Object.assign(Object.assign({}, _c3), {
                    phase: _a6.activity.phase,
                    nickname: _p.nickname,
                    avatarUrl: _p.avatar || "",
                    canUpload: d.canStartSpokespersonWork(_a6.activity, _i12),
                    editBlockedReason: _c3.work ? d.getSpokespersonEditBlockReason(_a6.activity, _i12, _c3.work.id) || (_c3.work.editSource ? "" : "\u4F5C\u54C1\u4FE1\u606F\u7F3A\u5931\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5") : "",
                    activeEditsLeft: _i12.activeEditsLeft
                  })), !this.viewCurrent())) {
                    _context6.next = 30;
                    break;
                  }
                  throw new d.SpokespersonStatusError("unavailable");
                case 30:
                  this.hideState();
                  _m = r.getSpokespersonRedDots();
                  _m.viewActivity(_a6.context), _m.viewReview(_a6.context, _i12);
                  _f = P(Object.assign(Object.assign({}, _c3), {
                    phase: _a6.activity.phase
                  }));
                  null !== _f.likeCount && _m.viewInteractions(_a6.context, "likes", _f.likeCount), null !== _f.commentCount && _m.viewInteractions(_a6.context, "comments", _f.commentCount), _m.viewPublicity(_a6.context), this.bodyScroll && this.bodyScroll.scrollToTop(0);
                  _v = h.getSpokespersonRuntime(), _g = _v.subscribeContext(function (t) {
                    s() && (t.snapshot.available && d.sameSpokespersonContext(_this28._viewContext, t.snapshot.context) && ("activity" !== t.kind || _v.isMyStatusReadStampValid(_this28._viewStamp)) || _this28.invalidateView());
                  });
                  s() ? this._unsubscribe = _g : _g(), u.refreshOwnSpokespersonProfile(_a6.context).then(function () {
                    if (!(s() && _this28.viewCurrent() && _this28._view && _this28._viewContext)) return;
                    var t = u.readOwnSpokespersonProfile(_this28._viewContext, {
                      nickname: _this28._view.nickname,
                      avatar: _this28._view.avatarUrl
                    });
                    _this28.nicknameLabel && (_this28.nicknameLabel.string = t.nickname || "--"), _this28.loadImage(_this28._avatar, t.avatar || "", !0);
                  });
                  _context6.next = 46;
                  break;
                case 39:
                  _context6.prev = 39;
                  _context6.t0 = _context6["catch"](10);
                  if (s()) {
                    _context6.next = 43;
                    break;
                  }
                  return _context6.abrupt("return");
                case 43:
                  this._busy = !1;
                  _t20 = h.getSpokespersonRuntime().isCredentialRejected() ? new d.SpokespersonStatusError("credential") : _context6.t0 instanceof d.SpokespersonStatusError ? _context6.t0 : new d.SpokespersonStatusError("error");
                  void 0 !== this._activityId || "error" !== _t20.kind && "multi-work" !== _t20.kind || (this._activityId = null === (e = h.getSpokespersonRuntime().snapshot().context) || void 0 === e ? void 0 : e.activityId), this._view && this._activityId === this._viewActivityId && d.sameSpokespersonContext(this._viewContext, h.getSpokespersonRuntime().snapshot().context) && !h.getSpokespersonRuntime().isCredentialRejected() ? (this.toast(this._submissionSucceeded ? "\u6295\u7A3F\u6210\u529F\uFF0C\u72B6\u6001\u5237\u65B0\u5931\u8D25" : _t20.message), this.hideState(), this.syncSubmissionAction()) : (this.releaseImages(), this.showState(this._submissionSucceeded && "error" === _t20.kind ? "\u6295\u7A3F\u6210\u529F\uFF0C\u72B6\u6001\u5237\u65B0\u5931\u8D25" : _t20.message, "error" === _t20.kind));
                case 46:
                  _context6.prev = 46;
                  this._reloadRunning = !1, this._reloadQueued && (this._reloadQueued = !1, !this._destroyed && this._live && cc.isValid(this.node, !0) && this.node.activeInHierarchy && this.reload());
                  return _context6.finish(46);
                case 49:
                case "end":
                  return _context6.stop();
              }
            }, _callee6, this, [[10, 39, 46, 49]]);
          }));
        }
      }, {
        key: "applyView",
        value: function applyView(t) {
          this._view = t, this._action = C(t), this._rejectText = "rejected" === t.workKind && t.work && t.work.rejectText || "", this.nicknameLabel && (this.nicknameLabel.string = t.nickname || "--");
          var e = "none" !== t.workKind;
          if (this.selfOnlyTip && (this.selfOnlyTip.active = !0), this.submittedLabel && (this.submittedLabel.node.active = !1), this.auditLabel) {
            var _e7 = "pending" === t.workKind || "approved" === t.workKind || "rejected" === t.workKind || "shelved" === t.workKind;
            if (this.auditLabel.node.active = _e7, _e7) {
              var _e8 = {
                pending: "\u6B63\u5728\u5BA1\u6838\u4E2D",
                approved: "\u5DF2\u901A\u8FC7\u5BA1\u6838",
                rejected: "\u672A\u901A\u8FC7",
                shelved: "\u5DF2\u4E0B\u67B6"
              };
              this.auditLabel.string = "rejected" === t.workKind && this._rejectText ? "\u672A\u901A\u8FC7\uFF0C".concat(this._rejectText) : _e8[t.workKind] || "";
              var _i13 = I[t.workKind];
              _i13 && (this.auditLabel.node.color = _i13);
            }
          }
          this.contestantNoLabel && (this.contestantNoLabel.string = "\u53C2\u8D5B\u9009\u624B\u7F16\u53F7\uFF1A".concat(t.contestantNo || "--")), this.rejectReasonBtn && (this.rejectReasonBtn.node.active = !1);
          var i = t.work,
            o = P(t);
          this.setStat(this.likeValueLabel, o.likeCount), this.setStat(this.commentValueLabel, o.commentCount), this.setStat(this.viewValueLabel, o.viewCount);
          var s = !!(i && i.imageCount > 0 && i.thumbUrl);
          this.emptyTitleLabel && (this.emptyTitleLabel.string = e ? "\u56FE\u7247\u6682\u4E0D\u53EF\u7528" : "\u6682\u65E0\u4F5C\u54C1\u6587\u4EF6"), this.emptyTipLabel && (this.emptyTipLabel.string = e ? "" : "\u8BF7\u5728\u6295\u7A3F\u671F\u4E0A\u4F20\u56FE\u7247"), this.emptyState && (this.emptyState.active = !s), this.previewBtn && (this.previewBtn.node.active = s), this.mediaBadge && (this.mediaBadge.active = !!i), this.mediaBadgeLabel && (this.mediaBadgeLabel.string = i ? String(i.imageCount) : ""), this.loadImage(this._preview, s && i ? i.thumbUrl : "", !1), this.loadImage(this._avatar, t.avatarUrl, !0);
          var n = this._action;
          if (this.remainLabel) {
            var _t21 = !(!n || !n.remainVisible);
            this.remainLabel.node.active = _t21, this.remainLabel.string = _t21 && n ? n.remainText : "";
          }
          this.syncSubmissionAction();
        }
      }, {
        key: "setStat",
        value: function setStat(t, e) {
          t && (t.string = null == e || !Number.isSafeInteger(e) || e < 0 ? "--" : String(e));
        }
      }, {
        key: "loadImage",
        value: function loadImage(t, e, i) {
          var _this29 = this;
          var o, s, n;
          if (!t) return;
          var r = null === (s = null === (o = this._view) || void 0 === o ? void 0 : o.work) || void 0 === s ? void 0 : s.id,
            a = d.sameSpokespersonContext(t.context, this._viewContext) && t.workId === r,
            c = i ? !!t.avatarReady : !!t.frame;
          if (a && t.url === e && (c || t.loading && t.loadToken === this._loadToken)) return;
          if (a && e && p.isMyWorkImageUrl(e) ? (t.request = (t.request || 0) + 1, t.loading = !1) : this.releaseImage(t), !e || !p.isMyWorkImageUrl(e)) return;
          var l = this._loadToken,
            h = this._viewContext,
            u = null !== (n = t.request) && void 0 !== n ? n : 0;
          t.context = h, t.workId = r, t.url = e, t.loading = !0, t.loadToken = l, i ? this.loadAvatar(t, e, l, u, h, r) : v.default.instance.acquire({
            path: e,
            type: cc.Texture2D,
            owner: null
          }).then(function (i) {
            var o, s;
            if (u === t.request && l === _this29._loadToken && _this29.viewCurrent() && d.sameSpokespersonContext(h, _this29._viewContext) && r === (null === (s = null === (o = _this29._view) || void 0 === o ? void 0 : o.work) || void 0 === s ? void 0 : s.id)) {
              if (!(i.asset instanceof cc.Texture2D)) return i.release(), void _this29.imageFailed(t, !1);
              _this29.releaseImage(t), t.context = h, t.workId = r, t.url = e, t.lease = i, t.frame = new cc.SpriteFrame(i.asset), t.sprite.sizeMode = cc.Sprite.SizeMode.CUSTOM, t.sprite.spriteFrame = t.frame, t.sprite.enabled = !0, _this29.previewBtn && (_this29.previewBtn.node.active = !0), _this29.emptyState && (_this29.emptyState.active = !1);
            } else i.release();
          }, function () {
            u === t.request && l === _this29._loadToken && _this29.viewCurrent() && _this29.imageFailed(t, !1);
          });
        }
      }, {
        key: "loadAvatar",
        value: function loadAvatar(t, e, i, o, s, n) {
          var _this30 = this;
          t.avatarReady = !1, t.shownFrame = void 0;
          var r = function r() {
            var r, a;
            return o === t.request && i === _this30._loadToken && t.url === e && _this30.viewCurrent() && d.sameSpokespersonContext(s, _this30._viewContext) && n === (null === (a = null === (r = _this30._view) || void 0 === r ? void 0 : r.work) || void 0 === a ? void 0 : a.id);
          };
          g.loadSpokespersonAvatar({
            node: t.sprite.node,
            url: e,
            page: "mine",
            isCurrent: r,
            currentFrame: function currentFrame() {
              return _this30.avatarFrame(t);
            },
            onShown: function onShown() {
              r() && (t.avatarReady = !0, t.shownFrame = t.sprite.spriteFrame, t.shownRequest = o, t.shownToken = i, t.shownUrl = e, t.loading = !1);
            },
            onFailed: function onFailed() {
              r() && _this30.imageFailed(t, !0);
            }
          });
        }
      }, {
        key: "avatarFrame",
        value: function avatarFrame(t) {
          return t.avatarReady && t.shownFrame && t.shownRequest === t.request && t.shownToken === this._loadToken && t.shownUrl === t.url ? t.shownFrame : t.placeholder;
        }
      }, {
        key: "imageFailed",
        value: function imageFailed(t, e) {
          this.releaseImage(t), e || (this.previewBtn && (this.previewBtn.node.active = !1), this.emptyState && (this.emptyState.active = !0), this.emptyTitleLabel && (this.emptyTitleLabel.string = "\u56FE\u7247\u6682\u4E0D\u53EF\u7528"), this.emptyTipLabel && (this.emptyTipLabel.string = ""));
        }
      }, {
        key: "releaseImage",
        value: function releaseImage(t) {
          t.request = (t.request || 0) + 1, t.loading = !1, t.loadToken = void 0, t.avatarReady = !1, t.shownFrame = void 0, t.shownRequest = void 0, t.shownToken = void 0, t.shownUrl = void 0;
          var e = t.frame,
            i = t.lease;
          t.frame = void 0, t.lease = void 0, t.url = void 0, cc.isValid(t.sprite, !0) && cc.isValid(t.sprite.node, !0) && (Reflect.set(t.sprite, "spriteFrame", t.placeholder), t.sprite.enabled = !!t.placeholder), e && cc.isValid(e, !0) && e.destroy(), i && i.release();
        }
      }, {
        key: "releaseImages",
        value: function releaseImages() {
          this._avatar && this.releaseImage(this._avatar), this._preview && this.releaseImage(this._preview);
        }
      }, {
        key: "viewCurrent",
        value: function viewCurrent() {
          var t = this._loadToken;
          if (!this._live || this._destroyed || this._busy || !this._view || !cc.isValid(this, !0) || !this.node.activeInHierarchy || this._viewSession !== l.getSpokespersonSession()) return !1;
          var e = h.getSpokespersonRuntime();
          return d.sameSpokespersonContext(this._viewContext, e.snapshot().context) && e.isMyStatusReadStampValid(this._viewStamp) && this._live && t === this._loadToken;
        }
      }, {
        key: "stopPending",
        value: function stopPending() {
          this._loadToken++;
          var t = this._cancel;
          this._cancel = void 0;
          var e = this._unsubscribe;
          this._unsubscribe = void 0, e && e(), t && t.cancel("mine-replaced");
        }
      }, {
        key: "invalidateView",
        value: function invalidateView() {
          this.stopPending(), this._busy = !1;
          var t = h.getSpokespersonRuntime();
          t.snapshot().available && d.sameSpokespersonContext(this._viewContext, t.snapshot().context) && !t.isCredentialRejected() && this._view ? (this.hideState(), this.syncSubmissionAction()) : (this.releaseImages(), this.showState(t.isCredentialRejected() ? m.SPOKESPERSON_AUTH_ERROR_TIP : "\u5F53\u524D\u6295\u7A3F\u4E0D\u53EF\u7528", !1));
        }
      }, {
        key: "onDisable",
        value: function onDisable() {
          var t;
          null === (t = this._submissionOff) || void 0 === t || t.call(this), this._submissionOff = void 0, this._live = !1, this._reloadQueued = !1, this.stopPending(), this.releaseImages(), this._busy = !1, this._view = null, this._action = null, this._viewStamp = void 0, this._rejectText = "", !this._destroyed && cc.isValid(this.businessRoot, !0) && this.showState("\u52A0\u8F7D\u4E2D\u2026", !1);
        }
      }, {
        key: "onDestroy",
        value: function onDestroy() {
          this._destroyed = !0, this.onDisable();
        }
      }, {
        key: "onClickAction",
        value: function onClickAction() {
          var t, e;
          if (this._busy) return;
          if (b.default.instance.pendingSubmission()) return void b.default.instance.openPendingWork();
          if (b.default.instance.isDraftSubmitLocked()) return void this.toast(b.default.instance.submissionView().tip);
          if (!this.viewCurrent()) return void this.reload();
          var i = this._action;
          if (i) if (i.enabled) switch (i.kind) {
            case "upload":
              return b.default.instance.clearWorkId(), void b.default.instance.openIntro();
            case "modify":
              {
                var _i14 = null === (e = null === (t = this._view) || void 0 === t ? void 0 : t.work) || void 0 === e ? void 0 : e.editSource;
                return _i14 ? void b.default.instance.openEditWork(_i14) : void this.toast("\u4F5C\u54C1\u4FE1\u606F\u7F3A\u5931\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
              }
            default:
              return i.kind;
          } else i.tip && this.toast(i.tip);
        }
      }, {
        key: "onClickShell",
        value: function onClickShell(t) {
          var e, i;
          if (this._busy || !this._live || this._destroyed || !this.node.activeInHierarchy) return;
          if (this._view && !this.viewCurrent()) return void this.invalidateView();
          var o = null === (i = null === (e = this._view) || void 0 === e ? void 0 : e.work) || void 0 === i ? void 0 : i.id,
            s = {
              activityId: this._activityId,
              workId: T(o) ? o : void 0,
              from: "mine",
              focusInput: !1
            };
          this.openStatShell(t, s);
        }
      }, {
        key: "openStatShell",
        value: function openStatShell(t, e) {
          var i = b.default.instance,
            o = Object.assign(Object.assign({}, e), {
              focusInput: !1
            });
          switch (t) {
            case "detail":
              return void i.openDetail(o);
            case "comment":
              return void i.openComment(o);
            case "like":
              return void i.openLike(o);
            default:
              return t;
          }
        }
      }, {
        key: "showState",
        value: function showState(t, e) {
          var i, o, s, n;
          this._view = null, this._action = null, this._viewStamp = void 0, this._rejectText = "", this.bodyScroll && (this.bodyScroll.node.active = !1), this.businessRoot && (this.businessRoot.active = !1);
          for (var _i15 = 0, _arr6 = [this.nicknameLabel, this.contestantNoLabel, this.likeValueLabel, this.commentValueLabel, this.viewValueLabel, this.mediaBadgeLabel, this.remainLabel]; _i15 < _arr6.length; _i15++) {
            var _r4 = _arr6[_i15];
            _r4 && (_r4.string = "--");
          }
          for (var _i16 = 0, _arr7 = [null === (i = this.submittedLabel) || void 0 === i ? void 0 : i.node, null === (o = this.auditLabel) || void 0 === o ? void 0 : o.node, null === (s = this.remainLabel) || void 0 === s ? void 0 : s.node, null === (n = this.actionBtn) || void 0 === n ? void 0 : n.node, this.selfOnlyTip, this.mediaBadge]; _i16 < _arr7.length; _i16++) {
            var _r5 = _arr7[_i16];
            _r5 && (_r5.active = !1);
          }
          this.stateLayer && (this.stateLayer.active = !0), this.stateLabel && (this.stateLabel.node.active = !0, this.stateLabel.string = t || "\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"), this.retryBtn && (this.retryBtn.node.active = !!e);
        }
      }, {
        key: "hideState",
        value: function hideState() {
          this.bodyScroll && (this.bodyScroll.node.active = !0), this.businessRoot && (this.businessRoot.active = !0), this.actionBtn && (this.actionBtn.node.active = !0), this.stateLayer && (this.stateLayer.active = !1);
        }
      }, {
        key: "toast",
        value: function toast(t) {
          t && cc.game.emit(c.EMITKEY.SHOWMAINTIPS, t);
        }
      }]);
    }(n.default);
    o([S(cc.Label)], R.prototype, "titleLabel", void 0), o([S(cc.Label)], R.prototype, "emptyTitleLabel", void 0), o([S(cc.Label)], R.prototype, "emptyTipLabel", void 0), o([S(cc.Node)], R.prototype, "businessRoot", void 0), o([S(cc.Label)], R.prototype, "nicknameLabel", void 0), o([S(cc.Label)], R.prototype, "submittedLabel", void 0), o([S(cc.Label)], R.prototype, "auditLabel", void 0), o([S(cc.Label)], R.prototype, "contestantNoLabel", void 0), o([S(cc.Node)], R.prototype, "selfOnlyTip", void 0), o([S(cc.Sprite)], R.prototype, "avatarSprite", void 0), o([S(a.default)], R.prototype, "rejectReasonBtn", void 0), o([S(a.default)], R.prototype, "likeBtn", void 0), o([S(a.default)], R.prototype, "commentBtn", void 0), o([S(cc.Label)], R.prototype, "likeValueLabel", void 0), o([S(cc.Label)], R.prototype, "commentValueLabel", void 0), o([S(cc.Label)], R.prototype, "viewValueLabel", void 0), o([S(cc.Node)], R.prototype, "emptyState", void 0), o([S(a.default)], R.prototype, "previewBtn", void 0), o([S(cc.Sprite)], R.prototype, "previewSprite", void 0), o([S(cc.Node)], R.prototype, "mediaBadge", void 0), o([S(cc.Label)], R.prototype, "mediaBadgeLabel", void 0), o([S(cc.Label)], R.prototype, "remainLabel", void 0), o([S(a.default)], R.prototype, "actionBtn", void 0), o([S(cc.Label)], R.prototype, "actionLabel", void 0), o([S(cc.ScrollView)], R.prototype, "bodyScroll", void 0), o([S(cc.Node)], R.prototype, "stateLayer", void 0), o([S(cc.Label)], R.prototype, "stateLabel", void 0), o([S(a.default)], R.prototype, "retryBtn", void 0), R = o([y], R), i.default = R, i.__mineTest = {
      resolveActionUi: C,
      workKindFromStatus: E,
      mineView: L,
      mineStatCounts: P
    }, cc._RF.pop();
  }, {
    "../../script-bundle/common/dialog-bese/ui-dialog-closeable": void 0,
    "../../script-bundle/common/enumConfig": void 0,
    "../../script-bundle/common/ui-button": void 0,
    "../../script-bundle/manager/resource-manager": void 0,
    "../../script-bundle/network/core/cancel": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonAuthErrors": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonLobbyState": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonMyStatusDto": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonProfile": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonRedDot": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonRuntime": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonSession": void 0,
    "./spokesperson-avatar-load": "spokesperson-avatar-load",
    "./spokesperson-manager": "spokesperson-manager",
    "./spokesperson-submit-rules": "spokesperson-submit-rules"
  }],
  "dialog-spokesperson-work-item": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "59470Q/gfhKP4YjkrmDVC1w", "dialog-spokesperson-work-item");
    var o = this && this.__decorate || function (t, e, i, o) {
      var s,
        n = arguments.length,
        r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, i, r) : s(e, i)) || r);
      return n > 3 && r && Object.defineProperty(e, i, r), r;
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var s = t("../../script-bundle/common/ui-button"),
      _cc$_decorator9 = cc._decorator,
      n = _cc$_decorator9.ccclass,
      r = _cc$_decorator9.property;
    var a = /*#__PURE__*/function (_cc$Component) {
      function a() {
        var _this31;
        _classCallCheck2(this, a);
        _this31 = _callSuper(this, a, arguments), _this31.thumb = null, _this31.deleteBtn = null, _this31.remoteFrame = null, _this31.remoteTexture = null;
        return _this31;
      }
      _inherits2(a, _cc$Component);
      return _createClass2(a, [{
        key: "bind",
        value: function bind(t, e) {
          this.deleteBtn && this.deleteBtn.onClick(function () {
            return e(t);
          }, 300);
        }
      }, {
        key: "setReadOnly",
        value: function setReadOnly(t) {
          var e;
          null === (e = this.deleteBtn) || void 0 === e || e.setState(!t);
        }
      }, {
        key: "showRemoteTexture",
        value: function showRemoteTexture(t) {
          this.thumb && (t.packable = !1, t.addRef(), this.releaseRemoteFrame(), this.remoteTexture = t, this.remoteFrame = new cc.SpriteFrame(t), this.showFrame(this.remoteFrame));
        }
      }, {
        key: "onDestroy",
        value: function onDestroy() {
          this.releaseRemoteFrame();
        }
      }, {
        key: "clearRemoteTexture",
        value: function clearRemoteTexture() {
          this.releaseRemoteFrame();
        }
      }, {
        key: "releaseRemoteFrame",
        value: function releaseRemoteFrame() {
          var t = this.remoteFrame,
            e = this.remoteTexture;
          this.remoteFrame = null, this.remoteTexture = null, t && cc.isValid(this.thumb, !0) && this.thumb.spriteFrame === t && Reflect.set(this.thumb, "spriteFrame", null), t && cc.isValid(t, !0) && t.destroy(), e && cc.isValid(e, !0) && e.decRef();
        }
      }, {
        key: "showFrame",
        value: function showFrame(t) {
          this.thumb && t && (this.thumb.type = cc.Sprite.Type.SIMPLE, this.thumb.sizeMode = cc.Sprite.SizeMode.CUSTOM, this.thumb.spriteFrame = t, this.thumb.node.color = cc.Color.WHITE);
        }
      }]);
    }(cc.Component);
    o([r(cc.Sprite)], a.prototype, "thumb", void 0), o([r(s.default)], a.prototype, "deleteBtn", void 0), a = o([n], a), i.default = a, cc._RF.pop();
  }, {
    "../../script-bundle/common/ui-button": void 0
  }],
  "dialog-spokesperson-work": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "0be701cdlNEAJMyqTIhQzYz", "dialog-spokesperson-work");
    var o = this && this.__decorate || function (t, e, i, o) {
        var s,
          n = arguments.length,
          r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, i, r) : s(e, i)) || r);
        return n > 3 && r && Object.defineProperty(e, i, r), r;
      },
      s = this && this.__awaiter || function (t, e, i, o) {
        return new (i || (i = Promise))(function (s, n) {
          function r(t) {
            try {
              c(o.next(t));
            } catch (e) {
              n(e);
            }
          }
          function a(t) {
            try {
              c(o.throw(t));
            } catch (e) {
              n(e);
            }
          }
          function c(t) {
            var e;
            t.done ? s(t.value) : (e = t.value, e instanceof i ? e : new i(function (t) {
              t(e);
            })).then(r, a);
          }
          c((o = o.apply(t, e || [])).next());
        });
      };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var n = t("../../script-bundle/common/dialog-bese/ui-dialog-closeable"),
      r = t("../../script-bundle/common/ui-button"),
      a = t("../../script-bundle/common/EditBoxCtrl"),
      c = t("../../script-bundle/common/enumConfig"),
      d = t("./spokesperson-manager"),
      l = t("./spokesperson-crop"),
      h = t("./spokesperson-photo"),
      u = t("./dialog-spokesperson-work-item"),
      p = t("../../script-bundle/network/core/cancel"),
      m = t("./spokesperson-types"),
      _cc$_decorator10 = cc._decorator,
      f = _cc$_decorator10.ccclass,
      v = _cc$_decorator10.property;
    var g = /*#__PURE__*/function (_n$default4) {
      function g() {
        var _this32;
        _classCallCheck2(this, g);
        _this32 = _callSuper(this, g, arguments), _this32.introInput = null, _this32.introScroll = null, _this32.uploadCountLabel = null, _this32.emptyPhotoTip = null, _this32.mediaGrid = null, _this32.mediaItemPrefab = null, _this32.cropPrefab = null, _this32.mediaScroll = null, _this32.addPhotoBtn = null, _this32.nextBtn = null, _this32.loadingTip = null, _this32._flowGen = 0, _this32._restoring = !1, _this32._submitReadOnly = !1, _this32._introEditing = !1, _this32._picking = !1, _this32._generation = 0, _this32._photoSession = null, _this32._upload = null, _this32._cancelCrop = null, _this32._gridGeneration = 0, _this32._mediaItems = new Map(), _this32.onIntroKeyboardComplete = function () {
          cc.isValid(_assertThisInitialized2(_this32), !0) && (_this32.onIntroTextChanged(), d.default.instance.flushDraft());
        };
        return _this32;
      }
      _inherits2(g, _n$default4);
      return _createClass2(g, [{
        key: "onLoad",
        value: function onLoad() {
          var _this33 = this;
          var t;
          _get2(_getPrototypeOf2(g.prototype), "onLoad", this).call(this), this.nextBtn && this.nextBtn.onClick(function () {
            return _this33.onClickNext();
          }, 1e3), null === (t = this.addPhotoBtn) || void 0 === t || t.onClick(function () {
            return _this33.onClickAdd();
          }, 1e3), this.setPhotoLoading(!1);
        }
      }, {
        key: "onEnable",
        value: function onEnable() {
          var _this34 = this;
          var t;
          null === (t = this._submissionOff) || void 0 === t || t.call(this), this._submissionOff = d.default.instance.subscribeSubmission(function () {
            return _this34.syncSubmissionState();
          }), this.bindIntroInputEvents(), this.scheduleIntroLayout(), 0 !== this._flowGen && this._flowGen === d.default.instance.draftGeneration() && (this.refreshUploadUI(), this.syncSubmissionState());
        }
      }, {
        key: "onTouchCloseBtn",
        value: function onTouchCloseBtn() {
          this.finishEditFlow(), _get2(_getPrototypeOf2(g.prototype), "onTouchCloseBtn", this).call(this);
        }
      }, {
        key: "onDestroy",
        value: function onDestroy() {
          var t;
          null === (t = this._submissionOff) || void 0 === t || t.call(this), this.clearMediaGrid(), this.finishEditFlow();
        }
      }, {
        key: "finishEditFlow",
        value: function finishEditFlow() {
          var t = d.default.instance;
          0 !== this._flowGen && t.draftGeneration() === this._flowGen && t.endEditFlow();
        }
      }, {
        key: "onDisable",
        value: function onDisable() {
          var t;
          d.default.instance.flushDraft(), null === (t = this._submissionOff) || void 0 === t || t.call(this), this._submissionOff = void 0, this.cancelPhotoSelection(), this.clearMediaGrid(), this.unbindIntroInputEvents(), this._introEditing = !1, this.unschedule(this.syncIntroScroll);
        }
      }, {
        key: "init",
        value: function init() {
          var _this35 = this;
          var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {
            mode: "new"
          };
          var e, i;
          this._restoring = !0, this._submitReadOnly = !1, this.cancelPhotoSelection(), this.clearMediaGrid();
          var o = d.default.instance;
          o.beginWork(t), this._flowGen = o.draftGeneration();
          var s = o.getDraft(),
            n = this.getIntroEditBox();
          n && (n.maxLength = m.MAX_INTRO_LEN), this.writeIntro(s.intro || ""), (null === (e = this.introScroll) || void 0 === e ? void 0 : e.node.activeInHierarchy) && (this.introScroll.stopAutoScroll(), this.introScroll.scrollToTop(0)), this.refreshUploadUI(), null === (i = this.mediaScroll) || void 0 === i || i.scrollToTop(0), this.syncSubmissionState(), this._restoring = !1;
          var r = this._flowGen;
          o.checkDraftImages().then(function () {
            cc.isValid(_this35, !0) && r === _this35._flowGen && r === o.draftGeneration() && _this35.refreshUploadUI();
          });
        }
      }, {
        key: "syncSubmissionState",
        value: function syncSubmissionState() {
          var t = d.default.instance;
          if (!cc.isValid(this, !0) || this._flowGen !== t.draftGeneration()) return;
          var e = t.isDraftSubmitLocked(),
            i = e !== this._submitReadOnly;
          this._submitReadOnly = e, e && i && this.cancelPhotoSelection();
          var o = this.getIntroEditBox();
          o && cc.isValid(o, !0) && (e && i && o.blur(), o.enabled = !e), this.nextBtn && this.nextBtn.setState(!0), this.addPhotoBtn && this.addPhotoBtn.setState(!e);
          var _iterator4 = _createForOfIteratorHelper2(this._mediaItems.values()),
            _step4;
          try {
            for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
              var _s4 = _step4.value;
              _s4.view.setReadOnly(e);
            }
          } catch (err) {
            _iterator4.e(err);
          } finally {
            _iterator4.f();
          }
          this.updateUploadCount(), this.refreshUploadUI();
        }
      }, {
        key: "getIntroEditBox",
        value: function getIntroEditBox() {
          return this.introInput && this.introInput.inputTxt ? this.introInput.inputTxt : null;
        }
      }, {
        key: "bindIntroInputEvents",
        value: function bindIntroInputEvents() {
          var t;
          var e = this.getIntroEditBox();
          e && (e.node.on("editing-did-began", this.onIntroEditingBegan, this), e.node.on("text-changed", this.onIntroTextChanged, this), e.node.on("editing-did-ended", this.onIntroEditingEnded, this), null === (t = e.textLabel) || void 0 === t || t.node.on(cc.Node.EventType.SIZE_CHANGED, this.scheduleIntroLayout, this), this.introInput.bindCompleteCb(this.onIntroKeyboardComplete));
        }
      }, {
        key: "unbindIntroInputEvents",
        value: function unbindIntroInputEvents() {
          this.introInput && this.introInput.bindCompleteCb(function () {});
          var t = this.getIntroEditBox();
          t && cc.isValid(t.node, !0) && (t.node.off("editing-did-began", this.onIntroEditingBegan, this), t.node.off("text-changed", this.onIntroTextChanged, this), t.node.off("editing-did-ended", this.onIntroEditingEnded, this), t.textLabel && cc.isValid(t.textLabel.node, !0) && t.textLabel.node.off(cc.Node.EventType.SIZE_CHANGED, this.scheduleIntroLayout, this));
        }
      }, {
        key: "readIntro",
        value: function readIntro() {
          return this.getIntroEditBox() && this.introInput.myString || "";
        }
      }, {
        key: "writeIntro",
        value: function writeIntro(t) {
          this.getIntroEditBox() && (this.introInput.myString = t || "", this.onIntroTextChanged());
        }
      }, {
        key: "onIntroEditingBegan",
        value: function onIntroEditingBegan() {
          this._introEditing = !0, cc.sys.isBrowser && this.syncIntroScroll();
        }
      }, {
        key: "onIntroEditingEnded",
        value: function onIntroEditingEnded() {
          this._introEditing = !1, this.onIntroTextChanged();
        }
      }, {
        key: "onIntroTextChanged",
        value: function onIntroTextChanged() {
          this._restoring || this._submitReadOnly || this._flowGen !== d.default.instance.draftGeneration() || (d.default.instance.setIntro(this.readIntro()), this.scheduleIntroLayout());
        }
      }, {
        key: "scheduleIntroLayout",
        value: function scheduleIntroLayout() {
          this.scheduleOnce(this.syncIntroScroll, 0);
        }
      }, {
        key: "syncIntroScroll",
        value: function syncIntroScroll() {
          var t;
          var e = this.getIntroEditBox(),
            i = this.introScroll,
            o = null == i ? void 0 : i.content,
            s = null == o ? void 0 : o.parent;
          if (!(e && o && s && i.node.activeInHierarchy)) return;
          var n = this._introEditing && cc.sys.isBrowser,
            r = !n && e.string && (null === (t = e.textLabel) || void 0 === t ? void 0 : t.node.height) || 0,
            a = Math.max(s.height, Math.ceil(r) + 4);
          if (a === o.height && a === e.node.height) return;
          var c = i.getScrollOffset().y,
            d = i.getMaxScrollOffset().y,
            l = this._introEditing && !n && a > o.height && !i.isScrolling() && !i.isAutoScrolling() && c >= d - 1;
          i.stopAutoScroll(), e.node.height = a, o.height = a;
          var h = i.getMaxScrollOffset().y,
            u = l ? h : Math.max(0, Math.min(c, h));
          i.scrollToOffset(cc.v2(0, u), 0);
        }
      }, {
        key: "onClickNext",
        value: function onClickNext() {
          var t = d.default.instance;
          if (this._flowGen !== t.draftGeneration() || this._picking) return;
          if (t.pendingSubmission()) return void t.openContact();
          if (this._submitReadOnly || t.isDraftSubmitLocked()) return;
          var e = this.readIntro().trim();
          e.length > m.MAX_INTRO_LEN && (e = e.slice(0, m.MAX_INTRO_LEN));
          var i = d.default.instance.getDraft();
          m.isIntroValid(e) && m.hasMedia(i.medias) ? (d.default.instance.setIntro(e), t.flushDraft() ? d.default.instance.openContact() : cc.game.emit(c.EMITKEY.SHOWMAINTIPS, "\u8349\u7A3F\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")) : cc.game.emit(c.EMITKEY.SHOWMAINTIPS, m.TOAST_INCOMPLETE);
        }
      }, {
        key: "cancelPhotoSelection",
        value: function cancelPhotoSelection() {
          var t, e, i;
          this._generation++, this.setPhotoLoading(!1), null === (t = this._upload) || void 0 === t || t.cancel(), this._upload = null, null === (e = this._cancelCrop) || void 0 === e || e.call(this), this._cancelCrop = null, null === (i = this._photoSession) || void 0 === i || i.close(), this._photoSession = null, this._picking = !1;
        }
      }, {
        key: "setPhotoLoading",
        value: function setPhotoLoading(t) {
          this.loadingTip && (this.loadingTip.active = t);
        }
      }, {
        key: "showPhotoLoading",
        value: function showPhotoLoading() {
          return s(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee7() {
            return _regeneratorRuntime2().wrap(function _callee7$(_context7) {
              while (1) switch (_context7.prev = _context7.next) {
                case 0:
                  _context7.t0 = this.loadingTip;
                  if (!_context7.t0) {
                    _context7.next = 5;
                    break;
                  }
                  this.setPhotoLoading(!0);
                  _context7.next = 5;
                  return new Promise(function (t) {
                    cc.director.once(cc.Director.EVENT_AFTER_DRAW, function () {
                      return setTimeout(t, 0);
                    });
                  });
                case 5:
                case "end":
                  return _context7.stop();
              }
            }, _callee7, this);
          }));
        }
      }, {
        key: "onClickAdd",
        value: function onClickAdd() {
          return s(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee8() {
            var _this36 = this;
            var t, e, i, o, s, _yield$h$pickPhotos, _yield$h$pickPhotos2, _e9, _r6, _a7, _d4, _u2, _m2, _f2;
            return _regeneratorRuntime2().wrap(function _callee8$(_context8) {
              while (1) switch (_context8.prev = _context8.next) {
                case 0:
                  if (!(this._picking || this._submitReadOnly || d.default.instance.isDraftSubmitLocked())) {
                    _context8.next = 2;
                    break;
                  }
                  return _context8.abrupt("return");
                case 2:
                  t = d.default.instance;
                  if (!(m.countValidMedia(t.getDraft().medias) >= m.MAX_MEDIA)) {
                    _context8.next = 5;
                    break;
                  }
                  return _context8.abrupt("return", void cc.game.emit(c.EMITKEY.SHOWMAINTIPS, m.TOAST_MEDIA_MAX));
                case 5:
                  if (h.supportsPhotos()) {
                    _context8.next = 7;
                    break;
                  }
                  return _context8.abrupt("return", void cc.game.emit(c.EMITKEY.SHOWMAINTIPS, h.PHOTO_UNAVAILABLE));
                case 7:
                  e = this._generation, i = function i() {
                    return e === _this36._generation && !_this36._submitReadOnly && _this36._flowGen === t.draftGeneration() && cc.isValid(_this36, !0);
                  };
                  this._picking = !0;
                  o = null, s = null;
                  _context8.prev = 10;
                  _context8.next = 13;
                  return h.pickPhotos(1);
                case 13:
                  _yield$h$pickPhotos = _context8.sent;
                  _yield$h$pickPhotos2 = _slicedToArray2(_yield$h$pickPhotos, 1);
                  _e9 = _yield$h$pickPhotos2[0];
                  if (!(!i() || !_e9)) {
                    _context8.next = 18;
                    break;
                  }
                  return _context8.abrupt("return");
                case 18:
                  this.updateUploadCount();
                  _context8.next = 21;
                  return this.showPhotoLoading();
                case 21:
                  if (i()) {
                    _context8.next = 23;
                    break;
                  }
                  return _context8.abrupt("return");
                case 23:
                  _context8.next = 25;
                  return h.preparePhoto(_e9);
                case 25:
                  _r6 = _context8.sent;
                  if (i()) {
                    _context8.next = 28;
                    break;
                  }
                  return _context8.abrupt("return");
                case 28:
                  _context8.next = 30;
                  return h.loadPhotoPackage();
                case 30:
                  if (i()) {
                    _context8.next = 32;
                    break;
                  }
                  return _context8.abrupt("return");
                case 32:
                  o = h.createPhotoSession();
                  this._photoSession = o;
                  _context8.next = 36;
                  return o.init();
                case 36:
                  if (i()) {
                    _context8.next = 38;
                    break;
                  }
                  return _context8.abrupt("return");
                case 38:
                  _context8.next = 40;
                  return o.load(_r6);
                case 40:
                  _a7 = _context8.sent;
                  if (i()) {
                    _context8.next = 43;
                    break;
                  }
                  return _context8.abrupt("return");
                case 43:
                  _d4 = l.openCrop(this.node, this.cropPrefab, _a7);
                  _a7.rgba = null, this._cancelCrop = _d4.cancel, this.setPhotoLoading(!1);
                  _context8.next = 47;
                  return _d4.result;
                case 47:
                  _u2 = _context8.sent;
                  if (i()) {
                    _context8.next = 50;
                    break;
                  }
                  return _context8.abrupt("return");
                case 50:
                  if (!(this._cancelCrop = null, !_u2)) {
                    _context8.next = 52;
                    break;
                  }
                  return _context8.abrupt("return");
                case 52:
                  _context8.next = 54;
                  return this.showPhotoLoading();
                case 54:
                  if (i()) {
                    _context8.next = 56;
                    break;
                  }
                  return _context8.abrupt("return");
                case 56:
                  _context8.next = 58;
                  return o.save(_u2);
                case 58:
                  s = _context8.sent;
                  o.close();
                  if (i()) {
                    _context8.next = 62;
                    break;
                  }
                  return _context8.abrupt("return");
                case 62:
                  this._photoSession = null;
                  _m2 = new p.HttpCancelController();
                  this._upload = _m2, this.updateUploadCount();
                  _context8.next = 67;
                  return t.uploadCroppedPhoto(s, _m2.signal);
                case 67:
                  _f2 = _context8.sent;
                  if (i()) {
                    _context8.next = 70;
                    break;
                  }
                  return _context8.abrupt("return");
                case 70:
                  t.addUploadedMedia(_f2.url, _f2.thumbUrl), this.refreshUploadUI();
                  _context8.next = 76;
                  break;
                case 73:
                  _context8.prev = 73;
                  _context8.t0 = _context8["catch"](10);
                  i() && !/cancel/i.test(String(_context8.t0)) && cc.game.emit(c.EMITKEY.SHOWMAINTIPS, _context8.t0 instanceof Error ? _context8.t0.message : "\u7167\u7247\u5904\u7406\u5931\u8D25");
                case 76:
                  _context8.prev = 76;
                  null == o || o.close(), s && h.releaseCroppedPhoto(s), i() && (this.setPhotoLoading(!1), this._upload = null, this._photoSession = null, this._cancelCrop = null, this._picking = !1, this.updateUploadCount());
                  return _context8.finish(76);
                case 79:
                case "end":
                  return _context8.stop();
              }
            }, _callee8, this, [[10, 73, 76, 79]]);
          }));
        }
      }, {
        key: "refreshUploadUI",
        value: function refreshUploadUI() {
          var t = d.default.instance,
            e = this._flowGen === t.draftGeneration() && t.getDraft().medias || [],
            i = m.countValidMedia(e);
          this.updateUploadCount(i), this.emptyPhotoTip && (this.emptyPhotoTip.active = 0 === i), this.syncMediaGrid(e);
        }
      }, {
        key: "updateUploadCount",
        value: function updateUploadCount() {
          var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : m.countValidMedia(d.default.instance.getDraft().medias);
          this.uploadCountLabel && (this.uploadCountLabel.string = this._submitReadOnly ? "\u63D0\u4EA4\u7ED3\u679C\u5F85\u786E\u8BA4" : this._upload ? "\u7167\u7247\u4E0A\u4F20\u4E2D\u2026" : this._picking ? "\u7167\u7247\u5904\u7406\u4E2D\u2026" : "\u4E0A\u4F20\u81EA\u62CD\uFF1A".concat(t, "/").concat(m.MAX_MEDIA));
        }
      }, {
        key: "syncMediaGrid",
        value: function syncMediaGrid(t) {
          var _this37 = this;
          if (!this.mediaGrid || !this.addPhotoBtn) return;
          var e = this.addPhotoBtn.node,
            i = this.mediaScroll,
            o = i ? i.getScrollOffset() : null,
            s = [],
            n = new Set();
          for (var _c4 = 0; _c4 < t.length && s.length < m.MAX_MEDIA; _c4++) {
            var _e10 = t[_c4];
            m.isValidMedia(_e10) && !n.has(_e10.id) && (s.push(_e10), n.add(_e10.id));
          }
          var _iterator5 = _createForOfIteratorHelper2(this._mediaItems),
            _step5;
          try {
            for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
              var _step5$value = _slicedToArray2(_step5.value, 2),
                _c6 = _step5$value[0],
                _d5 = _step5$value[1];
              n.has(_c6) && cc.isValid(_d5.view.node, !0) && _d5.view.node.parent === this.mediaGrid || (this._mediaItems.delete(_c6), this.disposeMediaItem(_d5));
            }
          } catch (err) {
            _iterator5.e(err);
          } finally {
            _iterator5.f();
          }
          var _loop = function _loop() {
              var t = s[_c5];
              var e = _this37._mediaItems.get(t.id);
              if (!e && _this37.mediaItemPrefab) {
                var _i17 = cc.instantiate(_this37.mediaItemPrefab),
                  _o4 = _i17.getComponent(u.default);
                if (!_o4) {
                  _i17.destroy();
                  return 0; // continue
                }
                _i17.active = !0, _i17.name = t.id, _this37.mediaGrid.addChild(_i17), e = {
                  id: t.id,
                  view: _o4,
                  request: 0
                }, _this37._mediaItems.set(t.id, e);
                var _s5 = _this37._gridGeneration,
                  _n2 = e;
                _o4.bind(t.id, function (t) {
                  _s5 === _this37._gridGeneration && _this37._mediaItems.get(t) === _n2 && _this37.onRemoveMedia(t);
                });
              }
              if (!e) return 0; // continue
              e.view.node.getSiblingIndex() !== _c5 && e.view.node.setSiblingIndex(_c5), e.view.setReadOnly(_this37._submitReadOnly);
              var i = t.thumbUrl || t.url || "";
              e.thumbUrl !== i && (e.request++, e.thumbUrl = i, e.view.clearRemoteTexture(), i && _this37.loadThumb(e, i, e.request, _this37._gridGeneration));
            },
            _ret;
          for (var _c5 = 0; _c5 < s.length; _c5++) {
            _ret = _loop();
            if (_ret === 0) continue;
          }
          var r = this.mediaGrid.children.length - 1;
          e.getSiblingIndex() !== r && e.setSiblingIndex(r), e.active = s.length < m.MAX_MEDIA;
          var a = this.mediaGrid.getComponent(cc.Layout);
          a && a.updateLayout(), this.restoreMediaScroll(o);
        }
      }, {
        key: "onRemoveMedia",
        value: function onRemoveMedia(t) {
          var e = d.default.instance;
          this._submitReadOnly || e.isDraftSubmitLocked() || cc.isValid(this, !0) && this.node.activeInHierarchy && this._mediaItems.has(t) && this._flowGen === e.draftGeneration() && (e.removeMedia(t), this.refreshUploadUI());
        }
      }, {
        key: "disposeMediaItem",
        value: function disposeMediaItem(t) {
          t.request++, cc.isValid(t.view, !0) && t.view.clearRemoteTexture();
          var e = t.view.node;
          cc.isValid(e, !0) && (e.removeFromParent(!1), e.destroy());
        }
      }, {
        key: "clearMediaGrid",
        value: function clearMediaGrid() {
          var _this38 = this;
          var t;
          this._gridGeneration++;
          var e = Array.from(this._mediaItems.values());
          if (this._mediaItems.clear(), e.forEach(function (t) {
            return _this38.disposeMediaItem(t);
          }), !cc.isValid(this.mediaGrid, !0)) return;
          var i = null === (t = this.addPhotoBtn) || void 0 === t ? void 0 : t.node;
          var _iterator6 = _createForOfIteratorHelper2(this.mediaGrid.children.slice()),
            _step6;
          try {
            for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
              var _o5 = _step6.value;
              _o5 !== i && cc.isValid(_o5, !0) && (_o5.removeFromParent(!1), _o5.destroy());
            }
          } catch (err) {
            _iterator6.e(err);
          } finally {
            _iterator6.f();
          }
        }
      }, {
        key: "restoreMediaScroll",
        value: function restoreMediaScroll(t) {
          var e = this.mediaScroll;
          if (!e || !e.node.activeInHierarchy || !t) return;
          var i = e.getMaxScrollOffset(),
            o = Math.max(0, Math.min(t.y, i.y));
          e.scrollToOffset(cc.v2(0, o), 0);
        }
      }, {
        key: "loadThumb",
        value: function loadThumb(t, e, i, o) {
          var _this39 = this;
          var s = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 0;
          var n = function n() {
            return o === _this39._gridGeneration && t.request === i && t.thumbUrl === e && _this39._mediaItems.get(t.id) === t && cc.isValid(_this39, !0) && _this39.node.activeInHierarchy && cc.isValid(t.view.node, !0) && t.view.node.parent === _this39.mediaGrid && _this39._flowGen === d.default.instance.draftGeneration();
          };
          n() && cc.assetManager.loadRemote(e, {
            ext: b(e)
          }, function (r, a) {
            var l;
            if (n()) {
              if (r || !a) {
                if (s + 1 < 4) return void _this39.loadThumb(t, e, i, o, s + 1);
                var _r7 = null === (l = d.default.instance.getDraft().medias.find(function (e) {
                  return e.id === t.id;
                })) || void 0 === l ? void 0 : l.url;
                return _r7 && _r7 !== e ? void cc.assetManager.loadRemote(_r7, {
                  ext: b(_r7)
                }, function (e, i) {
                  n() ? !e && i ? t.view.showRemoteTexture(i) : cc.game.emit(c.EMITKEY.SHOWMAINTIPS, m.TOAST_IMAGE_LOAD_FAIL) : i && i.addRef().decRef();
                }) : void cc.game.emit(c.EMITKEY.SHOWMAINTIPS, m.TOAST_IMAGE_LOAD_FAIL);
              }
              t.view.showRemoteTexture(a);
            } else a && a.addRef().decRef();
          });
        }
      }]);
    }(n.default);
    function b(t) {
      var e = (t || "").split("?")[0],
        i = e.lastIndexOf(".");
      if (i < 0) return ".jpg";
      var o = e.slice(i).toLowerCase();
      return ".png" === o || ".jpg" === o || ".jpeg" === o || ".webp" === o ? ".jpeg" === o ? ".jpg" : o : ".jpg";
    }
    o([v(a.default)], g.prototype, "introInput", void 0), o([v(cc.ScrollView)], g.prototype, "introScroll", void 0), o([v(cc.Label)], g.prototype, "uploadCountLabel", void 0), o([v(cc.Node)], g.prototype, "emptyPhotoTip", void 0), o([v(cc.Node)], g.prototype, "mediaGrid", void 0), o([v(cc.Prefab)], g.prototype, "mediaItemPrefab", void 0), o([v(cc.Prefab)], g.prototype, "cropPrefab", void 0), o([v(cc.ScrollView)], g.prototype, "mediaScroll", void 0), o([v(r.default)], g.prototype, "addPhotoBtn", void 0), o([v(r.default)], g.prototype, "nextBtn", void 0), o([v(cc.Node)], g.prototype, "loadingTip", void 0), g = o([f], g), i.default = g, cc._RF.pop();
  }, {
    "../../script-bundle/common/EditBoxCtrl": void 0,
    "../../script-bundle/common/dialog-bese/ui-dialog-closeable": void 0,
    "../../script-bundle/common/enumConfig": void 0,
    "../../script-bundle/common/ui-button": void 0,
    "../../script-bundle/network/core/cancel": void 0,
    "./dialog-spokesperson-work-item": "dialog-spokesperson-work-item",
    "./spokesperson-crop": "spokesperson-crop",
    "./spokesperson-manager": "spokesperson-manager",
    "./spokesperson-photo": "spokesperson-photo",
    "./spokesperson-types": "spokesperson-types"
  }],
  "spokesperson-avatar-load": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "dbe7d1TBWlDDK6+u0pgKr0I", "spokesperson-avatar-load"), Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.loadSpokespersonAvatar = void 0;
    var o = t("../../script-bundle/common/CcJsFunc");
    function s(t) {
      return t instanceof Error && t.message ? t.message : "string" == typeof t && t ? t : "download-failed";
    }
    function n(t, e) {
      var i = t.getComponent(cc.Sprite);
      cc.isValid(t, !0) && cc.isValid(i, !0) && (Reflect.set(i, "spriteFrame", e), i.enabled = !!e);
    }
    i.loadSpokespersonAvatar = function (t) {
      var e, i, r;
      if (!t.node || !cc.isValid(t.node, !0)) return void (t.isCurrent() && (null === (e = t.onFailed) || void 0 === e || e.call(t, "avatar-node-missing")));
      var a = t.node.getComponent(cc.Sprite);
      if (!cc.isValid(a, !0)) return void (t.isCurrent() && (null === (i = t.onFailed) || void 0 === i || i.call(t, "avatar-node-missing")));
      var c = cc.assetManager,
        d = c.loadRemote,
        l = d;
      var h = !1;
      var u = function u() {
        for (var _len = arguments.length, e = new Array(_len), _key = 0; _key < _len; _key++) {
          e[_key] = arguments[_key];
        }
        var i = e.findIndex(function (t) {
          return "function" == typeof t;
        });
        if (h || i < 0) return void l.apply(c, e);
        h = !0;
        var o = e[i];
        e[i] = function (e, i) {
          var r, c;
          if (t.isCurrent() && (o(e, i), cc.isValid(a, !0) && cc.isValid(t.node, !0))) if (t.isCurrent()) {
            if (e) {
              var _i18 = s(e);
              null === (r = t.onFailed) || void 0 === r || r.call(t, _i18);
            } else null === (c = t.onShown) || void 0 === c || c.call(t);
          } else n(t.node, t.currentFrame());
        }, c.loadRemote = d, l.apply(c, e);
      };
      c.loadRemote = u;
      try {
        o.default.setAvatar(t.node, t.url);
      } finally {
        c.loadRemote === u && (c.loadRemote = d);
      }
      !h && t.isCurrent() && (null === (r = t.onFailed) || void 0 === r || r.call(t, "download-failed"));
    }, cc._RF.pop();
  }, {
    "../../script-bundle/common/CcJsFunc": void 0
  }],
  "spokesperson-crop": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "94a09NdykhJGpkT0kn+TK5d", "spokesperson-crop");
    var o = this && this.__decorate || function (t, e, i, o) {
      var s,
        n = arguments.length,
        r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, i, r) : s(e, i)) || r);
      return n > 3 && r && Object.defineProperty(e, i, r), r;
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.openCrop = void 0;
    var s = t("../../script-bundle/common/ui-button"),
      n = t("./spokesperson-photo"),
      _cc$_decorator11 = cc._decorator,
      r = _cc$_decorator11.ccclass,
      a = _cc$_decorator11.property;
    var c = /*#__PURE__*/function (_cc$Component2) {
      function c() {
        var _this40;
        _classCallCheck2(this, c);
        _this40 = _callSuper(this, c, arguments), _this40.cropFrame = null, _this40.photoSprite = null, _this40.cancelButton = null, _this40.confirmButton = null, _this40.finish = null, _this40.photoFrame = null;
        return _this40;
      }
      _inherits2(c, _cc$Component2);
      return _createClass2(c, [{
        key: "onDestroy",
        value: function onDestroy() {
          this.complete(null);
        }
      }, {
        key: "complete",
        value: function complete(t) {
          var e = this.finish;
          this.finish = null, this.photoFrame && (cc.isValid(this.photoSprite) && (this.photoSprite.spriteFrame = null), n.releaseFrame(this.photoFrame), this.photoFrame = null), null == e || e(t);
        }
      }, {
        key: "startEditing",
        value: function startEditing(t) {
          var _this41 = this;
          var e = t.width,
            i = t.height,
            o = this.cropFrame,
            s = o.width,
            r = o.height,
            a = Math.max(s / e, r / i),
            _c7 = r / 512;
          if (a > _c7 + 1e-7) throw new Error("\u7167\u7247\u5206\u8FA8\u7387\u8F83\u4F4E\uFF0C\u8BF7\u6362\u4E00\u5F20");
          var d = this.photoSprite.node;
          this.photoFrame = n.texture(t.rgba, e, i), this.photoSprite.spriteFrame = this.photoFrame, d.scale = a;
          var l = function l() {
              var t = Math.max(0, (e * d.scale - s) / 2),
                o = Math.max(0, (i * d.scale - r) / 2);
              d.x = cc.misc.clampf(d.x, -t, t), d.y = cc.misc.clampf(d.y, -o, o);
            },
            h = function h(t, e, i) {
              var o = d.scale;
              d.scale = cc.misc.clampf(o * t, a, _c7);
              var s = d.scale / o;
              d.x = i.x + (d.x - e.x) * s, d.y = i.y + (d.y - e.y) * s, l();
            },
            u = new Map();
          o.on(cc.Node.EventType.TOUCH_START, function (t) {
            u.size < 2 && u.set(t.getID(), o.convertToNodeSpaceAR(t.getLocation()));
          }), o.on(cc.Node.EventType.TOUCH_MOVE, function (t) {
            var e = t.getID(),
              i = u.get(e);
            if (!i) return;
            var s = o.convertToNodeSpaceAR(t.getLocation());
            if (u.set(e, s), 1 === u.size) return d.x += s.x - i.x, d.y += s.y - i.y, void l();
            var n = Array.from(u).find(function (_ref) {
                var _ref2 = _slicedToArray2(_ref, 1),
                  t = _ref2[0];
                return t !== e;
              })[1],
              r = i.sub(n).mag();
            r > 0 && h(s.sub(n).mag() / r, n.add(i).mul(.5), n.add(s).mul(.5));
          });
          var p = function p(t) {
            return u.delete(t.getID());
          };
          return o.on(cc.Node.EventType.TOUCH_END, p), o.on(cc.Node.EventType.TOUCH_CANCEL, p), o.on(cc.Node.EventType.MOUSE_WHEEL, function (t) {
            var e = o.convertToNodeSpaceAR(t.getLocation()),
              i = t.getScrollY();
            i && h(i > 0 ? 1.1 : 1 / 1.1, e, e);
          }), this.cancelButton.onClick(function () {
            return _this41.cancel();
          }), this.confirmButton.onClick(function () {
            var t = d.scale,
              o = s / t,
              n = r / t;
            _this41.complete({
              x: Math.max(0, (e - o) / 2 - d.x / t),
              y: Math.max(0, (i - n) / 2 + d.y / t),
              w: o,
              h: n
            }), _this41.node.destroy();
          }), new Promise(function (t) {
            _this41.finish = t;
          });
        }
      }, {
        key: "cancel",
        value: function cancel() {
          this.complete(null), cc.isValid(this.node, !0) && this.node.destroy();
        }
      }]);
    }(cc.Component);
    o([a(cc.Node)], c.prototype, "cropFrame", void 0), o([a(cc.Sprite)], c.prototype, "photoSprite", void 0), o([a(s.default)], c.prototype, "cancelButton", void 0), o([a(s.default)], c.prototype, "confirmButton", void 0), c = o([r], c), i.default = c, i.openCrop = function (t, e, i) {
      if (!e) throw new Error("\u88C1\u526A\u754C\u9762\u6682\u4E0D\u53EF\u7528");
      var o = cc.instantiate(e);
      o.parent = t;
      try {
        var _t22 = o.getComponent(c);
        if (!_t22) throw new Error("\u88C1\u526A\u754C\u9762\u6682\u4E0D\u53EF\u7528");
        return {
          result: _t22.startEditing(i),
          cancel: function cancel() {
            return _t22.cancel();
          }
        };
      } catch (s) {
        throw o.destroy(), s;
      }
    }, cc._RF.pop();
  }, {
    "../../script-bundle/common/ui-button": void 0,
    "./spokesperson-photo": "spokesperson-photo"
  }],
  "spokesperson-entrance": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "7c52cKq2M9CDKwgUZiYzruI", "spokesperson-entrance");
    var o = this && this.__decorate || function (t, e, i, o) {
      var s,
        n = arguments.length,
        r = n < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, i, r) : s(e, i)) || r);
      return n > 3 && r && Object.defineProperty(e, i, r), r;
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.SpokespersonEntranceComp = void 0;
    var s = t("../../script-bundle/act-manager/act-entrance-comp"),
      _cc$_decorator12 = cc._decorator,
      n = _cc$_decorator12.ccclass,
      r = _cc$_decorator12.property,
      a = {
        ready: "1tougao",
        submit: "1tougao",
        vote: "2toupiao",
        publicity: "3gongshi",
        ended: "3gongshi"
      };
    var c = /*#__PURE__*/function (_s$ActEntranceComp) {
      function c() {
        var _this42;
        _classCallCheck2(this, c);
        _this42 = _callSuper(this, c, arguments), _this42.skeleton = null, _this42.currentAnimation = "";
        return _this42;
      }
      _inherits2(c, _s$ActEntranceComp);
      return _createClass2(c, [{
        key: "updateEntranceDisplay",
        value: function updateEntranceDisplay() {
          var t;
          _get2(_getPrototypeOf2(c.prototype), "updateEntranceDisplay", this).call(this);
          var e = null === (t = this.actImp) || void 0 === t ? void 0 : t.getEntrancePhase();
          if (!e || !this.skeleton) return;
          var i = a[e];
          i !== this.currentAnimation && (this.skeleton.setAnimation(0, i, !0), this.currentAnimation = i);
        }
      }]);
    }(s.ActEntranceComp);
    o([r(sp.Skeleton)], c.prototype, "skeleton", void 0), c = o([n], c), i.SpokespersonEntranceComp = c, cc._RF.pop();
  }, {
    "../../script-bundle/act-manager/act-entrance-comp": void 0
  }],
  "spokesperson-http-client": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "1d988RZ1UJJCbM3m6ni4n8x", "spokesperson-http-client");
    var o = this && this.__awaiter || function (t, e, i, o) {
      return new (i || (i = Promise))(function (s, n) {
        function r(t) {
          try {
            c(o.next(t));
          } catch (e) {
            n(e);
          }
        }
        function a(t) {
          try {
            c(o.throw(t));
          } catch (e) {
            n(e);
          }
        }
        function c(t) {
          var e;
          t.done ? s(t.value) : (e = t.value, e instanceof i ? e : new i(function (t) {
            t(e);
          })).then(r, a);
        }
        c((o = o.apply(t, e || [])).next());
      });
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.spokespersonErrorDiagnostic = i.SpokespersonSessionError = i.SpokespersonResponseError = i.SpokespersonBusinessError = void 0;
    var s = t("../../script-bundle/network/core/errors"),
      n = t("../../script-bundle/network/core/http-utils"),
      r = t("./spokesperson-photo-platform"),
      a = t("../../script-bundle/network/network-manager"),
      c = t("../../script-bundle/spokesperson_act/SpokespersonAuthErrors");
    var d = /*#__PURE__*/function (_Error) {
      function d(t, e, i, o) {
        var _this43;
        _classCallCheck2(this, d);
        _this43 = _callSuper(this, d, [e || "Spokesperson request failed: ".concat(t)]), _this43.errCode = t, _this43.errMsg = e, _this43.requestId = i, _this43.data = o, Object.setPrototypeOf(_assertThisInitialized2(_this43), (this instanceof d ? this.constructor : void 0).prototype), _this43.name = "SpokespersonBusinessError", _this43.isAuthExpired = c.isSpokespersonAuthError(t);
        return _this43;
      }
      _inherits2(d, _Error);
      return _createClass2(d);
    }( /*#__PURE__*/_wrapNativeSuper2(Error));
    i.SpokespersonBusinessError = d;
    var l = /*#__PURE__*/function (_Error2) {
      function l(t) {
        var _this44;
        _classCallCheck2(this, l);
        _this44 = _callSuper(this, l, ["Invalid spokesperson response envelope"]), _this44.requestId = t, Object.setPrototypeOf(_assertThisInitialized2(_this44), (this instanceof l ? this.constructor : void 0).prototype), _this44.name = "SpokespersonResponseError";
        return _this44;
      }
      _inherits2(l, _Error2);
      return _createClass2(l);
    }( /*#__PURE__*/_wrapNativeSuper2(Error));
    i.SpokespersonResponseError = l;
    var h = /*#__PURE__*/function (_Error3) {
      function h() {
        var _this45;
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "Spokesperson session changed or token unavailable";
        _classCallCheck2(this, h);
        _this45 = _callSuper(this, h, [t]), Object.setPrototypeOf(_assertThisInitialized2(_this45), (this instanceof h ? this.constructor : void 0).prototype), _this45.name = "SpokespersonSessionError";
        return _this45;
      }
      _inherits2(h, _Error3);
      return _createClass2(h);
    }( /*#__PURE__*/_wrapNativeSuper2(Error));
    function u(t, e) {
      if (!(t && "object" == _typeof2(t) && Number.isInteger(t.err_code) && "string" == typeof t.err_msg && "data" in t)) throw new l(e);
      if (0 !== t.err_code) throw new d(t.err_code, t.err_msg, e, t.data);
      return t.data;
    }
    function p(t, e) {
      var i = t;
      if (i && "number" == typeof i.err_code && Number.isInteger(i.err_code) && 0 !== i.err_code && "string" == typeof i.err_msg) return new d(i.err_code, i.err_msg, e, i.data);
    }
    i.SpokespersonSessionError = h, i.spokespersonErrorDiagnostic = function (t) {
      if (t instanceof s.HttpError) {
        var _e11 = ["ERR_CANCELED", "ERR_CLIENT_DISPOSED", "ERR_RUNTIME_DISPOSED", "ERR_ATTEMPT_TIMEOUT", "ERR_TOTAL_TIMEOUT"].indexOf(t.code || "") >= 0 ? t.code : void 0;
        return {
          errorType: t.type,
          phase: t.phase,
          status: t.status,
          errorCode: _e11,
          requestId: t.requestId,
          attempt: t.attempt
        };
      }
      return t instanceof d ? {
        errorType: "business_error",
        errCode: t.errCode,
        requestId: t.requestId
      } : t instanceof l ? {
        errorType: "invalid_envelope",
        requestId: t.requestId
      } : t instanceof h ? {
        errorType: "session_error"
      } : {
        errorType: "unexpected_error",
        errorKind: t instanceof TypeError ? "TypeError" : t instanceof SyntaxError ? "SyntaxError" : t instanceof RangeError ? "RangeError" : t instanceof Error ? "Error" : "non_error"
      };
    }, i.default = /*#__PURE__*/function () {
      function _class(t) {
        _classCallCheck2(this, _class);
        if (this.disposed = !1, !/^https?:\/\/[^/?#@\s]+\/?$/i.test(t.baseURL)) throw new Error("Spokesperson baseURL must be an HTTP(S) origin");
        this.baseURL = t.baseURL.replace(/\/$/, ""), this.tokenProvider = t.tokenProvider, this.timeout = t.timeout, this.totalTimeout = t.totalTimeout, this.ownsClient = !t.client, this.client = t.client || a.default.createClient();
      }
      return _createClass2(_class, [{
        key: "get",
        value: function get(t) {
          var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
          return this.request("GET", t, void 0, e);
        }
      }, {
        key: "post",
        value: function post(t, e) {
          var i = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
          return this.request("POST", t, e, i);
        }
      }, {
        key: "uploadPhoto",
        value: function uploadPhoto(t) {
          var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
          var i, s, a;
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee9() {
            var o, c, d, m, f, v, g, b, _, y;
            return _regeneratorRuntime2().wrap(function _callee9$(_context9) {
              while (1) switch (_context9.prev = _context9.next) {
                case 0:
                  if (t) {
                    _context9.next = 2;
                    break;
                  }
                  throw new Error("\u627E\u4E0D\u5230\u5F85\u4E0A\u4F20\u7684\u7167\u7247");
                case 2:
                  o = this.tokenProvider.getSessionKey();
                  this.assertSession(o);
                  c = this.tokenProvider.getToken();
                  if (c) {
                    _context9.next = 7;
                    break;
                  }
                  throw new h();
                case 7:
                  d = null !== (s = null !== (i = e.timeout) && void 0 !== i ? i : this.timeout) && void 0 !== s ? s : 6e4, m = null !== (a = e.totalTimeout) && void 0 !== a ? a : this.totalTimeout;
                  n.validateNumber("timeout", d, !0), n.validateNumber("totalTimeout", m, !0);
                  f = this.baseURL + "/api/client/sg/upload";
                  _context9.next = 12;
                  return r.uploadPhotoFile({
                    url: f,
                    filePath: t,
                    token: c,
                    timeout: Math.min(d || 1 / 0, m || 1 / 0),
                    signal: e.signal
                  }).catch(function (t) {
                    throw t;
                  });
                case 12:
                  v = _context9.sent;
                  this.assertSession(o);
                  g = v.statusCode < 200 || v.statusCode >= 300;
                  _context9.prev = 15;
                  b = "string" == typeof v.data ? JSON.parse(v.data) : v.data;
                  _context9.next = 24;
                  break;
                case 19:
                  _context9.prev = 19;
                  _context9.t0 = _context9["catch"](15);
                  if (!g) {
                    _context9.next = 23;
                    break;
                  }
                  throw new Error("\u7167\u7247\u4E0A\u4F20\u5931\u8D25\uFF08HTTP ".concat(v.statusCode, "\uFF09"));
                case 23:
                  throw new l("upload");
                case 24:
                  _ = p(b, "upload");
                  if (!_) {
                    _context9.next = 27;
                    break;
                  }
                  throw this.rejectAuth(_, c), _;
                case 27:
                  if (!g) {
                    _context9.next = 29;
                    break;
                  }
                  throw new Error("\u7167\u7247\u4E0A\u4F20\u5931\u8D25\uFF08HTTP ".concat(v.statusCode, "\uFF09"));
                case 29:
                  y = u(b, "upload");
                  if (!(!y || "string" != typeof y.url || !y.url.trim() || "string" != typeof y.thumbUrl || !y.thumbUrl.trim())) {
                    _context9.next = 32;
                    break;
                  }
                  throw new l("upload");
                case 32:
                  return _context9.abrupt("return", y);
                case 33:
                case "end":
                  return _context9.stop();
              }
            }, _callee9, this, [[15, 19]]);
          }));
        }
      }, {
        key: "dispose",
        value: function dispose() {
          this.disposed || (this.disposed = !0, this.ownsClient && this.client.dispose("spokesperson_disposed"));
        }
      }, {
        key: "request",
        value: function request(t, e, i, s) {
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee10() {
            var o, n, r;
            return _regeneratorRuntime2().wrap(function _callee10$(_context10) {
              while (1) switch (_context10.prev = _context10.next) {
                case 0:
                  o = e.replace(/^\/+/, "");
                  if (/^[a-z0-9_-]+(?:\/[a-z0-9_-]+)*$/i.test(o)) {
                    _context10.next = 3;
                    break;
                  }
                  throw new Error("Invalid spokesperson endpoint");
                case 3:
                  if (!this.disposed) {
                    _context10.next = 5;
                    break;
                  }
                  throw new h("Spokesperson client is disposed");
                case 5:
                  n = this.tokenProvider.getSessionKey(), r = this.tokenProvider.getToken();
                  if (!(!n || !r)) {
                    _context10.next = 8;
                    break;
                  }
                  throw new h();
                case 8:
                  _context10.prev = 8;
                  _context10.next = 11;
                  return this.send(t, o, i, s, n, r);
                case 11:
                  return _context10.abrupt("return", _context10.sent);
                case 14:
                  _context10.prev = 14;
                  _context10.t0 = _context10["catch"](8);
                  throw this.rejectAuth(_context10.t0, r), _context10.t0;
                case 17:
                case "end":
                  return _context10.stop();
              }
            }, _callee10, this, [[8, 14]]);
          }));
        }
      }, {
        key: "rejectAuth",
        value: function rejectAuth(t, e) {
          var i, o;
          t instanceof d && t.isAuthExpired && this.tokenProvider.getToken() === e && (null === (o = (i = this.tokenProvider).onAuthRejected) || void 0 === o || o.call(i, e, t.errCode));
        }
      }, {
        key: "assertSession",
        value: function assertSession(t) {
          if (this.disposed || !t || this.tokenProvider.getSessionKey() !== t) throw new h();
        }
      }, {
        key: "send",
        value: function send(t, e, i, n, r, a) {
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee11() {
            var _this46 = this;
            var o, c;
            return _regeneratorRuntime2().wrap(function _callee11$(_context11) {
              while (1) switch (_context11.prev = _context11.next) {
                case 0:
                  this.assertSession(r);
                  o = Object.assign({
                    "admin-token": a
                  }, "POST" === t ? {
                    "Content-Type": "application/json"
                  } : {});
                  _context11.next = 4;
                  return this.client.request({
                    baseURL: this.baseURL,
                    url: "/api/client/sg/".concat(e),
                    method: t,
                    params: n.params,
                    data: i,
                    headers: o,
                    responseType: "json",
                    timeout: void 0 === n.timeout ? this.timeout : n.timeout,
                    totalTimeout: void 0 === n.totalTimeout ? this.totalTimeout : n.totalTimeout,
                    retry: !1,
                    signal: n.signal
                  }).catch(function (t) {
                    var e;
                    if (_this46.assertSession(r), t instanceof s.HttpError) throw p(null === (e = t.response) || void 0 === e ? void 0 : e.data, t.requestId) || t;
                    throw t;
                  });
                case 4:
                  c = _context11.sent;
                  return _context11.abrupt("return", (this.assertSession(r), u(c.data, c.requestId)));
                case 6:
                case "end":
                  return _context11.stop();
              }
            }, _callee11, this);
          }));
        }
      }]);
    }(), cc._RF.pop();
  }, {
    "../../script-bundle/network/core/errors": void 0,
    "../../script-bundle/network/core/http-utils": void 0,
    "../../script-bundle/network/network-manager": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonAuthErrors": void 0,
    "./spokesperson-photo-platform": "spokesperson-photo-platform"
  }],
  "spokesperson-manager": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "79242XhveNCWqfSAYPp9iug", "spokesperson-manager");
    var o = this && this.__awaiter || function (t, e, i, o) {
      return new (i || (i = Promise))(function (s, n) {
        function r(t) {
          try {
            c(o.next(t));
          } catch (e) {
            n(e);
          }
        }
        function a(t) {
          try {
            c(o.throw(t));
          } catch (e) {
            n(e);
          }
        }
        function c(t) {
          var e;
          t.done ? s(t.value) : (e = t.value, e instanceof i ? e : new i(function (t) {
            t(e);
          })).then(r, a);
        }
        c((o = o.apply(t, e || [])).next());
      });
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var s = t("./spokesperson-sg-client"),
      n = t("../../script-bundle/common/dataTs"),
      r = t("../../script-bundle/network/core/cancel"),
      a = t("./spokesperson-submit-state"),
      c = t("../../script-bundle/common/enumConfig"),
      d = t("../../script-bundle/manager/pop-manager-new"),
      l = t("../../script-bundle/spokesperson_act/SpokespersonBundle"),
      h = t("../../script-bundle/spokesperson_act/SpokespersonLobbyPage"),
      u = t("../../script-bundle/spokesperson_act/SpokespersonReport"),
      p = t("../../script-bundle/spokesperson_act/SpokespersonRuntime"),
      m = t("./spokesperson-submit-rules"),
      f = t("./spokesperson-types");
    var v = /*#__PURE__*/function () {
      function v() {
        var _this47 = this;
        _classCallCheck2(this, v);
        this.popConfig = {
          intro: l.SpokespersonBundleRes[l.ESpokespersonPage.Intro],
          work: l.SpokespersonBundleRes[l.ESpokespersonPage.Work],
          contact: l.SpokespersonBundleRes[l.ESpokespersonPage.Contact],
          mine: l.SpokespersonBundleRes[l.ESpokespersonPage.Mine],
          accessRule: l.SpokespersonBundleRes[l.ESpokespersonPage.AccessRule],
          activityRule: l.SpokespersonBundleRes[l.ESpokespersonPage.ActivityRule],
          detail: l.SpokespersonBundleRes[l.ESpokespersonPage.Detail],
          comment: l.SpokespersonBundleRes[l.ESpokespersonPage.Comment],
          like: l.SpokespersonBundleRes[l.ESpokespersonPage.Like]
        }, this._draft = f.createEmptyDraft(), this._mediaSeq = 0, this._codeCooldownSec = f.CODE_COUNTDOWN_SEC, this._book = m.createDraftBook(), this._runtimeOff = null, this._watchedRuntime = null, this._storageError = "", this._confirming = !1, this._confirmGeneration = 0, this._background = !1, this._submissionListeners = new Set(), this._unavailableImages = new Map(), this.photoUploadClient = null, this.onBackground = function () {
          _this47.flushDraft(), _this47._background = !0, _this47.stopConfirmation(), _this47._preparing = void 0;
        }, this.onForeground = function () {
          var t;
          _this47._background = !1;
          var e = _this47.currentDisplayStamp();
          e && _this47.refreshExistingMine(e), (null === (t = _this47._contactVisible) || void 0 === t ? void 0 : t.call(_this47)) ? _this47.confirmPending(!0) : (_this47._workNode && cc.isValid(_this47._workNode, !0) && _this47._workNode.activeInHierarchy || _this47._mineNode && cc.isValid(_this47._mineNode, !0) && _this47._mineNode.activeInHierarchy) && _this47.confirmPending(!1);
        }, this.onContext = function (t) {
          if ("renewed" === t.kind) return;
          var e = t.snapshot.context,
            i = _this47.accountFromContext(e),
            o = m.switchDraftOwner(_this47._book, i, null == e ? void 0 : e.activityId),
            s = !(!_this47._stateContext || e && a.sameSubmitScope(_this47.scope(_this47._stateContext), _this47.scope(e)) && _this47._stateContext.principalEpoch === e.principalEpoch && _this47._stateContext.contextGen === e.contextGen);
          (o || s) && (_this47.stopConfirmation(), _this47._preparing = void 0, _this47._saved = void 0, _this47._stateContext = void 0, _this47._storageError = "", _this47._reply = void 0, _this47._terminal = void 0, _this47._capabilities = void 0, _this47._capFlight = void 0, _this47._postFlight = void 0, _this47._queryFlight = void 0, _this47._contactVisible = void 0, _this47._clock = void 0, _this47.clearForm(), (null == e ? void 0 : e.activityId) && (_this47._draft.activityId = e.activityId), _this47.notifySubmission());
        };
      }
      return _createClass2(v, [{
        key: "scope",
        value: function scope() {
          var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : p.getSpokespersonRuntime().snapshot().context;
          return (null == t ? void 0 : t.uid) && t.host && t.activityId ? {
            source: t.source,
            host: t.host,
            uid: t.uid,
            activityId: t.activityId
          } : void 0;
        }
      }, {
        key: "contextCurrent",
        value: function contextCurrent(t) {
          var e = p.getSpokespersonRuntime().snapshot(),
            i = e.context;
          return e.available && !!i && a.sameSubmitScope(this.scope(t), this.scope(i)) && t.principalEpoch === i.principalEpoch && t.contextGen === i.contextGen;
        }
      }, {
        key: "ensureSubmissionState",
        value: function ensureSubmissionState() {
          var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
          var e;
          this.watchRuntime();
          var i = this.scope();
          if (!i) return this._storageError = "\u6D3B\u52A8\u4F1A\u8BDD\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u8FDB\u5165", !1;
          if (a.sameSubmitScope(null === (e = this._saved) || void 0 === e ? void 0 : e.scope, i) && !t) return !this._storageError;
          var o = n.default.readSpokespersonSubmissionCache(a.submitStorageKey(i));
          this._stateContext = p.getSpokespersonRuntime().snapshot().context;
          try {
            if (!o.ok) throw new Error("\u8349\u7A3F\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
            this._saved = a.parseSavedState(o.value, i), this._storageError = "";
          } catch (s) {
            this._storageError = s instanceof Error ? s.message : "\u6295\u7A3F\u8349\u7A3F\u65E0\u6CD5\u6062\u590D\uFF0C\u8BF7\u8054\u7CFB\u5BA2\u670D", this._saved = a.emptySavedState(i);
            try {
              var _t23 = o.value ? JSON.parse(o.value) : void 0;
              a.record(_t23) && a.record(_t23.scope) && a.sameSubmitScope(_t23.scope, i) && (this._saved.pending = a.recoverPending(_t23.pending, i));
            } catch (r) {}
          }
          return this._reply = void 0, this._terminal = void 0, !this._storageError;
        }
      }, {
        key: "pendingSubmission",
        value: function pendingSubmission() {
          var t;
          return this.ensureSubmissionState(), (null === (t = this._saved) || void 0 === t ? void 0 : t.pending) ? JSON.parse(JSON.stringify(this._saved.pending)) : void 0;
        }
      }, {
        key: "saveState",
        value: function saveState(t) {
          if (this._storageError && !this._terminal) return !1;
          var e = this.scope();
          if (!a.sameSubmitScope(e, t.scope)) return !1;
          try {
            if (!n.default.saveSpokespersonSubmissionCache(a.submitStorageKey(t.scope), JSON.stringify(t))) throw new Error("\u8349\u7A3F\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
            return this._saved = t, this._storageError = "", !0;
          } catch (i) {
            return this.toast("\u8349\u7A3F\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"), !1;
          }
        }
      }, {
        key: "subscribeSubmission",
        value: function subscribeSubmission(t) {
          var _this48 = this;
          return this._submissionListeners.add(t), function () {
            _this48._submissionListeners.delete(t);
          };
        }
      }, {
        key: "notifySubmission",
        value: function notifySubmission() {
          this.syncWorkSubmissionState();
          for (var _i19 = 0, _Array$from = Array.from(this._submissionListeners); _i19 < _Array$from.length; _i19++) {
            var _e12 = _Array$from[_i19];
            try {
              _e12();
            } catch (t) {}
          }
        }
      }, {
        key: "toast",
        value: function toast(t) {
          cc.game.emit(c.EMITKEY.SHOWMAINTIPS, t);
        }
      }, {
        key: "now",
        value: function now() {
          if (this._clock) {
            var _t24 = Date.now() - this._clock.local;
            return _t24 < 0 || _t24 > 864e5 ? Number.POSITIVE_INFINITY : this._clock.server + _t24;
          }
          return Date.now();
        }
      }, {
        key: "submissionView",
        value: function submissionView() {
          var t, e, i;
          this.ensureSubmissionState();
          var o = null === (t = this._saved) || void 0 === t ? void 0 : t.pending,
            s = !!this._preparing || !!this._postFlight || this._confirming;
          if (this._storageError || this._terminal) return {
            pending: !!o,
            readOnly: !0,
            busy: s,
            label: s ? "\u6B63\u5728\u786E\u8BA4\u7ED3\u679C" : "\u786E\u8BA4\u63D0\u4EA4\u7ED3\u679C",
            action: s ? "wait" : "query",
            expired: !1,
            tip: this._storageError || "\u63D0\u4EA4\u7ED3\u679C\u5DF2\u786E\u8BA4\uFF0C\u8349\u7A3F\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u518D\u6B21\u786E\u8BA4"
          };
          if (!o) return {
            pending: !1,
            readOnly: s,
            busy: s,
            label: s ? "\u6B63\u5728\u63D0\u4EA4" : "\u63D0\u4EA4\u5BA1\u6838",
            action: s ? "wait" : "new",
            expired: !1,
            tip: ""
          };
          if (this._preparing || this._postFlight) return {
            pending: !0,
            readOnly: !0,
            busy: !0,
            label: "\u6B63\u5728\u63D0\u4EA4",
            action: "wait",
            expired: !1,
            tip: ""
          };
          if (this._confirming) return {
            pending: !0,
            readOnly: !0,
            busy: !0,
            label: "\u6B63\u5728\u786E\u8BA4\u7ED3\u679C",
            action: "wait",
            expired: !1,
            tip: ""
          };
          var n = a.pendingDeadline(o),
            r = !n || this.now() > n || "not_found" === (null === (e = this._reply) || void 0 === e ? void 0 : e.state) && "expired" === this._reply.reason;
          if (!r && a.pendingCanRetry(o, this._reply, this.now())) {
            var _t25 = a.draftSlot(this._saved, o),
              _e13 = !!_t25 && !!o.body && !a.bodyMatchesDraft(o.body, _t25),
              _s6 = !0 === (null === (i = this._capabilities) || void 0 === i ? void 0 : i.submitReissue) && this._capabilities.submitClaimVersion >= 2;
            return {
              pending: !0,
              readOnly: !_s6,
              busy: !1,
              label: "\u91CD\u65B0\u63D0\u5BA1",
              action: _e13 && _s6 ? "reissue" : "retry",
              expired: !1,
              tip: _e13 && !_s6 ? "\u5C06\u91CD\u8BD5\u4E0A\u6B21\u63D0\u4EA4\u7684\u5185\u5BB9\uFF0C\u5F53\u524D\u4FEE\u6539\u4F1A\u4FDD\u7559" : "\u6682\u672A\u67E5\u5230\u63D0\u4EA4\u8BB0\u5F55\uFF0C\u53EF\u91CD\u65B0\u63D0\u5BA1"
            };
          }
          return {
            pending: !0,
            readOnly: !0,
            busy: !1,
            label: "\u786E\u8BA4\u63D0\u4EA4\u7ED3\u679C",
            action: "query",
            expired: r,
            tip: r ? "\u63D0\u4EA4\u7ED3\u679C\u5DF2\u65E0\u6CD5\u786E\u8BA4\uFF0C\u8BF7\u8054\u7CFB\u5BA2\u670D" : "\u63D0\u4EA4\u7ED3\u679C\u5F85\u786E\u8BA4" + (o.firstSubmittedAt > 0 && this.now() - o.firstSubmittedAt >= 864e5 ? "\uFF0C\u8BF7\u8054\u7CFB\u5BA2\u670D" : "")
          };
        }
      }, {
        key: "savedDraft",
        value: function savedDraft() {
          if (!this._draft.activityId || !this._book.editing) return;
          var t = this._draft;
          return {
            type: t.workId ? "edit" : "first",
            activityId: t.activityId,
            workId: t.workId,
            desc: t.intro || "",
            contactName: t.name || "",
            nickname: t.nickname,
            avatar: t.avatar,
            adultConfirmed: !0 === t.adultConfirmed,
            agreementVersion: t.agreementVersion,
            images: t.medias.filter(function (t) {
              return !!t.url;
            }).map(function (t) {
              return {
                id: t.id,
                url: t.url,
                thumbUrl: t.thumbUrl,
                width: t.width,
                height: t.height
              };
            }),
            contentVersion: t.contentVersion || 1,
            updatedAt: Date.now()
          };
        }
      }, {
        key: "storeDraft",
        value: function storeDraft(t, e) {
          "edit" === e.type && e.workId ? t.editDrafts[e.workId] = e : t.firstDraft = e;
        }
      }, {
        key: "flushDraft",
        value: function flushDraft() {
          var t;
          if (this._saveTimer && (clearTimeout(this._saveTimer), this._saveTimer = void 0), this._settledGeneration === this._book.gen || !this._book.editing) return !0;
          if (!this.ensureSubmissionState()) return !1;
          if ((null === (t = this._saved) || void 0 === t ? void 0 : t.pending) && this.submissionView().readOnly) return !0;
          var e = this.savedDraft();
          if (!e || !this._saved || !m.sameDraftAccount(this._book.account, this.accountFromContext(p.getSpokespersonRuntime().snapshot().context))) return !1;
          var i = a.cloneSavedState(this._saved);
          this.storeDraft(i, e);
          var o = this.saveState(i);
          return o || (this._saved = i), o;
        }
      }, {
        key: "draftChanged",
        value: function draftChanged() {
          var _this49 = this;
          var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
          this._draft.contentVersion = (this._draft.contentVersion || 1) + 1, t ? this.flushDraft() : (this._saveTimer && clearTimeout(this._saveTimer), this._saveTimer = setTimeout(function () {
            _this49._saveTimer = void 0, _this49.flushDraft();
          }, 300));
        }
      }, {
        key: "restoreDraft",
        value: function restoreDraft(t) {
          this._draft.workId = t.workId, this._draft.intro = t.desc, this._draft.name = t.contactName, this._draft.nickname = t.nickname, this._draft.avatar = t.avatar, this._draft.agreementVersion = t.agreementVersion, this._draft.adultConfirmed = t.adultConfirmed, this._draft.contentVersion = t.contentVersion, this._draft.medias = t.images.map(function (t) {
            return Object.assign(Object.assign({}, t), {
              spriteFrame: null,
              isVideo: !1
            });
          });
        }
      }, {
        key: "openPendingWork",
        value: function openPendingWork() {
          var t = this.pendingSubmission();
          t ? this.openWork({
            mode: "confirm",
            requestId: t.requestId
          }) : this.toast(this._storageError || "\u6CA1\u6709\u5F85\u786E\u8BA4\u7684\u63D0\u4EA4");
        }
      }, {
        key: "checkDraftImages",
        value: function checkDraftImages() {
          var _this50 = this;
          if (this._imageCheckFlight) return this._imageCheckFlight;
          var t = this._book.gen,
            e = this._draft.medias.map(function (t) {
              return Object.assign({}, t);
            }),
            i = new r.HttpCancelController();
          this._imageCheck = i;
          var n = function n() {
            return t === _this50._book.gen && !i.signal.aborted;
          };
          var a;
          return a = Promise.resolve().then(function () {
            return o(_this50, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee12() {
              var _iterator7, _step7, _t26, _e14, _e15;
              return _regeneratorRuntime2().wrap(function _callee12$(_context12) {
                while (1) switch (_context12.prev = _context12.next) {
                  case 0:
                    _iterator7 = _createForOfIteratorHelper2(e);
                    _context12.prev = 1;
                    _iterator7.s();
                  case 3:
                    if ((_step7 = _iterator7.n()).done) {
                      _context12.next = 29;
                      break;
                    }
                    _t26 = _step7.value;
                    if (!(!_t26.url || !n())) {
                      _context12.next = 7;
                      break;
                    }
                    return _context12.abrupt("break", 29);
                  case 7:
                    _context12.next = 9;
                    return s.checkSgDraftImage(_t26.url, i.signal);
                  case 9:
                    _e14 = _context12.sent;
                    if (n()) {
                      _context12.next = 12;
                      break;
                    }
                    return _context12.abrupt("break", 29);
                  case 12:
                    if (!("missing" === _e14)) {
                      _context12.next = 26;
                      break;
                    }
                    if (!(_t26.thumbUrl && _t26.thumbUrl !== _t26.url)) {
                      _context12.next = 19;
                      break;
                    }
                    _context12.next = 16;
                    return s.checkSgDraftImage(_t26.thumbUrl, i.signal);
                  case 16:
                    _context12.t0 = _context12.sent;
                    _context12.next = 20;
                    break;
                  case 19:
                    _context12.t0 = "missing";
                  case 20:
                    _e15 = _context12.t0;
                    if (n()) {
                      _context12.next = 23;
                      break;
                    }
                    return _context12.abrupt("break", 29);
                  case 23:
                    this._unavailableImages.set(_t26.id, "missing" === _e15);
                    _context12.next = 27;
                    break;
                  case 26:
                    "valid" === _e14 && this._unavailableImages.delete(_t26.id);
                  case 27:
                    _context12.next = 3;
                    break;
                  case 29:
                    _context12.next = 34;
                    break;
                  case 31:
                    _context12.prev = 31;
                    _context12.t1 = _context12["catch"](1);
                    _iterator7.e(_context12.t1);
                  case 34:
                    _context12.prev = 34;
                    _iterator7.f();
                    return _context12.finish(34);
                  case 37:
                    n() && this.pruneExpiredImages();
                  case 38:
                  case "end":
                    return _context12.stop();
                }
              }, _callee12, this, [[1, 31, 34, 37]]);
            }));
          }).finally(function () {
            _this50._imageCheckFlight === a && (_this50._imageCheckFlight = void 0, _this50._imageCheck = void 0);
          }), this._imageCheckFlight = a, a;
        }
      }, {
        key: "pruneExpiredImages",
        value: function pruneExpiredImages() {
          var _this51 = this;
          if (this.submissionView().readOnly) return;
          var t = this._draft.medias.filter(function (t) {
            return !0 === _this51._unavailableImages.get(t.id);
          });
          t.length && (this._draft.medias = this._draft.medias.filter(function (t) {
            return !0 !== _this51._unavailableImages.get(t.id);
          }), t.forEach(function (t) {
            return _this51._unavailableImages.delete(t.id);
          }), this.draftChanged(!0), this.toast("\u56FE\u7247\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9"), this.notifySubmission());
        }
      }, {
        key: "hasUnavailableDraftImages",
        value: function hasUnavailableDraftImages() {
          var _this52 = this;
          return this._draft.medias.some(function (t) {
            return _this52._unavailableImages.has(t.id);
          });
        }
      }, {
        key: "attachConfirmationPage",
        value: function attachConfirmationPage(t) {
          var _this53 = this;
          return this.stopConfirmation(), this._contactVisible = t, this._reply = void 0, this.notifySubmission(), !this._postFlight && this.pendingSubmission() && this.confirmPending(!0), function () {
            if (_this53._contactVisible !== t) return;
            _this53._contactVisible = void 0, _this53._postFlight || (_this53._preparing = void 0), _this53.stopConfirmation();
            var e = _this53.captureSubmitStamp();
            e && _this53.refreshExistingMine(e);
          };
        }
      }, {
        key: "stopConfirmation",
        value: function stopConfirmation() {
          var t;
          this._confirmGeneration++, this._confirming = !1, null === (t = this._queryCancel) || void 0 === t || t.cancel("sg-confirm-page-closed"), this.notifySubmission();
        }
      }, {
        key: "submissionCapabilities",
        value: function submissionCapabilities() {
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee13() {
            var _this54 = this;
            var t, e;
            return _regeneratorRuntime2().wrap(function _callee13$(_context13) {
              while (1) switch (_context13.prev = _context13.next) {
                case 0:
                  t = p.getSpokespersonRuntime().snapshot().context;
                  if (!(!t || !this.contextCurrent(t))) {
                    _context13.next = 3;
                    break;
                  }
                  throw new Error("\u6D3B\u52A8\u4F1A\u8BDD\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u8FDB\u5165");
                case 3:
                  if (!(this._capabilities && this._capContext && this.contextCurrent(this._capContext))) {
                    _context13.next = 5;
                    break;
                  }
                  return _context13.abrupt("return", this._capabilities);
                case 5:
                  if (!(this._capFlight && this._capContext && this.contextCurrent(this._capContext))) {
                    _context13.next = 7;
                    break;
                  }
                  return _context13.abrupt("return", this._capFlight);
                case 7:
                  return _context13.abrupt("return", (this._capContext = t, e = s.getSgCapabilities(t).then(function (e) {
                    if (!_this54.contextCurrent(t)) throw new Error("\u6D3B\u52A8\u4F1A\u8BDD\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u8FDB\u5165");
                    var i = e.ok ? a.parseSubmitCapabilities(e.data) : void 0;
                    if (!i || !i.submitIdempotency || !i.submitStatus) throw new Error("\u63D0\u4EA4\u786E\u8BA4\u80FD\u529B\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
                    return _this54._capabilities = i, i;
                  }).finally(function () {
                    _this54._capFlight === e && (_this54._capFlight = void 0);
                  }), this._capFlight = e, e));
                case 8:
                case "end":
                  return _context13.stop();
              }
            }, _callee13, this);
          }));
        }
      }, {
        key: "applySubmitReply",
        value: function applySubmitReply(t, e, i, o, s) {
          var n, r;
          if (!this.contextCurrent(t) || (null === (r = null === (n = this._saved) || void 0 === n ? void 0 : n.pending) || void 0 === r ? void 0 : r.requestId) !== e.requestId) return;
          var c = a.parseSubmitReply(i, e, o, s);
          if ("accepted" === c.state || "rejected" === c.state) return this._terminal = c, this.completeTerminal(e, c), c;
          if (a.record(i.data) && i.data.requestId === e.requestId) {
            if (a.finite(i.data.serverTimeMs) && i.data.serverTimeMs > 0) {
              if (this._clock && i.data.serverTimeMs < this._clock.server) return this._reply;
              this._clock = {
                server: i.data.serverTimeMs,
                local: Date.now()
              };
            } else this._clock || (this._clock = {
              server: Date.now(),
              local: Date.now()
            });
            a.updatePendingRetention(e, i.data);
          }
          e.lastState = "not_found" === c.state || "processing" === c.state ? c.state : "unknown";
          var d = a.cloneSavedState(this._saved);
          return d.pending = e, this._storageError || this.saveState(d) || (this._saved.pending = e), this._reply = c, this.notifySubmission(), c;
        }
      }, {
        key: "completeTerminal",
        value: function completeTerminal(t, e) {
          if (!this._saved) return;
          var i = this.captureSubmitStamp(),
            o = i || this.currentDisplayStamp(),
            s = !!i && this._book.editing && !this._background;
          if (this._storageError) return this.toast("\u63D0\u4EA4\u7ED3\u679C\u5DF2\u786E\u8BA4\uFF0C\u4F46\u672C\u5730\u8349\u7A3F\u65E0\u6CD5\u6062\u590D\uFF0C\u8BF7\u8054\u7CFB\u5BA2\u670D"), void this.notifySubmission();
          var n = a.settledSavedState(this._saved, t, e);
          this.saveState(n.state) ? (this._terminal = void 0, this._reply = void 0, "accepted" === e.state ? (this._settledGeneration = this._book.gen, s && n.cleared && u.reportSpokespersonSubmission(4), s && (this.toast(n.cleared ? f.TOAST_SUBMIT_OK : "\u4E0A\u6B21\u63D0\u4EA4\u6210\u529F\uFF0C\u5F53\u524D\u4FEE\u6539\u5C1A\u672A\u63D0\u4EA4\uFF0C\u8BF7\u6838\u5BF9\u8349\u7A3F"), d.default.instance.close(this.popConfig.contact), this.closeWork(), this.openMine({
            activityId: t.activityId,
            submissionSucceeded: !0
          }))) : s && this.toast((e.contentMismatch ? "\u4E0A\u6B21\u63D0\u4EA4\u7684\u7ED3\u679C\uFF1A" : "") + e.errMsg), this.notifySubmission(), o && this.refreshExistingMine(o)) : this.notifySubmission();
        }
      }, {
        key: "queryOnce",
        value: function queryOnce() {
          var _this55 = this;
          var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 15e3;
          if (this._queryFlight) return this._queryFlight;
          var e = p.getSpokespersonRuntime().snapshot().context,
            i = this.pendingSubmission();
          if (!e || !i || this._postFlight) return Promise.resolve(void 0);
          var n = new r.HttpCancelController(),
            a = Date.now() + t;
          var c;
          return this._queryCancel = n, c = this.submissionCapabilities().then(function (t) {
            return o(_this55, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee14() {
              var o, r;
              return _regeneratorRuntime2().wrap(function _callee14$(_context14) {
                while (1) switch (_context14.prev = _context14.next) {
                  case 0:
                    if (!(n.signal.aborted || !this.contextCurrent(e))) {
                      _context14.next = 2;
                      break;
                    }
                    return _context14.abrupt("return");
                  case 2:
                    o = a - Date.now();
                    if (!(o <= 0)) {
                      _context14.next = 5;
                      break;
                    }
                    return _context14.abrupt("return");
                  case 5:
                    _context14.next = 7;
                    return s.getSgSubmitStatus(e, i.requestId, {
                      signal: n.signal,
                      timeout: o,
                      totalTimeout: o
                    });
                  case 7:
                    r = _context14.sent;
                    return _context14.abrupt("return", this.applySubmitReply(e, i, r, t, !0));
                  case 9:
                  case "end":
                    return _context14.stop();
                }
              }, _callee14, this);
            }));
          }).catch(function (t) {
            return _this55.contextCurrent(e) && !n.signal.aborted && (_this55._reply = {
              state: "unknown",
              errMsg: t instanceof Error ? t.message : "\u67E5\u8BE2\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5"
            }, _this55.toast(_this55._reply.errMsg)), _this55._reply;
          }).finally(function () {
            _this55._queryFlight === c && (_this55._queryFlight = void 0, _this55._queryCancel = void 0);
          }), this._queryFlight = c, c;
        }
      }, {
        key: "confirmPending",
        value: function confirmPending() {
          var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
          var e, i;
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee15() {
            var _this56 = this;
            var o, s, n, _e16, _loop2, _ret2;
            return _regeneratorRuntime2().wrap(function _callee15$(_context16) {
              while (1) switch (_context16.prev = _context16.next) {
                case 0:
                  if (!(this.ensureSubmissionState(), this._terminal && (null === (e = this._saved) || void 0 === e ? void 0 : e.pending))) {
                    _context16.next = 2;
                    break;
                  }
                  return _context16.abrupt("return", void this.completeTerminal(this._saved.pending, this._terminal));
                case 2:
                  if (null === (i = this._saved) || void 0 === i ? void 0 : i.pending) {
                    _context16.next = 4;
                    break;
                  }
                  return _context16.abrupt("return", void (this._storageError && (this.ensureSubmissionState(!0), this.toast(this._storageError || "\u8349\u7A3F\u5DF2\u6062\u590D\uFF0C\u8BF7\u91CD\u65B0\u8FDB\u5165"))));
                case 4:
                  if (!(this._postFlight || this._preparing || this._confirming || this._background)) {
                    _context16.next = 6;
                    break;
                  }
                  return _context16.abrupt("return");
                case 6:
                  o = ++this._confirmGeneration;
                  this._confirming = !0, this.notifySubmission();
                  s = Date.now(), n = function n() {
                    var e;
                    return !(o !== _this56._confirmGeneration || _this56._background || t && !0 !== (null === (e = _this56._contactVisible) || void 0 === e ? void 0 : e.call(_this56)));
                  };
                  _context16.prev = 9;
                  _e16 = 500;
                  _loop2 = /*#__PURE__*/_regeneratorRuntime2().mark(function _loop2() {
                    var i, o, r;
                    return _regeneratorRuntime2().wrap(function _loop2$(_context15) {
                      while (1) switch (_context15.prev = _context15.next) {
                        case 0:
                          i = 12e4 - (Date.now() - s);
                          if (!(!n() || i <= 0)) {
                            _context15.next = 3;
                            break;
                          }
                          return _context15.abrupt("return", 0);
                        case 3:
                          _context15.next = 5;
                          return _this56.queryOnce(Math.min(15e3, i));
                        case 5:
                          o = _context15.sent;
                          if (!(!n() || !t || "processing" !== (null == o ? void 0 : o.state))) {
                            _context15.next = 9;
                            break;
                          }
                          n() && "unknown" === (null == o ? void 0 : o.state) && _this56.toast(o.errMsg || "\u67E5\u8BE2\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5");
                          return _context15.abrupt("return", 0);
                        case 9:
                          r = Math.max(_e16, o.retryAfterMs || 0);
                          if (!(r >= 12e4 - (Date.now() - s))) {
                            _context15.next = 12;
                            break;
                          }
                          return _context15.abrupt("return", 0);
                        case 12:
                          _context15.next = 14;
                          return new Promise(function (t) {
                            return setTimeout(t, r);
                          });
                        case 14:
                          _e16 = Math.min(2 * _e16, 8e3);
                        case 15:
                        case "end":
                          return _context15.stop();
                      }
                    }, _loop2);
                  });
                case 12:
                  return _context16.delegateYield(_loop2(), "t0", 13);
                case 13:
                  _ret2 = _context16.t0;
                  if (!(_ret2 === 0)) {
                    _context16.next = 16;
                    break;
                  }
                  return _context16.abrupt("break", 17);
                case 16:
                  if (n()) {
                    _context16.next = 12;
                    break;
                  }
                case 17:
                  _context16.prev = 17;
                  o === this._confirmGeneration && (this._confirming = !1, this.pruneExpiredImages(), this.notifySubmission());
                  return _context16.finish(17);
                case 20:
                case "end":
                  return _context16.stop();
              }
            }, _callee15, this, [[9,, 17, 20]]);
          }));
        }
      }, {
        key: "beginSubmissionPreparation",
        value: function beginSubmissionPreparation() {
          var t = this.captureSubmitStamp(),
            e = this.submissionView();
          return !t || e.busy || this._storageError || e.pending && "reissue" !== e.action ? null : this.flushDraft() ? (this._preparing = t, this.notifySubmission(), t) : null;
        }
      }, {
        key: "endSubmissionPreparation",
        value: function endSubmissionPreparation(t) {
          this._preparing === t && (this._preparing = void 0, this.notifySubmission());
        }
      }, {
        key: "sendPreparedSubmission",
        value: function sendPreparedSubmission(t, e, i) {
          var s, n, r;
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee16() {
            var o, c, _t27, d, l, h, u, f, v, g;
            return _regeneratorRuntime2().wrap(function _callee16$(_context17) {
              while (1) switch (_context17.prev = _context17.next) {
                case 0:
                  o = p.getSpokespersonRuntime().snapshot().context;
                  if (!(this._preparing !== t || !o || !m.sameDraftStamp(t, this.captureSubmitStamp()))) {
                    _context17.next = 3;
                    break;
                  }
                  return _context17.abrupt("return");
                case 3:
                  _context17.next = 5;
                  return this.submissionCapabilities();
                case 5:
                  c = _context17.sent;
                  if (!(!this.contextCurrent(o) || this._preparing !== t)) {
                    _context17.next = 8;
                    break;
                  }
                  return _context17.abrupt("return");
                case 8:
                  if (!i) {
                    _context17.next = 16;
                    break;
                  }
                  _context17.next = 11;
                  return this.queryOnce();
                case 11:
                  _t27 = _context17.sent;
                  if (!("not_found" !== (null == _t27 ? void 0 : _t27.state) || !(null === (s = this._saved) || void 0 === s ? void 0 : s.pending) || !a.pendingCanRetry(this._saved.pending, _t27, this.now()) || !c.submitReissue)) {
                    _context17.next = 14;
                    break;
                  }
                  return _context17.abrupt("return");
                case 14:
                  _context17.next = 18;
                  break;
                case 16:
                  if (!(null === (n = this._saved) || void 0 === n ? void 0 : n.pending)) {
                    _context17.next = 18;
                    break;
                  }
                  return _context17.abrupt("return");
                case 18:
                  if (!(!this.contextCurrent(o) || this._preparing !== t || !m.sameDraftStamp(t, this.captureSubmitStamp()))) {
                    _context17.next = 20;
                    break;
                  }
                  return _context17.abrupt("return");
                case 20:
                  d = null === (r = this._saved) || void 0 === r ? void 0 : r.pending, l = JSON.stringify([this._draft.nickname, this._draft.avatar, this._draft.agreementVersion, this._draft.adultConfirmed]);
                  Object.assign(this._draft, e, {
                    adultConfirmed: !0
                  }), l !== JSON.stringify([e.nickname, e.avatar, e.agreementVersion, !0]) && (this._draft.contentVersion = (this._draft.contentVersion || 1) + 1);
                  h = this.savedDraft();
                  if (!(!h || !this._saved)) {
                    _context17.next = 25;
                    break;
                  }
                  return _context17.abrupt("return");
                case 25:
                  u = (null == d ? void 0 : d.requestId) || a.createSubmitRequestId(), f = Object.assign(Object.assign(Object.assign(Object.assign({
                    requestId: u,
                    activityId: h.activityId,
                    desc: h.desc.trim(),
                    images: h.images.map(function (t) {
                      return t.url;
                    }),
                    contactName: h.contactName.trim(),
                    adultConfirmed: !0,
                    agreementVersion: e.agreementVersion
                  }, h.workId ? {
                    workId: h.workId
                  } : {}), e.nickname ? {
                    nickname: e.nickname
                  } : {}), e.avatar ? {
                    avatar: e.avatar
                  } : {}), c.submitContentVersion ? {
                    contentVersion: String(h.contentVersion)
                  } : {}), v = {
                    requestId: u,
                    activityId: h.activityId,
                    draftType: h.type,
                    workId: h.workId,
                    contentVersion: String(h.contentVersion),
                    body: f,
                    firstSubmittedAt: d ? d.firstSubmittedAt : Date.now(),
                    retentionUntilMs: (null == d ? void 0 : d.retentionUntilMs) || 0,
                    retentionDays: (null == d ? void 0 : d.retentionDays) || c.submitTerminalRetentionDays,
                    lastState: "unknown",
                    reissued: !!d
                  }, g = a.cloneSavedState(this._saved);
                  this.storeDraft(g, h);
                  g.pending = v;
                  _context17.t0 = this.saveState(g);
                  if (!_context17.t0) {
                    _context17.next = 32;
                    break;
                  }
                  _context17.next = 32;
                  return this.postPending(o, v, c, d ? "reissue" : "new");
                case 32:
                case "end":
                  return _context17.stop();
              }
            }, _callee16, this);
          }));
        }
      }, {
        key: "retryPending",
        value: function retryPending() {
          var t;
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee17() {
            var e, i, o, s, _t28;
            return _regeneratorRuntime2().wrap(function _callee17$(_context18) {
              while (1) switch (_context18.prev = _context18.next) {
                case 0:
                  if (!("retry" !== this.submissionView().action || !(null === (t = this._saved) || void 0 === t ? void 0 : t.pending))) {
                    _context18.next = 2;
                    break;
                  }
                  return _context18.abrupt("return");
                case 2:
                  e = p.getSpokespersonRuntime().snapshot().context, i = a.cloneSavedState(this._saved).pending;
                  if (e) {
                    _context18.next = 5;
                    break;
                  }
                  return _context18.abrupt("return");
                case 5:
                  o = this.captureSubmitStamp();
                  if (!(!o || this._preparing)) {
                    _context18.next = 8;
                    break;
                  }
                  return _context18.abrupt("return");
                case 8:
                  s = this.submissionView().tip;
                  this._preparing = o, this.notifySubmission();
                  _context18.prev = 10;
                  _context18.next = 13;
                  return this.submissionCapabilities();
                case 13:
                  _t28 = _context18.sent;
                  if (!(!this.contextCurrent(e) || this._preparing !== o || this._postFlight || this._confirming || !a.pendingCanRetry(i, this._reply, this.now()))) {
                    _context18.next = 16;
                    break;
                  }
                  return _context18.abrupt("return");
                case 16:
                  if (this.saveState(a.cloneSavedState(this._saved))) {
                    _context18.next = 18;
                    break;
                  }
                  return _context18.abrupt("return");
                case 18:
                  this.toast(s);
                  _context18.next = 21;
                  return this.postPending(e, i, _t28, "retry");
                case 21:
                  _context18.prev = 21;
                  this.endSubmissionPreparation(o);
                  return _context18.finish(21);
                case 24:
                case "end":
                  return _context18.stop();
              }
            }, _callee17, this, [[10,, 21, 24]]);
          }));
        }
      }, {
        key: "postPending",
        value: function postPending(t, e, i, n) {
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee19() {
            var _this57 = this;
            var r;
            return _regeneratorRuntime2().wrap(function _callee19$(_context20) {
              while (1) switch (_context20.prev = _context20.next) {
                case 0:
                  if (!(this._postFlight || !e.body)) {
                    _context20.next = 2;
                    break;
                  }
                  return _context20.abrupt("return");
                case 2:
                  r = Promise.resolve().then(function () {
                    return o(_this57, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee18() {
                      var o, r, c, _t29;
                      return _regeneratorRuntime2().wrap(function _callee18$(_context19) {
                        while (1) switch (_context19.prev = _context19.next) {
                          case 0:
                            _context19.next = 2;
                            return s.submitSgWork(e.body, t);
                          case 2:
                            c = _context19.sent;
                            if (this.contextCurrent(t)) if (!c.ok && c.notDispatched && "new" === n && (null === (r = null === (o = this._saved) || void 0 === o ? void 0 : o.pending) || void 0 === r ? void 0 : r.requestId) === e.requestId) {
                              _t29 = a.cloneSavedState(this._saved);
                              delete _t29.pending, this.saveState(_t29), this.toast(c.errMsg);
                            } else this.applySubmitReply(t, e, c, i, !1);
                          case 4:
                          case "end":
                            return _context19.stop();
                        }
                      }, _callee18, this);
                    }));
                  }).catch(function (e) {
                    _this57.contextCurrent(t) && (_this57._reply = {
                      state: "unknown",
                      errMsg: e instanceof Error ? e.message : "\u63D0\u4EA4\u7ED3\u679C\u6682\u672A\u786E\u8BA4"
                    });
                  }).finally(function () {
                    var t, e;
                    _this57._postFlight === r && (_this57._postFlight = void 0, _this57._preparing = void 0, _this57.pruneExpiredImages(), _this57.notifySubmission(), (null === (t = _this57._saved) || void 0 === t ? void 0 : t.pending) && !_this57._background && (null === (e = _this57._contactVisible) || void 0 === e ? void 0 : e.call(_this57)) && _this57.confirmPending(!0));
                  });
                  this._postFlight = r;
                  this._reply = void 0;
                  this.notifySubmission();
                  _context20.next = 8;
                  return r;
                case 8:
                case "end":
                  return _context20.stop();
              }
            }, _callee19, this);
          }));
        }
      }, {
        key: "setPhotoUploadClient",
        value: function setPhotoUploadClient(t) {
          this.photoUploadClient = t;
        }
      }, {
        key: "uploadCroppedPhoto",
        value: function uploadCroppedPhoto(t, e) {
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee20() {
            var i, _i20, o;
            return _regeneratorRuntime2().wrap(function _callee20$(_context21) {
              while (1) switch (_context21.prev = _context21.next) {
                case 0:
                  i = this.photoUploadClient;
                  if (i) {
                    _context21.next = 6;
                    break;
                  }
                  _i20 = s.uploadSgPhoto(t, e);
                  if (!_i20) {
                    _context21.next = 5;
                    break;
                  }
                  return _context21.abrupt("return", _i20);
                case 5:
                  throw new Error("\u4EE3\u8A00\u4EBA\u767B\u5F55\u72B6\u6001\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
                case 6:
                  _context21.next = 8;
                  return i.uploadPhoto(t, {
                    signal: e
                  });
                case 8:
                  o = _context21.sent;
                  if (!(i !== this.photoUploadClient || e.aborted)) {
                    _context21.next = 11;
                    break;
                  }
                  throw new Error("\u7167\u7247\u4E0A\u4F20\u5DF2\u53D6\u6D88");
                case 11:
                  return _context21.abrupt("return", o);
                case 12:
                case "end":
                  return _context21.stop();
              }
            }, _callee20, this);
          }));
        }
      }, {
        key: "getDraft",
        value: function getDraft() {
          var t = this._draft;
          return {
            activityId: t.activityId,
            intro: t.intro,
            medias: t.medias.map(function (t) {
              return Object.assign({}, t);
            }),
            name: t.name,
            phone: t.phone,
            status: t.status,
            contestantNo: t.contestantNo,
            workId: t.workId,
            codeSentPhone: t.codeSentPhone,
            codeSentAt: t.codeSentAt,
            verifyToken: t.verifyToken,
            verifiedPhone: t.verifiedPhone,
            contentVersion: t.contentVersion,
            nickname: t.nickname,
            avatar: t.avatar,
            agreementVersion: t.agreementVersion,
            adultConfirmed: t.adultConfirmed
          };
        }
      }, {
        key: "resetDraft",
        value: function resetDraft() {
          this.clearForm(), this._book.gen += 1, this._book.account = null, this._book.activityId = void 0, this._book.editing = !1;
        }
      }, {
        key: "beginWork",
        value: function beginWork(t) {
          var e, i, o, s;
          this.flushDraft(), this.watchRuntime();
          var n = p.getSpokespersonRuntime().snapshot().context,
            r = this.accountFromContext(n),
            c = h.getSpokespersonLobbyState(),
            d = (null == n ? void 0 : n.activityId) || (null === (e = null == c ? void 0 : c.activity) || void 0 === e ? void 0 : e.id);
          m.beginDraft(this._book, r, d), this.clearForm(), this._draft.activityId = d, this._draft.contentVersion = 1, this._settledGeneration = void 0, this.ensureSubmissionState();
          var l = null == c ? void 0 : c.myStatus,
            u = null == l ? void 0 : l.contactName;
          if (u && !u.includes("*") && (this._draft.name = u), (null == l ? void 0 : l.phoneVerified) && l.phone && f.isPhoneValid(l.phone) && (this._draft.phone = l.phone, this._draft.verifiedPhone = l.phone), "edit" === t.mode) {
            var _e17 = t.work;
            this._draft.workId = _e17.id, this._draft.intro = _e17.desc || "", this._draft.medias = f.keepValidMedias(_e17.images.map(function (t, i) {
              return {
                id: "work-".concat(_e17.id, "-").concat(i),
                url: null == t ? void 0 : t.url,
                thumbUrl: null == t ? void 0 : t.thumbUrl,
                width: null == t ? void 0 : t.width,
                height: null == t ? void 0 : t.height
              };
            }));
          }
          var _v2 = null === (i = this._saved) || void 0 === i ? void 0 : i.pending;
          if ("confirm" === t.mode && t.requestId !== (null == _v2 ? void 0 : _v2.requestId)) return this._storageError = "\u63D0\u4EA4\u8BB0\u5F55\u4E0D\u5339\u914D\uFF0C\u8BF7\u8FD4\u56DE\u6D3B\u52A8\u91CD\u65B0\u8FDB\u5165", void this.toast(this._storageError);
          var g = _v2 ? a.draftSlot(this._saved, _v2) : "edit" === t.mode ? null === (o = this._saved) || void 0 === o ? void 0 : o.editDrafts[t.work.id] : null === (s = this._saved) || void 0 === s ? void 0 : s.firstDraft;
          g ? this.restoreDraft(g) : (null == _v2 ? void 0 : _v2.body) && this.restoreDraft({
            type: _v2.draftType,
            workId: _v2.workId,
            activityId: _v2.activityId,
            desc: _v2.body.desc,
            contactName: _v2.body.contactName,
            nickname: _v2.body.nickname,
            avatar: _v2.body.avatar,
            adultConfirmed: !0,
            agreementVersion: _v2.body.agreementVersion,
            contentVersion: Number(_v2.contentVersion) || 1,
            images: _v2.body.images.map(function (t, e) {
              return {
                id: "pending-".concat(_v2.requestId, "-").concat(e),
                url: t,
                thumbUrl: t
              };
            }),
            updatedAt: Date.now()
          });
        }
      }, {
        key: "setIntro",
        value: function setIntro(t) {
          this.isDraftSubmitLocked() || this._draft.intro === (t || "") || (this._draft.intro = t || "", this.draftChanged());
        }
      }, {
        key: "setMedias",
        value: function setMedias(t) {
          this.isDraftSubmitLocked() || (this._draft.medias = f.keepValidMedias(t).map(function (t) {
            return Object.assign({}, t);
          }), this.draftChanged(!0));
        }
      }, {
        key: "addUploadedMedia",
        value: function addUploadedMedia(t, e) {
          if (this.isDraftSubmitLocked()) throw new Error("\u63D0\u4EA4\u7ED3\u679C\u5F85\u786E\u8BA4\uFF0C\u8BF7\u5148\u786E\u8BA4\u7ED3\u679C");
          if (t = null == t ? void 0 : t.trim(), e = null == e ? void 0 : e.trim(), !t || !e) throw new Error("\u4E0A\u4F20\u672A\u8FD4\u56DE\u5B8C\u6574\u7684\u7167\u7247\u5730\u5740\uFF0C\u8BF7\u91CD\u8BD5");
          if (this._draft.medias.some(function (e) {
            var i;
            return (null === (i = e.url) || void 0 === i ? void 0 : i.trim()) === t;
          })) throw new Error("\u8FD9\u5F20\u7167\u7247\u5DF2\u6DFB\u52A0");
          if (f.countValidMedia(this._draft.medias) >= f.MAX_MEDIA) throw new Error(f.TOAST_MEDIA_MAX);
          this._mediaSeq += 1;
          var i = {
            id: "media-".concat(this._mediaSeq, "-").concat(Date.now()),
            url: t,
            thumbUrl: e,
            spriteFrame: null,
            isVideo: !1
          };
          this._draft.medias.push(i), this.draftChanged(!0);
        }
      }, {
        key: "addMedia",
        value: function addMedia(t) {
          var e;
          if (this.isDraftSubmitLocked()) return null;
          if (this._draft.medias.length >= f.MAX_MEDIA) return null;
          this._mediaSeq += 1;
          var i = {
            id: (null == t ? void 0 : t.id) || "media-".concat(this._mediaSeq, "-").concat(Date.now()),
            spriteFrame: null !== (e = null == t ? void 0 : t.spriteFrame) && void 0 !== e ? e : null,
            isVideo: !!(null == t ? void 0 : t.isVideo)
          };
          return this._draft.medias.push(i), i;
        }
      }, {
        key: "removeMedia",
        value: function removeMedia(t) {
          if (this.isDraftSubmitLocked()) return;
          var e = this._draft.medias.findIndex(function (e) {
            return e.id === t;
          });
          e >= 0 && (this._draft.medias.splice(e, 1), this.draftChanged(!0));
        }
      }, {
        key: "setContact",
        value: function setContact(t, e) {
          if (this.isDraftSubmitLocked() || this._settledGeneration === this._book.gen) return;
          var i = this._draft.name !== (t || "");
          this._draft.name = t || "";
          var o = e || "",
            s = this._draft.phone,
            n = this._draft.verifiedPhone;
          this._draft.phone = o, o !== s && (this._draft.codeSentPhone = void 0, this._draft.codeSentAt = void 0), null != n && o !== n && (this._draft.verifyToken = void 0, this._draft.verifiedPhone = void 0), i && this.draftChanged();
        }
      }, {
        key: "markCodeSent",
        value: function markCodeSent(t, e, i) {
          var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : Date.now();
          var s = i || null;
          s && m.rememberCooldown(this._book, s, t, e, o), s && m.sameDraftAccount(s, this._book.account) && this._draft.phone === t && (this._draft.codeSentPhone = t, this._draft.codeSentAt = o, this._codeCooldownSec = e);
        }
      }, {
        key: "markPhoneVerified",
        value: function markPhoneVerified(t, e) {
          this._draft.verifiedPhone = t, this._draft.verifyToken = e;
        }
      }, {
        key: "clearPhoneVerify",
        value: function clearPhoneVerify() {
          this._draft.verifyToken = void 0, this._draft.verifiedPhone = void 0, this._draft.codeSentPhone = void 0, this._draft.codeSentAt = void 0;
        }
      }, {
        key: "getCodeCountdownRemainSec",
        value: function getCodeCountdownRemainSec(t) {
          var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : Date.now();
          var i = this.accountFromContext(p.getSpokespersonRuntime().snapshot().context);
          return m.cooldownLeft(this._book, i, t, e);
        }
      }, {
        key: "draftGeneration",
        value: function draftGeneration() {
          return this._book.gen;
        }
      }, {
        key: "draftAccount",
        value: function draftAccount() {
          this.watchRuntime();
          var t = this.accountFromContext(p.getSpokespersonRuntime().snapshot().context);
          return m.sameDraftAccount(this._book.account, t) ? this._book.account : null;
        }
      }, {
        key: "captureSubmitStamp",
        value: function captureSubmitStamp() {
          var t;
          if (this.watchRuntime(), !this._book.editing || !this._book.account || !this._book.activityId) return null;
          var e = this.accountFromContext(p.getSpokespersonRuntime().snapshot().context);
          return m.sameDraftAccount(this._book.account, e) ? (null === (t = p.getSpokespersonRuntime().snapshot().context) || void 0 === t ? void 0 : t.activityId) !== this._book.activityId ? null : {
            account: this._book.account,
            activityId: this._book.activityId,
            draftGen: this._book.gen
          } : null;
        }
      }, {
        key: "isDraftSubmitLocked",
        value: function isDraftSubmitLocked() {
          return this.submissionView().readOnly;
        }
      }, {
        key: "submitAccountCurrent",
        value: function submitAccountCurrent(t) {
          var e;
          var i = p.getSpokespersonRuntime().snapshot();
          return i.available && (null === (e = i.context) || void 0 === e ? void 0 : e.activityId) === t.activityId && m.sameDraftAccount(t.account, this.accountFromContext(i.context));
        }
      }, {
        key: "refreshExistingMine",
        value: function refreshExistingMine(t) {
          if (!this.submitAccountCurrent(t)) return;
          var e = this._mineNode;
          if (!e || !cc.isValid(e, !0) || !e.parent) return void (this._mineNode = void 0);
          var i = e.getComponentInChildren("dialog-spokesperson-mine");
          i && cc.isValid(i, !0) && i.refreshAfterSubmit(t);
        }
      }, {
        key: "syncWorkSubmissionState",
        value: function syncWorkSubmissionState() {
          var t = this._workNode;
          if (!t || !cc.isValid(t, !0) || !t.parent) return void (this._workNode = void 0);
          var e = t.getComponentInChildren("dialog-spokesperson-work");
          e && cc.isValid(e, !0) && e.syncSubmissionState();
        }
      }, {
        key: "setWorkId",
        value: function setWorkId(t) {
          this._draft.workId = t;
        }
      }, {
        key: "clearWorkId",
        value: function clearWorkId() {
          this._draft.workId = void 0;
        }
      }, {
        key: "markReviewing",
        value: function markReviewing() {
          this._draft.status = f.SpokespersonStatus.Reviewing;
        }
      }, {
        key: "isPhoneVerifiedForCurrent",
        value: function isPhoneVerifiedForCurrent() {
          var t = this._draft;
          return !(!t.phone || t.verifiedPhone !== t.phone || !f.isPhoneValid(t.phone));
        }
      }, {
        key: "markSubmitting",
        value: function markSubmitting() {
          this._draft.status = f.SpokespersonStatus.Submitting;
        }
      }, {
        key: "submitFake",
        value: function submitFake() {
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee21() {
            var t;
            return _regeneratorRuntime2().wrap(function _callee21$(_context22) {
              while (1) switch (_context22.prev = _context22.next) {
                case 0:
                  if (!(this._draft.status === f.SpokespersonStatus.Reviewing)) {
                    _context22.next = 2;
                    break;
                  }
                  return _context22.abrupt("return", (cc.game.emit(c.EMITKEY.SHOWMAINTIPS, f.TOAST_ALREADY_SUBMITTED), !1));
                case 2:
                  if (this.isPhoneVerifiedForCurrent()) {
                    _context22.next = 4;
                    break;
                  }
                  return _context22.abrupt("return", (this._draft.status = f.SpokespersonStatus.Draft, !1));
                case 4:
                  t = this._draft;
                  this.markSubmitting();
                  _context22.prev = 6;
                  _context22.next = 9;
                  return new Promise(function (t) {
                    return setTimeout(t, 300);
                  });
                case 9:
                  return _context22.abrupt("return", this._draft === t && (this._draft.status = f.SpokespersonStatus.Reviewing, this._draft.contestantNo || (this._draft.contestantNo = "YY".concat(Date.now().toString().slice(-6))), !0));
                case 12:
                  _context22.prev = 12;
                  _context22.t0 = _context22["catch"](6);
                  return _context22.abrupt("return", (t.status = f.SpokespersonStatus.Draft, !1));
                case 15:
                case "end":
                  return _context22.stop();
              }
            }, _callee21, this, [[6, 12]]);
          }));
        }
      }, {
        key: "openIntro",
        value: function openIntro(t) {
          d.default.instance.open(this.popConfig.intro, {
            showPopData: t
          });
        }
      }, {
        key: "openAccessRule",
        value: function openAccessRule(t) {
          d.default.instance.open(this.popConfig.accessRule, {
            showPopData: t
          });
        }
      }, {
        key: "openActivityRule",
        value: function openActivityRule() {
          d.default.instance.open(this.popConfig.activityRule, {
            retryLoadPopName: "\u6D3B\u52A8\u89C4\u5219"
          });
        }
      }, {
        key: "proceedFromAccessRule",
        value: function proceedFromAccessRule() {
          var t = h.getSpokespersonLobbyState();
          (null == t ? void 0 : t.myStatus) && h.canStartSpokespersonWork(t.activity, t.myStatus) ? (d.default.instance.close(this.popConfig.accessRule), d.default.instance.close(this.popConfig.intro), this.openWork()) : cc.game.emit(c.EMITKEY.SHOWMAINTIPS, "\u5F53\u524D\u65E0\u6CD5\u6295\u7A3F\uFF0C\u8BF7\u8FD4\u56DE\u5927\u5385\u91CD\u8BD5");
        }
      }, {
        key: "openWork",
        value: function openWork() {
          var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {
            mode: "new"
          };
          this._workNode = d.default.instance.open(this.popConfig.work, {
            showPopData: t
          });
        }
      }, {
        key: "openEditWork",
        value: function openEditWork(t) {
          this.openWork({
            mode: "edit",
            work: t
          });
        }
      }, {
        key: "endEditFlow",
        value: function endEditFlow() {
          this.flushDraft(), this._postFlight || (this._preparing = void 0), m.endDraft(this._book) && this.clearForm();
        }
      }, {
        key: "closeWork",
        value: function closeWork() {
          this.endEditFlow(), d.default.instance.close(this.popConfig.work), this._workNode = void 0;
        }
      }, {
        key: "openContact",
        value: function openContact(t) {
          d.default.instance.open(this.popConfig.contact, {
            showPopData: t
          });
        }
      }, {
        key: "openMine",
        value: function openMine(t) {
          this._mineNode = d.default.instance.open(this.popConfig.mine, {
            showPopData: t
          });
        }
      }, {
        key: "rememberMineContainer",
        value: function rememberMineContainer(t) {
          t && cc.isValid(t, !0) && t.parent && (this._mineNode = t);
        }
      }, {
        key: "openDetail",
        value: function openDetail(t) {
          d.default.instance.open(this.popConfig.detail, {
            showPopData: t || {}
          });
        }
      }, {
        key: "closeDetail",
        value: function closeDetail() {
          d.default.instance.close(this.popConfig.detail);
        }
      }, {
        key: "openComment",
        value: function openComment(t) {
          d.default.instance.open(this.popConfig.comment, {
            showPopData: t || {}
          }).setSiblingIndex(-1);
        }
      }, {
        key: "closeComment",
        value: function closeComment() {
          d.default.instance.close(this.popConfig.comment);
        }
      }, {
        key: "openLike",
        value: function openLike(t) {
          d.default.instance.open(this.popConfig.like, {
            showPopData: t || {}
          });
        }
      }, {
        key: "closeLike",
        value: function closeLike() {
          d.default.instance.close(this.popConfig.like);
        }
      }, {
        key: "debugOpenStack",
        value: function debugOpenStack() {}
      }, {
        key: "debugCloseTop",
        value: function debugCloseTop() {}
      }, {
        key: "debugCloseStack",
        value: function debugCloseStack() {}
      }, {
        key: "clearForm",
        value: function clearForm() {
          var t;
          null === (t = this._imageCheck) || void 0 === t || t.cancel("sg-draft-closed"), this._imageCheck = void 0, this._imageCheckFlight = void 0, this._unavailableImages.clear(), this._saveTimer && (clearTimeout(this._saveTimer), this._saveTimer = void 0), this._mediaSeq = 0, this._codeCooldownSec = f.CODE_COUNTDOWN_SEC, this._draft = f.createEmptyDraft();
        }
      }, {
        key: "accountFromContext",
        value: function accountFromContext(t) {
          return t && t.host && t.uid ? {
            source: t.source,
            host: t.host,
            uid: t.uid,
            principalEpoch: t.principalEpoch
          } : null;
        }
      }, {
        key: "watchRuntime",
        value: function watchRuntime() {
          var t = p.getSpokespersonRuntime();
          this._watchedRuntime === t && this._runtimeOff || (this._runtimeOff && this._runtimeOff(), this._watchedRuntime = t, this._runtimeOff = t.subscribeContext(this.onContext), cc.game.off(cc.game.EVENT_HIDE, this.onBackground, this), cc.game.off(cc.game.EVENT_SHOW, this.onForeground, this), cc.game.on(cc.game.EVENT_HIDE, this.onBackground, this), cc.game.on(cc.game.EVENT_SHOW, this.onForeground, this));
        }
      }, {
        key: "currentDisplayStamp",
        value: function currentDisplayStamp() {
          var t = p.getSpokespersonRuntime().snapshot().context,
            e = this.accountFromContext(t);
          return e && (null == t ? void 0 : t.activityId) ? {
            account: e,
            activityId: t.activityId,
            draftGen: this._book.gen
          } : null;
        }
      }], [{
        key: "instance",
        get: function get() {
          return this._instance || (this._instance = new v()), this._instance;
        }
      }]);
    }();
    i.default = v, v._instance = null, cc._RF.pop();
  }, {
    "../../script-bundle/common/dataTs": void 0,
    "../../script-bundle/common/enumConfig": void 0,
    "../../script-bundle/manager/pop-manager-new": void 0,
    "../../script-bundle/network/core/cancel": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonBundle": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonLobbyPage": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonReport": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonRuntime": void 0,
    "./spokesperson-sg-client": "spokesperson-sg-client",
    "./spokesperson-submit-rules": "spokesperson-submit-rules",
    "./spokesperson-submit-state": "spokesperson-submit-state",
    "./spokesperson-types": "spokesperson-types"
  }],
  "spokesperson-photo-platform": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "2e4f7XIe31I95LByYEwAdH1", "spokesperson-photo-platform");
    var o = this && this.__awaiter || function (t, e, i, o) {
      return new (i || (i = Promise))(function (s, n) {
        function r(t) {
          try {
            c(o.next(t));
          } catch (e) {
            n(e);
          }
        }
        function a(t) {
          try {
            c(o.throw(t));
          } catch (e) {
            n(e);
          }
        }
        function c(t) {
          var e;
          t.done ? s(t.value) : (e = t.value, e instanceof i ? e : new i(function (t) {
            t(e);
          })).then(r, a);
        }
        c((o = o.apply(t, e || [])).next());
      });
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.uploadPhotoFile = i.removePreviewPhoto = i.storePreviewPhoto = i.pickPhotos = i.invokePhotoApi = i.miniGamePhotoHost = i.isPhotoPreview = i.PHOTO_UNAVAILABLE = void 0;
    var s = t("../../script/sdk/platform-utils");
    function n() {
      switch (s.default.getPlatform()) {
        case s.Platform.wx:
          return "undefined" != typeof wx ? wx : null;
        case s.Platform.tt:
          return "undefined" != typeof tt ? tt : null;
        default:
          return null;
      }
    }
    function r(t, e, i) {
      return new Promise(function (o, s) {
        return t[e](Object.assign(Object.assign({}, i), {
          success: o,
          fail: function fail(t) {
            return s(new Error((null == t ? void 0 : t.errMsg) || e + "\u5931\u8D25"));
          }
        }));
      });
    }
    i.PHOTO_UNAVAILABLE = "\u5F53\u524D\u5E73\u53F0\u6216\u5BA2\u6237\u7AEF\u7248\u672C\u6682\u4E0D\u652F\u6301\u7167\u7247\u6295\u7A3F", i.isPhotoPreview = function () {
      return !1;
    }, i.miniGamePhotoHost = n, i.invokePhotoApi = r, i.pickPhotos = function (t) {
      return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee22() {
        var e, o, a, c;
        return _regeneratorRuntime2().wrap(function _callee22$(_context23) {
          while (1) switch (_context23.prev = _context23.next) {
            case 0:
              if (!(t <= 0)) {
                _context23.next = 2;
                break;
              }
              return _context23.abrupt("return", []);
            case 2:
              e = n();
              if (!("function" != typeof (null == e ? void 0 : e.chooseImage))) {
                _context23.next = 5;
                break;
              }
              throw new Error(i.PHOTO_UNAVAILABLE);
            case 5:
              o = {
                count: t,
                sourceType: ["album"]
              };
              a = s.default.getPlatform() === s.Platform.wx ? Object.assign(Object.assign({}, o), {
                sizeType: ["compressed"]
              }) : o;
              _context23.next = 9;
              return r(e, "chooseImage", a);
            case 9:
              c = _context23.sent;
              return _context23.abrupt("return", (c.tempFilePaths || (c.tempFiles || []).map(function (t) {
                return t.path;
              })).filter(function (t) {
                return "string" == typeof t && t.length > 0;
              }).slice(0, t));
            case 11:
            case "end":
              return _context23.stop();
          }
        }, _callee22);
      }));
    };
    var a = new Map();
    i.storePreviewPhoto = function (t) {
      var e = URL.createObjectURL(t);
      return a.set(e, t), e;
    }, i.removePreviewPhoto = function (t) {
      return !!a.delete(t) && (URL.revokeObjectURL(t), !0);
    }, i.uploadPhotoFile = function (t) {
      var e = t.url,
        i = t.filePath,
        o = t.token,
        s = t.timeout,
        r = t.signal,
        a = n();
      return "function" != typeof (null == a ? void 0 : a.uploadFile) ? Promise.reject(new Error("\u5F53\u524D\u5E73\u53F0\u4E0D\u652F\u6301\u4E0A\u4F20\u7167\u7247")) : new Promise(function (t, n) {
        var c,
          d,
          l = !1,
          h = !1;
        var u = function u(t) {
            l || (l = !0, clearTimeout(m), null == d || d(), t());
          },
          p = function p(t) {
            return u(function () {
              h = !0, n(new Error(t)), null == c || c();
            });
          },
          m = Number.isFinite(s) ? setTimeout(function () {
            return p("\u7167\u7247\u4E0A\u4F20\u8D85\u65F6");
          }, s) : void 0;
        if (null != r && r.aborted) p("\u7167\u7247\u4E0A\u4F20\u5DF2\u53D6\u6D88");else if (d = null == r ? void 0 : r.subscribe(function () {
          return p("\u7167\u7247\u4E0A\u4F20\u5DF2\u53D6\u6D88");
        }), l) null == d || d();else try {
          {
            var _s7 = a.uploadFile({
              url: e,
              filePath: i,
              name: "file",
              header: {
                "admin-token": o
              },
              success: function success(e) {
                return u(function () {
                  return t(e);
                });
              },
              fail: function fail() {
                return u(function () {
                  return n(new Error("\u7167\u7247\u4E0A\u4F20\u5931\u8D25"));
                });
              }
            });
            c = function c() {
              var t;
              return null === (t = null == _s7 ? void 0 : _s7.abort) || void 0 === t ? void 0 : t.call(_s7);
            }, h && c();
          }
        } catch (f) {
          u(function () {
            return n(f);
          });
        }
      });
    }, cc._RF.pop();
  }, {
    "../../script/sdk/platform-utils": void 0
  }],
  "spokesperson-photo": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "71bf8ZvEeRCrIiMcyd9lSjP", "spokesperson-photo");
    var o = this && this.__awaiter || function (t, e, i, o) {
      return new (i || (i = Promise))(function (s, n) {
        function r(t) {
          try {
            c(o.next(t));
          } catch (e) {
            n(e);
          }
        }
        function a(t) {
          try {
            c(o.throw(t));
          } catch (e) {
            n(e);
          }
        }
        function c(t) {
          var e;
          t.done ? s(t.value) : (e = t.value, e instanceof i ? e : new i(function (t) {
            t(e);
          })).then(r, a);
        }
        c((o = o.apply(t, e || [])).next());
      });
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.createPhotoSession = i.releaseCroppedPhoto = i.releaseFrame = i.texture = i.preparePhoto = i.photoHeader = i.loadPhotoPackage = i.supportsPhotos = i.PHOTO_LIMITS = i.pickPhotos = i.PHOTO_UNAVAILABLE = void 0;
    var s = t("../../script/sdk/platform-utils"),
      n = t("./spokesperson-photo-platform");
    var r = t("./spokesperson-photo-platform");
    Object.defineProperty(i, "PHOTO_UNAVAILABLE", {
      enumerable: !0,
      get: function get() {
        return r.PHOTO_UNAVAILABLE;
      }
    }), Object.defineProperty(i, "pickPhotos", {
      enumerable: !0,
      get: function get() {
        return r.pickPhotos;
      }
    }), i.PHOTO_LIMITS = {
      ratio: 3,
      pixels: 2e6,
      edge: 2048,
      bytes: 8388608,
      header: 262144
    };
    function a() {
      return s.default.getPlatform() === s.Platform.wx && s.default.getOperatingSystem() === s.OperatingSystem.IOS;
    }
    function c() {
      var t = n.miniGamePhotoHost();
      if (!t) throw Error(n.PHOTO_UNAVAILABLE);
      return t;
    }
    i.supportsPhotos = function () {
      if (n.isPhotoPreview()) return "function" == typeof createImageBitmap;
      var t = n.miniGamePhotoHost();
      if (!t || !t.env || !t.env.USER_DATA_PATH || ["chooseImage", "getFileSystemManager", "loadSubpackage"].some(function (e) {
        return "function" != typeof t[e];
      })) return !1;
      if (a()) {
        if ("function" != typeof t.createWorker) return !1;
      } else {
        var _t30 = s.default.getPlatform() === s.Platform.wx ? "undefined" == typeof WXWebAssembly ? void 0 : WXWebAssembly : "undefined" == typeof TTWebAssembly ? void 0 : TTWebAssembly;
        if ("function" != typeof (null == _t30 ? void 0 : _t30.instantiate)) return !1;
      }
      try {
        var _i21 = t.getFileSystemManager();
        return !!_i21 && ["stat", "readFile", "writeFile", "unlink"].every(function (t) {
          return "function" == typeof _i21[t];
        });
      } catch (e) {
        return !1;
      }
    };
    var d = null;
    function l(t) {
      var e = new DataView(t);
      if (e.byteLength < 4 || 65496 !== e.getUint16(0)) throw Error("\u8BF7\u9009\u62E9 JPEG \u7167\u7247");
      var i = 2,
        o = 1,
        s = 0,
        n = 0;
      for (; i + 4 <= e.byteLength && 255 === e.getUint8(i++);) {
        for (; i < e.byteLength && 255 === e.getUint8(i);) i++;
        if (i + 3 > e.byteLength) break;
        var _t31 = e.getUint8(i++);
        if (218 === _t31 || 217 === _t31) break;
        var _r8 = e.getUint16(i),
          _a8 = i + _r8;
        if (_r8 < 2 || _a8 > e.byteLength) break;
        if (225 === _t31 && _r8 >= 16 && 1165519206 === e.getUint32(i + 2) && 0 === e.getUint16(i + 6)) {
          var _t32 = i + 8,
            _s8 = 18761 === e.getUint16(_t32);
          if ((_s8 || 19789 === e.getUint16(_t32)) && 42 === e.getUint16(_t32 + 2, _s8)) {
            var _i22 = _t32 + e.getUint32(_t32 + 4, _s8);
            if (_i22 >= _t32 && _i22 + 2 <= _a8) {
              var _t33 = e.getUint16(_i22, _s8);
              for (var _n3 = 0; _n3 < _t33 && _i22 + 14 + 12 * _n3 <= _a8; _n3++) {
                var _t34 = _i22 + 2 + 12 * _n3;
                if (274 !== e.getUint16(_t34, _s8) || 1 !== e.getUint32(_t34 + 4, _s8)) continue;
                var _r9 = e.getUint16(_t34 + 2, _s8),
                  _a9 = 3 === _r9 ? e.getUint16(_t34 + 8, _s8) : 4 === _r9 ? e.getUint32(_t34 + 8, _s8) : 1;
                _a9 >= 1 && _a9 <= 8 && (o = _a9);
              }
            }
          }
        }
        if (194 === _t31) throw Error("\u8BF7\u9009\u62E9\u666E\u901A JPEG\uFF0C\u6682\u4E0D\u652F\u6301\u6E10\u8FDB\u5F0F JPEG");
        if (192 === _t31) {
          if (_r8 < 8 || 8 !== e.getUint8(i + 2) || [1, 3].indexOf(e.getUint8(i + 7)) < 0) throw Error("\u7167\u7247\u7F16\u7801\u6682\u4E0D\u652F\u6301");
          s = e.getUint16(i + 5), n = e.getUint16(i + 3);
        }
        i = _a8;
      }
      if (!s || !n) throw Error("\u65E0\u6CD5\u8BC6\u522B\u7167\u7247\u5C3A\u5BF8");
      return {
        width: s,
        height: n,
        orientation: o
      };
    }
    function h(t) {
      var e;
      return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee23() {
        var o, r, a, d, _yield$n$invokePhotoA, _i23, _t35, _s9, _r10, _e18, _i24;
        return _regeneratorRuntime2().wrap(function _callee23$(_context24) {
          while (1) switch (_context24.prev = _context24.next) {
            case 0:
              o = c().getFileSystemManager();
              _context24.next = 3;
              return n.invokePhotoApi(o, "stat", {
                path: t
              });
            case 3:
              r = _context24.sent.stats.size;
              if (!(!Number.isSafeInteger(r) || r <= 0 || r > i.PHOTO_LIMITS.bytes)) {
                _context24.next = 6;
                break;
              }
              throw Error("\u7167\u7247\u6587\u4EF6\u8FC7\u5927\u6216\u65E0\u6548");
            case 6:
              a = Math.min(i.PHOTO_LIMITS.header, r);
              if (!(r > a && o.open && o.read && o.close)) {
                _context24.next = 39;
                break;
              }
              _context24.prev = 8;
              _context24.next = 11;
              return n.invokePhotoApi(o, "open", {
                filePath: t,
                flag: "r"
              });
            case 11:
              _yield$n$invokePhotoA = _context24.sent;
              _i23 = _yield$n$invokePhotoA.fd;
              _context24.prev = 13;
              d = new ArrayBuffer(a);
              _t35 = 0;
            case 16:
              if (!(_t35 < a)) {
                _context24.next = 28;
                break;
              }
              _s9 = a - _t35;
              _context24.next = 20;
              return n.invokePhotoApi(o, "read", {
                fd: _i23,
                arrayBuffer: d,
                offset: _t35,
                position: _t35,
                length: _s9
              });
            case 20:
              _r10 = _context24.sent;
              if (!(!Number.isInteger(_r10.bytesRead) || _r10.bytesRead <= 0 || _r10.bytesRead > _s9)) {
                _context24.next = 23;
                break;
              }
              throw Error("\u7167\u7247\u6587\u4EF6\u5934\u8BFB\u53D6\u4E0D\u5B8C\u6574");
            case 23:
              if (!((null == (d = null !== (e = _r10.arrayBuffer) && void 0 !== e ? e : d) ? void 0 : d.byteLength) !== a)) {
                _context24.next = 25;
                break;
              }
              throw Error("\u7167\u7247\u6587\u4EF6\u5934\u8BFB\u53D6\u4E0D\u5B8C\u6574");
            case 25:
              _t35 += _r10.bytesRead;
            case 26:
              _context24.next = 16;
              break;
            case 28:
              _context24.prev = 28;
              _context24.next = 31;
              return n.invokePhotoApi(o, "close", {
                fd: _i23
              });
            case 31:
              return _context24.finish(28);
            case 32:
              _context24.next = 39;
              break;
            case 34:
              _context24.prev = 34;
              _context24.t0 = _context24["catch"](8);
              if (!(s.default.getPlatform() !== s.Platform.wx)) {
                _context24.next = 38;
                break;
              }
              throw _context24.t0;
            case 38:
              d = void 0;
            case 39:
              if (d) {
                _context24.next = 47;
                break;
              }
              _e18 = r > a;
              if (!(_e18 && s.default.getPlatform() !== s.Platform.wx)) {
                _context24.next = 43;
                break;
              }
              throw Error("\u5F53\u524D\u7248\u672C\u65E0\u6CD5\u68C0\u6D4B\u7167\u7247\u5C3A\u5BF8");
            case 43:
              _i24 = _e18 ? {
                filePath: t,
                position: 0,
                length: a
              } : {
                filePath: t
              };
              _context24.next = 46;
              return n.invokePhotoApi(o, "readFile", _i24);
            case 46:
              d = _context24.sent.data;
            case 47:
              if (!(!d || d.byteLength !== a)) {
                _context24.next = 49;
                break;
              }
              throw Error("\u7167\u7247\u6587\u4EF6\u5934\u8BFB\u53D6\u4E0D\u5B8C\u6574");
            case 49:
              return _context24.abrupt("return", Object.assign({
                path: t,
                bytes: r
              }, l(d)));
            case 50:
            case "end":
              return _context24.stop();
          }
        }, _callee23, null, [[8, 34], [13,, 28, 32]]);
      }));
    }
    function u(t, e) {
      return Math.min(1, i.PHOTO_LIMITS.edge / Math.max(t, e), Math.sqrt(i.PHOTO_LIMITS.pixels / (t * e)));
    }
    function p(t) {
      return t.orientation >= 5 ? {
        width: t.height,
        height: t.width
      } : {
        width: t.width,
        height: t.height
      };
    }
    function m(t, e) {
      if (Math.min(e, 1024 * t / 675) < 512) throw new Error("\u7167\u7247\u5206\u8FA8\u7387\u8F83\u4F4E\uFF0C\u8BF7\u6362\u4E00\u5F20");
    }
    function f(t) {
      n.isPhotoPreview() ? n.removePreviewPhoto(t) : c().getFileSystemManager().unlink({
        filePath: t,
        fail: function fail() {}
      });
    }
    i.loadPhotoPackage = function () {
      return n.isPhotoPreview() ? Promise.resolve() : (d || (d = n.invokePhotoApi(c(), "loadSubpackage", {
        name: "spokesperson-photo-codec"
      }).then(function () {
        return void 0;
      }).catch(function () {
        throw d = null, Error("\u7167\u7247\u7EC4\u4EF6\u4E0B\u8F7D\u5931\u8D25\uFF0C\u8BF7\u70B9\u51FB\u6DFB\u52A0\u7167\u7247\u91CD\u8BD5");
      })), d);
    }, i.photoHeader = l, i.preparePhoto = function (t) {
      return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee24() {
        var e, _o6, _s10, _p2, o, s;
        return _regeneratorRuntime2().wrap(function _callee24$(_context25) {
          while (1) switch (_context25.prev = _context25.next) {
            case 0:
              if (!("string" == typeof t)) {
                _context25.next = 6;
                break;
              }
              _context25.next = 3;
              return h(t);
            case 3:
              e = _context25.sent;
              _context25.next = 13;
              break;
            case 6:
              _o6 = n.isPhotoPreview() ? 20971520 : i.PHOTO_LIMITS.bytes;
              if (!(!t.size || t.size > _o6)) {
                _context25.next = 9;
                break;
              }
              throw new Error("\u7167\u7247\u6587\u4EF6\u8FC7\u5927\u6216\u65E0\u6548");
            case 9:
              _context25.next = 11;
              return t.slice(0, i.PHOTO_LIMITS.header).arrayBuffer();
            case 11:
              _s10 = _context25.sent;
              e = Object.assign({
                path: "",
                file: t,
                bytes: t.size
              }, l(_s10));
            case 13:
              if (!(Math.max(e.width, e.height) > i.PHOTO_LIMITS.ratio * Math.min(e.width, e.height))) {
                _context25.next = 15;
                break;
              }
              throw Error("\u7167\u7247\u8FC7\u957F\uFF0C\u8BF7\u6362\u4E00\u5F20");
            case 15:
              if (!(!e.file && e.width * e.height > 64e6)) {
                _context25.next = 17;
                break;
              }
              throw Error("\u7167\u7247\u5206\u8FA8\u7387\u8FC7\u9AD8\uFF0C\u8BF7\u6362\u4E00\u5F20");
            case 17:
              _p2 = p(e), o = _p2.width, s = _p2.height;
              return _context25.abrupt("return", (m(o, s), e));
            case 19:
            case "end":
              return _context25.stop();
          }
        }, _callee24);
      }));
    }, i.texture = function (t, e, i) {
      var o = new cc.Texture2D();
      return o.packable = !1, o.initWithData(new Uint8Array(t), cc.Texture2D.PixelFormat.RGBA8888, e, i), new cc.SpriteFrame(o);
    }, i.releaseFrame = function (t) {
      if (!t || !cc.isValid(t)) return;
      var e = t.getTexture();
      t.destroy(), e && e.destroy();
    }, i.releaseCroppedPhoto = f, i.createPhotoSession = function () {
      return n.isPhotoPreview() ? new y() : new v();
    };
    var v = /*#__PURE__*/function () {
      function v() {
        _classCallCheck2(this, v);
        this.closedError = null, this.codec = null, this.worker = null;
      }
      return _createClass2(v, [{
        key: "init",
        value: function init() {
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee25() {
            var t, e;
            return _regeneratorRuntime2().wrap(function _callee25$(_context26) {
              while (1) switch (_context26.prev = _context26.next) {
                case 0:
                  if (!this.closedError) {
                    _context26.next = 2;
                    break;
                  }
                  throw this.closedError;
                case 2:
                  if (!a()) {
                    _context26.next = 7;
                    break;
                  }
                  this.worker = new g();
                  _context26.next = 6;
                  return this.worker.run("init", {});
                case 6:
                  return _context26.abrupt("return", void _context26.sent);
                case 7:
                  t = "undefined" != typeof GameGlobal && GameGlobal.createSpokespersonPhotoCodec;
                  if (t) {
                    _context26.next = 10;
                    break;
                  }
                  throw Error("\u7167\u7247\u7EC4\u4EF6\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5");
                case 10:
                  _context26.next = 12;
                  return t(s.default.getPlatform() === s.Platform.wx ? "wx" : "tt");
                case 12:
                  e = _context26.sent;
                  if (!this.closedError) {
                    _context26.next = 15;
                    break;
                  }
                  throw this.closedError;
                case 15:
                  this.codec = e;
                case 16:
                case "end":
                  return _context26.stop();
              }
            }, _callee25, this);
          }));
        }
      }, {
        key: "load",
        value: function load(t) {
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee26() {
            var _yield$n$invokePhotoA2, e;
            return _regeneratorRuntime2().wrap(function _callee26$(_context27) {
              while (1) switch (_context27.prev = _context27.next) {
                case 0:
                  if (!this.closedError) {
                    _context27.next = 2;
                    break;
                  }
                  throw this.closedError;
                case 2:
                  _context27.next = 4;
                  return n.invokePhotoApi(c().getFileSystemManager(), "readFile", {
                    filePath: t.path
                  });
                case 4:
                  _yield$n$invokePhotoA2 = _context27.sent;
                  e = _yield$n$invokePhotoA2.data;
                  if (!(!e || e.byteLength !== t.bytes)) {
                    _context27.next = 8;
                    break;
                  }
                  throw Error("\u7167\u7247\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9");
                case 8:
                  return _context27.abrupt("return", this.runCodec("load", {
                    forEditor: !0,
                    buffer: e
                  }));
                case 9:
                case "end":
                  return _context27.stop();
              }
            }, _callee26, this);
          }));
        }
      }, {
        key: "save",
        value: function save(t) {
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee27() {
            var e, _yield$this$runCodec, i, o, s, r;
            return _regeneratorRuntime2().wrap(function _callee27$(_context28) {
              while (1) switch (_context28.prev = _context28.next) {
                case 0:
                  e = Math.min(1024, Math.floor(t.h + 1e-7));
                  _context28.next = 3;
                  return this.runCodec("crop", {
                    rect: t,
                    height: e,
                    width: Math.round(675 * e / 1024),
                    includeThumbnail: !1
                  });
                case 3:
                  _yield$this$runCodec = _context28.sent;
                  i = _yield$this$runCodec.jpeg;
                  if (!this.closedError) {
                    _context28.next = 7;
                    break;
                  }
                  throw this.closedError;
                case 7:
                  o = c(), s = o.getFileSystemManager(), r = o.env.USER_DATA_PATH + "/spokesperson-" + Date.now() + "-" + Math.random().toString(36).slice(2) + ".jpg";
                  _context28.prev = 8;
                  _context28.next = 11;
                  return n.invokePhotoApi(s, "writeFile", {
                    filePath: r,
                    data: i
                  });
                case 11:
                  if (!this.closedError) {
                    _context28.next = 13;
                    break;
                  }
                  throw this.closedError;
                case 13:
                  return _context28.abrupt("return", r);
                case 16:
                  _context28.prev = 16;
                  _context28.t0 = _context28["catch"](8);
                  throw f(r), _context28.t0;
                case 19:
                case "end":
                  return _context28.stop();
              }
            }, _callee27, this, [[8, 16]]);
          }));
        }
      }, {
        key: "close",
        value: function close() {
          var t, e;
          this.closedError || (this.closedError = Error("\u7F16\u8F91\u4F1A\u8BDD\u5DF2\u7ED3\u675F"), null === (t = this.worker) || void 0 === t || t.close(this.closedError), this.worker = null, null === (e = this.codec) || void 0 === e || e.call(this, {
            op: "clear"
          }), this.codec = null);
        }
      }, {
        key: "runCodec",
        value: function runCodec(t, e) {
          if (this.closedError) throw this.closedError;
          if (this.worker) return this.worker.run(t, e);
          if (!this.codec) throw Error("\u7167\u7247\u7EC4\u4EF6\u5C1A\u672A\u5C31\u7EEA");
          return this.codec(Object.assign({
            op: t
          }, e));
        }
      }]);
    }();
    var g = /*#__PURE__*/function () {
      function g() {
        var _this58 = this;
        _classCallCheck2(this, g);
        var t, e, i, o;
        this.closedError = null, this.serial = 0, this.pending = null, this.timeoutMs = 1e4;
        var s = "spokesperson-workers/index.js";
        try {
          this.worker = wx.createWorker(s, {
            useExperimentalWorker: !0
          });
        } catch (n) {
          this.worker = wx.createWorker(s);
        }
        this.worker.onMessage(function (t) {
          _this58.pending && (null == t ? void 0 : t.id) === _this58.pending.id && _this58.pending.finish(t.error ? Error(t.error) : void 0, t.result);
        }), null === (e = (t = this.worker).onError) || void 0 === e || e.call(t, function () {
          return _this58.close(Error("\u7167\u7247\u5904\u7406\u7EBF\u7A0B\u5F02\u5E38\uFF0C\u8BF7\u91CD\u65B0\u9009\u56FE"));
        }), null === (o = (i = this.worker).onProcessKilled) || void 0 === o || o.call(i, function () {
          return _this58.close(Error("\u7167\u7247\u5904\u7406\u7EBF\u7A0B\u5DF2\u88AB\u7CFB\u7EDF\u56DE\u6536\uFF0C\u8BF7\u91CD\u65B0\u9009\u56FE"), !1);
        });
      }
      return _createClass2(g, [{
        key: "run",
        value: function run(t, e) {
          var _this59 = this;
          if (this.closedError) return Promise.reject(this.closedError);
          if (this.pending) return Promise.reject(Error("\u7167\u7247\u4ECD\u5728\u5904\u7406\u4E2D"));
          var i = ++this.serial;
          return new Promise(function (o, s) {
            var n = setTimeout(function () {
              _this59.close(Error("\u7167\u7247\u5904\u7406\u8D85\u65F6\uFF0C\u8BF7\u91CD\u65B0\u9009\u56FE"));
            }, _this59.timeoutMs);
            _this59.pending = {
              id: i,
              finish: function finish(t, e) {
                clearTimeout(n), _this59.pending = null, t ? s(t) : o(e);
              }
            };
            try {
              _this59.worker.postMessage(Object.assign(Object.assign({}, e), {
                op: t,
                id: i
              }));
            } catch (r) {
              _this59.close(r instanceof Error ? r : Error(String(r)));
            }
          });
        }
      }, {
        key: "close",
        value: function close(t) {
          var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !0;
          var i;
          if (!this.closedError && (this.closedError = t, null === (i = this.pending) || void 0 === i || i.finish(t), e)) try {
            this.worker.terminate();
          } catch (o) {}
        }
      }]);
    }();
    function b(t, e) {
      var i = document.createElement("canvas");
      i.width = t, i.height = e;
      var o = i.getContext("2d");
      if (!o) throw new Error("\u6D4F\u89C8\u5668\u65E0\u6CD5\u5904\u7406\u7167\u7247");
      return o;
    }
    function _(t, e) {
      return new Promise(function (i, o) {
        return t.toBlob(function (t) {
          "image/jpeg" === (null == t ? void 0 : t.type) ? i(t) : o(new Error("\u7167\u7247\u7F16\u7801\u5931\u8D25"));
        }, "image/jpeg", e);
      });
    }
    var y = /*#__PURE__*/function () {
      function y() {
        _classCallCheck2(this, y);
        this.image = null, this.closed = !1;
      }
      return _createClass2(y, [{
        key: "init",
        value: function init() {
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee28() {
            return _regeneratorRuntime2().wrap(function _callee28$(_context29) {
              while (1) switch (_context29.prev = _context29.next) {
                case 0:
                case "end":
                  return _context29.stop();
              }
            }, _callee28);
          }));
        }
      }, {
        key: "close",
        value: function close() {
          var t;
          this.closed || (this.closed = !0, null === (t = this.image) || void 0 === t || t.close(), this.image = null);
        }
      }, {
        key: "load",
        value: function load(t) {
          var e;
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee29() {
            var o, s, n, _t36, _e19, r, _t37, _e20, _i25, _o7;
            return _regeneratorRuntime2().wrap(function _callee29$(_context30) {
              while (1) switch (_context30.prev = _context30.next) {
                case 0:
                  if (!(null === (e = this.image) || void 0 === e || e.close(), this.image = null, this.closed || !t.file)) {
                    _context30.next = 2;
                    break;
                  }
                  throw new Error("\u7F16\u8F91\u4F1A\u8BDD\u4E0D\u53EF\u7528");
                case 2:
                  o = p(t), s = u(o.width, o.height), n = {
                    imageOrientation: "from-image"
                  };
                  if (s < 1) {
                    _t36 = Math.floor(o.width * s), _e19 = Math.floor(o.height * s);
                    n.resizeWidth = Math.min(_t36, _e19 * i.PHOTO_LIMITS.ratio), n.resizeHeight = Math.min(_e19, _t36 * i.PHOTO_LIMITS.ratio), n.resizeQuality = "high";
                  }
                  _context30.next = 6;
                  return createImageBitmap(t.file, n);
                case 6:
                  r = _context30.sent;
                  _context30.prev = 7;
                  if (!this.closed) {
                    _context30.next = 10;
                    break;
                  }
                  throw new Error("\u7F16\u8F91\u4F1A\u8BDD\u5DF2\u7ED3\u675F");
                case 10:
                  _t37 = r.width, _e20 = r.height;
                  if (!(u(_t37, _e20) < 1 || void 0 !== n.resizeWidth && (_t37 !== n.resizeWidth || _e20 !== n.resizeHeight))) {
                    _context30.next = 13;
                    break;
                  }
                  throw new Error("\u7167\u7247\u5206\u8FA8\u7387\u8FC7\u9AD8\uFF0C\u8BF7\u6362\u4E00\u5F20");
                case 13:
                  m(_t37, _e20);
                  _i25 = b(_t37, _e20);
                  _i25.drawImage(r, 0, 0);
                  _o7 = _i25.getImageData(0, 0, _t37, _e20).data.buffer;
                  return _context30.abrupt("return", (this.image = r, {
                    width: _t37,
                    height: _e20,
                    rgba: _o7
                  }));
                case 20:
                  _context30.prev = 20;
                  _context30.t0 = _context30["catch"](7);
                  throw r.close(), _context30.t0;
                case 23:
                case "end":
                  return _context30.stop();
              }
            }, _callee29, this, [[7, 20]]);
          }));
        }
      }, {
        key: "save",
        value: function save(t) {
          return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee30() {
            var e, i, o, s, _i26, _arr8, _t38, _e21;
            return _regeneratorRuntime2().wrap(function _callee30$(_context31) {
              while (1) switch (_context31.prev = _context31.next) {
                case 0:
                  if (!(!this.image || this.closed)) {
                    _context31.next = 2;
                    break;
                  }
                  throw new Error("\u7F16\u8F91\u4F1A\u8BDD\u4E0D\u53EF\u7528");
                case 2:
                  e = Math.min(1024, Math.floor(t.h + 1e-7));
                  if (!(e < 512)) {
                    _context31.next = 5;
                    break;
                  }
                  throw new Error("\u7167\u7247\u5206\u8FA8\u7387\u8F83\u4F4E\uFF0C\u8BF7\u6362\u4E00\u5F20");
                case 5:
                  i = Math.round(675 * e / 1024), o = b(i, e);
                  o.drawImage(this.image, t.x, t.y, t.w, t.h, 0, 0, i, e);
                  _i26 = 0, _arr8 = [.8, .65, .5, .4];
                case 8:
                  if (!(_i26 < _arr8.length)) {
                    _context31.next = 21;
                    break;
                  }
                  _t38 = _arr8[_i26];
                  _context31.next = 12;
                  return _(o.canvas, _t38);
                case 12:
                  _e21 = _context31.sent;
                  if (!this.closed) {
                    _context31.next = 15;
                    break;
                  }
                  throw new Error("\u7F16\u8F91\u4F1A\u8BDD\u5DF2\u7ED3\u675F");
                case 15:
                  if (!(_e21.size <= 524288)) {
                    _context31.next = 18;
                    break;
                  }
                  s = _e21;
                  return _context31.abrupt("break", 21);
                case 18:
                  _i26++;
                  _context31.next = 8;
                  break;
                case 21:
                  if (s) {
                    _context31.next = 23;
                    break;
                  }
                  throw new Error("\u7167\u7247\u538B\u7F29\u540E\u4ECD\u8FC7\u5927\uFF0C\u8BF7\u6362\u4E00\u5F20");
                case 23:
                  return _context31.abrupt("return", n.storePreviewPhoto(s));
                case 24:
                case "end":
                  return _context31.stop();
              }
            }, _callee30, this);
          }));
        }
      }]);
    }();
    cc._RF.pop();
  }, {
    "../../script/sdk/platform-utils": void 0,
    "./spokesperson-photo-platform": "spokesperson-photo-platform"
  }],
  "spokesperson-sg-client": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "248d0Dn4dVG54SsyOQxDHsq", "spokesperson-sg-client");
    var o = this && this.__awaiter || function (t, e, i, o) {
      return new (i || (i = Promise))(function (s, n) {
        function r(t) {
          try {
            c(o.next(t));
          } catch (e) {
            n(e);
          }
        }
        function a(t) {
          try {
            c(o.throw(t));
          } catch (e) {
            n(e);
          }
        }
        function c(t) {
          var e;
          t.done ? s(t.value) : (e = t.value, e instanceof i ? e : new i(function (t) {
            t(e);
          })).then(r, a);
        }
        c((o = o.apply(t, e || [])).next());
      });
    };
    Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.checkSgDraftImage = i.getSgSubmitStatus = i.getSgCapabilities = i.submitSgWork = i.bindSgPhone = i.sendSgSms = i.likeSgWork = i.ignoreSgWork = i.getSgRankHistory = i.getSgRank = i.postSgComment = i.getSgComments = i.reportSgWorkView = i.searchSgWork = i.getSgRecommend = i.getSgWork = i.getSgActivity = i.isSgDetailWriteAllowed = i.uploadSgPhoto = i.classifyContactFailure = void 0;
    var s = t("../../script-bundle/spokesperson_act/SpokespersonSession"),
      n = t("./spokesperson-http-client"),
      r = t("../../script-bundle/spokesperson_act/SpokespersonLobbyState"),
      a = t("../../script-bundle/spokesperson_act/SpokespersonRuntime"),
      c = t("./spokesperson-submit-rules");
    Object.defineProperty(i, "classifyContactFailure", {
      enumerable: !0,
      get: function get() {
        return c.classifyContactFailure;
      }
    });
    var d = t("../../script-bundle/spokesperson_act/SpokespersonAuthErrors"),
      l = t("../../script-bundle/network/network-manager"),
      h = "\u4EE3\u8A00\u4EBA\u767B\u5F55\u72B6\u6001\u4E0D\u53EF\u7528\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
      u = "\u7F51\u7EDC\u5F02\u5E38\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
      p = "\u63D0\u4EA4\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5";
    var m = null;
    function f() {
      var t = s.getSpokespersonSession();
      return m && m.session !== t && (m.client.dispose(), m = null), !m && t && (m = {
        session: t,
        client: new n.default({
          baseURL: t.baseURL,
          tokenProvider: {
            getToken: function getToken() {
              return s.getSpokespersonToken(t);
            },
            getSessionKey: function getSessionKey() {
              return s.getSpokespersonSession() === t ? "active" : "";
            },
            onAuthRejected: function onAuthRejected(e) {
              s.getSpokespersonSession() === t && a.getSpokespersonRuntime().rejectInstalledSpokespersonToken(e);
            }
          }
        })
      }), m;
    }
    function v(t) {
      var e, i;
      var o = a.getSpokespersonRuntime().snapshot();
      return !(null === (e = t.signal) || void 0 === e ? void 0 : e.aborted) && o.available && r.sameSpokespersonContext(t.context, o.context) && !!t.context.activityId && (null === (i = o.activity) || void 0 === i ? void 0 : i.id) === t.context.activityId;
    }
    function g(t) {
      var e;
      var i = a.getSpokespersonRuntime(),
        o = i.getSgWriteGate();
      return v({
        context: t
      }) && "vote" === (null === (e = i.snapshot().activity) || void 0 === e ? void 0 : e.phase) && o.enabled && o.writeAuthorized;
    }
    function b(t, e) {
      var i = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
      return !v(t) || i && !g(t.context) ? Promise.resolve({
        ok: !1,
        errCode: 16002,
        errMsg: "\u5F53\u524D\u64CD\u4F5C\u4E0D\u53EF\u7528"
      }) : S(function (i) {
        if (!v(t)) throw new n.SpokespersonSessionError();
        return e(i);
      }).then(function (e) {
        return v(t) ? e : {
          ok: !1,
          errCode: 0,
          errMsg: h
        };
      });
    }
    function _(t, e) {
      var i, o;
      var s = null === (o = null === (i = r.getSpokespersonLobbyState()) || void 0 === i ? void 0 : i.activity) || void 0 === o ? void 0 : o.id;
      return s ? S(function (_ref3) {
        var i = _ref3.client;
        return i.get(t, {
          params: Object.assign(Object.assign({}, e), {
            activityId: s
          })
        });
      }) : Promise.resolve({
        ok: !1,
        errCode: 16001,
        errMsg: "\u5F53\u524D\u6CA1\u6709\u4EE3\u8A00\u4EBA\u6D3B\u52A8"
      });
    }
    function y(t, e, i) {
      var o;
      var s = null === (o = r.getSpokespersonLobbyState()) || void 0 === o ? void 0 : o.activity;
      return (null == s ? void 0 : s.id) ? i && "vote" !== s.phase ? Promise.resolve(Object.assign({
        ok: !1
      }, i)) : S(function (_ref4) {
        var i = _ref4.client;
        return i.post(t, e(s.id));
      }) : Promise.resolve({
        ok: !1,
        errCode: 16001,
        errMsg: "\u5F53\u524D\u6CA1\u6709\u4EE3\u8A00\u4EBA\u6D3B\u52A8"
      });
    }
    function S(t) {
      return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee31() {
        var _i27;
        return _regeneratorRuntime2().wrap(function _callee31$(_context32) {
          while (1) switch (_context32.prev = _context32.next) {
            case 0:
              _context32.prev = 0;
              _i27 = f();
              if (!_i27) {
                _context32.next = 10;
                break;
              }
              _context32.t1 = !0;
              _context32.next = 6;
              return t(_i27);
            case 6:
              _context32.t2 = _context32.sent;
              _context32.t0 = {
                ok: _context32.t1,
                data: _context32.t2
              };
              _context32.next = 11;
              break;
            case 10:
              _context32.t0 = {
                ok: !1,
                errCode: 0,
                errMsg: h,
                errorKind: "session"
              };
            case 11:
              return _context32.abrupt("return", _context32.t0);
            case 14:
              _context32.prev = 14;
              _context32.t3 = _context32["catch"](0);
              return _context32.abrupt("return", _context32.t3 instanceof n.SpokespersonBusinessError ? {
                ok: !1,
                errCode: _context32.t3.errCode,
                errMsg: d.isSpokespersonAuthError(_context32.t3.errCode) ? d.SPOKESPERSON_AUTH_ERROR_TIP : _context32.t3.errMsg || p,
                cooldown: w(_context32.t3.data),
                data: _context32.t3.data,
                errorKind: "business"
              } : {
                ok: !1,
                errCode: 0,
                errMsg: _context32.t3 instanceof n.SpokespersonSessionError ? h : u,
                errorKind: _context32.t3 instanceof n.SpokespersonSessionError ? "session" : "transport"
              });
            case 17:
            case "end":
              return _context32.stop();
          }
        }, _callee31, null, [[0, 14]]);
      }));
    }
    function k(t) {
      var e = t && "object" == _typeof2(t) ? t : {},
        i = {
          expiresIn: "number" == typeof e.expiresIn && Number.isFinite(e.expiresIn) ? e.expiresIn : 0
        };
      "number" == typeof e.cooldown && Number.isFinite(e.cooldown) && (i.cooldown = e.cooldown);
      var o = c.acceptDevCode(e.devCode);
      return o && (i.devCode = o), i;
    }
    function w(t) {
      if (!t || "object" != _typeof2(t)) return;
      var e = t.cooldown;
      return "number" == typeof e && Number.isFinite(e) ? e : void 0;
    }
    i.uploadSgPhoto = function (t, e) {
      var i, o;
      return null !== (o = null === (i = f()) || void 0 === i ? void 0 : i.client.uploadPhoto(t, {
        signal: e
      })) && void 0 !== o ? o : null;
    }, i.isSgDetailWriteAllowed = g, i.getSgActivity = function (t) {
      return S(function (_ref5) {
        var e = _ref5.client;
        return e.get("activity", {
          params: {
            id: t
          }
        });
      });
    }, i.getSgWork = function (t) {
      return S(function (_ref6) {
        var e = _ref6.client;
        return e.get("work", {
          params: {
            id: t
          }
        });
      });
    }, i.getSgRecommend = function () {
      var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 20;
      return _("recommend", {
        offset: t,
        limit: e
      });
    }, i.searchSgWork = function (t) {
      return _("work/search", {
        entryNo: t
      });
    }, i.reportSgWorkView = function (t, e) {
      if (e) {
        var _i28 = a.getSpokespersonRuntime().getSgWriteGate();
        return _i28.enabled && _i28.writeAuthorized ? b(e, function (_ref7) {
          var i = _ref7.client;
          return i.post("work/view", Object.assign(Object.assign({}, t), {
            visibleMs: Math.max(0, Math.min(3e4, Math.floor(t.visibleMs)))
          }), {
            signal: e.signal
          });
        }) : Promise.resolve({
          ok: !1,
          errCode: 16002,
          errMsg: "\u6D4F\u89C8\u4E0A\u62A5\u672A\u542F\u7528"
        });
      }
      return S(function (_ref8) {
        var e = _ref8.client;
        return e.post("work/view", Object.assign(Object.assign({}, t), {
          visibleMs: Math.max(0, Math.min(3e4, Math.floor(t.visibleMs)))
        }));
      });
    }, i.getSgComments = function (t, e) {
      return e ? b(e, function (_ref9) {
        var i = _ref9.client;
        return i.get("comments", {
          params: {
            workId: t,
            activityId: e.context.activityId
          },
          signal: e.signal
        });
      }) : _("comments", {
        workId: t
      });
    }, i.postSgComment = function (t, e, i, o) {
      return o ? b(o, function (_ref10) {
        var s = _ref10.client;
        return s.post("comments", Object.assign({
          activityId: o.context.activityId,
          workId: t,
          content: e.trim()
        }, i ? {
          parentId: i
        } : {}), {
          signal: o.signal
        });
      }, !0) : y("comments", function (o) {
        return {
          activityId: o,
          workId: t,
          content: e.trim(),
          parentId: i
        };
      }, {
        errCode: 16002,
        errMsg: "\u5F53\u524D\u9636\u6BB5\u4E0D\u53EF\u8BC4\u8BBA"
      });
    }, i.getSgRank = function () {
      var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "daily";
      return _("rank", {
        scope: t
      });
    }, i.getSgRankHistory = function () {
      return _("rank/history");
    }, i.ignoreSgWork = function (t) {
      return y("ignore", function (e) {
        return {
          activityId: e,
          workId: t
        };
      });
    }, i.likeSgWork = function (t, e) {
      return e ? b(e, function (_ref11) {
        var i = _ref11.client;
        return i.post("like", {
          activityId: e.context.activityId,
          workId: t
        }, {
          signal: e.signal
        });
      }, !0) : y("like", function (e) {
        return {
          activityId: e,
          workId: t
        };
      }, {
        errCode: 16014,
        errMsg: "\u5F53\u524D\u4E0D\u662F\u6295\u7968\u671F"
      });
    }, i.sendSgSms = function (t) {
      return y("sms/send", function (e) {
        return {
          activityId: e,
          phone: t
        };
      }).then(function (t) {
        return t.ok ? {
          ok: !0,
          data: k(t.data)
        } : t;
      });
    }, i.bindSgPhone = function (t, e) {
      return y("phone/bind", function (i) {
        return {
          activityId: i,
          phone: t,
          code: e
        };
      });
    }, i.submitSgWork = function (t, e) {
      var i = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      var o, s;
      var a = t.activityId || (null === (s = null === (o = r.getSpokespersonLobbyState()) || void 0 === o ? void 0 : o.activity) || void 0 === s ? void 0 : s.id);
      if (!a) return Promise.resolve({
        ok: !1,
        errCode: 16001,
        errMsg: "\u5F53\u524D\u6CA1\u6709\u4EE3\u8A00\u4EBA\u6D3B\u52A8",
        notDispatched: !0
      });
      var d = !1;
      return S(function (_ref12) {
        var o = _ref12.client;
        var s;
        if (e && !v({
          context: e
        })) throw new n.SpokespersonSessionError();
        var r = t.requestId ? JSON.parse(JSON.stringify(t)) : Object.assign({
          activityId: a,
          images: t.images,
          desc: t.desc,
          contactName: t.contactName,
          adultConfirmed: t.adultConfirmed,
          agreementVersion: t.agreementVersion,
          workId: (null === (s = t.workId) || void 0 === s ? void 0 : s.trim()) || void 0
        }, c.submitDisplayFields(t.nickname, t.avatar));
        return d = !0, o.post("work/submit", r, i);
      }).then(function (t) {
        return t.ok || d ? t : Object.assign(Object.assign({}, t), {
          notDispatched: !0
        });
      });
    }, i.getSgCapabilities = function (t) {
      var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      return S(function (_ref13) {
        var i = _ref13.client;
        if (!v({
          context: t
        })) throw new n.SpokespersonSessionError();
        return i.get("capabilities", e);
      });
    }, i.getSgSubmitStatus = function (t, e) {
      var i = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      return S(function (_ref14) {
        var o = _ref14.client;
        if (!v({
          context: t
        })) throw new n.SpokespersonSessionError();
        return o.get("work/submit-status", Object.assign(Object.assign({}, i), {
          params: {
            activityId: t.activityId,
            requestId: e
          }
        }));
      });
    }, i.checkSgDraftImage = function (t, e) {
      return o(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee32() {
        var i, _s11;
        return _regeneratorRuntime2().wrap(function _callee32$(_context33) {
          while (1) switch (_context33.prev = _context33.next) {
            case 0:
              i = l.default.createClient();
              _context33.prev = 1;
              _context33.next = 4;
              return i.head(t, {
                responseType: "text",
                timeout: 8e3,
                totalTimeout: 8e3,
                retry: !1,
                signal: e,
                validateStatus: function validateStatus() {
                  return !0;
                }
              });
            case 4:
              _s11 = _context33.sent;
              return _context33.abrupt("return", 404 === _s11.status || 410 === _s11.status ? "missing" : _s11.status >= 200 && _s11.status < 300 ? "valid" : "unknown");
            case 8:
              _context33.prev = 8;
              _context33.t0 = _context33["catch"](1);
              return _context33.abrupt("return", "unknown");
            case 11:
              _context33.prev = 11;
              i.dispose("sg-image-check-finished");
              return _context33.finish(11);
            case 14:
            case "end":
              return _context33.stop();
          }
        }, _callee32, null, [[1, 8, 11, 14]]);
      }));
    }, cc._RF.pop();
  }, {
    "../../script-bundle/network/network-manager": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonAuthErrors": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonLobbyState": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonRuntime": void 0,
    "../../script-bundle/spokesperson_act/SpokespersonSession": void 0,
    "./spokesperson-http-client": "spokesperson-http-client",
    "./spokesperson-submit-rules": "spokesperson-submit-rules"
  }],
  "spokesperson-submit-rules": [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "6e922BnKU5LEaB+xRoPqeC+", "spokesperson-submit-rules"), Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.classifyContactFailure = i.statShellMode = i.namedPhase = i.shouldPaintSendCountdown = i.cooldownLeft = i.rememberCooldown = i.settledWorkId = i.settleSubmit = i.acceptSubmittedWorkId = i.releaseSubmit = i.tryArmSubmit = i.classifySubmitArm = i.switchDraftOwner = i.endDraft = i.beginDraft = i.gateBlocksAnotherSubmit = i.draftAccountKey = i.sameDraftStamp = i.sameDraftAccount = i.createDraftBook = i.spokespersonDebugView = i.submitDisplayFields = i.collectSubmitImageUrls = i.acceptDevCode = i.isCodeFormatValid = void 0;
    var o = t("../../script-bundle/spokesperson_act/SpokespersonAuthErrors"),
      s = "\u63D0\u4EA4\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
      n = "\u6D3B\u52A8\u5DF2\u7ED3\u675F",
      r = "\u8BE5\u624B\u673A\u53F7\u5DF2\u88AB\u5176\u4ED6\u8D26\u53F7\u7ED1\u5B9A\uFF0C\u8BF7\u6362\u4E00\u4E2A\u53F7\u7801",
      a = "\u9A8C\u8BC1\u7801\u5DF2\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u53D1\u9001\u9A8C\u8BC1\u7801",
      c = new Set([16002, 16006, 16007, 16024]);
    function d(t) {
      if ("string" != typeof t || !t || /[\s\u0000-\u001f\u007f-\u009f\\]/.test(t)) return !1;
      try {
        if (/[\u0000-\u001f\u007f-\u009f]/.test(decodeURIComponent(t))) return !1;
      } catch (o) {
        return !1;
      }
      var e = /^https?:\/\/([^/?#]+)(?:[/?#]|$)/i.exec(t);
      if (!e || /[@%]/.test(e[1])) return !1;
      var i = /^(\[[0-9a-f:.]+\]|[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)(?::([0-9]{1,5}))?$/i.exec(e[1]);
      return !!i && (void 0 === i[2] || Number(i[2]) >= 1 && Number(i[2]) <= 65535);
    }
    i.isCodeFormatValid = function (t) {
      return /^\d{6}$/.test(t || "");
    }, i.acceptDevCode = function (t) {
      if ("string" != typeof t) return null;
      return t.trim() || null;
    }, i.collectSubmitImageUrls = function (t) {
      var e = t || [];
      if (0 === e.length) return [];
      var i = new Set(),
        o = [];
      for (var _s12 = 0; _s12 < e.length; _s12++) {
        var _t39 = e[_s12],
          _n4 = _t39 && "string" == typeof _t39.url ? _t39.url.trim() : "";
        if (!_n4 || i.has(_n4)) return null;
        i.add(_n4), o.push(_n4);
      }
      return o.length > 9 ? o.slice(0, 9) : o;
    }, i.submitDisplayFields = function (t, e) {
      var i = {};
      if ("string" == typeof t) {
        var _e22 = t.trim();
        _e22 && (i.nickname = _e22);
      }
      return d(e) && (i.avatar = e), i;
    };
    var l = ["method", "url", "baseURL", "timeout", "totalTimeout", "status", "errorType", "requestId", "diagnosticId", "diagnosticVersion", "endpoint", "step", "phase", "errorCode", "attempt", "durationMs", "outcome", "errCode", "errorKind", "errMsg", "reason", "stopReason", "stopErrCode", "submitting", "submitStopped", "activityId", "activityPhase", "agreementVersion", "submitMode", "hasWorkId", "workId", "workMatched", "workCount", "worksLength", "workIds", "workStatuses", "revisionStatuses", "canEdit", "editBlockedReason", "activeEditsLeft", "phoneVerified", "bindingRequired", "imageCount", "descLength", "readPurpose", "hasContactName", "hasNickname", "hasAvatar", "adultConfirmed", "serviceBuild", "serviceEnv", "source", "host", "uid", "contentVersion", "acceptedContentVersion", "state", "querying", "action", "firstSubmittedAt", "retentionUntilMs", "deadline", "notFoundReason", "retryWithSameRequestId", "cleared"];
    function h(t, e) {
      return !!t && !!e && t.source === e.source && t.host === e.host && t.uid === e.uid && t.principalEpoch === e.principalEpoch;
    }
    function u(t, e) {
      return !!t && !!e && t.draftGen === e.draftGen && t.activityId === e.activityId && h(t.account, e.account);
    }
    function p(t) {
      return [t.source, t.host, t.uid, String(t.principalEpoch)].join("\n");
    }
    function m(t) {
      return p(t.account) + "\n" + t.activityId + "\n" + String(t.draftGen);
    }
    function f(t) {
      switch (t) {
        case "reserved-not-dispatched":
        case "inflight":
        case "unknown":
        case "success-awaiting-confirmation":
          return t;
        default:
          return "none";
      }
    }
    function v(t, e) {
      if ("unresolved" === t) return !0;
      var i = f(e);
      switch (i) {
        case "none":
          return !1;
        case "reserved-not-dispatched":
        case "inflight":
        case "unknown":
        case "success-awaiting-confirmation":
          return !0;
        default:
          return i;
      }
    }
    function g(t, e, i, o) {
      return t.editing && t.account && t.activityId && u(e, {
        account: t.account,
        activityId: t.activityId,
        draftGen: t.gen
      }) ? v(i, o) ? "gate" : t.lock && h(t.lock.account, e.account) ? "locked" : t.settled.has(m(e)) ? "settled" : "armed" : "stale";
    }
    function b(t) {
      if ("string" != typeof t) return null;
      var e = t.trim();
      return !e || "local-draft" === e || /[\u0000-\u001f\u007f-\u009f]/.test(e) ? null : e;
    }
    function _(t) {
      switch (t) {
        case "ready":
        case "submit":
        case "vote":
        case "publicity":
        case "ended":
          return t;
        default:
          return "unknown";
      }
    }
    function y(t, e) {
      return 16011 === t ? w(I(e, s)) : 16012 === t || 16013 === t ? w(I(e, s), {
        armCooldown: !0
      }) : 16001 === t ? w(I(e, n), {
        stop: !0
      }) : w(I(e, s));
    }
    function S(t, e) {
      return 16010 === t ? w(C(e)) : 16011 === t && E(e) ? w(a, {
        clearCode: !0
      }) : w(I(e, s));
    }
    function k(t, e) {
      return 16001 === t ? w(I(e, n), {
        stop: !0
      }) : c.has(t) ? w(I(e, s), {
        stop: !0
      }) : w(I(e, s));
    }
    function w(t) {
      var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      return {
        stop: !!e.stop,
        clearCode: !!e.clearCode,
        armCooldown: !!e.armCooldown,
        toast: t
      };
    }
    function I(t, e) {
      return (t || "").trim() || e;
    }
    function C(t) {
      var e = (t || "").trim();
      return !e || e.indexOf("\u5BA2\u670D") >= 0 ? r : e;
    }
    function E(t) {
      var e = t || "";
      return e.indexOf("\u8FC7\u591A") >= 0 || e.indexOf("\u4F5C\u5E9F") >= 0;
    }
    i.spokespersonDebugView = function (t) {
      var e = t || {},
        i = {};
      for (var _o8 = 0; _o8 < l.length; _o8++) {
        var _t40 = l[_o8];
        void 0 !== e[_t40] && (i[_t40] = e[_t40]);
      }
      return i;
    }, i.createDraftBook = function () {
      return {
        gen: 0,
        editing: !1,
        account: null,
        activityId: void 0,
        lock: null,
        settled: new Map(),
        cooldown: new Map()
      };
    }, i.sameDraftAccount = h, i.sameDraftStamp = u, i.draftAccountKey = p, i.gateBlocksAnotherSubmit = v, i.beginDraft = function (t, e, i) {
      t.editing = !0, t.gen += 1, t.account = e, t.activityId = i;
    }, i.endDraft = function (t) {
      return !!t.editing && (t.editing = !1, t.gen += 1, t.account = null, t.activityId = void 0, !0);
    }, i.switchDraftOwner = function (t, e, i) {
      return !(!t.editing || h(t.account, e) && t.activityId === i || (t.gen += 1, t.account = e, t.activityId = i, 0));
    }, i.classifySubmitArm = g, i.tryArmSubmit = function (t, e, i, o) {
      var s = g(t, e, i, o);
      return "armed" !== s ? s : (t.lock = {
        account: {
          source: e.account.source,
          host: e.account.host,
          uid: e.account.uid,
          principalEpoch: e.account.principalEpoch
        },
        activityId: e.activityId,
        draftGen: e.draftGen
      }, "armed");
    }, i.releaseSubmit = function (t, e) {
      t.lock && u(t.lock, e) && (t.lock = null);
    }, i.acceptSubmittedWorkId = b, i.settleSubmit = function (t, e, i) {
      var o = b(i);
      return o ? (t.settled.set(m(e), o), t.lock && u(t.lock, e) && (t.lock = null), t.gen === e.draftGen && t.activityId === e.activityId && h(t.account, e.account) ? "wrote-active" : "kept-aside") : "rejected";
    }, i.settledWorkId = function (t, e) {
      return t.settled.get(m(e));
    }, i.rememberCooldown = function (t, e, i, o, s) {
      if (!e || !/^1\d{10}$/.test(i || "")) return;
      if ("number" != typeof o || !Number.isFinite(o) || o < 0) return;
      if ("number" != typeof s || !Number.isFinite(s)) return;
      var n = p(e) + "\n" + i,
        r = s + 1e3 * Math.floor(o),
        a = t.cooldown.get(n) || 0;
      t.cooldown.set(n, Math.max(a, r));
    }, i.cooldownLeft = function (t, e, i, o) {
      if (!e || !i) return 0;
      var s = t.cooldown.get(p(e) + "\n" + i) || 0;
      return s <= o ? 0 : Math.ceil((s - o) / 1e3);
    }, i.shouldPaintSendCountdown = function (t, e, i) {
      return i && e === t;
    }, i.namedPhase = _, i.statShellMode = function (t, e, i) {
      var o = "string" == typeof e ? e.trim() : "",
        s = "string" == typeof i ? i.trim() : "";
      if (!o || !s || "local-draft" === s) return "unavailable";
      var n = _(t);
      switch (n) {
        case "vote":
          return "vote";
        case "ready":
        case "submit":
        case "publicity":
        case "ended":
        case "unknown":
          return "blocked";
        default:
          return n;
      }
    }, i.classifyContactFailure = function (t, e, i) {
      if (o.isSpokespersonAuthError(e)) return w(o.SPOKESPERSON_AUTH_ERROR_TIP, {
        stop: !0
      });
      switch (t) {
        case "send":
          return y(e, i);
        case "bind":
          return S(e, i);
        case "submit":
          return k(e, i);
        default:
          return t;
      }
    }, cc._RF.pop();
  }, {
    "../../script-bundle/spokesperson_act/SpokespersonAuthErrors": void 0
  }],
  "spokesperson-submit-state": [function (t, e, i) {
    "use strict";

    function o(t) {
      return !!t && "object" == _typeof2(t) && !Array.isArray(t);
    }
    function s(t) {
      return "number" == typeof t && Number.isFinite(t) && t >= 0;
    }
    function n(t) {
      return "string" == typeof t && !!t && t === t.trim() && !["local-draft", "__proto__", "constructor", "prototype"].includes(t) && !/[\u0000-\u001f\u007f]/.test(t);
    }
    function r(t) {
      return "string" == typeof t && /^[A-Za-z0-9_-]{16,64}$/.test(t);
    }
    function a(t, e) {
      return !!t && !!e && t.source === e.source && t.host === e.host && t.uid === e.uid && t.activityId === e.activityId;
    }
    function c(t) {
      return {
        schemaVersion: 1,
        scope: Object.assign({}, t),
        editDrafts: {}
      };
    }
    function d(t) {
      return JSON.parse(JSON.stringify(t));
    }
    function l(t) {
      return o(t) && n(t.id) && "string" == typeof t.url && /^https?:\/\//i.test(t.url) && (void 0 === t.thumbUrl || "string" == typeof t.thumbUrl) && (void 0 === t.width || s(t.width)) && (void 0 === t.height || s(t.height));
    }
    function h(t, e) {
      return o(t) && ("first" === t.type || "edit" === t.type) && t.activityId === e && (void 0 === t.workId || n(t.workId)) && ("edit" !== t.type || n(t.workId)) && "string" == typeof t.desc && "string" == typeof t.contactName && Array.isArray(t.images) && t.images.length <= 9 && t.images.every(l) && new Set(t.images.map(function (t) {
        return t.id;
      })).size === t.images.length && new Set(t.images.map(function (t) {
        return t.url;
      })).size === t.images.length && Number.isSafeInteger(t.contentVersion) && t.contentVersion > 0 && s(t.updatedAt) && "boolean" == typeof t.adultConfirmed && (void 0 === t.nickname || "string" == typeof t.nickname) && (void 0 === t.avatar || "string" == typeof t.avatar) && (void 0 === t.agreementVersion || "string" == typeof t.agreementVersion);
    }
    function u(t, e, i) {
      return o(t) && t.requestId === e && t.activityId === i && "string" == typeof t.desc && "string" == typeof t.contactName && "string" == typeof t.agreementVersion && !0 === t.adultConfirmed && Array.isArray(t.images) && t.images.length >= 1 && t.images.length <= 9 && t.images.every(function (t) {
        return "string" == typeof t && /^https?:\/\//i.test(t);
      }) && new Set(t.images).size === t.images.length && (void 0 === t.workId || n(t.workId)) && (void 0 === t.contentVersion || "string" == typeof t.contentVersion) && (void 0 === t.nickname || "string" == typeof t.nickname) && (void 0 === t.avatar || "string" == typeof t.avatar);
    }
    function p(t) {
      return Object.assign(Object.assign(Object.assign({
        id: t.id,
        url: t.url
      }, void 0 !== t.thumbUrl ? {
        thumbUrl: t.thumbUrl
      } : {}), void 0 !== t.width ? {
        width: t.width
      } : {}), void 0 !== t.height ? {
        height: t.height
      } : {});
    }
    function m(t) {
      return {
        type: t.type,
        activityId: t.activityId,
        workId: t.workId,
        desc: t.desc,
        contactName: t.contactName,
        nickname: t.nickname,
        avatar: t.avatar,
        adultConfirmed: t.adultConfirmed,
        agreementVersion: t.agreementVersion,
        images: t.images.map(p),
        contentVersion: t.contentVersion,
        updatedAt: t.updatedAt
      };
    }
    function f(t) {
      return Object.assign(Object.assign(Object.assign(Object.assign({
        requestId: t.requestId,
        activityId: t.activityId,
        desc: t.desc,
        images: t.images.slice(),
        contactName: t.contactName,
        adultConfirmed: !0,
        agreementVersion: t.agreementVersion
      }, void 0 !== t.workId ? {
        workId: t.workId
      } : {}), void 0 !== t.contentVersion ? {
        contentVersion: t.contentVersion
      } : {}), void 0 !== t.nickname ? {
        nickname: t.nickname
      } : {}), void 0 !== t.avatar ? {
        avatar: t.avatar
      } : {});
    }
    function v(t, e) {
      if (!o(t) || !r(t.requestId) || t.activityId !== e.activityId) return;
      var i = !u(t.body, t.requestId, e.activityId) || void 0 !== t.workId && t.body.workId !== t.workId || void 0 !== t.contentVersion && void 0 !== t.body.contentVersion && t.body.contentVersion !== t.contentVersion ? void 0 : t.body,
        a = "edit" === t.draftType || (null == i ? void 0 : i.workId) ? "edit" : "first";
      return {
        requestId: t.requestId,
        activityId: e.activityId,
        draftType: a,
        workId: n(t.workId) ? t.workId : null == i ? void 0 : i.workId,
        body: i ? f(i) : void 0,
        contentVersion: "string" == typeof t.contentVersion ? t.contentVersion : "",
        firstSubmittedAt: s(t.firstSubmittedAt) ? t.firstSubmittedAt : 0,
        retentionUntilMs: s(t.retentionUntilMs) ? t.retentionUntilMs : 0,
        retentionDays: s(t.retentionDays) && t.retentionDays > 0 ? t.retentionDays : 30,
        lastState: "processing" === t.lastState || "not_found" === t.lastState ? t.lastState : "unknown",
        reissued: !0 === t.reissued
      };
    }
    function g(t) {
      return t.retentionUntilMs > 0 && s(t.retentionUntilMs) ? t.retentionUntilMs : t.firstSubmittedAt > 0 && s(t.firstSubmittedAt) && t.retentionDays > 0 ? t.firstSubmittedAt + 864e5 * t.retentionDays : void 0;
    }
    function b(t, e) {
      return "first" === e.draftType ? t.firstDraft : e.workId ? t.editDrafts[e.workId] : void 0;
    }
    function _(t, e) {
      return t.activityId === e.activityId && (t.workId || "") === (e.workId || "") && t.desc === e.desc.trim() && t.contactName === e.contactName.trim() && JSON.stringify(t.images) === JSON.stringify(e.images.map(function (t) {
        return t.url;
      })) && (t.nickname || "") === (e.nickname || "") && (t.avatar || "") === (e.avatar || "") && t.agreementVersion === e.agreementVersion && t.adultConfirmed === e.adultConfirmed;
    }
    cc._RF.push(e, "ca3ebAmv+tNR64eyEvlRh5m", "spokesperson-submit-state"), Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.settledSavedState = i.bodyMatchesDraft = i.draftSlot = i.pendingCanRetry = i.pendingDeadline = i.updatePendingRetention = i.parseSubmitReply = i.parseSubmitCapabilities = i.parseSavedState = i.recoverPending = i.createSubmitRequestId = i.cloneSavedState = i.emptySavedState = i.submitStorageKey = i.sameSubmitScope = i.requestIdentifier = i.identifier = i.finite = i.record = void 0, i.record = o, i.finite = s, i.identifier = n, i.requestIdentifier = r, i.sameSubmitScope = a, i.submitStorageKey = function (t) {
      return "spokesperson.submit.v1:" + encodeURIComponent(JSON.stringify([t.source, t.host, t.uid, t.activityId]));
    }, i.emptySavedState = c, i.cloneSavedState = d, i.createSubmitRequestId = function () {
      var t = Date.now();
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (e) {
        var i = (t + Math.floor(16 * Math.random())) % 16;
        return t = Math.floor(t / 16), ("x" === e ? i : 3 & i | 8).toString(16);
      });
    }, i.recoverPending = v, i.parseSavedState = function (t, e) {
      if (null === t || "" === t) return c(e);
      var i;
      try {
        i = JSON.parse(t);
      } catch (r) {
        throw new Error("\u6295\u7A3F\u8349\u7A3F\u65E0\u6CD5\u6062\u590D\uFF0C\u8BF7\u91CD\u8BD5\u6216\u8054\u7CFB\u5BA2\u670D");
      }
      if (!(o(i) && 1 === i.schemaVersion && o(i.scope) && a(i.scope, e) && o(i.editDrafts))) throw new Error("\u6295\u7A3F\u8349\u7A3F\u65E0\u6CD5\u6062\u590D\uFF0C\u8BF7\u91CD\u8BD5\u6216\u8054\u7CFB\u5BA2\u670D");
      if (void 0 !== i.firstDraft && !h(i.firstDraft, e.activityId)) throw new Error("\u6295\u7A3F\u8349\u7A3F\u683C\u5F0F\u5F02\u5E38\uFF0C\u8BF7\u8054\u7CFB\u5BA2\u670D");
      for (var _i29 = 0, _Object$keys = Object.keys(i.editDrafts); _i29 < _Object$keys.length; _i29++) {
        var _o9 = _Object$keys[_i29];
        var _t41 = i.editDrafts[_o9];
        if (!h(_t41, e.activityId) || "edit" !== _t41.type || _t41.workId !== _o9) throw new Error("\u4FEE\u6539\u8349\u7A3F\u683C\u5F0F\u5F02\u5E38\uFF0C\u8BF7\u8054\u7CFB\u5BA2\u670D");
      }
      var s = void 0 === i.pending ? void 0 : v(i.pending, e);
      if (void 0 !== i.pending && !s) throw new Error("\u63D0\u4EA4\u8BB0\u5F55\u65E0\u6CD5\u6062\u590D\uFF0C\u8BF7\u8054\u7CFB\u5BA2\u670D");
      var n = {};
      for (var _i30 = 0, _Object$keys2 = Object.keys(i.editDrafts); _i30 < _Object$keys2.length; _i30++) {
        var _o10 = _Object$keys2[_i30];
        n[_o10] = m(i.editDrafts[_o10]);
      }
      return {
        schemaVersion: 1,
        scope: Object.assign({}, e),
        firstDraft: i.firstDraft ? m(i.firstDraft) : void 0,
        editDrafts: n,
        pending: s
      };
    }, i.parseSubmitCapabilities = function (t) {
      if (o(t)) return {
        submitIdempotency: !0 === t.submitIdempotency,
        submitStatus: !0 === t.submitStatus,
        submitResponseV2: !0 === t.submitResponseV2,
        submitAutoResume: !0 === t.submitAutoResume,
        submitContentVersion: !0 === t.submitContentVersion,
        submitReissue: !0 === t.submitReissue,
        submitClaimVersion: s(t.submitClaimVersion) ? t.submitClaimVersion : 0,
        submitTerminalRetentionDays: s(t.submitTerminalRetentionDays) && t.submitTerminalRetentionDays > 0 ? t.submitTerminalRetentionDays : 30
      };
    }, i.parseSubmitReply = function (t, e, i, r) {
      var a = t.data;
      if (o(a)) {
        var _c8 = a.requestId === e.requestId;
        if (void 0 !== a.activityId && a.activityId !== e.activityId) return {
          state: "unknown",
          errMsg: "\u63D0\u4EA4\u7ED3\u679C\u7684\u6D3B\u52A8\u4E0D\u5339\u914D\uFF0C\u8BF7\u91CD\u65B0\u786E\u8BA4"
        };
        if (_c8 && "accepted" === a.state && t.ok && (r || i.submitResponseV2)) {
          var _t42 = o(a.work) ? a.work : void 0,
            _i31 = n(a.workId) ? a.workId : n(null == _t42 ? void 0 : _t42.id) ? _t42.id : void 0;
          return _i31 || e.workId ? e.workId && _i31 && e.workId !== _i31 ? {
            state: "unknown",
            errMsg: "\u63D0\u4EA4\u7ED3\u679C\u7684\u4F5C\u54C1\u4E0D\u5339\u914D\uFF0C\u8BF7\u91CD\u65B0\u786E\u8BA4"
          } : {
            state: "accepted",
            workId: _i31 || e.workId,
            version: "string" == typeof a.acceptedContentVersion && a.acceptedContentVersion ? a.acceptedContentVersion : void 0,
            superseded: !0 === a.superseded,
            contentMismatch: !0 === a.contentMismatch,
            workMissing: !0 === a.workMissing
          } : {
            state: "unknown",
            errMsg: "\u63D0\u4EA4\u7ED3\u679C\u7F3A\u5C11\u4F5C\u54C1\u4FE1\u606F\uFF0C\u8BF7\u91CD\u65B0\u786E\u8BA4"
          };
        }
        if (_c8 && "rejected" === a.state) {
          var _e23 = s(a.errCode) && a.errCode > 0 ? a.errCode : t.errCode;
          if (_e23 && Number.isSafeInteger(_e23)) return {
            state: "rejected",
            errCode: _e23,
            errMsg: "string" == typeof a.errMsg && a.errMsg ? a.errMsg : t.errMsg || "\u63D0\u4EA4\u672A\u53D7\u7406\uFF0C\u8BF7\u4FEE\u6539\u540E\u91CD\u8BD5",
            contentMismatch: !0 === a.contentMismatch
          };
        }
        if (_c8 && "processing" === a.state) return {
          state: "processing",
          retryAfterMs: s(a.retryAfterMs) ? a.retryAfterMs : void 0
        };
        if (_c8 && "not_found" === a.state && t.ok) return {
          state: "not_found",
          retry: !0 === a.retryWithSameRequestId,
          reason: void 0 === a.notFoundReason || "" === a.notFoundReason || "no_record" === a.notFoundReason ? "no_record" : "resume_disabled" === a.notFoundReason || "expired" === a.notFoundReason ? a.notFoundReason : "invalid"
        };
        if (!r && t.ok && !i.submitResponseV2 && n(a.id)) return e.workId && e.workId !== a.id ? {
          state: "unknown",
          errMsg: "\u63D0\u4EA4\u7ED3\u679C\u7684\u4F5C\u54C1\u4E0D\u5339\u914D\uFF0C\u8BF7\u91CD\u65B0\u786E\u8BA4"
        } : {
          state: "accepted",
          workId: a.id,
          version: e.reissued ? void 0 : e.contentVersion,
          superseded: !1,
          contentMismatch: !1,
          workMissing: !1
        };
      }
      return r || 16027 !== t.errCode && 16028 !== t.errCode ? {
        state: "unknown",
        errMsg: t.errMsg || "\u63D0\u4EA4\u7ED3\u679C\u6682\u672A\u786E\u8BA4"
      } : {
        state: "processing"
      };
    }, i.updatePendingRetention = function (t, e) {
      o(e) && e.requestId === t.requestId && (s(e.retentionUntilMs) && e.retentionUntilMs > 0 && (t.retentionUntilMs = e.retentionUntilMs), s(e.retentionDays) && e.retentionDays > 0 && (t.retentionDays = e.retentionDays));
    }, i.pendingDeadline = g, i.pendingCanRetry = function (t, e, i) {
      var o = g(t);
      return !!t.body && !!o && i <= o && "not_found" === (null == e ? void 0 : e.state) && e.retry && ("no_record" === e.reason || "resume_disabled" === e.reason);
    }, i.draftSlot = b, i.bodyMatchesDraft = _, i.settledSavedState = function (t, e, i) {
      var o;
      var s = d(t);
      if ((null === (o = s.pending) || void 0 === o ? void 0 : o.requestId) !== e.requestId) return {
        state: s,
        cleared: !1
      };
      if (delete s.pending, "rejected" === i.state) return {
        state: s,
        cleared: !1
      };
      var n = b(s, e),
        r = !!n && !!i.version && i.version === String(n.contentVersion) && !i.contentMismatch && !!e.body && _(e.body, n);
      return r ? "first" === e.draftType ? delete s.firstDraft : e.workId && delete s.editDrafts[e.workId] : n && "first" === e.draftType && i.workId && (s.editDrafts[i.workId] ? n.workId = i.workId : (s.editDrafts[i.workId] = Object.assign(Object.assign({}, n), {
        type: "edit",
        workId: i.workId
      }), delete s.firstDraft)), {
        state: s,
        cleared: r
      };
    }, cc._RF.pop();
  }, {}],
  "spokesperson-types": [function (t, e, i) {
    "use strict";

    var o;
    function s(t) {
      if (!t) return 0;
      var e = 0;
      for (var _i32 = 0; _i32 < t.length; _i32++) n(t[_i32]) && e++;
      return e;
    }
    function n(t) {
      return "string" == typeof (null == t ? void 0 : t.url) && !!t.url.trim();
    }
    cc._RF.push(e, "60869tfPjhB8rLQJO6FOub0", "spokesperson-types"), Object.defineProperty(i, "__esModule", {
      value: !0
    }), i.hasSpokespersonBusinessContext = i.createEmptyDraft = i.isCodeFormatValid = i.collectSubmitImageUrls = i.isPhoneValid = i.isNameValid = i.keepValidMedias = i.isValidMedia = i.hasMedia = i.countValidMedia = i.isIntroValid = i.TOAST_IMAGE_LOAD_FAIL = i.TOAST_MEDIA_MAX = i.TOAST_ALREADY_SUBMITTED = i.TOAST_CODE_INVALID = i.TOAST_CODE_SENT = i.TOAST_CODE_REQUIRED = i.TOAST_PHONE_INVALID = i.TOAST_SUBMIT_OK = i.TOAST_INCOMPLETE = i.CODE_COUNTDOWN_SEC = i.PHONE_LEN = i.MAX_MEDIA = i.MAX_NAME_LEN = i.MAX_INTRO_LEN = i.SpokespersonStatus = void 0, function (t) {
      t[t.None = 0] = "None", t[t.Draft = 1] = "Draft", t[t.Submitting = 2] = "Submitting", t[t.Reviewing = 3] = "Reviewing", t[t.Rejected = 4] = "Rejected", t[t.Approved = 5] = "Approved";
    }(o = i.SpokespersonStatus || (i.SpokespersonStatus = {})), i.MAX_INTRO_LEN = 500, i.MAX_NAME_LEN = 20, i.MAX_MEDIA = 9, i.PHONE_LEN = 11, i.CODE_COUNTDOWN_SEC = 60, i.TOAST_INCOMPLETE = "\u8FD8\u6709\u4FE1\u606F\u672A\u586B\u5199\u54E6~", i.TOAST_SUBMIT_OK = "\u63D0\u4EA4\u6210\u529F\uFF0C\u6B63\u5728\u5BA1\u6838\u4E2D", i.TOAST_PHONE_INVALID = "\u8BF7\u8F93\u5165\u6B63\u786E\u7684\u624B\u673A\u53F7", i.TOAST_CODE_REQUIRED = "\u8BF7\u8F93\u5165\u9A8C\u8BC1\u7801", i.TOAST_CODE_SENT = "\u9A8C\u8BC1\u7801\u5DF2\u53D1\u9001", i.TOAST_CODE_INVALID = "\u9A8C\u8BC1\u7801\u9519\u8BEF\u6216\u5DF2\u8FC7\u671F", i.TOAST_ALREADY_SUBMITTED = "\u5DF2\u63D0\u4EA4\u5BA1\u6838", i.TOAST_MEDIA_MAX = "\u6700\u591A\u4E0A\u4F209\u4E2A\u54E6\uFF5E", i.TOAST_IMAGE_LOAD_FAIL = "\u52A0\u8F7D\u56FE\u7247\u5931\u8D25", i.isIntroValid = function (t) {
      var e = (t || "").trim();
      return e.length > 0 && e.length <= i.MAX_INTRO_LEN;
    }, i.countValidMedia = s, i.hasMedia = function (t) {
      return s(t) > 0;
    }, i.isValidMedia = n, i.keepValidMedias = function (t) {
      var e = [],
        o = t || [];
      for (var _s13 = 0; _s13 < o.length; _s13++) {
        var _t43 = o[_s13];
        if (n(_t43) && (e.push(_t43), e.length >= i.MAX_MEDIA)) break;
      }
      return e;
    }, i.isNameValid = function (t) {
      var e = (t || "").trim();
      return e.length > 0 && e.length <= i.MAX_NAME_LEN;
    }, i.isPhoneValid = function (t) {
      return /^1\d{10}$/.test(t || "");
    };
    var r = t("./spokesperson-submit-rules");
    Object.defineProperty(i, "collectSubmitImageUrls", {
      enumerable: !0,
      get: function get() {
        return r.collectSubmitImageUrls;
      }
    }), Object.defineProperty(i, "isCodeFormatValid", {
      enumerable: !0,
      get: function get() {
        return r.isCodeFormatValid;
      }
    }), i.createEmptyDraft = function () {
      return {
        intro: "",
        medias: [],
        name: "",
        phone: "",
        status: o.Draft
      };
    }, i.hasSpokespersonBusinessContext = function (t) {
      if (!t) return !1;
      var e = (t.activityId || "").trim(),
        i = (t.workId || "").trim();
      return e.length > 0 && i.length > 0;
    }, cc._RF.pop();
  }, {
    "./spokesperson-submit-rules": "spokesperson-submit-rules"
  }]
}, {}, ["dialog-spokesperson-access-rule", "dialog-spokesperson-activity-rule", "dialog-spokesperson-comment", "dialog-spokesperson-contact", "dialog-spokesperson-detail", "dialog-spokesperson-intro", "dialog-spokesperson-like", "dialog-spokesperson-mine", "dialog-spokesperson-work-item", "dialog-spokesperson-work", "spokesperson-avatar-load", "spokesperson-crop", "spokesperson-entrance", "spokesperson-http-client", "spokesperson-manager", "spokesperson-photo-platform", "spokesperson-photo", "spokesperson-sg-client", "spokesperson-submit-rules", "spokesperson-submit-state", "spokesperson-types"]);
//# sourceMappingURL=index.js.map 
 			}); 	require("subpackages/spokesperson-code-bundle/game.js");
 	
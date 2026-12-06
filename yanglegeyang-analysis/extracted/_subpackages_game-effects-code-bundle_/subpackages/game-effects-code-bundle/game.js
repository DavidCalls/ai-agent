
	var global = (function () { return this })();	if (!global && typeof GameGlobal !== 'undefined') global = GameGlobal;	var pluginInfoMap = {};	;	global.requirePlugin = global.requirePlugin || function(path) {		    var position = path.indexOf('/');    		var alias = '';    		var pagePath = '';    		if (position !== -1) {    		    alias = path.substr(0, position);    		    pagePath = path.substr(position + 1, path.length);    		}    		else {    		    alias = path;    		}    		if (pluginInfoMap.hasOwnProperty(alias)) {    		    var realPath = '';    		    if (pagePath.length === 0) {    		        realPath =  '__plugin__/' + pluginInfoMap[alias].appid;    		        return require(realPath);    		    } else {    		        realPath = '__plugin__/' + pluginInfoMap[alias].appid + '/' + pagePath;    		        return require(realPath);    		    }    		}    		else {    		    console.error('not found alias: ', alias);    		    throw new Error('Plugin ' + alias + ' is not defined.')    		}	};	define("subpackages/game-effects-code-bundle/game.js", function(require, module, exports){ 			
"use strict";

var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _createForOfIteratorHelper2 = require("../../@babel/runtime/helpers/createForOfIteratorHelper");
var _classCallCheck2 = require("../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../@babel/runtime/helpers/createClass");
var _possibleConstructorReturn2 = require("../../@babel/runtime/helpers/possibleConstructorReturn");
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
window.__require = function e(t, o, a) {
  function i(n, s) {
    if (!o[n]) {
      if (!t[n]) {
        var l = n.split("/");
        if (l = l[l.length - 1], !t[l]) {
          var c = "function" == typeof __require && __require;
          if (!s && c) return c(l, !0);
          if (r) return r(l, !0);
          throw new Error("Cannot find module '" + n + "'");
        }
        n = l;
      }
      var p = o[n] = {
        exports: {}
      };
      t[n][0].call(p.exports, function (e) {
        return i(t[n][1][e] || e);
      }, p, p.exports, e, t, o, a);
    }
    return o[n].exports;
  }
  for (var r = "function" == typeof __require && __require, n = 0; n < a.length; n++) i(a[n]);
  return i;
}({
  BlockSmashEffect: [function (e, t, o) {
    "use strict";

    cc._RF.push(t, "1d23aES0RRD3rK4cvMAAMOF", "BlockSmashEffect");
    var a = this && this.__decorate || function (e, t, o, a) {
      var i,
        r = arguments.length,
        n = r < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, o) : a;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, o, a);else for (var s = e.length - 1; s >= 0; s--) (i = e[s]) && (n = (r < 3 ? i(n) : r > 3 ? i(t, o, n) : i(t, o)) || n);
      return r > 3 && n && Object.defineProperty(t, o, n), n;
    };
    Object.defineProperty(o, "__esModule", {
      value: !0
    }), o.BlockSmashEffect = void 0;
    var i = e("../../../script-bundle/level-theme/core/level-theme-types"),
      r = e("../../../script-bundle/level-theme/level-theme-runtime-assets"),
      _cc$_decorator = cc._decorator,
      n = _cc$_decorator.ccclass,
      s = _cc$_decorator.property;
    var l = /*#__PURE__*/function (_cc$Component) {
      function l() {
        var _this2;
        _classCallCheck2(this, l);
        _this2 = _callSuper(this, l, arguments), _this2.smashSkl = null, _this2.defaultSkeletonData = null;
        return _this2;
      }
      _inherits2(l, _cc$Component);
      return _createClass2(l, [{
        key: "onLoad",
        value: function onLoad() {
          this.defaultSkeletonData = this.smashSkl.skeletonData;
        }
      }, {
        key: "showEffect",
        value: function showEffect(e) {
          var _this3 = this;
          this.node.active = !0, this.node.scale = 1;
          var t = r.default.get(i.LevelThemeSlot.BlockEliminateEffect) || this.defaultSkeletonData;
          this.smashSkl.skeletonData !== t && (this.smashSkl.skeletonData = t), this.smashSkl.setAnimation(0, "active", !1), this.smashSkl.setCompleteListener(function () {
            _this3.smashSkl.setCompleteListener(null), e && e();
          });
        }
      }, {
        key: "resetTheme",
        value: function resetTheme() {
          this.smashSkl.setCompleteListener(null), this.smashSkl.clearTracks(), this.smashSkl.skeletonData = this.defaultSkeletonData;
        }
      }]);
    }(cc.Component);
    a([s(sp.Skeleton)], l.prototype, "smashSkl", void 0), l = a([n], l), o.BlockSmashEffect = l, cc._RF.pop();
  }, {
    "../../../script-bundle/level-theme/core/level-theme-types": void 0,
    "../../../script-bundle/level-theme/level-theme-runtime-assets": void 0
  }],
  CrushAreaComboBlast: [function (e, t, o) {
    "use strict";

    cc._RF.push(t, "d5ad6V8lwdMGJYA1bCfIAy+", "CrushAreaComboBlast");
    var a = this && this.__decorate || function (e, t, o, a) {
      var i,
        r = arguments.length,
        n = r < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, o) : a;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, o, a);else for (var s = e.length - 1; s >= 0; s--) (i = e[s]) && (n = (r < 3 ? i(n) : r > 3 ? i(t, o, n) : i(t, o)) || n);
      return r > 3 && n && Object.defineProperty(t, o, n), n;
    };
    Object.defineProperty(o, "__esModule", {
      value: !0
    }), o.CrushAreaComboBlast = void 0;
    var _cc$_decorator2 = cc._decorator,
      i = _cc$_decorator2.ccclass,
      r = _cc$_decorator2.property;
    var n = /*#__PURE__*/function (_cc$Component2) {
      function n() {
        var _this4;
        _classCallCheck2(this, n);
        _this4 = _callSuper(this, n, arguments), _this4.dotParticles = [], _this4.dotSpriteFrames = [], _this4.starParticles = [], _this4.starSpriteFrames = [], _this4.frameSkl = null, _this4.aniPrefix = "3Eliminate_", _this4.finishEffect = null;
        return _this4;
      }
      _inherits2(n, _cc$Component2);
      return _createClass2(n, [{
        key: "showEffect",
        value: function showEffect(e) {
          var _this5 = this;
          this.cancelCompletion();
          var t = Math.floor(Math.random() * this.dotSpriteFrames.length),
            o = this.playParticles(this.dotParticles, this.dotSpriteFrames[t]),
            a = this.playParticles(this.starParticles, this.starSpriteFrames[t]);
          this.frameSkl.setAnimation(0, this.aniPrefix + (t + 1), !1), this.finishEffect = function () {
            _this5.finishEffect = null, e();
          }, this.scheduleOnce(this.finishEffect, Math.max(o, a));
        }
      }, {
        key: "onDisable",
        value: function onDisable() {
          this.cancelCompletion();
          var _iterator = _createForOfIteratorHelper2(this.dotParticles.concat(this.starParticles)),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var _e = _step.value;
              _e.resetSystem(), _e.stopSystem();
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          this.frameSkl.clearTracks(), this.frameSkl.setToSetupPose();
        }
      }, {
        key: "playParticles",
        value: function playParticles(e, t) {
          var o = 0;
          var _iterator2 = _createForOfIteratorHelper2(e),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var _a = _step2.value;
              _a.spriteFrame = t, _a.resetSystem(), o = Math.max(o, _a.duration + _a.life + _a.lifeVar);
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          return o;
        }
      }, {
        key: "cancelCompletion",
        value: function cancelCompletion() {
          this.finishEffect && (this.unschedule(this.finishEffect), this.finishEffect = null);
        }
      }]);
    }(cc.Component);
    a([r([cc.ParticleSystem])], n.prototype, "dotParticles", void 0), a([r([cc.SpriteFrame])], n.prototype, "dotSpriteFrames", void 0), a([r([cc.ParticleSystem])], n.prototype, "starParticles", void 0), a([r([cc.SpriteFrame])], n.prototype, "starSpriteFrames", void 0), a([r(sp.Skeleton)], n.prototype, "frameSkl", void 0), n = a([i], n), o.CrushAreaComboBlast = n, cc._RF.pop();
  }, {}],
  LevelEncourageTipEffect: [function (e, t, o) {
    "use strict";

    cc._RF.push(t, "d0d33lVhrhKxYUHWkHOutfr", "LevelEncourageTipEffect");
    var _a2,
      i = this && this.__decorate || function (e, t, o, a) {
        var i,
          r = arguments.length,
          n = r < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, o) : a;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, o, a);else for (var s = e.length - 1; s >= 0; s--) (i = e[s]) && (n = (r < 3 ? i(n) : r > 3 ? i(t, o, n) : i(t, o)) || n);
        return r > 3 && n && Object.defineProperty(t, o, n), n;
      },
      r = this && this.__awaiter || function (e, t, o, a) {
        return new (o || (o = Promise))(function (i, r) {
          function n(e) {
            try {
              l(a.next(e));
            } catch (t) {
              r(t);
            }
          }
          function s(e) {
            try {
              l(a.throw(e));
            } catch (t) {
              r(t);
            }
          }
          function l(e) {
            var t;
            e.done ? i(e.value) : (t = e.value, t instanceof o ? t : new o(function (e) {
              e(t);
            })).then(n, s);
          }
          l((a = a.apply(e, t || [])).next());
        });
      };
    Object.defineProperty(o, "__esModule", {
      value: !0
    }), o.LevelEncourageTipEffect = void 0;
    var n = e("../../../script-bundle/common/util"),
      _cc$_decorator3 = cc._decorator,
      s = _cc$_decorator3.ccclass,
      l = _cc$_decorator3.property;
    var c = /*#__PURE__*/_createClass2(function c() {
      _classCallCheck2(this, c);
      this.val = "", this.frame = null;
    });
    i([l()], c.prototype, "val", void 0), i([l(cc.SpriteFrame)], c.prototype, "frame", void 0), c = i([s("RichTextFramePair")], c);
    var p = _a2 = /*#__PURE__*/function (_cc$Component3) {
      function a() {
        var _this6;
        _classCallCheck2(this, a);
        _this6 = _callSuper(this, a, arguments), _this6.boardRoot = null, _this6.labelRoot = null, _this6.normalLabel = null, _this6.richTextSprite = null, _this6.effectRoot = null, _this6.effectSprite = null, _this6.richTextFramePairs = [], _this6.textTypeConfig = {
          0: [{
            type: 1,
            value: "\u672C\u5C40\u5DF2\u8D85\u8FC7\u4F60\u6700\u8FD1"
          }, {
            type: 2,
            value: "\u6700\u597D"
          }, {
            type: 1,
            value: "\u6210\u7EE9"
          }, {
            type: 2,
            value: "!"
          }],
          1: [{
            type: 1,
            value: "\u5DF2\u7ECF\u6E05\u6389"
          }, {
            type: 2,
            value: "\u4E00\u534A"
          }, {
            type: 1,
            value: "\u4E86"
          }, {
            type: 2,
            value: "!"
          }],
          2: [{
            type: 1,
            value: "\u5FEB\u63A5\u8FD1"
          }, {
            type: 2,
            value: "\u901A\u5173"
          }, {
            type: 1,
            value: "\u4E86"
          }, {
            type: 2,
            value: "!"
          }]
        };
        return _this6;
      }
      _inherits2(a, _cc$Component3);
      return _createClass2(a, [{
        key: "showEffect",
        value: function showEffect(e, t) {
          var _this7 = this;
          this.node.active = !0, this.node.scale = 0, this.node.opacity = 0, cc.tween(this.node).to(.3, {
            scale: 1,
            opacity: 255
          }, {
            easing: "backInOut"
          }).call(function () {
            _this7.effectRoot.width = _this7.labelRoot.width - 100, _this7.effectRoot.x = -_this7.effectRoot.width / 2, _this7.effectAnim().then(function () {
              cc.isValid(_this7.node, !0) && cc.tween(_this7.node).to(.2, {
                scale: 0,
                opacity: 0
              }, {
                easing: "backInOut"
              }).call(function () {
                _this7.labelRoot.destroyAllChildren(), _this7.node.active = !1, null == t || t();
              }).start();
            });
          }).start(), this.buildText(e);
        }
      }, {
        key: "buildText",
        value: function buildText(e) {
          var _this8 = this;
          this.labelRoot.destroyAllChildren();
          var t = this.textTypeConfig[e];
          var _loop = function _loop() {
            var e = t[_o];
            if (1 === e.type) {
              var _t = cc.instantiate(_this8.normalLabel.node);
              _t.active = !0, _t.parent = _this8.labelRoot, _t.getComponent(cc.Label).string = e.value;
            } else {
              var _t2 = cc.instantiate(_this8.richTextSprite.node);
              _t2.active = !0, _t2.parent = _this8.labelRoot;
              var _o2 = _this8.richTextFramePairs.find(function (t) {
                return t.val === e.value;
              });
              _o2 && (_t2.getComponent(cc.Sprite).spriteFrame = _o2.frame);
            }
          };
          for (var _o = 0; _o < t.length; _o++) {
            _loop();
          }
        }
      }, {
        key: "effectAnim",
        value: function effectAnim() {
          return r(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee() {
            var e, t, o, _this$effectRoot, i, r, s, _n, _e2, _i, _i2, _l, _c;
            return _regeneratorRuntime2().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  e = this.effectSprite.node, t = .5 * e.width, o = .5 * e.height, _this$effectRoot = this.effectRoot, i = _this$effectRoot.width, r = _this$effectRoot.height, s = i / 5;
                  for (_n = 0; _n < 5; _n++) {
                    _e2 = 2;
                    for (_i = 0; _i < _e2; _i++) {
                      _i2 = r / _e2, _l = s * _n + .5 * t + Math.random() * (s - t), _c = Math.random() * (_i2 - o);
                      this.playOneEffect({
                        dur: .5,
                        delay: .15 * Math.random(),
                        pos: cc.v3(_l, _c, 0),
                        color: _a2.effectColors[~~(Math.random() * _a2.effectColors.length)]
                      });
                    }
                  }
                  return _context.abrupt("return", n.default.sleep(2e3));
                case 3:
                case "end":
                  return _context.stop();
              }
            }, _callee, this);
          }));
        }
      }, {
        key: "playOneEffect",
        value: function playOneEffect(e) {
          var t = cc.instantiate(this.effectSprite.node);
          t.active = !0, t.parent = this.effectRoot, t.position = e.pos, t.y -= 20, t.color = e.color;
          var o = 2;
          var _a3 = function _a3() {
            return --o > 0 || t.destroy();
          };
          cc.tween(t).delay(e.delay).by(e.dur, {
            y: 80
          }, {
            easing: cc.easing.quadOut
          }).call(_a3).start(), cc.tween(t).delay(e.delay).to(.2 * e.dur, {
            opacity: 255
          }).delay(.3 * e.dur).to(.5 * e.dur, {
            opacity: 0
          }).call(_a3).start();
        }
      }], [{
        key: "effectColors",
        get: function get() {
          var _this9 = this;
          return 0 === this._effectColors.length && ["#30FF00", "#FFFC00", "#27A6FF", "#E827FF", "#FF277D", "#FF1C1C"].forEach(function (e) {
            var t = new cc.Color();
            cc.Color.fromHEX(t, e), _this9._effectColors.push(t);
          }), this._effectColors;
        }
      }]);
    }(cc.Component);
    p._effectColors = [], i([l(cc.Node)], p.prototype, "boardRoot", void 0), i([l(cc.Node)], p.prototype, "labelRoot", void 0), i([l(cc.Label)], p.prototype, "normalLabel", void 0), i([l(cc.Sprite)], p.prototype, "richTextSprite", void 0), i([l(cc.Node)], p.prototype, "effectRoot", void 0), i([l(cc.Sprite)], p.prototype, "effectSprite", void 0), i([l([c])], p.prototype, "richTextFramePairs", void 0), p = _a2 = i([s], p), o.LevelEncourageTipEffect = p, cc._RF.pop();
  }, {
    "../../../script-bundle/common/util": void 0
  }],
  PopTipBubbleComp: [function (e, t, o) {
    "use strict";

    cc._RF.push(t, "eed98wojxpGGZhFTjUzzQqq", "PopTipBubbleComp");
    var a = this && this.__decorate || function (e, t, o, a) {
      var i,
        r = arguments.length,
        n = r < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, o) : a;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, o, a);else for (var s = e.length - 1; s >= 0; s--) (i = e[s]) && (n = (r < 3 ? i(n) : r > 3 ? i(t, o, n) : i(t, o)) || n);
      return r > 3 && n && Object.defineProperty(t, o, n), n;
    };
    Object.defineProperty(o, "__esModule", {
      value: !0
    }), o.PopTipBubbleComp = void 0;
    var _cc$_decorator4 = cc._decorator,
      i = _cc$_decorator4.ccclass,
      r = _cc$_decorator4.property;
    var n = /*#__PURE__*/function (_cc$Component4) {
      function n() {
        var _this10;
        _classCallCheck2(this, n);
        _this10 = _callSuper(this, n, arguments), _this10.tipLbl = null;
        return _this10;
      }
      _inherits2(n, _cc$Component4);
      return _createClass2(n, [{
        key: "showTipBubble",
        value: function showTipBubble(e, t, o) {
          var _this11 = this;
          this.tipLbl.string = e, this.node.active = !0, cc.Tween.stopAllByTarget(this.node), this.node.scale = 0, cc.tween(this.node).to(.3, {
            scale: 1
          }, {
            easing: "backOut"
          }).delay(t).to(.2, {
            scale: 0
          }, {
            easing: "backIn"
          }).call(function () {
            _this11.node.active = !1, o && o();
          }).start();
        }
      }]);
    }(cc.Component);
    a([r(cc.Label)], n.prototype, "tipLbl", void 0), n = a([i], n), o.PopTipBubbleComp = n, cc._RF.pop();
  }, {}],
  "auxiliary-area": [function (e, t, o) {
    "use strict";

    cc._RF.push(t, "4b641FMNCxOrqi9ze8PYmyE", "auxiliary-area");
    var a = this && this.__decorate || function (e, t, o, a) {
      var i,
        r = arguments.length,
        n = r < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, o) : a;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, o, a);else for (var s = e.length - 1; s >= 0; s--) (i = e[s]) && (n = (r < 3 ? i(n) : r > 3 ? i(t, o, n) : i(t, o)) || n);
      return r > 3 && n && Object.defineProperty(t, o, n), n;
    };
    Object.defineProperty(o, "__esModule", {
      value: !0
    });
    var i = e("../../../script-bundle/common/spine"),
      r = e("../../../script-bundle/manager/skin-data-manager"),
      n = e("../../../script-bundle/utils/scattered-spine-setter"),
      _cc$_decorator5 = cc._decorator,
      s = _cc$_decorator5.ccclass,
      l = _cc$_decorator5.property;
    var c = /*#__PURE__*/function (_cc$Component5) {
      function c() {
        var _this12;
        _classCallCheck2(this, c);
        _this12 = _callSuper(this, c, arguments), _this12.sheep = null, _this12.dabian = null, _this12.sheepBox = null, _this12.playing = !1, _this12.complete = null, _this12.runRight = !1;
        return _this12;
      }
      _inherits2(c, _cc$Component5);
      return _createClass2(c, [{
        key: "onLoad",
        value: function onLoad() {
          this.dabian.node.active = !1, this.sheepBox.active = !1, this.sheepBox.opacity = 0;
        }
      }, {
        key: "play",
        value: function play(e, t) {
          var _this13 = this;
          if (this.playing) return;
          if (this.complete = t || null, this.playing = !0, null === e) return this.dabian.node.active = !0, void this.dabian.play("animation", 1, function () {
            return _this13.onAnimationFinished();
          });
          var o = e > 0 ? e : 1,
            a = r.default.instance.getOnceSkinOriginalData(o),
            i = r.default.instance.getGroupSkin(a.spSkin),
            n = this.node.convertToWorldSpaceAR(cc.Vec3.ZERO),
            s = cc.view.getVisibleOrigin().x + cc.view.getVisibleSize().width / 2;
          this.runRight = n.x > s, this.sheep.node.scaleX = Math.abs(this.sheep.node.scaleX) * (this.runRight ? 1 : -1), this.sheep.setSkin(i, function () {
            cc.isValid(_this13.node, !0) && (_this13.sheepBox.opacity = 255, _this13.sheep.setCompleteListener(function (e) {
              "Drop2" === e.animation.name && cc.isValid(_this13.node, !0) && (_this13.sheep.setCompleteListener(null), _this13.runOutOfScreen());
            }), _this13.sheep.play("Drop2", 1));
          }), this.sheepBox.active = !0;
        }
      }, {
        key: "runOutOfScreen",
        value: function runOutOfScreen() {
          var _this14 = this;
          this.sheep.play("Run1", 0);
          var e = this.sheepBox.convertToWorldSpaceAR(cc.Vec3.ZERO),
            t = this.sheep.node.getBoundingBoxToWorld(),
            o = cc.view.getVisibleOrigin().x,
            a = this.runRight ? o + cc.view.getVisibleSize().width + Math.max(0, e.x - t.xMin) + 100 : o - Math.max(0, t.xMax - e.x) - 100,
            i = cc.v3(a, e.y),
            r = this.node.convertToNodeSpaceAR(i),
            n = Math.abs(e.x - i.x) / 600;
          cc.tween(this.sheepBox).to(n, {
            x: r.x
          }).call(function () {
            return _this14.onAnimationFinished();
          }).start();
        }
      }, {
        key: "onAnimationFinished",
        value: function onAnimationFinished() {
          var e = this.complete;
          this.complete = null, e ? e() : cc.isValid(this.node, !0) && this.node.destroy();
        }
      }, {
        key: "onDestroy",
        value: function onDestroy() {
          this.complete = null, cc.Tween.stopAllByTarget(this.sheepBox), cc.isValid(this.sheep) && this.sheep.setCompleteListener(null), cc.isValid(this.dabian) && this.dabian.setCompleteCb();
        }
      }]);
    }(cc.Component);
    a([l({
      type: n.ScatteredSpineSetter,
      tooltip: "\u7F8A\u76AE"
    })], c.prototype, "sheep", void 0), a([l({
      type: i.default,
      tooltip: "\u7C91\u7C91\u6F14\u51FA\uFF0Canimation \u64AD\u653E\u4E00\u6B21\u540E\u7ED3\u675F"
    })], c.prototype, "dabian", void 0), a([l({
      type: cc.Node,
      tooltip: "\u7F8A\u8282\u70B9box"
    })], c.prototype, "sheepBox", void 0), c = a([s], c), o.default = c, cc._RF.pop();
  }, {
    "../../../script-bundle/common/spine": void 0,
    "../../../script-bundle/manager/skin-data-manager": void 0,
    "../../../script-bundle/utils/scattered-spine-setter": void 0
  }],
  "block-reveal-effect": [function (e, t, o) {
    "use strict";

    cc._RF.push(t, "020d54x+NxBM55KJcAMVIB5", "block-reveal-effect"), Object.defineProperty(o, "__esModule", {
      value: !0
    }), o.playBlockReveal = o.rowMajorRevealTargets = void 0;
    var a = e("./effect-drivers");
    o.rowMajorRevealTargets = function (e) {
      return e.map(function (e) {
        return {
          target: e,
          pos: e.node.convertToWorldSpaceAR(cc.v3())
        };
      }).sort(function (e, t) {
        return Math.abs(e.pos.y - t.pos.y) > .01 ? t.pos.y - e.pos.y : e.pos.x - t.pos.x;
      }).map(function (e) {
        return e.target;
      });
    }, o.playBlockReveal = function (e) {
      var _e$data = e.data,
        t = _e$data.target,
        o = _e$data.delay,
        i = t.node;
      e.node.active = !1, e.after(o, function () {
        if (!t.isCurrent()) return void e.complete();
        var o = i.scaleX,
          r = i.scaleY;
        var n = !0;
        var s = [],
          l = function l() {
            return e.complete();
          };
        i.on(cc.Node.EventType.TOUCH_START, l), e.onCleanup(function () {
          s.forEach(function (e) {
            return e.stop();
          }), cc.isValid(i, !0) && (i.off(cc.Node.EventType.TOUCH_START, l), n && (i.scaleX = o, i.scaleY = r));
        }), e.alive && t.isCurrent() ? a.playSpine({
          node: e.node,
          data: {
            animation: "animation",
            startTime: 0
          },
          get alive() {
            return e.alive;
          },
          complete: e.complete,
          after: e.after,
          onCleanup: e.onCleanup
        }) : e.complete(), function (e) {
          s.push(e), e.start();
        }(cc.tween(i).to(.1, {
          scaleX: .6 * o,
          scaleY: .6 * r
        }, {
          easing: "sineInOut"
        }).to(.1333, {
          scaleX: 1.1 * o,
          scaleY: 1.1 * r
        }, {
          easing: "sineInOut"
        }).to(.3333 - .2333, {
          scaleX: .95 * o,
          scaleY: .95 * r
        }, {
          easing: "sineInOut"
        }).to(.4333 - .3333, {
          scaleX: o,
          scaleY: r
        }, {
          easing: "sineInOut"
        }).call(function () {
          n = !1;
        }));
      });
    }, cc._RF.pop();
  }, {
    "./effect-drivers": "effect-drivers"
  }],
  "effect-catalog-entry": [function (e, t, o) {
    "use strict";

    cc._RF.push(t, "117cdp3QKVIPq9XtMqK2mm4", "effect-catalog-entry");
    var a = this && this.__decorate || function (e, t, o, a) {
      var i,
        r = arguments.length,
        n = r < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, o) : a;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, o, a);else for (var s = e.length - 1; s >= 0; s--) (i = e[s]) && (n = (r < 3 ? i(n) : r > 3 ? i(t, o, n) : i(t, o)) || n);
      return r > 3 && n && Object.defineProperty(t, o, n), n;
    };
    Object.defineProperty(o, "__esModule", {
      value: !0
    }), o.EffectCatalogEntry = void 0;
    var i = e("./effect-drivers"),
      _cc$_decorator6 = cc._decorator,
      r = _cc$_decorator6.ccclass,
      n = _cc$_decorator6.property,
      s = cc.Enum({
        Spine: 0,
        Particle: 1
      });
    var l = /*#__PURE__*/function () {
      function l() {
        _classCallCheck2(this, l);
        this.id = "", this.prefab = null, this.driver = 0, this.animation = "animation", this.duration = 2, this.loop = !1;
      }
      return _createClass2(l, [{
        key: "register",
        value: function register(e) {
          var _this15 = this;
          e.register(this.id, {
            prefab: this.prefab,
            timeout: Math.max(15, this.duration + 5),
            play: function play(e) {
              if (1 === _this15.driver) i.playParticles(Object.assign(Object.assign({}, e), {
                data: {
                  duration: _this15.duration
                }
              }));else {
                var _t3 = e.data || {};
                i.playSpine(Object.assign(Object.assign({}, e), {
                  data: Object.assign({
                    animation: _this15.animation,
                    duration: _this15.duration,
                    loop: _this15.loop
                  }, _t3)
                }));
              }
            }
          });
        }
      }]);
    }();
    a([n()], l.prototype, "id", void 0), a([n(cc.Prefab)], l.prototype, "prefab", void 0), a([n({
      type: s
    })], l.prototype, "driver", void 0), a([n()], l.prototype, "animation", void 0), a([n()], l.prototype, "duration", void 0), a([n()], l.prototype, "loop", void 0), l = a([r("GameEffectCatalogEntry")], l), o.EffectCatalogEntry = l, cc._RF.pop();
  }, {
    "./effect-drivers": "effect-drivers"
  }],
  "effect-drivers": [function (e, t, o) {
    "use strict";

    cc._RF.push(t, "c877cBs2FJNHrnBpJmAuc1A", "effect-drivers"), Object.defineProperty(o, "__esModule", {
      value: !0
    }), o.playParticles = o.playSpine = void 0, o.playSpine = function (e) {
      var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : e.complete;
      var o = function o() {
        e.node.active = !0;
        var o = e.node.getComponent(sp.Skeleton) || e.node.getComponentInChildren(sp.Skeleton);
        if (!o) throw new Error("Spine effect requires sp.Skeleton");
        var a = o.setAnimation(0, e.data.animation, !!e.data.loop);
        if (e.data.startTime && a && (a.trackTime = e.data.startTime), e.data.loop) {
          if (!(e.data.duration > 0)) throw new Error("Loop effect requires duration > 0");
          e.after(e.data.duration, t);
        } else o.setCompleteListener(function () {
          e.alive && (o.setCompleteListener(null), t());
        });
        e.onCleanup(function () {
          cc.isValid(o, !0) && o.setCompleteListener(null);
        });
      };
      e.data.delay ? (e.node.active = !1, e.after(e.data.delay, o)) : o();
    }, o.playParticles = function (e) {
      e.node.getComponentsInChildren(cc.ParticleSystem).forEach(function (e) {
        return e.resetSystem();
      }), e.after(e.data.duration, e.complete);
    }, cc._RF.pop();
  }, {}],
  "effect-number-label": [function (e, t, o) {
    "use strict";

    cc._RF.push(t, "7e77e0XrOFOu5Jzp+lZa88a", "effect-number-label");
    var a = this && this.__decorate || function (e, t, o, a) {
      var i,
        r = arguments.length,
        n = r < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, o) : a;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, o, a);else for (var s = e.length - 1; s >= 0; s--) (i = e[s]) && (n = (r < 3 ? i(n) : r > 3 ? i(t, o, n) : i(t, o)) || n);
      return r > 3 && n && Object.defineProperty(t, o, n), n;
    };
    Object.defineProperty(o, "__esModule", {
      value: !0
    });
    var _cc$_decorator7 = cc._decorator,
      i = _cc$_decorator7.ccclass,
      r = _cc$_decorator7.property;
    var n = /*#__PURE__*/function (_cc$Component6) {
      function n() {
        var _this16;
        _classCallCheck2(this, n);
        _this16 = _callSuper(this, n, arguments), _this16.frontFrames = [], _this16.backFrames = [], _this16.fontSize = 90, _this16.root = null;
        return _this16;
      }
      _inherits2(n, _cc$Component6);
      return _createClass2(n, [{
        key: "value",
        set: function set(e) {
          var _this17 = this;
          this.root && this.root.destroy(), this.root = new cc.Node("Digits"), this.root.parent = this.node;
          var t = new cc.Node("Back"),
            o = new cc.Node("Front");
          t.parent = this.root, o.parent = this.root;
          var a = 0,
            i = 0;
          var _iterator3 = _createForOfIteratorHelper2(e),
            _step3;
          try {
            var _loop2 = function _loop2() {
              var r = _step3.value;
              var e = _this17.frontFrames[Number(r)];
              if (!e) return 1; // continue
              i || (i = _this17.fontSize / e.getOriginalSize().height);
              var _n2 = e.getOriginalSize().width * i;
              [_this17.backFrames[Number(r)], e].forEach(function (e, s) {
                if (!e) return;
                var l = new cc.Node(r);
                l.parent = s ? o : t;
                var c = l.addComponent(cc.Sprite);
                c.sizeMode = cc.Sprite.SizeMode.RAW, c.trim = !1, c.spriteFrame = e, l.setScale(i), l.x = a + _n2 / 2;
              }), a += _n2;
            };
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              if (_loop2()) continue;
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
          this.root.x = -a * this.node.anchorX, this.node.setContentSize(a, this.fontSize);
        }
      }]);
    }(cc.Component);
    a([r([cc.SpriteFrame])], n.prototype, "frontFrames", void 0), a([r([cc.SpriteFrame])], n.prototype, "backFrames", void 0), a([r], n.prototype, "fontSize", void 0), n = a([i], n), o.default = n, cc._RF.pop();
  }, {}],
  "effect-player": [function (e, t, o) {
    "use strict";

    function a(e) {
      return {
        node: null,
        finished: Promise.resolve(e),
        cancel: function cancel() {}
      };
    }
    function i(e) {
      cc.Tween.stopAllByTarget(e), e.getComponents(cc.Component).forEach(function (e) {
        e.unscheduleAllCallbacks(), cc.Tween.stopAllByTarget(e);
      });
      var t = e.getComponent(cc.Animation);
      t && t.stop();
      var o = e.getComponent(sp.Skeleton);
      o && (o.setCompleteListener(null), o.clearTracks());
      var a = e.getComponent(cc.ParticleSystem);
      a && a.stopSystem(), e.children.forEach(i);
    }
    cc._RF.push(t, "1a36emC5eNMHrkK75Pz8Vhy", "effect-player"), Object.defineProperty(o, "__esModule", {
      value: !0
    }), o.EffectPlayer = void 0, o.EffectPlayer = /*#__PURE__*/function () {
      function _class(e) {
        _classCallCheck2(this, _class);
        this.scheduler = e, this.definitions = new Map(), this.active = new Map(), this.disposed = !1;
      }
      return _createClass2(_class, [{
        key: "register",
        value: function register(e, t) {
          if (this.disposed || this.definitions.has(e) || !t.prefab) throw new Error("[EffectPlayer] Invalid or duplicate definition: ".concat(e));
          this.definitions.set(e, t);
        }
      }, {
        key: "play",
        value: function play(e, t, o) {
          var _this18 = this;
          var r, n;
          var s = this.definitions.get(e);
          if (this.disposed || !s || !cc.isValid(t.parent, !0)) return a(this.disposed ? "cancelled" : "failed");
          var l;
          try {
            l = cc.instantiate(s.prefab);
          } catch (m) {
            return cc.error("[EffectPlayer] Cannot instantiate ".concat(e), m), a("failed");
          }
          var c,
            p = !1;
          var f = new Promise(function (e) {
              return c = e;
            }),
            d = [],
            h = function h(t) {
              if (!p) {
                p = !0, _this18.active.delete(l), d.splice(0).reverse().forEach(function (e) {
                  try {
                    e();
                  } catch (m) {
                    cc.error("[EffectPlayer] Cleanup failed", m);
                  }
                });
                try {
                  cc.isValid(l, !0) && (i(l), l.removeFromParent(!1), l.destroy());
                } catch (m) {
                  cc.error("[EffectPlayer] Cannot destroy ".concat(e), m), t = "failed", cc.isValid(l, !0) && l.destroy();
                } finally {
                  c(t);
                }
              }
            },
            u = {
              node: l,
              data: o,
              get alive() {
                return !p && cc.isValid(l, !0);
              },
              complete: function complete() {
                return h("completed");
              },
              after: function after(t, o) {
                if (p) return;
                var a = function a() {
                  if (u.alive) try {
                    o();
                  } catch (m) {
                    cc.error("[EffectPlayer] ".concat(e), m), h("failed");
                  }
                };
                _this18.scheduler.scheduleOnce(a, Math.max(0, t)), d.push(function () {
                  return _this18.scheduler.unschedule(a);
                });
              },
              onCleanup: function onCleanup(e) {
                p ? e() : d.push(e);
              }
            };
          this.active.set(l, h);
          try {
            l.parent = t.parent, l.active = !0, t.worldPosition ? l.position = t.parent.convertToNodeSpaceAR(t.worldPosition) : t.position ? l.position = t.position : t.preservePrefabPosition || (l.position = cc.v3()), l.zIndex = null !== (r = t.zIndex) && void 0 !== r ? r : 0, u.after(null !== (n = s.timeout) && void 0 !== n ? n : 15, function () {
              return h("failed");
            }), s.play(u);
          } catch (m) {
            cc.error("[EffectPlayer] ".concat(e), m), h("failed");
          }
          return {
            node: l,
            finished: f,
            cancel: function cancel() {
              return h("cancelled");
            }
          };
        }
      }, {
        key: "update",
        value: function update() {
          this.active.forEach(function (e, t) {
            cc.isValid(t, !0) || e("cancelled");
          });
        }
      }, {
        key: "dispose",
        value: function dispose() {
          this.disposed || (this.disposed = !0, this.active.forEach(function (e) {
            return e("cancelled");
          }), this.definitions.clear());
        }
      }, {
        key: "snapshot",
        get: function get() {
          return {
            active: this.active.size,
            disposed: this.disposed
          };
        }
      }]);
    }(), cc._RF.pop();
  }, {}],
  gameEffectMgrComp: [function (e, t, o) {
    "use strict";

    cc._RF.push(t, "7744dBNq5lG86ejEfsRbp8U", "gameEffectMgrComp");
    var a = this && this.__decorate || function (e, t, o, a) {
      var i,
        r = arguments.length,
        n = r < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, o) : a;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, o, a);else for (var s = e.length - 1; s >= 0; s--) (i = e[s]) && (n = (r < 3 ? i(n) : r > 3 ? i(t, o, n) : i(t, o)) || n);
      return r > 3 && n && Object.defineProperty(t, o, n), n;
    };
    Object.defineProperty(o, "__esModule", {
      value: !0
    }), o.GameEffectMgrComp = void 0;
    var i = e("../../../script-bundle/game/runtime/game-runtime"),
      r = e("../../../script-bundle/game/effects/game-effects"),
      n = e("../runtime/effect-catalog-entry"),
      s = e("../runtime/effect-player"),
      l = e("../runtime/effect-drivers"),
      c = e("./PopTipBubbleComp"),
      p = e("../../../script-bundle/common/enumConfig"),
      f = e("../../../script-bundle/common/sdk"),
      d = e("../../shared-effects-code-bundle/ConfettiParticleMotion"),
      h = e("../../../script-bundle/manager/ab-test-manager"),
      u = e("../../../script-bundle/audio/audio-manager"),
      m = e("../../../script-bundle/manager/event/event-bus"),
      y = e("./LevelEncourageTipEffect"),
      v = e("./BlockSmashEffect"),
      b = e("./CrushAreaComboBlast"),
      g = e("../../../script-bundle/manager/data-manager"),
      E = e("../../../script-bundle/manager/settings-manager"),
      S = e("../runtime/effect-number-label"),
      C = e("../../../script-bundle/level-theme/core/level-theme-types"),
      P = e("../../../script-bundle/level-theme/level-theme-runtime-assets"),
      k = e("../../../script-bundle/manager/skin-data-manager"),
      _ = e("./auxiliary-area"),
      T = e("../../../script-bundle/common/dataTs"),
      B = e("../runtime/block-reveal-effect"),
      _cc$_decorator8 = cc._decorator,
      A = _cc$_decorator8.ccclass,
      x = _cc$_decorator8.property;
    var F = /*#__PURE__*/_createClass2(function F() {
      _classCallCheck2(this, F);
      this.container = null, this.particlePrefab = null, this.zIndex = 0;
    });
    a([x(cc.Node)], F.prototype, "container", void 0), a([x(cc.Prefab)], F.prototype, "particlePrefab", void 0), a([x(cc.Integer)], F.prototype, "zIndex", void 0), F = a([A("GameEffectParam")], F);
    var w = [{
      content: h.ABTestContentEnum.auxiliaryArea5,
      threshold: .5,
      afterThresholdSkin: "white"
    }, {
      content: h.ABTestContentEnum.auxiliaryArea6,
      threshold: .8,
      afterThresholdSkin: "white"
    }, {
      content: h.ABTestContentEnum.auxiliaryArea7,
      threshold: .5,
      afterThresholdSkin: "random"
    }, {
      content: h.ABTestContentEnum.auxiliaryArea8,
      threshold: .8,
      afterThresholdSkin: "random"
    }];
    var R = /*#__PURE__*/function (_cc$Component7) {
      function R() {
        var _this19;
        _classCallCheck2(this, R);
        _this19 = _callSuper(this, R, arguments), _this19.blockCrushParam = null, _this19.blockBricksParam = null, _this19.revealFourParam = null, _this19.almostFailParam = null, _this19.dangerAllEliminateParam = null, _this19.meetBottomParam = null, _this19.bubbleTipParam = null, _this19.guideHandParam = null, _this19.smoke1Param = null, _this19.smoke2Param = null, _this19.comboEffectParam = null, _this19.comboCountEffectParam = null, _this19.levelEncourageTipParam = null, _this19.comboBlastParam = null, _this19.blockTailEffectTpl = null, _this19.rainbowTailEffectTpl = null, _this19.randomPropEffectTpl = null, _this19.propEffectTpl = null, _this19.auxiliaryAreaTpl = null, _this19.comboCountNames = ["None", "Good", "Great", "Amazing", "Perfect", "Unbelievable"], _this19._effectStateMap = {
          blockCrush: !1,
          blockBricks: !0,
          revealFour: !0,
          almostFail: !0,
          dangerAllEliminate: !0,
          meetBottomEffect: !1,
          comboEffect: !0,
          comboBlastEffect: !0,
          propEffect: !0,
          oneToFourEffect: !0
        }, _this19.soundClips = [], _this19.soundNames = ["combo", "crush", "block_bricks", "reveal_four", "almost_fail", "danger_all_eliminate", "meet_bottom"], _this19.extraEffects = [], _this19.oneToFourEffectTpl = null, _this19.revealHandles = new Map(), _this19.unbind = null, _this19.initialized = !1, _this19.disposed = !1, _this19.bindings = [], _this19.initEffectState = function () {
          _this19.applyBlockEffectDefault(), _this19.onSetupStatusChange();
          var e = h.default.instance.hasContent(h.ABTestContentEnum.BlockMeetBottom);
          _this19._effectStateMap.meetBottomEffect = e;
          var t = h.default.instance.hasContent(h.ABTestContentEnum.ComboEffect);
          _this19._effectStateMap.comboEffect = t;
          var o = parseInt(T.default.getUserData().registerTime);
          _this19._effectStateMap.propEffect = o >= new Date(2026, 7, 25).getTime(), _this19._effectStateMap.oneToFourEffect = h.default.instance.hasContent(h.ABTestContentEnum.oneToFourEffect), _this19._effectStateMap.comboBlastEffect = h.default.instance.hasContent(h.ABTestContentEnum.ComboBlast);
        };
        return _this19;
      }
      _inherits2(R, _cc$Component7);
      return _createClass2(R, [{
        key: "ready",
        get: function get() {
          return this.initialized && !this.disposed;
        }
      }, {
        key: "onLoad",
        value: function onLoad() {
          var _this20 = this;
          this.player = new s.EffectPlayer(this), this.registerEffects(), this.extraEffects.forEach(function (e) {
            return e.register(_this20.player);
          }), this.unbind = r.GameEffects.bind(function (e) {
            return _this20.player.play(e.id, e, e.data);
          }), this.bindings = [{
            event: m.BlockEliminateEvent,
            listener: this._onBlockEliminate
          }, {
            event: m.BlocksMeetBottomEvent,
            listener: this._meetBottomEffect
          }, {
            event: m.BlockAlmostFailEvent,
            listener: this._almostFail
          }, {
            event: m.BlockDangerAllEliminateEvent,
            listener: this._dangerAllEliminate
          }, {
            event: m.BlockNewRevealEvent,
            listener: this._revealFour
          }, {
            event: m.TipBubbleAtWorldPosEvent,
            listener: this._tipBubbleAtWorldPos
          }, {
            event: m.GuideHandAtWorldPosEvent,
            listener: this._guideHandAtWorldPos
          }, {
            event: m.ShowSmokeAtWorldPosEvent,
            listener: this._onShowSmoke
          }, {
            event: m.AttachBlockTailEffectEvent,
            listener: this._attachBlockTailEffect
          }, {
            event: m.EliminateComboEvent,
            listener: this._eliminateCombo
          }, {
            event: m.RandomPropEffectEvent,
            listener: this._showRandomPropEffectInNode
          }, {
            event: m.LevelEncourageTipEffectEvent,
            listener: this._levelEncourageTip
          }, {
            event: m.PropEffectEvent,
            listener: this._propEffect
          }, {
            event: m.AuxiliaryAreaClearedEvent,
            listener: this._auxiliaryAreaCleared
          }], this.bindings.forEach(function (e) {
            return e.event.on(e.listener, _this20);
          }), this.initEffectState(), h.default.instance.onInfoUpdated(this.initEffectState), cc.game.on(p.EMITKEY.BEGINGAME, this.onGameStart, this), this.onGameStart(), this.initialized = !0;
        }
      }, {
        key: "update",
        value: function update() {
          var _this21 = this;
          var e;
          this.revealHandles.forEach(function (e, t) {
            e.isCurrent() && _this21._effectStateMap.revealFour || (t.cancel(), _this21.revealHandles.delete(t));
          }), null === (e = this.player) || void 0 === e || e.update();
        }
      }, {
        key: "onDisable",
        value: function onDisable() {
          this.dispose();
        }
      }, {
        key: "onDestroy",
        value: function onDestroy() {
          this.dispose();
        }
      }, {
        key: "dispose",
        value: function dispose() {
          var _this22 = this;
          var e, t, o;
          this.disposed || (this.disposed = !0, null === (e = this.unbind) || void 0 === e || e.call(this), this.unbind = null, this.bindings.forEach(function (e) {
            return e.event.off(e.listener, _this22);
          }), this.bindings = [], null === (t = this.disposeSettings) || void 0 === t || t.call(this), this.disposeSettings = void 0, h.default.instance.offInfoUpdated(this.initEffectState), cc.game.off(p.EMITKEY.BEGINGAME, this.onGameStart, this), null === (o = this.player) || void 0 === o || o.dispose(), this.revealHandles.clear(), this.soundNames.forEach(function (e) {
            return u.default.stopSfxByPath("game-effects/".concat(e));
          }));
        }
      }, {
        key: "registerEffects",
        value: function registerEffects() {
          var _this23 = this;
          var e;
          this.player.register("crush", {
            prefab: this.blockCrushParam.particlePrefab,
            play: l.playParticles
          }), this.player.register("bricks", {
            prefab: this.blockBricksParam.particlePrefab,
            play: function play(e) {
              var t = e.node.getComponent(v.BlockSmashEffect);
              e.onCleanup(function () {
                cc.isValid(t, !0) && t.resetTheme();
              }), t.showEffect(e.complete);
            }
          }), this.player.register("oneToFour", {
            prefab: this.oneToFourEffectTpl,
            play: B.playBlockReveal
          }), this.player.register("reveal", {
            prefab: this.revealFourParam.particlePrefab,
            play: l.playSpine
          }), this.player.register("almostFail", {
            prefab: this.almostFailParam.particlePrefab,
            play: function play(e) {
              l.playSpine(e, function () {
                cc.tween(e.node).to(.2, {
                  scale: 0
                }, {
                  easing: "backIn"
                }).call(e.complete).start();
              });
            }
          }), this.player.register("dangerClear", {
            prefab: this.dangerAllEliminateParam.particlePrefab,
            play: l.playSpine
          }), this.player.register("random", {
            prefab: this.randomPropEffectTpl,
            play: l.playSpine
          }), this.player.register("prop", {
            prefab: this.propEffectTpl,
            play: l.playSpine
          }), this.player.register("comboWord", {
            prefab: this.comboEffectParam.particlePrefab,
            play: function play(e) {
              var t = e.node.getComponent(sp.Skeleton) || e.node.getComponentInChildren(sp.Skeleton);
              null == t || t.setAnimation(0, e.data, !1), cc.tween(e.node).delay(.8).to(.1, {
                opacity: 0
              }).call(e.complete).start();
            }
          }), this.player.register("comboCount", {
            prefab: this.comboCountEffectParam.particlePrefab,
            play: function play(e) {
              var t = e.node.getComponent(S.default) || e.node.getComponentInChildren(S.default);
              t && (t.value = String(e.data));
              var o = e.node.getComponent(sp.Skeleton) || e.node.getComponentInChildren(sp.Skeleton);
              null == o || o.setAnimation(0, "animation", !1);
              var a = _this23.comboCountEffectParam.container,
                i = a.width / 2,
                r = -a.height / 2 + 400;
              e.node.position = cc.v3(i + e.node.width, r), cc.tween(e.node).to(.2, {
                x: i - e.node.width / 2
              }, {
                easing: "sineOut"
              }).call(function () {
                return _this23.playSound("combo");
              }).delay(.5).to(.1, {
                opacity: 0,
                y: r + 80
              }).call(e.complete).start();
            }
          }), (null === (e = this.comboBlastParam) || void 0 === e ? void 0 : e.particlePrefab) && this.player.register("comboBlast", {
            prefab: this.comboBlastParam.particlePrefab,
            play: function play(e) {
              return e.node.getComponent(b.CrushAreaComboBlast).showEffect(e.complete);
            }
          }), this.player.register("bubble", {
            prefab: this.bubbleTipParam.particlePrefab,
            timeout: 120,
            play: function play(e) {
              e.node.getComponent(c.PopTipBubbleComp).showTipBubble(e.data.text, e.data.time, e.complete);
            }
          }), this.player.register("guide", {
            prefab: this.guideHandParam.particlePrefab,
            timeout: 120,
            play: function play(e) {
              var t = e.node.getComponent(sp.Skeleton) || e.node.getComponentInChildren(sp.Skeleton);
              null == t || t.setAnimation(0, "1Hand".concat(e.data.type), !0), e.after(e.data.time, e.complete), e.data.hide && (cc.game.once(p.EMITKEY.GLOBAL_TOUCH, e.complete), e.onCleanup(function () {
                return cc.game.off(p.EMITKEY.GLOBAL_TOUCH, e.complete);
              }));
            }
          }), this.player.register("encourage", {
            prefab: this.levelEncourageTipParam.particlePrefab,
            play: function play(e) {
              e.node.getComponent(y.LevelEncourageTipEffect).showEffect(e.data, e.complete);
            }
          }), this.player.register("confetti", {
            prefab: this.meetBottomParam.particlePrefab,
            play: function play(e) {
              e.after(e.data, function () {
                return e.node.getComponentsInChildren(d.default).forEach(function (e) {
                  return e.play();
                });
              }), e.after(e.data + 3, e.complete);
            }
          });
          var t = function t(e) {
            e.node.setSiblingIndex(0), e.after(e.data, function () {
              var t = e.node.getComponent(cc.ParticleSystem) || e.node.getComponentInChildren(cc.ParticleSystem);
              null == t || t.resetSystem(), e.after(1, e.complete);
            });
          };
          this.player.register("tail", {
            prefab: this.blockTailEffectTpl,
            play: t
          }), this.player.register("rainbowTail", {
            prefab: this.rainbowTailEffectTpl,
            play: t
          }), this.player.register("auxiliary", {
            prefab: this.auxiliaryAreaTpl,
            play: function play(e) {
              e.node.getComponent(_.default).play(e.data, e.complete);
            }
          });
        }
      }, {
        key: "playSound",
        value: function playSound(e) {
          var t = this.soundClips[this.soundNames.indexOf(e)];
          !this.disposed && t && u.default.playLoadedSfx("game-effects/".concat(e), t);
        }
      }, {
        key: "playAt",
        value: function playAt(e, t, o, a, i) {
          var _this24 = this;
          var r = this.player.play(e, {
            parent: t.container,
            worldPosition: a,
            zIndex: t.zIndex
          }, o);
          return i && r.finished.then(function (e) {
            "cancelled" === e || _this24.disposed || i();
          }), r;
        }
      }, {
        key: "_attachBlockTailEffect",
        value: function _attachBlockTailEffect(e, t) {
          var o = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
          this._effectStateMap.propEffect && cc.isValid(e, !0) && this.player.play(o ? "rainbowTail" : "tail", {
            parent: e.node
          }, t);
        }
      }, {
        key: "_onShowSmoke",
        value: function _onShowSmoke(e, t, o, a) {
          null == a || a();
        }
      }, {
        key: "_showRandomPropEffectInNode",
        value: function _showRandomPropEffectInNode(e, t, o, a) {
          var _this25 = this;
          var i;
          if (!this._effectStateMap.propEffect) return void (null == a || a());
          var r = o > 72 ? "\u5927\u6D17\u724C" : o > 24 ? "\u4E2D\u6D17\u724C" : "\u5C0F\u6D17\u724C",
            n = this.player.play("random", {
              parent: e,
              position: cc.v3(0, t)
            }, {
              animation: r,
              delay: .2
            });
          null === (i = n.node) || void 0 === i || i.setSiblingIndex(0), a && n.finished.then(function (e) {
            "cancelled" === e || _this25.disposed || a();
          });
        }
      }, {
        key: "_eliminateCombo",
        value: function _eliminateCombo(e, t, o) {
          var a;
          var i = h.default.instance;
          e % 2 == 0 && o && (null === (a = this.comboBlastParam) || void 0 === a ? void 0 : a.particlePrefab) && this._effectStateMap.comboBlastEffect && (this.playAt("comboBlast", this.comboBlastParam, void 0, o), i.reportGameTriggered(h.ABTestContentEnum.ComboBlast)), this._effectStateMap.comboEffect ? (this.playAt("comboCount", this.comboCountEffectParam, e, void 0, t), e > 0 && e % 3 == 0 && this.playAt("comboWord", this.comboEffectParam, this.comboCountNames[Math.min(e / 3 - 1, this.comboCountNames.length - 1)])) : null == t || t();
        }
      }, {
        key: "_onBlockEliminate",
        value: function _onBlockEliminate(e) {
          var _this26 = this;
          if (e.forEach(function (e) {
            _this26._effectStateMap.blockCrush && _this26.playAt("crush", _this26.blockCrushParam, {
              duration: 2
            }, e), _this26._effectStateMap.blockBricks && (f.default.vibrateShort(f.VibrateType.Heavy), _this26.playAt("bricks", _this26.blockBricksParam, void 0, e));
          }), this._effectStateMap.blockCrush) this.playSound("crush");else if (this._effectStateMap.blockBricks) {
            var _e3 = P.default.get(C.LevelThemeSlot.BlockBreakSfx),
              _t4 = P.default.getAudioKey(C.LevelThemeSlot.BlockBreakSfx);
            _e3 && _t4 ? u.default.playLoadedSfx(_t4, _e3) : this.playSound("block_bricks");
          }
        }
      }, {
        key: "_revealFour",
        value: function _revealFour(e, t) {
          var _this27 = this;
          var o = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
          if (t < 4 || !this._effectStateMap.revealFour && !this._effectStateMap.oneToFourEffect) return;
          var a = h.default.instance;
          this.playSound("reveal_four"), o.length >= 4 && this._effectStateMap.oneToFourEffect ? (B.rowMajorRevealTargets(o).forEach(function (e, t) {
            return _this27.playRevealOnBlock("oneToFour", e, .08 * t);
          }), a.reportGameTriggered(h.ABTestContentEnum.oneToFourEffect)) : this.playAt("reveal", this.revealFourParam, {
            animation: "1Correct"
          }, e);
        }
      }, {
        key: "playRevealOnBlock",
        value: function playRevealOnBlock(e, t, o) {
          var _this28 = this;
          var a = this.player.play(e, {
            parent: t.node,
            zIndex: 100,
            preservePrefabPosition: !0
          }, {
            target: t,
            delay: o + .05
          });
          this.revealHandles.set(a, t), a.finished.then(function () {
            return _this28.revealHandles.delete(a);
          });
        }
      }, {
        key: "_almostFail",
        value: function _almostFail(e) {
          if (!this._effectStateMap.almostFail) return;
          this.playSound("almost_fail");
          var t = "great_".concat(Math.floor(5 * Math.random()) + 1);
          this.playAt("almostFail", this.almostFailParam, {
            animation: t
          }, e.add(cc.v3(0, 200, 0)));
        }
      }, {
        key: "_dangerAllEliminate",
        value: function _dangerAllEliminate(e) {
          this._effectStateMap.dangerAllEliminate && (this.playSound("danger_all_eliminate"), this.playAt("dangerClear", this.dangerAllEliminateParam, {
            animation: "2Finish"
          }, e));
        }
      }, {
        key: "_meetBottomEffect",
        value: function _meetBottomEffect() {
          var _this29 = this;
          this._effectStateMap.meetBottomEffect && (this.playSound("meet_bottom"), [.8, .6, .4].forEach(function (e, t) {
            _this29.player.play("confetti", {
              parent: _this29.meetBottomParam.container,
              position: cc.v3(0, cc.view.getVisibleSize().height * (e - .5)),
              zIndex: _this29.meetBottomParam.zIndex
            }, .05 * t);
          }));
        }
      }, {
        key: "_tipBubbleAtWorldPos",
        value: function _tipBubbleAtWorldPos(e, t, o, a) {
          this.playAt("bubble", this.bubbleTipParam, {
            text: t,
            time: o
          }, e, a);
        }
      }, {
        key: "_guideHandAtWorldPos",
        value: function _guideHandAtWorldPos(e, t, o, a, i) {
          this.playAt("guide", this.guideHandParam, {
            type: t,
            time: o,
            hide: i
          }, e, a);
        }
      }, {
        key: "_levelEncourageTip",
        value: function _levelEncourageTip(e, t) {
          this.playAt("encourage", this.levelEncourageTipParam, e, void 0, t);
        }
      }, {
        key: "_propEffect",
        value: function _propEffect(e, t, o, a, i) {
          this._effectStateMap.propEffect && this.player.play("prop", {
            parent: t,
            position: o,
            zIndex: i
          }, {
            animation: 2 === e ? "\u64A4\u56DE" : "\u79FB\u51FA",
            delay: a
          });
        }
      }, {
        key: "onGameStart",
        value: function onGameStart() {
          var _this30 = this;
          var e;
          this.applyBlockEffectDefault(), this.onSetupStatusChange(), null === (e = this.disposeSettings) || void 0 === e || e.call(this), this.disposeSettings = E.default.subscribe(function (e) {
            e.changed.includes("blockEffectEnabled") && _this30.onSetupStatusChange();
          });
        }
      }, {
        key: "applyBlockEffectDefault",
        value: function applyBlockEffectDefault() {
          E.default.state.blockEffectEnabled || !h.default.instance.hasContent(h.ABTestContentEnum.SetupEffectSetToDefaultOn) || g.default.isUniversalMaskTrue(g.UniversalMaskE.BlockEffectSetupFlip) || (g.default.userSetting.universal_mask = Number(g.default.userSetting.universal_mask) | g.UniversalMaskE.BlockEffectSetupFlip, E.default.setUniversalMaskValue(g.UniversalMaskE.BlockEffectSetupFlip, !0), E.default.update({
            blockEffectEnabled: !0
          }), h.default.instance.reportTriggered(h.ABTestContentEnum.SetupEffectSetToDefaultOn), E.default.save());
        }
      }, {
        key: "onSetupStatusChange",
        value: function onSetupStatusChange() {
          var e = E.default.state.blockEffectEnabled;
          this._effectStateMap.almostFail = e, this._effectStateMap.blockBricks = e, this._effectStateMap.revealFour = e, this._effectStateMap.blockCrush = !e, this._effectStateMap.dangerAllEliminate = e;
        }
      }, {
        key: "_auxiliaryAreaCleared",
        value: function _auxiliaryAreaCleared(e, t) {
          var o = w.filter(function (e) {
            return h.default.instance.hasContent(e.content);
          });
          if (o.length <= 0) return;
          if (o.length > 1 && console.warn("\u8F85\u52A9\u533A AB \u5B9E\u9A8C\u540C\u65F6\u547D\u4E2D\u591A\u4E2A\u5206\u7EC4\uFF0C\u6309\u5B9E\u9A8C ID \u5347\u5E8F\u53D6\u7B2C\u4E00\u4E2A", o.map(function (e) {
            return e.content;
          })), !this.auxiliaryAreaTpl) return void console.warn("\u8F85\u52A9\u533A\u6F14\u51FA Prefab \u672A\u914D\u7F6E");
          var a = o[0];
          var i = null;
          e > a.threshold && (i = "white" === a.afterThresholdSkin ? 1 : this.getRandomAuxiliaryAreaSkinId()), this.player.play("auxiliary", {
            parent: this.node,
            worldPosition: t
          }, i);
        }
      }, {
        key: "getRandomAuxiliaryAreaSkinId",
        value: function getRandomAuxiliaryAreaSkinId() {
          var e = k.default.instance.getAllClothesData().map(function (e) {
            return e.clothesId;
          }).filter(function (e) {
            return e > 0 && 4 !== e;
          });
          return e.length <= 0 ? 1 : e[Math.floor(i.default.effectRandom() * e.length)];
        }
      }]);
    }(cc.Component);
    a([x({
      type: F
    })], R.prototype, "blockCrushParam", void 0), a([x({
      type: F
    })], R.prototype, "blockBricksParam", void 0), a([x({
      type: F
    })], R.prototype, "revealFourParam", void 0), a([x({
      type: F
    })], R.prototype, "almostFailParam", void 0), a([x({
      type: F
    })], R.prototype, "dangerAllEliminateParam", void 0), a([x({
      type: F
    })], R.prototype, "meetBottomParam", void 0), a([x({
      type: F
    })], R.prototype, "bubbleTipParam", void 0), a([x({
      type: F
    })], R.prototype, "guideHandParam", void 0), a([x({
      type: F
    })], R.prototype, "smoke1Param", void 0), a([x({
      type: F
    })], R.prototype, "smoke2Param", void 0), a([x({
      type: F
    })], R.prototype, "comboEffectParam", void 0), a([x({
      type: F
    })], R.prototype, "comboCountEffectParam", void 0), a([x({
      type: F
    })], R.prototype, "levelEncourageTipParam", void 0), a([x({
      type: F
    })], R.prototype, "comboBlastParam", void 0), a([x(cc.Prefab)], R.prototype, "blockTailEffectTpl", void 0), a([x(cc.Prefab)], R.prototype, "rainbowTailEffectTpl", void 0), a([x(cc.Prefab)], R.prototype, "randomPropEffectTpl", void 0), a([x(cc.Prefab)], R.prototype, "propEffectTpl", void 0), a([x(cc.Prefab)], R.prototype, "auxiliaryAreaTpl", void 0), a([x([cc.AudioClip])], R.prototype, "soundClips", void 0), a([x([n.EffectCatalogEntry])], R.prototype, "extraEffects", void 0), a([x(cc.Prefab)], R.prototype, "oneToFourEffectTpl", void 0), R = a([A], R), o.GameEffectMgrComp = R, cc._RF.pop();
  }, {
    "../../../script-bundle/audio/audio-manager": void 0,
    "../../../script-bundle/common/dataTs": void 0,
    "../../../script-bundle/common/enumConfig": void 0,
    "../../../script-bundle/common/sdk": void 0,
    "../../../script-bundle/game/effects/game-effects": void 0,
    "../../../script-bundle/game/runtime/game-runtime": void 0,
    "../../../script-bundle/level-theme/core/level-theme-types": void 0,
    "../../../script-bundle/level-theme/level-theme-runtime-assets": void 0,
    "../../../script-bundle/manager/ab-test-manager": void 0,
    "../../../script-bundle/manager/data-manager": void 0,
    "../../../script-bundle/manager/event/event-bus": void 0,
    "../../../script-bundle/manager/settings-manager": void 0,
    "../../../script-bundle/manager/skin-data-manager": void 0,
    "../../shared-effects-code-bundle/ConfettiParticleMotion": void 0,
    "../runtime/block-reveal-effect": "block-reveal-effect",
    "../runtime/effect-catalog-entry": "effect-catalog-entry",
    "../runtime/effect-drivers": "effect-drivers",
    "../runtime/effect-number-label": "effect-number-label",
    "../runtime/effect-player": "effect-player",
    "./BlockSmashEffect": "BlockSmashEffect",
    "./CrushAreaComboBlast": "CrushAreaComboBlast",
    "./LevelEncourageTipEffect": "LevelEncourageTipEffect",
    "./PopTipBubbleComp": "PopTipBubbleComp",
    "./auxiliary-area": "auxiliary-area"
  }]
}, {}, ["BlockSmashEffect", "CrushAreaComboBlast", "LevelEncourageTipEffect", "PopTipBubbleComp", "auxiliary-area", "gameEffectMgrComp", "block-reveal-effect", "effect-catalog-entry", "effect-drivers", "effect-number-label", "effect-player"]);
//# sourceMappingURL=index.js.map 
 			}); 	require("subpackages/game-effects-code-bundle/game.js");
 	
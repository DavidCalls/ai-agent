
	var global = (function () { return this })();	if (!global && typeof GameGlobal !== 'undefined') global = GameGlobal;	var pluginInfoMap = {};	;	global.requirePlugin = global.requirePlugin || function(path) {		    var position = path.indexOf('/');    		var alias = '';    		var pagePath = '';    		if (position !== -1) {    		    alias = path.substr(0, position);    		    pagePath = path.substr(position + 1, path.length);    		}    		else {    		    alias = path;    		}    		if (pluginInfoMap.hasOwnProperty(alias)) {    		    var realPath = '';    		    if (pagePath.length === 0) {    		        realPath =  '__plugin__/' + pluginInfoMap[alias].appid;    		        return require(realPath);    		    } else {    		        realPath = '__plugin__/' + pluginInfoMap[alias].appid + '/' + pagePath;    		        return require(realPath);    		    }    		}    		else {    		    console.error('not found alias: ', alias);    		    throw new Error('Plugin ' + alias + ' is not defined.')    		}	};	define("subpackages/shared-effects-code-bundle/game.js", function(require, module, exports){ 			
"use strict";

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
window.__require = function t(i, e, s) {
  function a(r, n) {
    if (!e[r]) {
      if (!i[r]) {
        var l = r.split("/");
        if (l = l[l.length - 1], !i[l]) {
          var c = "function" == typeof __require && __require;
          if (!n && c) return c(l, !0);
          if (o) return o(l, !0);
          throw new Error("Cannot find module '" + r + "'");
        }
        r = l;
      }
      var h = e[r] = {
        exports: {}
      };
      i[r][0].call(h.exports, function (t) {
        return a(i[r][1][t] || t);
      }, h, h.exports, t, i, e, s);
    }
    return e[r].exports;
  }
  for (var o = "function" == typeof __require && __require, r = 0; r < s.length; r++) a(s[r]);
  return a;
}({
  ConfettiParticleMotion: [function (t, i, e) {
    "use strict";

    cc._RF.push(i, "edb63jK6uNFPJxUDfvc3Y7g", "ConfettiParticleMotion");
    var s = this && this.__decorate || function (t, i, e, s) {
      var a,
        o = arguments.length,
        r = o < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, e, s);else for (var n = t.length - 1; n >= 0; n--) (a = t[n]) && (r = (o < 3 ? a(r) : o > 3 ? a(i, e, r) : a(i, e)) || r);
      return o > 3 && r && Object.defineProperty(i, e, r), r;
    };
    Object.defineProperty(e, "__esModule", {
      value: !0
    });
    var _cc$_decorator = cc._decorator,
      a = _cc$_decorator.ccclass,
      o = _cc$_decorator.property;
    var r = /*#__PURE__*/function (_cc$Component) {
      function r() {
        var _this2;
        _classCallCheck2(this, r);
        _this2 = _callSuper(this, r, arguments), _this2.particles = [], _this2.coastTime = .06, _this2.brakeTime = .42, _this2.brakeRatio = .96, _this2.fallGravityY = -160, _this2.swayAcceleration = 45, _this2.swayFrequency = .65, _this2.colorEmitInterval = .012, _this2.randomizeSwayPhase = !0, _this2._elapsed = 0, _this2._initialVelocityX = 0, _this2._initialVelocityY = 0, _this2._swayPhase = 0, _this2._maxRunTime = 4, _this2._isPlaying = !1;
        return _this2;
      }
      _inherits2(r, _cc$Component);
      return _createClass2(r, [{
        key: "onLoad",
        value: function onLoad() {
          0 === this.particles.length && (this.particles = this.getComponentsInChildren(cc.ParticleSystem));
        }
      }, {
        key: "play",
        value: function play() {
          var _this3 = this;
          var t = this.getReferenceParticle();
          if (!t) return void cc.warn("[".concat(this.node.name, "] \u672A\u914D\u7F6E ParticleSystem"));
          this.unscheduleAllCallbacks(), this._elapsed = 0, this._isPlaying = !0, this._swayPhase = this.randomizeSwayPhase ? Math.random() * Math.PI * 2 : 0;
          var i = t.angle * Math.PI / 180;
          this._initialVelocityX = t.speed * Math.cos(i), this._initialVelocityY = t.speed * Math.sin(i), this._maxRunTime = 0;
          var _loop = function _loop() {
            var t = _this3.particles[_e];
            if (!t) return 1; // continue
            var i = (t.duration > 0 ? t.duration : 0) + t.life + Math.abs(t.lifeVar) + .5;
            _this3._maxRunTime = Math.max(_this3._maxRunTime, i), _this3.setParticleGravity(t, 0, 0), _this3.scheduleOnce(function () {
              t && cc.isValid(t.node) && t.resetSystem();
            }, _e * _this3.colorEmitInterval);
          };
          for (var _e = 0; _e < this.particles.length; _e++) {
            if (_loop()) continue;
          }
        }
      }, {
        key: "stop",
        value: function stop() {
          this._isPlaying = !1, this._elapsed = 0, this.unscheduleAllCallbacks();
          var _iterator = _createForOfIteratorHelper2(this.particles),
            _step;
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              var _t = _step.value;
              _t && _t.stopSystem();
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
        }
      }, {
        key: "update",
        value: function update(t) {
          if (!this._isPlaying) return;
          if (t = Math.min(t, 1 / 30), this._elapsed += t, this._elapsed < this.coastTime) return void this.setGroupGravity(0, 0);
          var i = this._elapsed - this.coastTime;
          if (i < this.brakeTime) return void this.updateBrakeStage(i);
          var e = i - this.brakeTime;
          this.updateFallStage(e), this._elapsed >= this._maxRunTime && (this._isPlaying = !1);
        }
      }, {
        key: "updateBrakeStage",
        value: function updateBrakeStage(t) {
          var i = Math.max(this.brakeTime, .001),
            e = this.clamp01(t / i),
            s = 6 * e * (1 - e),
            a = -this._initialVelocityX * this.brakeRatio * s / i,
            o = -this._initialVelocityY * this.brakeRatio * s / i;
          this.setGroupGravity(a, o);
        }
      }, {
        key: "updateFallStage",
        value: function updateFallStage(t) {
          var i = Math.sin(t * Math.PI * 2 * this.swayFrequency + this._swayPhase) * this.swayAcceleration;
          this.setGroupGravity(i, this.fallGravityY);
        }
      }, {
        key: "getReferenceParticle",
        value: function getReferenceParticle() {
          var _iterator2 = _createForOfIteratorHelper2(this.particles),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var _t2 = _step2.value;
              if (_t2) return _t2;
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          return null;
        }
      }, {
        key: "setGroupGravity",
        value: function setGroupGravity(t, i) {
          var _iterator3 = _createForOfIteratorHelper2(this.particles),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var _e2 = _step3.value;
              this.setParticleGravity(_e2, t, i);
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
        }
      }, {
        key: "setParticleGravity",
        value: function setParticleGravity(t, i, e) {
          t && (t.gravity = cc.v2(i, e));
        }
      }, {
        key: "clamp01",
        value: function clamp01(t) {
          return Math.max(0, Math.min(1, t));
        }
      }]);
    }(cc.Component);
    s([o({
      type: [cc.ParticleSystem],
      tooltip: "\u8BE5\u4FA7\u4E09\u79CD\u989C\u8272\u7684 ParticleSystem"
    })], r.prototype, "particles", void 0), s([o({
      min: 0,
      tooltip: "\u4FDD\u6301\u9AD8\u901F\u55B7\u5C04\u7684\u65F6\u95F4"
    })], r.prototype, "coastTime", void 0), s([o({
      min: .01,
      tooltip: "\u6574\u4F53\u901F\u5EA6\u51CF\u901F\u6240\u9700\u65F6\u95F4"
    })], r.prototype, "brakeTime", void 0), s([o({
      min: 0,
      max: 1,
      step: .01,
      tooltip: "\u6D88\u9664\u521D\u59CB\u901F\u5EA6\u7684\u6BD4\u4F8B\uFF0C\u5EFA\u8BAE 0.94\uFF5E0.98"
    })], r.prototype, "brakeRatio", void 0), s([o({
      tooltip: "\u51CF\u901F\u5B8C\u6210\u540E\u7684\u5411\u4E0B\u91CD\u529B"
    })], r.prototype, "fallGravityY", void 0), s([o({
      min: 0,
      tooltip: "\u98D8\u843D\u9636\u6BB5\u6A2A\u5411\u6446\u52A8\u7684\u52A0\u901F\u5EA6"
    })], r.prototype, "swayAcceleration", void 0), s([o({
      min: 0,
      tooltip: "\u6BCF\u79D2\u6446\u52A8\u6B21\u6570"
    })], r.prototype, "swayFrequency", void 0), s([o({
      min: 0,
      tooltip: "\u4E09\u79CD\u989C\u8272\u4E4B\u95F4\u7684\u53D1\u5C04\u95F4\u9694"
    })], r.prototype, "colorEmitInterval", void 0), s([o({
      tooltip: "\u6BCF\u6B21\u64AD\u653E\u65F6\u968F\u673A\u6446\u52A8\u76F8\u4F4D"
    })], r.prototype, "randomizeSwayPhase", void 0), r = s([a], r), e.default = r, cc._RF.pop();
  }, {}]
}, {}, ["ConfettiParticleMotion"]);
//# sourceMappingURL=index.js.map 
 			}); 	require("subpackages/shared-effects-code-bundle/game.js");
 	
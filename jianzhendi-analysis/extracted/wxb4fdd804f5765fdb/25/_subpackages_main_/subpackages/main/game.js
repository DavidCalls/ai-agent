
	var global = (function () { return this })();	if (!global && typeof GameGlobal !== 'undefined') global = GameGlobal;	var pluginInfoMap = {};	;	global.requirePlugin = global.requirePlugin || function(path) {		    var position = path.indexOf('/');    		var alias = '';    		var pagePath = '';    		if (position !== -1) {    		    alias = path.substr(0, position);    		    pagePath = path.substr(position + 1, path.length);    		}    		else {    		    alias = path;    		}    		if (pluginInfoMap.hasOwnProperty(alias)) {    		    var realPath = '';    		    if (pagePath.length === 0) {    		        realPath =  '__plugin__/' + pluginInfoMap[alias].appid;    		        return require(realPath);    		    } else {    		        realPath = '__plugin__/' + pluginInfoMap[alias].appid + '/' + pagePath;    		        return require(realPath);    		    }    		}    		else {    		    console.error('not found alias: ', alias);    		    throw new Error('Plugin ' + alias + ' is not defined.')    		}	};	define("subpackages/main/game.js", function(require, module, exports){ 			
"use strict";

var _typeof2 = require("../../@babel/runtime/helpers/typeof");
window.__require = function e(t, n, i) {
  function a(s, r) {
    if (!n[s]) {
      if (!t[s]) {
        var c = s.split("/");
        if (c = c[c.length - 1], !t[c]) {
          var u = "function" == typeof __require && __require;
          if (!r && u) return u(c, !0);
          if (o) return o(c, !0);
          throw new Error("Cannot find module '" + s + "'");
        }
        s = c;
      }
      var l = n[s] = {
        exports: {}
      };
      t[s][0].call(l.exports, function (e) {
        return a(t[s][1][e] || e);
      }, l, l.exports, e, t, n, i);
    }
    return n[s].exports;
  }
  for (var o = "function" == typeof __require && __require, s = 0; s < i.length; s++) a(i[s]);
  return a;
}({
  BuydouNode: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "324e61VBfNMNZ40atCE2960", "BuydouNode");
    var i = this && this.__extends || function () {
        var _e = function e(t, n) {
          return (_e = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = cc._decorator,
      s = o.ccclass,
      r = o.property,
      c = [{
        id: 0,
        price: 500,
        type: 0,
        stpestr: "\u795E\u79D8\u5377\u8F74",
        stpestr1: "\u795E\u79D8\u5377\u8F74\u53EF\u4EE5\u5E26\u6765\u795E\u79D8\u597D\u8FD0"
      }, {
        id: 1,
        price: 500,
        type: 0,
        stpestr: "\u6781\u901F\u51B2\u523A",
        stpestr1: "\u5F00\u5C40\u6781\u901F\u51B2\u523A300\u7C73"
      }, {
        id: 2,
        price: 800,
        type: 0,
        stpestr: "\u4FDD\u62A4\u76FE",
        stpestr1: "\u4FDD\u62A4\u82F1\u96C4\uFF01\u62B5\u5FA1\u4E00\u6B21\u4F24\u5BB3"
      }, {
        id: 3,
        price: 1e3,
        type: 0,
        stpestr: "\u6B7B\u4EA1\u51B2\u523A",
        stpestr1: "\u6B7B\u4EA1\u540E\u9760\u6BC5\u529B\u98DE\u884C\u4E00\u6BB5\u8DDD\u79BB"
      }, {
        id: 4,
        price: 28,
        type: 1,
        stpestr: "\u5438\u94C1\u77F3",
        stpestr1: "\u81EA\u52A8\u5438\u53D6\u5468\u56F4\u7684\u91D1\u5E01\u4E00\u6BB5\u65F6\u95F4"
      }, {
        id: 5,
        price: 128,
        type: 1,
        stpestr: "\u8D85\u7EA7\u51B2\u523A",
        stpestr1: "\u51B2\u523A\u5230\u6700\u8FDC\u8DDD\u79BB\u4E00\u534A"
      }, {
        id: 6,
        price: 128,
        type: 1,
        stpestr: "\u5F97\u5206\u52A0\u6210",
        stpestr1: "\u672C\u5C40\u603B\u5206\u52A0\u621030%"
      }],
      u = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.douitme = null, t.content = null, t.modelspr = null, t.modelsprF = [], t.mondScro = null, t;
        }
        return i(t, e), t.prototype.onLoad = function () {
          for (var e = 0; e < c.length; e++) {
            var t = cc.instantiate(this.douitme);
            t.getComponent("DouItem").init(c[e]), this.content.addChild(t);
          }
        }, t.prototype.init = function (e) {
          this.mondScro.active = !1, this.modelspr.active = !1, 0 == e ? this.mondScro.active = !0 : 1 == e ? (this.modelspr.active = !0, this.modelspr.getComponent(cc.Sprite).spriteFrame = this.modelsprF[0]) : (this.modelspr.active = !0, this.modelspr.getComponent(cc.Sprite).spriteFrame = this.modelsprF[1]);
        }, t.prototype.start = function () {}, a([r(cc.Prefab)], t.prototype, "douitme", void 0), a([r(cc.Node)], t.prototype, "content", void 0), a([r(cc.Node)], t.prototype, "modelspr", void 0), a([r(cc.SpriteFrame)], t.prototype, "modelsprF", void 0), a([r(cc.Node)], t.prototype, "mondScro", void 0), t = a([s], t);
      }(cc.Component);
    n.default = u, cc._RF.pop();
  }, {}],
  ChoiceLayer: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "ca14bUMLsRK9aYpgEArVq8l", "ChoiceLayer");
    var i = this && this.__extends || function () {
        var _e2 = function e(t, n) {
          return (_e2 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e2(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../UI/Menu"),
      s = e("../util/wx_util"),
      r = cc._decorator,
      c = r.ccclass,
      u = r.property,
      l = [{
        id: 0,
        price: 0,
        type: 0,
        name: "\u7CBE\u82F1\u4E0A\u5FCD",
        stpestr: "\u4F20\u8BF4\u4E2D\u7684\u4E0A\u5FCD,\n\u64C5\u957F\u4E8C\u8FDE\u8DF3"
      }, {
        id: 1,
        price: 380,
        type: 1,
        name: "\u7D2B\u5C0F\u971E",
        stpestr: "\u521D\u59CB\u751F\u547D+1,\n\u6B7B\u540E\u91CA\u653E\u4E00\u6B21\u56DE\u6EAF"
      }, {
        id: 2,
        price: 6800,
        type: 0,
        name: "\u5200\u5F71\u5148\u950B",
        stpestr: "\u4F20\u8BF4\u4E2D\u7684\u8D85\u5FCD,\n\u64C5\u957F\u4E09\u8FDE\u8DF3"
      }],
      d = [{
        id: 0,
        price: 1800,
        type: 0,
        stpestr: "\u91D1\u5E01\u52A0\u621010%\n\u5F97\u5206\u52A0\u62108%",
        name: "\u78A7\u7389\u795E\u9F99"
      }],
      h = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.ChoItmePre = null, t.ChoItmePre1 = null, t.M_content = null, t.TiLabel = null, t.choicetype = null, t;
        }
        var n;
        return i(t, e), n = t, t.prototype.onLoad = function () {
          n.instance = this;
        }, t.prototype.init = function (e) {
          this.node.active = !0, 0 == e ? this.CreatorJiaoSe() : 1 == e && this.CreatorPoke();
        }, t.prototype.start = function () {}, t.prototype.CreatorJiaoSe = function () {
          if (this.TiLabel.string = "\u82F1\u96C4", 0 != this.choicetype) {
            this.choicetype = 0, this.M_content.removeAllChildren();
            for (var e = 0; e < l.length; e++) {
              var t = cc.instantiate(this.ChoItmePre);
              this.M_content.addChild(t), t.getComponent("choltme").init(l[e]);
            }
            var n = cc.instantiate(this.ChoItmePre1);
            this.M_content.addChild(n);
          }
        }, t.prototype.CreatorPoke = function () {
          if (this.TiLabel.string = "\u795E\u517D", 1 != this.choicetype) {
            this.choicetype = 1, this.M_content.removeAllChildren();
            for (var e = 0; e < d.length; e++) {
              var t = cc.instantiate(this.ChoItmePre);
              this.M_content.addChild(t), t.getComponent("choltme").Pokeinit(d[e]);
            }
            var n = cc.instantiate(this.ChoItmePre1);
            this.M_content.addChild(n);
          }
        }, t.prototype.upItmeData = function () {
          0 == this.choicetype ? (this.M_content.children.forEach(function (e) {
            "ChoItme0" == e.name && e.getComponent("choltme").upPlayerInfo();
          }), o.default.instance.SetPlayerDra()) : 1 == this.choicetype && (this.M_content.children.forEach(function (e) {
            "ChoItme0" == e.name && e.getComponent("choltme").upPokeInfo();
          }), o.default.instance.SetPokeDra());
        }, t.prototype.onClose = function () {
          this.node.active = !1, o.default.instance.Ongamelayer1(), s.default.setBannerVisible(!1);
        }, t.instance = null, a([u(cc.Prefab)], t.prototype, "ChoItmePre", void 0), a([u(cc.Prefab)], t.prototype, "ChoItmePre1", void 0), a([u(cc.Node)], t.prototype, "M_content", void 0), a([u(cc.Label)], t.prototype, "TiLabel", void 0), t = n = a([c], t);
      }(cc.Component);
    n.default = h, cc._RF.pop();
  }, {
    "../UI/Menu": "Menu",
    "../util/wx_util": "wx_util"
  }],
  Dayloyer: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "88f55NUZfhGjY5sJD8ZC6mr", "Dayloyer");
    var i = this && this.__extends || function () {
        var _e3 = function e(t, n) {
          return (_e3 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e3(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("../util/Storage"),
      r = e("../Game"),
      c = e("./Menu"),
      u = e("../util/wx_util"),
      l = e("../util/global_def");
    (function (e) {
      e[e.kclose = 0] = "kclose", e[e.klen = 1] = "klen";
    })(o || (o = {}));
    var d = {
        hideTime: 0,
        dateTime: 0
      },
      h = [{
        id: 0,
        state: 1,
        hvend: 600
      }, {
        id: 1,
        state: 1,
        hvend: 1200
      }, {
        id: 2,
        state: 3,
        hvend: 38
      }, {
        id: 3,
        state: 2,
        hvend: 2
      }, {
        id: 4,
        state: 1,
        hvend: 4888
      }, {
        id: 5,
        state: 4,
        hvend: 2
      }, {
        id: 6,
        state: 3,
        hvend: 128
      }],
      p = {
        Items: [{
          onstate: 1
        }, {
          onstate: 2
        }, {
          onstate: 2
        }, {
          onstate: 2
        }, {
          onstate: 2
        }, {
          onstate: 2
        }, {
          onstate: 2
        }]
      },
      f = cc._decorator,
      m = f.ccclass,
      g = f.property,
      y = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.lenbtn = null, t.Dayprefab = null, t.lenspriteF = [], t.DayLayout = null, t.bgF = [], t.dayziF = [], t.mDayallnode = [], t.m_OnDayInfo = null, t.m_TiemInfo = null, t.opezhuna = !1, t.canday = 0, t.m_iscanshare = !1, t;
        }
        return i(t, e), t.prototype.onLoad = function () {
          for (var e = 0; e < 7; e++) {
            var t = cc.instantiate(this.Dayprefab);
            this.DayLayout.addChild(t), t.getChildByName("lensprite").getComponent(cc.Sprite).spriteFrame = this.lenspriteF[e], t.getChildByName("ziSprite").getComponent(cc.Sprite).spriteFrame = this.dayziF[e], t.getChildByName("getsun").getComponent(cc.Label).string = "x" + h[e].hvend, this.mDayallnode[e] = t;
          }
        }, t.prototype.iscanshare = function () {
          var e = s.default.readNum(s.SaveDef.kRestSared);
          r.default.instance.canshareoff && e < r.default.instance.AllShared ? this.m_iscanshare = !0 : this.m_iscanshare = !1;
        }, t.prototype.init = function () {
          var e = s.default.readJSON(s.SaveDef.KDayInof);
          if (null == e ? (s.default.writeJSON(s.SaveDef.KDayInof, p), this.m_OnDayInfo = p) : this.m_OnDayInfo = e, null == s.default.readJSON(s.SaveDef.kcantime) && s.default.writeJSON(s.SaveDef.kcantime, d), this.rendtimecan()) {
            var t = !0;
            this.m_OnDayInfo.Items.forEach(function (e) {
              1 == e.onstate && (t = !1);
            }), t && (s.default.writeJSON(s.SaveDef.KDayInof, p), this.m_OnDayInfo = p), this.lenbtn.getComponent(cc.Button).interactable = !0;
          } else this.lenbtn.getComponent(cc.Button).interactable = !1, this.lenbtn.stopAllActions();
          for (var n = 0; n < 7; n++) 0 == this.m_OnDayInfo.Items[n].onstate ? (this.mDayallnode[n].getChildByName("bg").getComponent(cc.Sprite).spriteFrame = this.bgF[0], this.mDayallnode[n].getChildByName("letovrsprite").active = !0, this.mDayallnode[n].getChildByName("bg").color = cc.color(128, 128, 128)) : 1 == this.m_OnDayInfo.Items[n].onstate ? (this.mDayallnode[n].getChildByName("bg").getComponent(cc.Sprite).spriteFrame = this.bgF[1], this.mDayallnode[n].getChildByName("letovrsprite").active = !1, this.canday = n) : this.mDayallnode[n].getChildByName("letovrsprite").active = !1;
          r.default.instance.offtime ? (this.node.getChildByName("CloseButton").active = !0, this.node.getChildByName("CloseButton2").active = !1) : (this.node.getChildByName("CloseButton").active = !1, this.node.getChildByName("CloseButton2").active = !0);
        }, t.prototype.shakeScreen = function (e) {
          if (cc.isValid(e)) {
            var t = e;
            e.stopAllActions(), t.runAction(cc.repeatForever(cc.sequence(cc.moveBy(.02, cc.v2(10, 0)), cc.moveBy(.04, cc.v2(-20)), cc.moveBy(.02, cc.v2(10)), cc.moveBy(.02, cc.v2(0, 10)), cc.moveBy(.04, cc.v2(0, -20)), cc.moveBy(.02, cc.v2(0, 10)), cc.moveBy(.02, cc.v2(5, 0)), cc.moveBy(.04, cc.v2(-10, 0)), cc.moveBy(.02, cc.v2(5, 0)), cc.moveBy(.02, cc.v2(0, 5)), cc.moveBy(.04, cc.v2(0, -10)), cc.moveBy(.02, cc.v2(0, 5)), cc.delayTime(2))));
          }
        }, t.prototype.start = function () {}, t.prototype.onBtnClick = function (e, t) {
          switch (parseInt(t, 10)) {
            case o.kclose:
              this.node.active = !1, u.default.setBannerVisible(!1), c.default.instance.creatorLikeItem();
              break;
            case o.klen:
              l.G.isMingame ? this.videoGetDoubleAwards() : this.videoseccdfun(1);
          }
        }, t.prototype.ShareSeccd = function () {
          var e = function () {
              this.videoseccdfun(1);
            }.bind(this),
            t = function () {
              u.default.modalDialog("\u5931\u8D25\u63D0\u793A", "\u53D1\u9001\u5230\u4E0D\u540C\u7FA4\u624D\u80FD\u83B7\u5F97\u5956\u52B1", this.ShareSeccd.bind(this));
            }.bind(this);
          r.default.instance.shared_(e, t);
        }, t.prototype.videoGetDoubleAwards = function () {
          var e = this;
          this.lenbtn.getComponent(cc.Button).interactable = !1, u.default.watchVideoAds22(u.default.ADTYPE.Video.QIAN, function () {
            e.videoseccdfun(1);
          }, function () {
            e.lenbtn.getComponent(cc.Button).interactable = !0, c.default.instance.showtisizi("\u672A\u5B8C\u6574\u89C2\u770B\u89C6\u9891");
          }, function () {
            e.lenbtn.getComponent(cc.Button).interactable = !0, c.default.instance.showtisizi("\u8BF7\u6C42\u89C6\u9891\u4E0D\u8DB3,\u8BF7\u7A0D\u540E\u518D\u8BD5");
          });
        }, t.prototype.videoseccdfun = function (e) {
          var t = h[this.canday].hvend * e;
          1 == h[this.canday].state ? (c.default.instance.showtisizi("\u606D\u559C\u7B7E\u5230\u6210\u529F\uFF0C\u91D1\u5E01+" + t), r.default.instance.addGif(t)) : 2 == h[this.canday].state ? (c.default.instance.showtisizi("\u606D\u559C\u7B7E\u5230\u6210\u529F\uFF0C\u8D85\u7EA7\u6276\u68AF+" + t), r.default.instance.addcaofu(t)) : 3 == h[this.canday].state ? (c.default.instance.showtisizi("\u606D\u559C\u7B7E\u5230\u6210\u529F\uFF0C\u94BB\u77F3+" + t), r.default.instance.addDiamond(t)) : 4 == h[this.canday].state && (c.default.instance.showtisizi("\u606D\u559C\u7B7E\u5230\u6210\u529F\uFF0C\u8D85\u7EA7\u51B2\u523A+" + t), r.default.instance.addcaofei(t)), this.upcanday(), c.default.instance.initforjons(), this.node.active = !1, c.default.instance.creatorLikeItem(), u.default.setBannerVisible(!1);
        }, t.prototype.upcanday = function () {
          this.sevecnatime(), this.m_OnDayInfo.Items[this.canday].onstate = 0, 6 == this.canday || (this.m_OnDayInfo.Items[this.canday + 1].onstate = 1), s.default.writeJSON(s.SaveDef.KDayInof, this.m_OnDayInfo), this.init();
        }, t.prototype.getrunto = function (e) {}, t.prototype.rendtimecan = function () {
          var e = s.default.readJSON(s.SaveDef.kcantime);
          if (0 == e.dateTime) return !0;
          var t = new Date();
          return 0 != r.default.instance.SeveTimestamp && (t = new Date(r.default.instance.SeveTimestamp)), e.dateTime != t.getDate();
        }, t.prototype.sevecnatime = function () {
          var e = new Date();
          0 != r.default.instance.SeveTimestamp && (e = new Date(r.default.instance.SeveTimestamp)), console.log("\u8BB0\u5F55 Game.instance.SeveTimestamp", r.default.instance.SeveTimestamp);
          var t = d;
          t.dateTime = e.getDate(), console.log("\u8BB0\u5F55 mantiem.dateTime", t.dateTime), s.default.writeJSON(s.SaveDef.kcantime, t);
        }, a([g(cc.Node)], t.prototype, "lenbtn", void 0), a([g(cc.Prefab)], t.prototype, "Dayprefab", void 0), a([g(cc.SpriteFrame)], t.prototype, "lenspriteF", void 0), a([g(cc.Node)], t.prototype, "DayLayout", void 0), a([g(cc.SpriteFrame)], t.prototype, "bgF", void 0), a([g(cc.SpriteFrame)], t.prototype, "dayziF", void 0), t = a([m], t);
      }(cc.Component);
    n.default = y, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../util/Storage": "Storage",
    "../util/global_def": "global_def",
    "../util/wx_util": "wx_util",
    "./Menu": "Menu"
  }],
  DouItem: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "70ea08Bl6ZFla3nRxn5p00o", "DouItem");
    var i = this && this.__extends || function () {
        var _e4 = function e(t, n) {
          return (_e4 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e4(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../Game"),
      s = e("./Menu"),
      r = e("../util/Storage"),
      c = cc._decorator,
      u = c.ccclass,
      l = c.property,
      d = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.douSpriteF = [], t.sun = null, t.gifSpriteF = [], t.BuydouInof = null, t;
        }
        return i(t, e), t.prototype.init = function (e) {
          this.BuydouInof = e, this.node.getChildByName("douSprite").getComponent(cc.Sprite).spriteFrame = this.douSpriteF[e.id], this.node.getChildByName("sonstr1").getComponent(cc.Label).string = e.stpestr, this.node.getChildByName("sonstr2").getComponent(cc.Label).string = e.stpestr1, this.node.getChildByName("GifLabel").getComponent(cc.Label).string = e.price, 1 == e.type && (this.node.getChildByName("gifSprite").getComponent(cc.Sprite).spriteFrame = this.gifSpriteF[1]);
          var t = 0;
          0 == e.id ? t = o.default.instance.m_Douguinof.zanyun : 1 == e.id ? t = o.default.instance.m_Douguinof.starfei : 2 == e.id ? t = o.default.instance.m_Douguinof.hudou : 3 == e.id ? t = o.default.instance.m_Douguinof.diefei : 4 == e.id ? t = o.default.instance.m_Douguinof.chitei : 5 == e.id ? t = o.default.instance.m_Douguinof.caofei : 6 == e.id && (t = o.default.instance.m_Douguinof.disore), t > 0 && (this.node.getChildByName("dianSprite").active = !0, this.sun.string = t.toString());
        }, t.prototype.onbuybtn = function () {
          var e = !1;
          1 == this.BuydouInof.type && s.default.instance.BuyForZuang(this.BuydouInof.price) ? e = !0 : s.default.instance.BuyForGif(this.BuydouInof.price) && (e = !0), e && (0 == this.BuydouInof.id ? (o.default.instance.m_Douguinof.zanyun++, r.default.writeJSON(r.SaveDef.KDouguinof, o.default.instance.m_Douguinof), this.sun.string = o.default.instance.m_Douguinof.zanyun, this.node.getChildByName("dianSprite").active = !0) : 1 == this.BuydouInof.id ? (o.default.instance.m_Douguinof.starfei++, r.default.writeJSON(r.SaveDef.KDouguinof, o.default.instance.m_Douguinof), this.sun.string = o.default.instance.m_Douguinof.starfei, this.node.getChildByName("dianSprite").active = !0) : 2 == this.BuydouInof.id ? (o.default.instance.m_Douguinof.hudou++, r.default.writeJSON(r.SaveDef.KDouguinof, o.default.instance.m_Douguinof), this.sun.string = o.default.instance.m_Douguinof.hudou, this.node.getChildByName("dianSprite").active = !0) : 3 == this.BuydouInof.id ? (o.default.instance.m_Douguinof.diefei++, r.default.writeJSON(r.SaveDef.KDouguinof, o.default.instance.m_Douguinof), this.sun.string = o.default.instance.m_Douguinof.diefei, this.node.getChildByName("dianSprite").active = !0) : 4 == this.BuydouInof.id ? (o.default.instance.m_Douguinof.chitei++, r.default.writeJSON(r.SaveDef.KDouguinof, o.default.instance.m_Douguinof), this.sun.string = o.default.instance.m_Douguinof.chitei, this.node.getChildByName("dianSprite").active = !0) : 5 == this.BuydouInof.id ? (o.default.instance.m_Douguinof.caofei++, r.default.writeJSON(r.SaveDef.KDouguinof, o.default.instance.m_Douguinof), this.sun.string = o.default.instance.m_Douguinof.caofei, this.node.getChildByName("dianSprite").active = !0) : 6 == this.BuydouInof.id && (o.default.instance.m_Douguinof.disore++, r.default.writeJSON(r.SaveDef.KDouguinof, o.default.instance.m_Douguinof), this.sun.string = o.default.instance.m_Douguinof.disore, this.node.getChildByName("dianSprite").active = !0));
        }, t.prototype.start = function () {}, a([l(cc.SpriteFrame)], t.prototype, "douSpriteF", void 0), a([l(cc.Label)], t.prototype, "sun", void 0), a([l(cc.SpriteFrame)], t.prototype, "gifSpriteF", void 0), t = a([u], t);
      }(cc.Component);
    n.default = d, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../util/Storage": "Storage",
    "./Menu": "Menu"
  }],
  EndLayer: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "d527dDGx1hNKoOs5kgoBVfN", "EndLayer");
    var i = this && this.__extends || function () {
        var _e5 = function e(t, n) {
          return (_e5 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e5(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("../gamescene"),
      r = e("../Game"),
      c = e("../util/wx_util"),
      u = e("../util/global_def"),
      l = e("../util/Storage"),
      d = e("../util/audio_mgr"),
      h = cc._decorator,
      p = h.ccclass,
      f = h.property;
    (function (e) {
      e[e.kclose = 0] = "kclose", e[e.ksare = 1] = "ksare";
    })(o || (o = {}));
    var m = function (e) {
      function t() {
        var t = null !== e && e.apply(this, arguments) || this;
        return t.GifSocre = null, t.dimSocre = null, t.LongSocre = null, t.ScoreLabel = null, t.zuonScoreLabel = null, t.HiaLabel = null, t.HiaSprite5 = null, t.tiSpriteF = [], t.tiSprite = null, t.DeisoceSroce = null, t.DeisoceGif = null, t.PlayerNode = null, t.PlayersF = [], t.redyDatas = null, t.thisid = 0, t.canbtn = !0, t.gifnumber = 0, t.m_iscanshare = !1, t;
      }
      return i(t, e), t.prototype.onLoad = function () {
        this.DeisoceSroce.string = "\u5F97\u5206\uFF1A" + u.G.ValueCif.soceadd + "%", this.DeisoceGif.string = "\u91D1\u5E01\uFF1A" + u.G.ValueCif.gifadd + "%", this.tiSprite.spriteFrame = this.tiSpriteF[u.G.ValueCif.ClassicModel], this.PlayerNode.getComponent(cc.Sprite).spriteFrame = this.PlayersF[r.default.instance.m_playerdragon.player];
      }, t.prototype.init = function (e) {
        void 0 === e && (e = 1), console.log("\u7ED3\u7B972");
        var t = Number(s.default.instance.ScoreLabel.string);
        this.dimSocre.string = s.default.instance.getzhan.toString(), s.default.instance.getzhan > 0 && r.default.instance.addDiamond(s.default.instance.getzhan), this.LongSocre.string = s.default.instance.LongSroce.string, this.gifnumber = Math.floor(s.default.instance.xinGif * u.G.ValueCif.gifadd / 100) + s.default.instance.JinGif, r.default.instance.addGif(this.gifnumber), this.GifSocre.string = this.gifnumber.toString();
        var n = Number(this.LongSocre.string) + t + this.gifnumber + s.default.instance.getzhan;
        this.zuonScoreLabel.string = n.toString(), this.ScoreLabel.string = s.default.instance.ScoreLabel.string;
        var i = l.default.readJSON(l.SaveDef.KgouSorce);
        n > i[u.G.ValueCif.ClassicModel] ? (this.HiaLabel.string = n.toString(), i[u.G.ValueCif.ClassicModel] = n, l.default.writeJSON(l.SaveDef.KgouSorce, i), this.HiaSprite5.active = !0, r.default.instance.canshareoff && (this.node.getChildByName("Sharebtn").active = !0)) : (this.HiaLabel.string = i[u.G.ValueCif.ClassicModel].toString(), this.HiaSprite5.active = !1, this.node.getChildByName("Sharebtn").active = !1), d.AudioMgr.instance.playEngine(d.SfxType.kover), r.default.instance.getAddPlish(3, Number(s.default.instance.LongSroce.string));
        var a = n.toString(),
          o = a.substring(a.length - 1, a.length);
        6 == Number(o) ? r.default.instance.getAddPlish(8) : 7 == Number(o) && r.default.instance.getAddPlish(9), r.default.instance.bMenu = !1, r.default.instance.BannerinLigif = 0, u.G.Game.CreunCout = 1, s.default.instance.creatorLikeItem(!0), n > 700 && (r.default.instance.m_Kteskdata[3].fnisun++, l.default.writeJSON(l.SaveDef.Kteskdata, r.default.instance.m_Kteskdata)), 0 == r.default.instance.canshareoff && c.default.setBannerVisible(!1), this.node.runAction(cc.sequence(cc.delayTime(1.3), cc.callFunc(function () {
          c.default.showInterstitialAd(), c.default.setGameiconVisible(!0);
        })));
      }, t.prototype.iscanshare = function () {
        var e = l.default.readNum(l.SaveDef.kRestSared);
        r.default.instance.canshareoff && e < r.default.instance.AllShared ? this.m_iscanshare = !0 : this.m_iscanshare = !1;
      }, t.prototype.start = function () {}, t.prototype.onBtnClicked = function (e, t) {
        switch (parseInt(t, 10)) {
          case o.kclose:
            c.default.setBannerVisible(!1), c.default.setGameiconVisible(!1), r.default.instance.changeScene("game_main"), 2 == u.G.ValueCif.ClassicModel && (r.default.instance.ModelTime = !0);
            break;
          case o.ksare:
            this.ShareSeccd();
        }
      }, t.prototype.onTestBtn = function (e) {
        u.G.isMingame ? 1 == this.redyDatas.Items[e].idhave || (this.thisid = e, this.m_iscanshare ? this.ShareSeccd() : this.videoGetDoubleAwards()) : (this.thisid = e, this.videoseccdfun());
      }, t.prototype.ShareSeccd = function () {
        var e = function () {
            this.GetShareSeccd();
          }.bind(this),
          t = function () {
            c.default.modalDialog("\u5931\u8D25\u63D0\u793A", "\u53D1\u9001\u5230\u4E0D\u540C\u7FA4\u624D\u80FD\u83B7\u5F97\u5956\u52B1", this.ShareSeccd.bind(this));
          }.bind(this),
          n = "";
        n = 0 == u.G.ValueCif.ClassicModel ? "\u606D\u559C\u521B\u9020[\u7ECF\u5178\u6A21\u5F0F]\u65B0\u8BB0\u5F55\uFF1A" + this.zuonScoreLabel.string + "\u5206" : 1 == u.G.ValueCif.ClassicModel ? "\u606D\u559C\u521B\u9020[\u6781\u901F\u6A21\u5F0F]\u65B0\u8BB0\u5F55\uFF1A" + this.zuonScoreLabel.string + "\u5206" : "\u606D\u559C\u521B\u9020[\u593A\u5B9D\u6A21\u5F0F]\u65B0\u8BB0\u5F55\uFF1A" + this.zuonScoreLabel.string + "\u5206", r.default.instance.shared_(e, t, n);
      }, t.prototype.GetShareSeccd = function () {
        this.showtisizi("\u53D1\u9001\u6210\u529F,\u94BB\u77F3+5,\u91D1\u5E01+1000,\u91D1\u53F6\u5B50+50"), this.GifSocre.string = (this.gifnumber + 1e3).toString(), this.node.getChildByName("Sharebtn").active = !1, r.default.instance.addGif(1e3), r.default.instance.addDiamond(5);
      }, t.prototype.videoGetDoubleAwards = function () {
        var e = this;
        this.canbtn = !1, c.default.watchVideoAds22(c.default.ADTYPE.Video.LIBAO, function () {
          e.showtisizi("\u89C6\u9891\u89C2\u770B\u5B8C\u6210"), e.canbtn = !0, e.videoseccdfun();
        }, function () {
          e.showtisizi("\u672A\u5B8C\u6574\u89C2\u770B\u89C6\u9891"), e.canbtn = !0;
        }, function () {
          e.showtisizi("\u8BF7\u6C42\u89C6\u9891\u4E0D\u8DB3,\u8BF7\u7A0D\u540E\u518D\u8BD5"), e.canbtn = !0;
        });
      }, t.prototype.videoseccdfun = function () {
        u.G.Game.GamePlayer = this.thisid, u.G.Game.GameNumber = 0, r.default.instance.changeScene("game_scene");
      }, t.prototype.showtisizi = function (e) {
        var t = cc.find("Canvas/BndLayer/TisiDake");
        t.getChildByName("tisistr").getComponent(cc.Label).string = e, t.opacity = 255;
        var n = cc.fadeOut(2);
        t.runAction(n);
      }, a([f(cc.Label)], t.prototype, "GifSocre", void 0), a([f(cc.Label)], t.prototype, "dimSocre", void 0), a([f(cc.Label)], t.prototype, "LongSocre", void 0), a([f(cc.Label)], t.prototype, "ScoreLabel", void 0), a([f(cc.Label)], t.prototype, "zuonScoreLabel", void 0), a([f(cc.Label)], t.prototype, "HiaLabel", void 0), a([f(cc.Node)], t.prototype, "HiaSprite5", void 0), a([f(cc.SpriteFrame)], t.prototype, "tiSpriteF", void 0), a([f(cc.Sprite)], t.prototype, "tiSprite", void 0), a([f(cc.Label)], t.prototype, "DeisoceSroce", void 0), a([f(cc.Label)], t.prototype, "DeisoceGif", void 0), a([f(cc.Node)], t.prototype, "PlayerNode", void 0), a([f(cc.SpriteFrame)], t.prototype, "PlayersF", void 0), t = a([p], t);
    }(cc.Component);
    n.default = m, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../gamescene": "gamescene",
    "../util/Storage": "Storage",
    "../util/audio_mgr": "audio_mgr",
    "../util/global_def": "global_def",
    "../util/wx_util": "wx_util"
  }],
  EquipItem: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "bb085wclARLS789oKs7ARW6", "EquipItem");
    var i = this && this.__extends || function () {
        var _e6 = function e(t, n) {
          return (_e6 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e6(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../Game"),
      s = e("../util/global_def"),
      r = cc._decorator,
      c = r.ccclass,
      u = r.property,
      l = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.stateSprite = null, t.stateSpriteF = [], t.equipSprite = null, t.jiSprite = null, t.jiSpriteF = [], t.id = 0, t.typeN = 0, t.equF = null, t;
        }
        return i(t, e), t.prototype.init = function (e, t) {
          this.id = e, this.typeN = o.default.instance.m_EquipData[e], this.equF = t, 0 == this.typeN ? (this.stateSprite.node.active = !0, this.stateSprite.spriteFrame = this.stateSpriteF[0]) : 2 == this.typeN ? (this.stateSprite.node.active = !0, this.stateSprite.spriteFrame = this.stateSpriteF[1]) : this.stateSprite.node.active = !1, this.equipSprite.spriteFrame = t, this.jiSprite.spriteFrame = e < 1 ? this.jiSpriteF[0] : e < 13 ? this.jiSpriteF[1] : e < 38 ? this.jiSpriteF[2] : this.jiSpriteF[3];
        }, t.prototype.starinit = function () {
          this.typeN = o.default.instance.m_EquipData[this.id], 0 == this.typeN ? (this.stateSprite.node.active = !0, this.stateSprite.spriteFrame = this.stateSpriteF[0]) : 2 == this.typeN ? (this.stateSprite.node.active = !0, this.stateSprite.spriteFrame = this.stateSpriteF[1]) : this.stateSprite.node.active = !1;
        }, t.prototype.start = function () {}, t.prototype.onEquipItem = function () {
          var e = cc.find("Canvas/TisiEquipLa");
          s.G.isExistObj(e) && (e.active = !0, e.getComponent("TisiEquipLa").init(this.id, this.jiSprite.spriteFrame, this.equipSprite.spriteFrame));
        }, a([u(cc.Sprite)], t.prototype, "stateSprite", void 0), a([u(cc.SpriteFrame)], t.prototype, "stateSpriteF", void 0), a([u(cc.Sprite)], t.prototype, "equipSprite", void 0), a([u(cc.Sprite)], t.prototype, "jiSprite", void 0), a([u(cc.SpriteFrame)], t.prototype, "jiSpriteF", void 0), t = a([c], t);
      }(cc.Component);
    n.default = l, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../util/global_def": "global_def"
  }],
  EquipLayout: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "ca1acz0opVJnrfxLQmdSL89", "EquipLayout");
    var i = this && this.__extends || function () {
        var _e7 = function e(t, n) {
          return (_e7 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e7(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../Game"),
      s = cc._decorator,
      r = s.ccclass,
      c = s.property,
      u = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.EquipPre = null, t.ConTent = null, t.EquipBtn = [], t.EquipItem = [], t.m_atlas = null, t;
        }
        var n;
        return i(t, e), n = t, t.prototype.onLoad = function () {
          n.instance = this, cc.loader.loadRes("menuui/equip", cc.SpriteAtlas, function (e, t) {
            for (var n = 0; n < 50; n++) {
              var i = "equip_";
              n < 10 && (i = "equip_0"), i += n;
              var a = t.getSpriteFrame(i),
                o = cc.instantiate(this.EquipPre);
              o.getComponent("EquipItem").init(n, a), this.ConTent.addChild(o);
            }
            this.m_atlas = t, this.init();
          }.bind(this));
        }, t.prototype.init = function () {
          for (var e = 0; e < 3; e++) if (this.EquipBtn[e].active = !0, this.EquipItem[e].active = !1, 1 == o.default.instance.m_EquipbtnDtn[e].isget) {
            if (this.EquipBtn[e].getChildByName("notSprite").active = !1, -1 != o.default.instance.m_EquipbtnDtn[e].equsu) {
              this.EquipBtn[e].active = !1, this.EquipItem[e].active = !0;
              var t = "equip_";
              o.default.instance.m_EquipbtnDtn[e].equsu < 10 && (t = "equip_0"), t += o.default.instance.m_EquipbtnDtn[e].equsu;
              var n = this.m_atlas.getSpriteFrame(t);
              this.EquipItem[e].getComponent("EquipItem").init(o.default.instance.m_EquipbtnDtn[e].equsu, n), this.EquipItem[e].getChildByName("stateSprite").active = !1;
            }
          } else this.EquipBtn[e].getChildByName("notSprite").active = !0;
          this.ConTent.children.forEach(function (e) {
            e.getComponent("EquipItem").starinit();
          });
        }, t.prototype.start = function () {}, t.prototype.onBtnClick = function (e, t) {
          parseInt(t, 10);
        }, t.instance = null, a([c(cc.Prefab)], t.prototype, "EquipPre", void 0), a([c(cc.Node)], t.prototype, "ConTent", void 0), a([c(cc.Node)], t.prototype, "EquipBtn", void 0), a([c(cc.Node)], t.prototype, "EquipItem", void 0), t = n = a([r], t);
      }(cc.Component);
    n.default = u, cc._RF.pop();
  }, {
    "../Game": "Game"
  }],
  GameStop: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "8f401XtxyNIZakxSLmVsSSP", "GameStop");
    var i = this && this.__extends || function () {
        var _e8 = function e(t, n) {
          return (_e8 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e8(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("../Game"),
      r = e("../util/audio_mgr"),
      c = e("../util/global_def"),
      u = e("../util/wx_util"),
      l = cc._decorator,
      d = l.ccclass,
      h = l.property;
    (function (e) {
      e[e.kToggleMusic = 0] = "kToggleMusic", e[e.kToggleSound = 1] = "kToggleSound";
    })(o || (o = {}));
    var p = function (e) {
      function t() {
        var t = null !== e && e.apply(this, arguments) || this;
        return t.toggleMusic = null, t.toggleSound = null, t.bLocked_ = !1, t.audioMgrObj_ = null, t;
      }
      return i(t, e), t.prototype.onLoad = function () {
        this.audioMgrObj_ = r.AudioMgr.instance;
      }, t.prototype.onEnable = function () {
        this.toggleMusic.isChecked = !r.AudioMgr.instance.isStopMusic(), this.toggleSound.isChecked = !r.AudioMgr.instance.isStopSound(), this.setsp11(), this.node.getChildByName("CloseButton") && (s.default.instance.offtime ? (this.node.getChildByName("CloseButton").active = !0, this.node.getChildByName("CloseButton2").active = !1) : (this.node.getChildByName("CloseButton").active = !1, this.node.getChildByName("CloseButton2").active = !0));
      }, t.prototype.start = function () {}, t.prototype.setsp11 = function () {
        this.toggleMusic.isChecked ? this.toggleMusic.node.getChildByName("Sprite11").x = 44 : this.toggleMusic.node.getChildByName("Sprite11").x = -44, 1 == s.default.instance.gameplayscene && (this.toggleSound.isChecked ? this.toggleSound.node.getChildByName("Sprite11").x = 44 : this.toggleSound.node.getChildByName("Sprite11").x = -44);
      }, t.prototype.onBtnClicked = function (e, t) {
        if (!this.bLocked_) {
          var n = !c.G.isEmptyObj(this.audioMgrObj_);
          switch (parseInt(t, 10)) {
            case o.kToggleMusic:
              !c.G.isEmptyObj(this.toggleMusic) && n && this.audioMgrObj_.setIfMuteMusic(!this.toggleMusic.isChecked), 2 == s.default.instance.gameplayscene && !c.G.isEmptyObj(this.toggleSound) && n && this.audioMgrObj_.setIfMuteSound(!this.toggleSound.isChecked), this.setsp11();
              break;
            case o.kToggleSound:
              !c.G.isEmptyObj(this.toggleSound) && n && this.audioMgrObj_.setIfMuteSound(!this.toggleSound.isChecked), this.setsp11();
          }
          n && (this.audioMgrObj_._saveData(), this.audioMgrObj_.playEngine(0));
        }
      }, t.prototype.onclosebtn = function () {
        cc.director.resume(), this.node.active = !1, u.default.setBannerVisible(!1);
      }, t.prototype.onclosebtn2 = function () {
        this.node.active = !1, u.default.setBannerVisible(!1);
      }, t.prototype.oncombake = function () {
        cc.director.resume(), u.default.setBannerVisible(!1), s.default.instance.changeScene("game_main"), 2 == c.G.ValueCif.ClassicModel && (s.default.instance.ModelTime = !0);
      }, t.prototype.Discombake = function () {}, t.prototype.coloseplay = function () {
        cc.director.resume(), this.node.active = !1, u.default.setBannerVisible(!1);
      }, a([h(cc.Toggle)], t.prototype, "toggleMusic", void 0), a([h(cc.Toggle)], t.prototype, "toggleSound", void 0), t = a([d], t);
    }(cc.Component);
    n.default = p, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../util/audio_mgr": "audio_mgr",
    "../util/global_def": "global_def",
    "../util/wx_util": "wx_util"
  }],
  Game: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "75c777riyNOSKHsKUIcrnti", "Game");
    var i = this && this.__extends || function () {
        var _e9 = function e(t, n) {
          return (_e9 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e9(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("./util/global_def"),
      r = e("./util/audio_mgr"),
      c = e("./util/Storage"),
      u = e("./util/wx_util"),
      l = e("./gamescene"),
      d = e("./util/network/http_req"),
      h = e("./UI/Menu"),
      p = {
        hideTime: 0,
        dateTime: 0
      },
      f = [{
        id: 0,
        fnisun: 1,
        lening: 1,
        nesun: 2
      }, {
        id: 1,
        fnisun: 0,
        lening: 1,
        nesun: 1
      }, {
        id: 2,
        fnisun: 0,
        lening: 1,
        nesun: 2
      }, {
        id: 3,
        fnisun: 0,
        lening: 1,
        nesun: 1
      }],
      m = [{
        id: 0,
        fnisun: 0,
        lening: 1,
        nesun: 1
      }, {
        id: 1,
        fnisun: 0,
        lening: 1,
        nesun: 5
      }, {
        id: 2,
        fnisun: 0,
        lening: 1,
        nesun: 6
      }, {
        id: 3,
        fnisun: 0,
        lening: 1,
        nesun: 5e3
      }, {
        id: 4,
        fnisun: 0,
        lening: 1,
        nesun: 20
      }, {
        id: 5,
        fnisun: 0,
        lening: 1,
        nesun: 1
      }, {
        id: 6,
        fnisun: 0,
        lening: 1,
        nesun: 8
      }, {
        id: 7,
        fnisun: 0,
        lening: 1,
        nesun: 150
      }, {
        id: 8,
        fnisun: 0,
        lening: 1,
        nesun: 2
      }, {
        id: 9,
        fnisun: 0,
        lening: 1,
        nesun: 3
      }, {
        id: 10,
        fnisun: 0,
        lening: 1,
        nesun: 20
      }, {
        id: 11,
        fnisun: 0,
        lening: 1,
        nesun: 3e3
      }, {
        id: 12,
        fnisun: 0,
        lening: 1,
        nesun: 50
      }, {
        id: 13,
        fnisun: 0,
        lening: 1,
        nesun: 100
      }, {
        id: 14,
        fnisun: 0,
        lening: 1,
        nesun: 50
      }],
      g = [{
        id: 0,
        idhave: 1,
        sensun: 1,
        select: 1
      }, {
        id: 1,
        idhave: 0,
        sensun: 1,
        select: 0
      }, {
        id: 2,
        idhave: 0,
        sensun: 1,
        select: 0
      }, {
        id: 3,
        idhave: 0,
        sensun: 1,
        select: 0
      }],
      y = [{
        id: 0,
        idhave: 0,
        select: 0,
        sensun: 1
      }, {
        id: 1,
        ishave: 0,
        select: 0,
        sensun: 1
      }, {
        id: 2,
        ishave: 0,
        select: 0,
        sensun: 1
      }, {
        id: 3,
        ishave: 0,
        select: 0,
        sensun: 1
      }],
      v = [{
        id: 0,
        idhave: 0,
        sensun: 1,
        select: 0
      }, {
        id: 1,
        idhave: 0,
        sensun: 1,
        select: 0
      }, {
        id: 2,
        idhave: 0,
        sensun: 1,
        select: 0
      }, {
        id: 3,
        idhave: 0,
        sensun: 1,
        select: 0
      }],
      _ = {
        tail: 0,
        leaf: 0,
        cap: 0,
        turnip: 0
      },
      b = {
        starfei: 0,
        hudou: 0,
        diefei: 0,
        chitei: 0,
        disore: 0,
        caofei: 0,
        zanyun: 0,
        caofu: 0
      },
      S = {
        player: 0,
        mount: -1,
        poke: -1
      },
      B = {
        chisun: 5,
        once: 1
      },
      C = [1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      k = [{
        isget: 1,
        equsu: 1
      }, {
        isget: 1,
        equsu: -1
      }, {
        isget: 0,
        equsu: -1
      }];
    (function (e) {
      e[e.khudun = 0] = "khudun", e[e.kxitei = 1] = "kxitei", e[e.ksuagif = 2] = "ksuagif", e[e.kfei = 3] = "kfei";
    })(o || (o = {}));
    var P = cc._decorator,
      w = P.ccclass,
      N = (P.property, function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.m_openId = "", t.avatarurl = "", t.nickname = "", t.m_Diamond = 0, t.m_PayDiamond = 0, t.m_xing = 9, t.m_fruit = 0, t.m_gif = 0, t.kGameVersion = "1.0.0", t.bMenu = !0, t.gameplayscene = 1, t.isjinjiasen = 0, t.isGameping = 0, t.BannerLven = 0, t.BannerRun = 2, t.BanerCfg = 0, t.AllShared = 6, t.LodShared = 6, t.LodPanSun = 2, t.canshareoff = !1, t.canbanneroff = !0, t.M_baner = !1, t.offtime = !1, t.BannerShow = !1, t.prohibitoff = !1, t.prohibitoff2 = !1, t.sessionKey = "", t.unionId = "", t.gameId = "", t.m_kProjName = "BigHeadSonRun", t.testServer = 0, t.jindun = 0, t.BannerinLigif = 0, t.isnewplay = !1, t.SeveTimestamp = 0, t.TiaoGouTime = null, t.m_PaiData = null, t.m_PlayPaiDate = null, t.MoveShared = null, t.Rankingoff = 0, t.pionmodel = !1, t.m_gridArr_ = null, t.m_likeArr_ = null, t.m_islike = !0, t.m_Currency = null, t.m_Kteskdata = null, t.m_Plishdata = null, t.m_PlayerBute = null, t.m_MountBute = null, t.m_PokeBute = null, t.m_Douguinof = null, t.m_playerdragon = null, t.m_testlong = null, t.m_ArenaChisun = null, t.m_arena = !1, t.m_arelong = !0, t.ModelTime = !1, t.ArenaOppt = {
            name: "",
            player: 0,
            sroce: 0,
            getsun: 0,
            gettype: 0
          }, t.m_EquipData = null, t.m_EquipbtnDtn = null, t.loadSubjibu = 0, t.neetjibu = 4, t.canEnticon = !0, t.canpoke = !1, t.isbord = !1, t.loadProc_ = 0, t.loadMax_ = 0, t.mfishstatus = null, t;
        }
        var n;
        return i(t, e), n = t, t.prototype.onLoad = function () {
          var e = this;
          n.instance = this, cc.game.addPersistRootNode(this.node), s.G.isMingame && (u.default.fetchSdkInfo(), u.default.checkVersionUpdate()), this.initmammon(), s.G.isMingame && this.GoShowRoHide(), this.upEreday(), s.G.isMingame ? (r.AudioMgr.instance.preloadAll(), this._loadBundles(["mgameui", "dowdragon"], function (e, t) {}, function () {
            e.isbord = !0;
            var t = cc.find("Canvas/LondTou");
            t && (t.active = !1);
          })) : (this.m_arelong = !0, this.loadSubjibu = this.neetjibu, this.canEnticon = !0), this.NewGetHuanDong(), s.G.isMingame && this.initShare(), u.default.addInterstitialAd(u.default.ADTYPE.InterAd);
        }, t.prototype.loadsubpackdragon = function () {
          wx.loadSubpackage({
            name: "dragon",
            success: function success(e) {
              console.log("load subpackage successfully1.dragon"), n.instance.canpoke = !0;
            },
            fail: function fail(e) {
              console.log("load subpackage\u5931\u8D25"), n.instance.loadsubpackdragon();
            }
          });
        }, t.prototype.loadsubpackaudio = function () {
          wx.loadSubpackage({
            name: "audio",
            success: function success(e) {
              console.log("load subpackage successfully1.audio"), r.AudioMgr.instance.preloadAll(), n.instance.loadsubpackBackGround();
            },
            fail: function fail(e) {
              console.log("load subpackage\u5931\u8D25"), n.instance.loadsubpackaudio();
            }
          });
        }, t.prototype.loadsubpackBackGround = function () {
          wx.loadSubpackage({
            name: "BackGround",
            success: function success(e) {
              (console.log("load subpackage successfully1.BackGround"), n.instance.loadSubjibu++, n.instance.loadSubjibu >= n.instance.neetjibu) && 1 == cc.find("Canvas/LondTou").active && h.default.instance && h.default.instance.stargame();
              n.instance.loadsubpackBackGround2();
            },
            fail: function fail(e) {
              console.log("load subpackage\u5931\u8D25"), n.instance.loadsubpackBackGround();
            }
          });
        }, t.prototype.loadsubpackBackGround2 = function () {
          wx.loadSubpackage({
            name: "BackGround2",
            success: function success(e) {
              (console.log("load subpackage successfully1.BackGround2"), n.instance.loadSubjibu++, n.instance.loadSubjibu >= n.instance.neetjibu) && 1 == cc.find("Canvas/LondTou").active && h.default.instance && h.default.instance.stargame();
              n.instance.loadsubpackgameui();
            },
            fail: function fail(e) {
              console.log("load subpackage\u5931\u8D25"), n.instance.loadsubpackBackGround2();
            }
          });
        }, t.prototype.loadsubpackgameui = function () {
          wx.loadSubpackage({
            name: "gameui",
            success: function success(e) {
              (console.log("load subpackage successfully1.BackGround2"), n.instance.loadSubjibu++, n.instance.loadSubjibu >= n.instance.neetjibu) && 1 == cc.find("Canvas/LondTou").active && h.default.instance && h.default.instance.stargame();
              n.instance.loadsubpackmgameui();
            },
            fail: function fail(e) {
              console.log("load subpackage\u5931\u8D25"), n.instance.loadsubpackgameui();
            }
          });
        }, t.prototype.loadsubpackmgameui = function () {
          wx.loadSubpackage({
            name: "mgameui",
            success: function success(e) {
              (console.log("load subpackage successfully1.BackGround2"), n.instance.loadSubjibu++, n.instance.loadSubjibu >= n.instance.neetjibu) && 1 == cc.find("Canvas/LondTou").active && h.default.instance && h.default.instance.stargame();
              n.instance.loadsubpackzibaores();
            },
            fail: function fail(e) {
              console.log("load subpackage\u5931\u8D25"), n.instance.loadsubpackmgameui();
            }
          });
        }, t.prototype.loadsubpackzibaores = function () {
          wx.loadSubpackage({
            name: "zibaores",
            success: function success(e) {
              console.log("load subpackage successfully1.zibaores"), n.instance.m_arelong = !0;
            },
            fail: function fail(e) {
              console.log("load subpackage\u5931\u8D25"), n.instance.loadsubpackzibaores();
            }
          });
        }, t.prototype._handleShared = function (e) {
          var t = JSON.parse(e);
          console.log("\u83B7\u53D6\u79FB\u52A8res1", t), t = t.activity;
          for (var n = new Array(), i = 0; i < t.length; i++) n[i] = JSON.parse(t[i]);
          this.MoveShared = n, this.initShare();
        }, t.prototype._loadBundles = function (e, t, n) {
          var i = this;
          this.loadMax_ = e.length, this.loadProc_ = 0, t && t(this.loadProc_, this.loadMax_);
          var a = function a(_a) {
            var o = e[_a];
            cc.assetManager.loadBundle(o, function (e) {
              if (console.log(e), e) return console.log("[Load _loadBundles] load failed", o), s.G.isMingame && wx.showModal({
                title: "\u63D0\u793A",
                content: "\u7F51\u7EDC\u72B6\u6001\u4E0D\u4F73\uFF0C\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5C1D\u8BD5\u91CD\u65B0\u542F\u52A8\u6E38\u620F",
                showCancel: !1,
                success: function success(e) {
                  e.confirm ? wx.exitMiniProgram({}) : e.cancel && wx.exitMiniProgram({});
                }
              }), console.error(e);
              ++i.loadProc_, console.log("[load _loadBundles] load proc", i.loadProc_), t && t(i.loadProc_, i.loadMax_), i.loadProc_ >= i.loadMax_ && (console.log("[load _loadBundles] load succ"), n());
            });
          };
          for (var o in e) a(o);
        }, t.prototype.upEreday = function () {
          null == c.default.readJSON(c.SaveDef.Knewtime) && c.default.writeJSON(c.SaveDef.Knewtime, p), null == c.default.readNum(c.SaveDef.kRestSared) && c.default.writeNum(c.SaveDef.kRestSared, 0), null == c.default.readNum(c.SaveDef.kLodSared) && c.default.writeNum(c.SaveDef.kLodSared, 0), null == c.default.readJSON(c.SaveDef.KgouSorce) && c.default.writeJSON(c.SaveDef.KgouSorce, [0, 0, 0]);
          var e = c.default.readJSON(c.SaveDef.Karenachisun);
          if (null == e ? (c.default.writeJSON(c.SaveDef.Karenachisun, B), this.m_ArenaChisun = B) : this.m_ArenaChisun = e, this.rendtimecan()) {
            n.instance.getAddPlish(2);
            c.default.readNum(c.SaveDef.kRestSared);
            0, c.default.writeNum(c.SaveDef.kRestSared, 0), c.default.writeNum(c.SaveDef.kLodSared, 0), s.G.Game.ManResNumber = 0, this.sevecnatime(), c.default.writeNum(c.SaveDef.nxing, 9), c.default.writeJSON(c.SaveDef.Kteskdata, f), c.default.writeJSON(c.SaveDef.Karenachisun, B), this.m_ArenaChisun = B, this.m_Kteskdata = f, h.default.instance && h.default.instance.ChaShumo();
          } else h.default.instance && h.default.instance.ChaShumo();
        }, t.prototype.sevecnatime = function () {
          var e = new Date();
          0 != n.instance.SeveTimestamp && (e = new Date(n.instance.SeveTimestamp));
          var t = p;
          t.dateTime = e.getDate(), c.default.writeJSON(c.SaveDef.Knewtime, t);
        }, t.prototype.rendtimecan = function () {
          var e = c.default.readJSON(c.SaveDef.Knewtime);
          if (0 == e.dateTime) return !0;
          var t = null;
          return t = 0 != n.instance.SeveTimestamp ? new Date(n.instance.SeveTimestamp) : new Date(), e.dateTime != t.getDate();
        }, t.prototype.NewGetHuanDong = function () {
          var e = new Date(),
            t = e.getTime();
          console.log("\u5F53\u524D\u65F6\u95F4\uFF1A", t);
          var n = (t - 1721220239126) / 1e3,
            i = !1;
          (n = Math.floor(n)) > 172800 && (i = !0, this.offtime = !0), console.log("\u5F53\u524Dcanshareoff\uFF1A", this.canshareoff), i && (e.getHours() > 20 || e.getHours() < 9) && (this.M_baner = !0);
        }, t.prototype.httpDatainit = function () {
          cc.sys.platform === cc.sys.WECHAT_GAME && wx.request({
            url: "https://tyalw.top:444/rkot/appGame/findOne?appid=wxb4fdd804f5765fdb",
            success: function success(e) {
              console.log("\u5F00\u5173\u6570\u636E:", e), n.instance.mfishstatus = e.data.status, 2 != e.data.bannerAdunit && 100 != e.data.bannerAdunit || (n.instance.canshareoff = !0, console.log("\u5F00\u5173this.canshareoff", n.instance.canshareoff), 11 == e.data.bannerAdunit && (console.log("\u5F00\u5173this.M_baner\u504F\u79FB"), n.instance.M_baner = !0)), n.instance.getGameList();
            },
            fail: function fail(e) {
              n.instance.httpDatainit();
            }
          });
        }, t.prototype.getGameList = function () {
          2 == n.instance.mfishstatus && wx.request({
            url: "https://tyalw.top/DaoLiuXm/wangzhechiji_1.json",
            success: function success(e) {
              try {
                console.log("\u5BFC\u51FA\u6570\u636E:", e), n.instance.m_likeArr_ = e.data.Bottomdata, n.instance.m_gridArr_ = e.data.Mxdata, 1 == n.instance.gameplayscene && h.default.instance && h.default.instance.creatorLikeItem();
              } catch (e) {}
            },
            fail: function fail() {
              n.instance.getGameList();
            }
          });
        }, t.prototype.GetHuanDong = function () {
          var e = this;
          s.G.isMingame && (console.log("\u53D1\u9001\u83B7\u53D6\u670D\u52A1\u914D\u7F6E\u4FE1\u606F"), d.default.getFuncSwitch(this.kGameVersion, function (t) {
            try {
              var n = JSON.parse(t.res);
              console.log("\u670D\u52A1\u914D\u7F6E\u4FE1\u606F", n), e.BanerCfg = n.BanerCfg, 1 == n.canshareoff && (e.canshareoff = !0), 1 == n.IPswitch && e.onipSeitch();
            } catch (e) {
              console.log("\u670D\u52A1\u914D\u7F6E\u4FE1\u606F\u9519\u8BEF", e);
            }
          }));
        }, t.prototype.onipSeitch = function () {
          var e = this;
          d.default.checkIP(function (t) {
            console.log("check IP suc:", t), 1 == t.res && (e.canbanneroff = !1, console.log("check IP cfg=0"));
          }, function (e) {
            console.log("check IP fai", e);
          });
        }, t.prototype.onTimeSwitch = function () {
          var e = function (e) {
            var t = JSON.parse(e.res);
            console.log("\u65F6\u95F4\u72B6\u6001", t), 1 != t.BanerCfg && (this.BanerCfg = 0);
          }.bind(this);
          d.default.getTimeSwtich(["BanerCfg"], e);
        }, t.prototype.GoShowRoHide = function () {
          wx.onShow(function (e) {
            if (console.log("readyGo onShow", e), s.G.console("\u56DE\u5230\u524D\u53F0", 1, this.isGameping), 1 == this.isGameping && l.default.instance) {
              cc.director.resume(), l.default.instance.pasgame = !0;
              var t = cc.find("Canvas/BndLayer/Lestgotime");
              t.active = !0, t.getComponent("Lestgotime").init(1);
            } else 2 == this.isGameping || cc.director.resume();
            r.AudioMgr.instance.stopEffects(), r.AudioMgr.instance.replayMusic(), s.G.console("onShow", 1, e), u.default.normShareResult(), 1 == n.instance.BannerinLigif && 3 == this.isGameping && (u.default.createBanner4(u.default.ADTYPE.Banner.GAMEPAA, 1), u.default.setBannerVisible(!0)), 2 == n.instance.BannerinLigif && 3 == this.isGameping && (console.log("\u590D\u6D3B\u9875\u9762"), this.TiaoGouTime && (console.log("\u5B9A\u65F6\u8DF3\u8FC7"), this.TiaoGouTime())), h.default.instance && h.default.instance.ChaShumo();
          }.bind(this)), wx.onHide(function (e) {
            console.log("readyGo onHide", e), cc.director.pause(), r.AudioMgr.instance.pauseMusic(), r.AudioMgr.instance.stopEffects();
          }.bind(this));
        }, t.prototype.initShare = function () {
          wx.showShareMenu({
            withShareTicket: !1,
            success: function success(e) {},
            fail: function fail() {},
            complete: function complete() {}
          });
          var e = "https://mmocgame.qpic.cn/wechatgame/6bQuIc1pKEE9TN1AzlSI8e9BhtmWjT6tnS04bYAtBeJaCnYaH9EvSPiavIyZC16dib/0",
            t = "gXjobP_6RRezbG_onHkf5g",
            n = "\u82F1\u96C4\uFF1A\u7ECF\u5178\u3001\u75BE\u98CE\u3001\u593A\u5B9D";
          Math.random() > .5 && (e = "https://mmocgame.qpic.cn/wechatgame/6bQuIc1pKEFniaVaiaib3giaFdZb6jI88Dib3mAA4licvQUpXWB1Rm0W2WToicRnLMkDWGx/0", t = "X_R8IMkVSRyrWF6XUvd_Gg", n = "\u82F1\u96C4\uFF1A\u91CD\u51FA\u6C5F\u6E56\u593A\u5B9D"), wx.onShareAppMessage(function () {
            return {
              title: n,
              imageUrlId: t,
              imageUrl: e,
              success: function success() {},
              query: ""
            };
          });
        }, t.prototype.shared_ = function (e, t, n) {
          void 0 === t && (t = null), void 0 === n && (n = "");
          var i = s.G.randRange(0, 3),
            a = "\u82F1\u96C4\u5C31\u7231\u7ECF\u5178\u7684";
          1 == i ? a = "\u7ECF\u5178\u8FC7\u5173\u6A21\u5F0F\uFF0C\u8003\u9A8C\u64CD\u4F5C\u80FD\u529B" : 2 == i && (a = "\u4E09\u5927\u6A21\u5F0F\uFF0C\u91CD\u91CD\u5173\u5361\uFF0C\u7B49\u4F60\u6765\u95EF\uFF01");
          var o = "https://mmocgame.qpic.cn/wechatgame/6bQuIc1pKEE9TN1AzlSI8e9BhtmWjT6tnS04bYAtBeJaCnYaH9EvSPiavIyZC16dib/0",
            r = "gXjobP_6RRezbG_onHkf5g",
            c = Math.random();
          c > .3 ? (o = "https://mmocgame.qpic.cn/wechatgame/6bQuIc1pKEFniaVaiaib3giaFdZb6jI88Dib3mAA4licvQUpXWB1Rm0W2WToicRnLMkDWGx/0", r = "X_R8IMkVSRyrWF6XUvd_Gg") : c > .6 ? (o = "https://mmocgame.qpic.cn/wechatgame/6bQuIc1pKEEP5LA401888aicGrnp8eyRDy6Fz6gpk9frAI2Jxw9JtQ3meM5zPtBkC/0", r = "_KGLOfb-SlmltYSAupdxWA") : c > .8 && (o = "https://mmocgame.qpic.cn/wechatgame/6bQuIc1pKEGG2C1psmIrnXSjC78KUpM5wCkUdYuAavSA3IhGPBRmpOwcwtcdKIuR/0", r = "fl_4X66_SrK2mwSCRnsARQ"), "" != n && (a = n), u.default.shareNorm(a, o, r, e, t);
        }, t.prototype.start = function () {}, t.prototype.initmammon2 = function () {
          var e = c.default.readJSON(c.SaveDef.Kteskdata);
          s.G.isEmptyObj(e) || null == e ? (c.default.writeJSON(c.SaveDef.Kteskdata, f), this.m_Kteskdata = f) : this.m_Kteskdata = e;
          var t = c.default.readJSON(c.SaveDef.KPlishdata);
          s.G.isEmptyObj(t) || null == t ? (c.default.writeJSON(c.SaveDef.KPlishdata, m), this.m_Plishdata = m) : this.m_Plishdata = t;
          var n = c.default.readJSON(c.SaveDef.kPlayerBute);
          null == n ? (c.default.writeJSON(c.SaveDef.kPlayerBute, g), this.m_PlayerBute = g) : this.m_PlayerBute = n;
          var i = c.default.readJSON(c.SaveDef.KHavePokemon);
          s.G.isEmptyObj(i) || null == i ? (c.default.writeJSON(c.SaveDef.KHavePokemon, y), this.m_PokeBute = y) : this.m_PokeBute = i;
          var a = c.default.readJSON(c.SaveDef.KMount);
          s.G.isEmptyObj(a) || null == a ? (c.default.writeJSON(c.SaveDef.KMount, v), this.m_MountBute = v) : this.m_MountBute = a;
          var o = c.default.readJSON(c.SaveDef.KCurrency);
          s.G.isEmptyObj(o) || null == o ? (c.default.writeJSON(c.SaveDef.KCurrency, _), this.m_Currency = _) : this.m_Currency = o;
          var r = c.default.readJSON(c.SaveDef.KDouguinof);
          s.G.isEmptyObj(r) || null == r ? (c.default.writeJSON(c.SaveDef.KDouguinof, b), this.m_Douguinof = b) : this.m_Douguinof = r;
          var u = c.default.readJSON(c.SaveDef.Kplayerdragon);
          s.G.isEmptyObj(u) || null == u ? (c.default.writeJSON(c.SaveDef.Kplayerdragon, S), this.m_playerdragon = S) : this.m_playerdragon = u;
          var l = c.default.readJSON(c.SaveDef.Equipdate);
          s.G.isEmptyObj(l) || null == l ? (c.default.writeJSON(c.SaveDef.Equipdate, C), this.m_EquipData = C) : this.m_EquipData = l;
          var d = c.default.readJSON(c.SaveDef.EquipbtnDa);
          s.G.isEmptyObj(d) || null == d ? (c.default.writeJSON(c.SaveDef.EquipbtnDa, k), this.m_EquipbtnDtn = k) : this.m_EquipbtnDtn = d;
        }, t.prototype.initmammon = function () {
          this.initmammon2();
          var e = c.default.readNum(c.SaveDef.kDiamond);
          null == e ? c.default.writeNum(c.SaveDef.kDiamond, 0) : this.m_Diamond = e;
          var t = c.default.readNum(c.SaveDef.kGif);
          null == t ? c.default.writeNum(c.SaveDef.kGif, 0) : this.m_gif = t;
          var n = c.default.readNum(c.SaveDef.nxing);
          null == n ? c.default.writeNum(c.SaveDef.nxing, 9) : this.m_xing = n;
        }, t.prototype.getAddPlish = function (e, t) {
          void 0 === t && (t = 1), 0 == e ? this.m_Plishdata[14].fnisun += t : 1 == e ? this.m_Plishdata[10].fnisun += t : 11 == e ? this.m_Plishdata[17].fnisun += t : 4 == e && (this.m_Plishdata[12].fnisun += t, this.m_Plishdata[13].fnisun += t), this.m_Plishdata[e].fnisun += t, c.default.writeJSON(c.SaveDef.KPlishdata, this.m_Plishdata);
        }, t.prototype.saveWxData = function () {}, t.prototype.readWxData = function () {}, t.prototype.LeterDiamond = function (e) {
          if (this.m_Diamond >= Math.abs(e)) this.addDiamond(e);else {
            var t = Math.abs(e) - this.m_Diamond;
            this.addDiamond(-this.m_Diamond), this.addPayDiamond(-t);
          }
        }, t.prototype.addPayDiamond = function (e) {
          this.m_PayDiamond = c.default.readNum(c.SaveDef.kPayDiamond), this.m_PayDiamond += e, this.m_PayDiamond < 0 && (this.m_PayDiamond = 0), c.default.writeNum(c.SaveDef.kPayDiamond, this.m_PayDiamond);
        }, t.prototype.addDiamond = function (e) {
          this.m_Diamond = c.default.readNum(c.SaveDef.kDiamond), this.m_Diamond += e, this.m_Diamond < 0 && (this.m_Diamond = 0), c.default.writeNum(c.SaveDef.kDiamond, this.m_Diamond);
        }, t.prototype.addGif = function (e) {
          this.m_gif = c.default.readNum(c.SaveDef.kGif), this.m_gif += e, this.m_gif < 0 && (this.m_gif = 0), c.default.writeNum(c.SaveDef.kGif, this.m_gif);
        }, t.prototype.addnxing = function (e) {
          this.m_xing = c.default.readNum(c.SaveDef.nxing), this.m_xing += e, this.m_xing < 0 && (this.m_xing = 0), c.default.writeNum(c.SaveDef.nxing, this.m_xing);
        }, t.prototype.addFruit = function (e) {
          this.m_fruit = c.default.readNum(c.SaveDef.kfruit), this.m_fruit += e, this.m_fruit < 0 && (this.m_fruit = 0), c.default.writeNum(c.SaveDef.kfruit, this.m_fruit);
        }, t.prototype.addstarfei = function (e) {
          this.m_Douguinof.starfei += e, c.default.writeJSON(c.SaveDef.KDouguinof, this.m_Douguinof);
        }, t.prototype.addcaofei = function (e) {
          this.m_Douguinof.caofei += e, c.default.writeJSON(c.SaveDef.KDouguinof, this.m_Douguinof);
        }, t.prototype.addcaofu = function (e) {
          this.m_Douguinof.caofu += e, c.default.writeJSON(c.SaveDef.KDouguinof, this.m_Douguinof);
        }, t.prototype.addhudun = function (e) {
          this.m_Douguinof.hudou += e, c.default.writeJSON(c.SaveDef.KDouguinof, this.m_Douguinof);
        }, t.prototype.adddiefei = function (e) {
          this.m_Douguinof.diefei += e, c.default.writeJSON(c.SaveDef.KDouguinof, this.m_Douguinof);
        }, t.prototype.addxitei = function (e) {
          this.m_Douguinof.chitei += e, c.default.writeJSON(c.SaveDef.KDouguinof, this.m_Douguinof);
        }, t.prototype.requPaidata = function (e, t) {
          var n = function (e) {
              console.log("\u83B7\u53D6\u4ED8\u8D39\u6392\u884C\u6570\u636E\u5931\u8D25", e);
            }.bind(this),
            i = function (e) {
              console.log("\u83B7\u53D6\u4ED8\u8D39\u6392\u884C\u6570\u636E\u5931\u8D25", e);
            }.bind(this);
          d.default.uppaidata(e, t, n, i);
        }, t.prototype.requPlayPaidata = function (e, t) {
          var n = function (e) {
              console.log("\u83B7\u53D6\u73A9\u5BB6\u6392\u884C\u6570\u636E\u5931\u8D25", e);
            }.bind(this),
            i = function (e) {
              console.log("\u83B7\u53D6\u73A9\u5BB6\u6392\u884C\u6570\u636E\u5931\u8D25", e);
            }.bind(this);
          d.default.upplaypaidata(e, t, n, i);
        }, t.prototype.ReportScore = function (e) {
          null != this.m_openId && "" != this.m_openId && (console.log("\u4E0A\u62A5\u5206\u65702", e), d.default.upReportScore(e));
        }, t.prototype.changeScene = function (e, t, n) {
          cc.director.preloadScene(e, function (e, n, i) {
            s.G.console("changeScene proc", 1, e, n), t && t(e, n, i);
          }, function (t) {
            t ? (cc.log("change scene err", t), u.default.modalDialog("\u8DF3\u8F6C\u573A\u666F\u5931\u8D25", "\u8BF7\u91CD\u65B0\u542F\u52A8\u6E38\u620F")) : (s.G.console("changeScene over"), cc.director.loadScene(e, n), cc.sys.garbageCollect(), cc.sys.platform == cc.sys.WECHAT_GAME && wx.triggerGC());
          });
        }, t.prototype.update = function (e) {
          u.default.adsRequestTimer > 0 && u.default.updateAdsRequestTimer(e);
        }, t.instance = null, t = n = a([w], t);
      }(cc.Component));
    n.default = N, cc._RF.pop();
  }, {
    "./UI/Menu": "Menu",
    "./gamescene": "gamescene",
    "./util/Storage": "Storage",
    "./util/audio_mgr": "audio_mgr",
    "./util/global_def": "global_def",
    "./util/network/http_req": "http_req",
    "./util/wx_util": "wx_util"
  }],
  Lestgotime: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "e32fa9OlVBP1ZntLMm1AGcy", "Lestgotime");
    var i = this && this.__extends || function () {
        var _e10 = function e(t, n) {
          return (_e10 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e10(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../gamescene"),
      s = cc._decorator,
      r = s.ccclass,
      c = s.property,
      u = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.m_Timesp = null, t.NumberSpre = [], t;
        }
        return i(t, e), t.prototype.onLoad = function () {}, t.prototype.init = function (e) {
          var t = e;
          this.m_Timesp.getComponent(cc.Sprite).spriteFrame = this.NumberSpre[t], this.m_Timesp.scale = 1;
          var n = cc.scaleTo(.5, 1.5);
          this.m_Timesp.runAction(n);
          var i = function () {
            t--, this.m_Timesp.getComponent(cc.Sprite).spriteFrame = this.NumberSpre[t], this.m_Timesp.scale = 1;
            var e = cc.sequence(n, cc.callFunc(function () {
              0 == t && (this.unschedule(i), this.node.active = !1, o.default.instance.pasgame = !1);
            }.bind(this)));
            this.m_Timesp.runAction(e);
          }.bind(this);
          this.schedule(i, 1, 3);
        }, t.prototype.start = function () {}, a([c(cc.Node)], t.prototype, "m_Timesp", void 0), a([c(cc.SpriteFrame)], t.prototype, "NumberSpre", void 0), t = a([r], t);
      }(cc.Component);
    n.default = u, cc._RF.pop();
  }, {
    "../gamescene": "gamescene"
  }],
  LibaoLayer: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "a11c04qysZJkZBUBt3a3eeJ", "LibaoLayer");
    var i = this && this.__extends || function () {
        var _e11 = function e(t, n) {
          return (_e11 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e11(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../util/wx_util"),
      s = e("../util/global_def"),
      r = e("../Game"),
      c = e("../gamescene"),
      u = e("../util/Storage"),
      l = cc._decorator,
      d = l.ccclass,
      h = l.property,
      p = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.prefab = null, t.douguFrame = [], t.BaoguSprite = null, t.Hevesun = null, t.CloseButton = null, t.OpenButton = null, t.lisun = 0, t.m_iscanshare = !1, t;
        }
        return i(t, e), t.prototype.onLoad = function () {
          this.OpenButton = this.node.getChildByName("OpenButton").getComponent(cc.Button);
        }, t.prototype.start = function () {}, t.prototype.init = function () {
          var e = this.node.getChildByName("LibaoSprite2");
          this.shakeScreen(e), this.OpenButton.interactable = !0, this.lisun = 0, this.node.getChildByName("OpenButton").active = !0, this.node.getChildByName("LibaoSprite2").active = !0, this.BaoguSprite.node.active = !1;
          r.default.instance.pionmodel;
        }, t.prototype.iscanshare = function () {
          var e = u.default.readNum(u.SaveDef.kRestSared);
          r.default.instance.canshareoff && e < r.default.instance.AllShared ? (this.m_iscanshare = !0, this.node.getChildByName("OpenButton").getChildByName("AVSprite").active = !1, this.node.getChildByName("OpenButton").getChildByName("ShareSprite").active = !0) : (this.m_iscanshare = !1, this.node.getChildByName("OpenButton").getChildByName("AVSprite").active = !0, this.node.getChildByName("OpenButton").getChildByName("ShareSprite").active = !1);
        }, t.prototype.shakeScreen = function (e) {
          if (cc.isValid(e)) {
            var t = e;
            e.stopAllActions(), t.runAction(cc.repeatForever(cc.sequence(cc.moveBy(.02, cc.v2(10, 0)), cc.moveBy(.04, cc.v2(-20)), cc.moveBy(.02, cc.v2(10)), cc.moveBy(.02, cc.v2(0, 10)), cc.moveBy(.04, cc.v2(0, -20)), cc.moveBy(.02, cc.v2(0, 10)), cc.moveBy(.02, cc.v2(5, 0)), cc.moveBy(.04, cc.v2(-10, 0)), cc.moveBy(.02, cc.v2(5, 0)), cc.moveBy(.02, cc.v2(0, 5)), cc.moveBy(.04, cc.v2(0, -10)), cc.moveBy(.02, cc.v2(0, 5)), cc.delayTime(1))));
          }
        }, t.prototype.CloceBtn = function () {
          this.node.getChildByName("LibaoSprite2").stopAllActions(), this.node.active = !1, o.default.setBannerVisible(!1), c.default.instance.pasgame = !0;
          var e = cc.find("Canvas/BndLayer/Lestgotime");
          e.active = !0, e.getComponent("Lestgotime").init(1);
        }, t.prototype.OnopenLibao = function () {
          s.G.isMingame ? this.m_iscanshare ? this.ShareSeccd() : this.videoGetDoubleAwards() : this.videoseccdfun();
        }, t.prototype.ShareSeccd = function () {
          var e = function () {
              var e = u.default.readNum(u.SaveDef.kRestSared);
              e++, u.default.writeNum(u.SaveDef.kRestSared, e), this.videoseccdfun();
            }.bind(this),
            t = function () {
              o.default.modalDialog("\u63D0\u793A", "\u53D1\u9001\u5230\u4E0D\u540C\u7FA4\u624D\u80FD\u83B7\u5F97\u5956\u52B1", this.ShareSeccd.bind(this));
            }.bind(this);
          r.default.instance.shared_(e, t);
        }, t.prototype.videoGetDoubleAwards = function () {
          var e = this;
          this.OpenButton.interactable = !1, o.default.watchVideoAds22(o.default.ADTYPE.Video.LIBAO, function () {
            e.showtisizi("\u89C6\u9891\u89C2\u770B\u5B8C\u6210"), e.videoseccdfun();
          }, function () {
            e.showtisizi("\u672A\u5B8C\u6574\u89C2\u770B\u89C6\u9891"), e.OpenButton.interactable = !0;
          }, function () {
            e.OpenButton.interactable = !0, r.default.instance.canshareoff ? e.ShareSeccd() : e.showtisizi("\u8BF7\u6C42\u89C6\u9891\u4E0D\u8DB3,\u8BF7\u7A0D\u540E\u518D\u8BD5");
          });
        }, t.prototype.videoseccdfun = function () {
          var e = s.G.randRange(0, 4);
          if (this.node.getChildByName("OpenButton").active = !1, this.node.getChildByName("LibaoSprite2").active = !1, this.BaoguSprite.spriteFrame = this.douguFrame[e], this.BaoguSprite.node.active = !0, 0 == e) {
            this.lisun = s.G.randRange(100, 250), this.Hevesun.string = "x" + this.lisun, r.default.instance.addGif(this.lisun);
            var t = parseInt(c.default.instance.ScoreLabel.string);
            t += this.lisun, c.default.instance.ScoreLabel.string = t.toString();
          } else 1 == e ? (this.lisun = s.G.randRange(1, 2), this.Hevesun.string = "x" + this.lisun, c.default.instance.updoujusun()) : 2 == e ? (this.lisun = 1, this.Hevesun.string = "x" + this.lisun, r.default.instance.addxitei(this.lisun), c.default.instance.updoujusun()) : 3 == e ? (this.lisun = s.G.randRange(1, 2), this.Hevesun.string = "x" + this.lisun, r.default.instance.addDiamond(this.lisun)) : 4 == e && (this.lisun = 1, this.Hevesun.string = "x" + this.lisun, r.default.instance.addhudun(this.lisun), c.default.instance.updoujusun());
          this.getrunto(e);
        }, t.prototype.getrunto = function (e) {
          var t = cc.instantiate(this.prefab),
            n = this.douguFrame[e];
          t.getComponent("road").setOderTexture(n);
          var i = cc.v2(0, this.BaoguSprite.node.y);
          t.setPosition(i), this.node.addChild(t);
          var a = cc.moveTo(1.5, cc.v2(-300, 800)),
            o = cc.callFunc(function () {
              t.destroy();
            }.bind(this)),
            s = cc.sequence(cc.delayTime(1), a, o);
          t.runAction(s);
        }, t.prototype.showtisizi = function (e) {
          var t = cc.find("Canvas/BndLayer/TisiDake");
          t.getChildByName("tisistr").getComponent(cc.Label).string = e, t.opacity = 255;
          var n = cc.fadeOut(2);
          t.runAction(n);
        }, a([h(cc.Prefab)], t.prototype, "prefab", void 0), a([h(cc.SpriteFrame)], t.prototype, "douguFrame", void 0), a([h(cc.Sprite)], t.prototype, "BaoguSprite", void 0), a([h(cc.Label)], t.prototype, "Hevesun", void 0), a([h(cc.Node)], t.prototype, "CloseButton", void 0), t = a([d], t);
      }(cc.Component);
    n.default = p, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../gamescene": "gamescene",
    "../util/Storage": "Storage",
    "../util/global_def": "global_def",
    "../util/wx_util": "wx_util"
  }],
  LodPanResult: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "25595t9CxVI24onOtSgVbTK", "LodPanResult");
    var i = this && this.__extends || function () {
        var _e12 = function e(t, n) {
          return (_e12 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e12(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("../gamescene"),
      r = e("../Game"),
      c = e("../util/Storage"),
      u = e("../util/wx_util"),
      l = cc._decorator,
      d = l.ccclass,
      h = l.property;
    (function (e) {
      e[e.kbtn1 = 0] = "kbtn1", e[e.kbtn2 = 1] = "kbtn2", e[e.kgou = 2] = "kgou";
    })(o || (o = {}));
    var p = function (e) {
      function t() {
        var t = null !== e && e.apply(this, arguments) || this;
        return t.TimeLabel = null, t.Progre = null, t.longnumber = 550, t.neetDianmond = 10, t.ResultBtn2 = null, t.timefuns = null, t.time_ = 0, t;
      }
      return i(t, e), t.prototype.onLoad = function () {}, t.prototype.init = function (e) {
        this.Progre.progress = 1, this.ResultBtn2 = this.node.getChildByName("ResultButton2").getComponent(cc.Button), this.ResultBtn2.interactable = !0, this.timefuns = null, r.default.instance.BannerinLigif = 2, u.default.setGameiconVisible(!0), s.default.instance.creatorLikeItem(!0), r.default.instance.offtime ? (this.node.getChildByName("CloseButton").active = !0, this.node.getChildByName("CloseButton2").active = !1) : (this.node.getChildByName("CloseButton").active = !1, this.node.getChildByName("CloseButton2").active = !0);
      }, t.prototype.TiaoGouTime = function () {
        var e = 4;
        this.timefuns && this.unschedule(this.timefuns), this.TimeLabel.string = e.toString(), this.timefuns = function () {
          e--, this.TimeLabel.string = e.toString(), e < 0 && (this.unschedule(this.timefuns), this.timefuns = null, this.Ongoudfun());
        }.bind(this), this.schedule(this.timefuns, 1, 4);
      }, t.prototype.TiaoGouTime2 = function () {
        var e = 3;
        null != this.timefuns && (this.unschedule(this.timefuns), this.TimeLabel.string = e.toString(), this.timefuns = function () {
          e--, this.TimeLabel.string = e.toString(), e < 0 && (this.unschedule(this.timefuns), this.timefuns = null, this.Ongoudfun());
        }.bind(this), this.schedule(this.timefuns, 1, 4));
      }, t.prototype.start = function () {}, t.prototype.BuyForZuang = function (e) {
        return e > c.default.readNum(c.SaveDef.kDiamond) ? (this.showtisizi("\u94BB\u77F3\u4E0D\u8DB3\uFF0C\u590D\u6D3B\u5931\u8D25\uFF01"), !1) : (r.default.instance.addDiamond(-e), !0);
      }, t.prototype.showtisizi = function (e) {
        var t = cc.find("Canvas/BndLayer/TisiDake");
        t.getChildByName("tisistr").getComponent(cc.Label).string = e, t.opacity = 255;
        var n = cc.fadeOut(2);
        t.runAction(n);
      }, t.prototype.onBtnClicked = function (e, t) {
        switch (parseInt(t, 10)) {
          case o.kbtn1:
            this.BuyForZuang(this.neetDianmond) && s.default.instance.PanResult();
            break;
          case o.kbtn2:
            this.unschedule(this.timefuns), this.timefuns = null, cc.sys.platform == cc.sys.WECHAT_GAME ? this.videoGetDoubleAwards() : s.default.instance.PanResult();
            break;
          case o.kgou:
            this.Ongoudfun();
        }
      }, t.prototype.Ongoudfun = function () {
        this.node.active = !1, u.default.setBannerVisible(!1), u.default.setGameiconVisible(!1), this.oNtoend(), this.node.getChildByName("ResultButton2").stopAllActions(), u.default.setGameiconVisible(!1);
      }, t.prototype.oNtoend = function () {
        s.default.instance.seleDrefei();
      }, t.prototype.ShareSeccd = function () {
        var e = function () {
            var e = c.default.readNum(c.SaveDef.kLodSared);
            e++, c.default.writeNum(c.SaveDef.kLodSared, e), s.default.instance.PanResult(), this.node.getChildByName("ResultButton2").stopAllActions();
          }.bind(this),
          t = function () {
            u.default.modalDialog("\u63D0\u793A", "\u53D1\u9001\u5230\u4E0D\u540C\u7FA4\u624D\u80FD\u83B7\u5F97\u590D\u6D3B", this.ShareSeccd.bind(this), this.TiaoGouTime.bind(this));
          }.bind(this);
        r.default.instance.shared_(e, t);
      }, t.prototype.videoGetDoubleAwards = function () {
        var e = this;
        this.ResultBtn2.interactable = !1, u.default.watchVideoAds22(u.default.ADTYPE.Video.RESD, function () {
          e.showtisizi("\u89C6\u9891\u89C2\u770B\u5B8C\u6210"), e.videoseccdfun();
        }, function () {
          e.showtisizi("\u672A\u5B8C\u6574\u89C2\u770B\u89C6\u9891"), e.ResultBtn2.interactable = !0;
        }, function () {
          e.ResultBtn2.interactable = !0, r.default.instance.canshareoff ? e.ShareSeccd() : e.videoseccdfun();
        });
      }, t.prototype.videoseccdfun = function () {
        s.default.instance.PanResult(), this.node.getChildByName("ResultButton2").stopAllActions();
      }, t.prototype.update = function (e) {
        this.time_ += e, this.time_ >= .1 && this.Progre.progress > 0 && (this.time_ = 0, this.Progre.progress -= .01);
      }, a([h(cc.Label)], t.prototype, "TimeLabel", void 0), a([h(cc.ProgressBar)], t.prototype, "Progre", void 0), t = a([d], t);
    }(cc.Component);
    n.default = p, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../gamescene": "gamescene",
    "../util/Storage": "Storage",
    "../util/wx_util": "wx_util"
  }],
  Longtest: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "f6a30Wkoc9NNaw7iH1K1gep", "Longtest");
    var i = this && this.__extends || function () {
        var _e13 = function e(t, n) {
          return (_e13 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e13(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../util/wx_util"),
      s = e("../UI/Menu"),
      r = e("../Game"),
      c = e("../util/global_def"),
      u = cc._decorator,
      l = u.ccclass,
      d = u.property,
      h = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.tisistr = null, t.btnstr = null, t.zilabel = null, t.lenbtn = null, t.testid = 0, t;
        }
        return i(t, e), t.prototype.start = function () {}, t.prototype.init = function (e) {
          this.testid = e, 1 == e ? (this.tisistr.string = "*\u53EC\u5524\u771F\u9F99", this.btnstr.string = "\u7ACB\u5373\u53EC\u5524", this.zilabel.string = "\u6210\u529F\u53EC\u552410\u6B21\u5373\u53EF\u6210\u4E3A*\u771F\u9F99\u4F20\u4EBA*", this.node.getChildByName("ziLabel").active = !0, this.node.getChildByName("RoseSprite").active = !1, this.initlong()) : (this.tisistr.string = "\u8BD5\u7528\u795E\u517D", this.btnstr.string = "\u78A7\u7389\u795E\u9F99", this.zilabel.string = "\u91D1\u5E01\u52A0\u621010%\u3001\u5F97\u5206\u52A0\u62108%", this.node.getChildByName("RoseSprite").active = !0), this.lenbtn.getComponent(cc.Button).interactable = !0, r.default.instance.offtime ? (this.node.getChildByName("CloseButton").active = !0, this.node.getChildByName("CloseButton2").active = !1) : (this.node.getChildByName("CloseButton").active = !1, this.node.getChildByName("CloseButton2").active = !0);
        }, t.prototype.initlong = function () {
          var e = this.node.getChildByName("LongNode");
          e.active = !0;
          var t = e.getComponent(dragonBones.ArmatureDisplay);
          this.loadDragonBones(t, "zibaores/long", "armatureName", "dragon_tou", null, 0);
        }, t.prototype.loadDragonBones = function (e, t, n, i, a, o) {
          void 0 === o && (o = 1), cc.loader.loadResDir(t, function (t, s) {
            t || s.length <= 0 || (s.forEach(function (t) {
              t instanceof dragonBones.DragonBonesAsset && (e.dragonAsset = t), t instanceof dragonBones.DragonBonesAtlasAsset && (e.dragonAtlasAsset = t);
            }), e.armatureName = n, e.playAnimation(i, o), a && e.addEventListener(dragonBones.EventObject.COMPLETE, a));
          });
        }, t.prototype.ontestbtn = function () {
          c.G.isMingame ? this.videoGetDoubleAwards() : this.videoseccdfun();
        }, t.prototype.videoGetDoubleAwards = function () {
          var e = this;
          this.lenbtn.getComponent(cc.Button).interactable = !1, o.default.watchVideoAds22(o.default.ADTYPE.Video.TEST, function () {
            e.videoseccdfun();
          }, function () {
            e.lenbtn.getComponent(cc.Button).interactable = !0, s.default.instance.showtisizi("\u672A\u5B8C\u6574\u89C2\u770B\u89C6\u9891");
          }, function () {
            e.lenbtn.getComponent(cc.Button).interactable = !0, s.default.instance.showtisizi("\u8BF7\u6C42\u89C6\u9891\u4E0D\u8DB3,\u8BF7\u7A0D\u540E\u518D\u8BD5");
          });
        }, t.prototype.videoseccdfun = function () {
          1 == this.testid ? (s.default.instance.showtisizi("\u53EC\u5524\u6210\u529F+1"), s.default.instance.showlong()) : (s.default.instance.showtisizi("\u6210\u529F\u83B7\u5F97\u8BD5\u7528\u78A7\u7389\u795E\u9F99"), r.default.instance.m_testlong = 0, s.default.instance.SetPokeDra()), this.node.active = !1, o.default.setBannerVisible(!1);
        }, t.prototype.oncolse = function () {
          this.node.active = !1, o.default.setBannerVisible(!1), 1 == this.testid && s.default.instance.openSquare();
        }, a([d(cc.Label)], t.prototype, "tisistr", void 0), a([d(cc.Label)], t.prototype, "btnstr", void 0), a([d(cc.Label)], t.prototype, "zilabel", void 0), a([d(cc.Node)], t.prototype, "lenbtn", void 0), t = a([l], t);
      }(cc.Component);
    n.default = h, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../UI/Menu": "Menu",
    "../util/global_def": "global_def",
    "../util/wx_util": "wx_util"
  }],
  MayGetZhang: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "ab33eV/AlFLSbB9Q6MjREAp", "MayGetZhang");
    var i = this && this.__extends || function () {
        var _e14 = function e(t, n) {
          return (_e14 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e14(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../util/wx_util"),
      s = e("../Game"),
      r = e("../gamescene"),
      c = e("./Menu"),
      u = e("../util/global_def"),
      l = cc._decorator,
      d = l.ccclass,
      h = l.property,
      p = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.GetButton = null, t.iscanon = !0, t.gameman = null, t.Shop = null, t.paynum = 1, t.iscarebaner = !1, t;
        }
        return i(t, e), t.prototype.init = function (e, t) {
          this.node.active = !0, this.Shop = t, this.node.getChildByName("gouLabel0").active = !1, this.node.getChildByName("gouLabel1").active = !1, this.node.getChildByName("gouLabel2").active = !1, this.node.getChildByName("gouLabel3").active = !1, this.paynum = e, 0 == e ? this.node.getChildByName("gouLabel0").active = !0 : 1 == e ? (this.node.getChildByName("gouLabel1").active = !0, this.node.getChildByName("GetButton").active = !0) : 2 == e ? this.node.getChildByName("gouLabel2").active = !0 : 3 == e ? this.node.getChildByName("gouLabel3").active = !0 : this.node.getChildByName("GetButton").active = !0, this.iscanon = !0, 1 == s.default.instance.gameplayscene ? (this.gameman = c.default.instance, 0 == o.default.bannervis && (this.iscarebaner = !0, c.default.instance.createShowBanner(1)), c.default.instance.creatrSquare()) : 2 == s.default.instance.gameplayscene && (this.gameman = r.default.instance, r.default.instance.creatrSquare()), s.default.instance.offtime ? (this.node.getChildByName("CloseButton").active = !0, this.node.getChildByName("CloseButton2").active = !1) : (this.node.getChildByName("CloseButton").active = !1, this.node.getChildByName("CloseButton2").active = !0);
        }, t.prototype.shakeScreen = function (e) {
          if (cc.isValid(e)) {
            var t = e;
            e.stopAllActions(), t.runAction(cc.repeatForever(cc.sequence(cc.moveBy(.02, cc.v2(10, 0)), cc.moveBy(.04, cc.v2(-20)), cc.moveBy(.02, cc.v2(10)), cc.moveBy(.02, cc.v2(0, 10)), cc.moveBy(.04, cc.v2(0, -20)), cc.moveBy(.02, cc.v2(0, 10)), cc.moveBy(.02, cc.v2(5, 0)), cc.moveBy(.04, cc.v2(-10, 0)), cc.moveBy(.02, cc.v2(5, 0)), cc.moveBy(.02, cc.v2(0, 5)), cc.moveBy(.04, cc.v2(0, -10)), cc.moveBy(.02, cc.v2(0, 5)), cc.delayTime(2))));
          }
        }, t.prototype.onclose = function () {
          this.node.active = !1, this.GetButton.stopAllActions(), this.iscarebaner && o.default.setBannerVisible(!1);
        }, t.prototype.videoGetzhaun = function () {
          var e = this;
          u.G.isMingame ? (this.iscanon = !1, o.default.watchVideoAds22(o.default.ADTYPE.Video.TEST, function () {
            e.iscanon = !0, e.videoseccdzhaunfun();
          }, function () {
            e.iscanon = !0, e.gameman.showtisizi("\u672A\u5B8C\u6574\u89C2\u770B\u89C6\u9891\uFF0C\u83B7\u53D6\u5931\u8D25\uFF01");
          }, function () {
            e.iscanon = !0, e.gameman.showtisizi("\u8BF7\u6C42\u89C6\u9891\u5931\u8D25");
          })) : this.videoseccdzhaunfun();
        }, t.prototype.videoseccdzhaunfun = function () {
          var e = this.node;
          1 == this.paynum ? (this.gameman.showtisizi("\u89C6\u9891\u89C2\u770B\u5B8C\u6210,\u94BB\u77F3+5"), s.default.instance.addDiamond(5)) : 2 == this.paynum ? (this.gameman.showtisizi("\u89C6\u9891\u89C2\u770B\u5B8C\u6210\uFF0C\u91D1\u5E01+500"), s.default.instance.addGif(500)) : 3 == this.paynum || (this.gameman.showtisizi("\u89C6\u9891\u89C2\u770B\u5B8C\u6210,\u94BB\u77F3+15,\u91D1\u5E01+200"), s.default.instance.addDiamond(15), s.default.instance.addGif(200)), 1 == s.default.instance.gameplayscene && this.gameman.initforjons(), this.Shop && this.Shop.getComponent("ShopLayer").initforjons(), e.active = !1, this.iscarebaner && o.default.setBannerVisible(!1);
        }, t.prototype.start = function () {}, a([h(cc.Node)], t.prototype, "GetButton", void 0), t = a([d], t);
      }(cc.Component);
    n.default = p, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../gamescene": "gamescene",
    "../util/global_def": "global_def",
    "../util/wx_util": "wx_util",
    "./Menu": "Menu"
  }],
  Menu: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "85609LNcJFPOL+0auW2IRle", "Menu");
    var i = this && this.__extends || function () {
        var _e15 = function e(t, n) {
          return (_e15 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e15(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("../util/global_def"),
      r = e("../Game"),
      c = e("../util/wx_util"),
      u = e("../util/audio_mgr"),
      l = e("../util/Storage");
    (function (e) {
      e[e.kStart = 0] = "kStart", e[e.kPain = 1] = "kPain", e[e.kSare = 2] = "kSare", e[e.kQian = 3] = "kQian", e[e.kSet = 4] = "kSet", e[e.kZhuang = 5] = "kZhuang", e[e.kYao = 6] = "kYao", e[e.kKefucolose = 7] = "kKefucolose", e[e.kjiaose = 8] = "kjiaose", e[e.KPokeBtn = 9] = "KPokeBtn", e[e.kEquip = 10] = "kEquip", e[e.kGo = 11] = "kGo", e[e.KarenaBtn = 12] = "KarenaBtn", e[e.kTask = 13] = "kTask", e[e.plishmen = 14] = "plishmen", e[e.star0 = 15] = "star0", e[e.star1 = 16] = "star1", e[e.star2 = 17] = "star2";
    })(o || (o = {}));
    var d = cc._decorator,
      h = d.ccclass,
      p = d.property,
      f = [{
        x: -583,
        y: -38
      }, {
        x: 583,
        y: -38
      }],
      m = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.StarGoBtn = null, t.Assignment = null, t.BuydouNode = null, t.DeisoceSroce = null, t.DeisoceGif = null, t.AllaboutLayer = null, t.ZhangLayePrefab = null, t.Gifstr = null, t.Diamondstr = null, t.Xingstr = null, t.dianSprite = [], t.PlayerNode = null, t.PokeNode = null, t.CombakeBtn = null, t.Combake = null, t.Star2Button = null, t.timeLayout = null, t.LikeItemPre = null, t.Scropre = null, t.PlayersF = [], t.movegame = null, t.Bannercreator = !0, t.timer_ = 0, t.canjition = !1, t.ponssun = 0, t.Jiansun = 5, t.ispreload = !0, t.RodePool = null, t.lastRode = null, t.ZhangLaye = null, t.M_havtiem = 0, t.bindposx = 0, t.isopensq = !1, t.isopenDay = !1, t.isshowlong = !1, t.m_LikeItemList = [], t.m_cionbg = [], t.ScrollNode = [], t.m_breakd = !1, t.m_SquaredNode = null, t;
        }
        var n;
        return i(t, e), n = t, t.prototype.onLoad = function () {
          if (n.instance = this, 2 == r.default.instance.gameplayscene ? (this.isopensq = !0, this.opetestlong(0), this.ChaShumo()) : this.runcanlayer(), r.default.instance.gameplayscene = 1, r.default.instance.ArenaOppt.name = "", cc.winSize.width > 1480 ? this.bindposx = 80 : cc.winSize.width >= 1440 && (this.bindposx = 50), r.default.instance.m_testlong = null, this.creatorLikeItem(), s.G.Game.isCanScene = !1, u.AudioMgr.instance.stopMusic(), u.AudioMgr.instance.stopEffects(), this.node.runAction(cc.sequence(cc.delayTime(1), cc.callFunc(function () {
            s.G.Game.isCanScene = !0, u.AudioMgr.instance.playMusic(u.BgmType.kMenu);
          }))), r.default.instance.bMenu = !0, r.default.instance.isGameping = 0, this.initforjons(), this.SetPlayerDra(), this.SetPokeDra(), r.default.instance.ModelTime) {
            r.default.instance.ModelTime = !1, this.Star2Button.interactable = !1, this.timeLayout.active = !0;
            var e = new Date().getTime();
            l.default.writeNum(l.SaveDef.ModelTime, e), this.M_havtiem = 50, this.timeLayout.getChildByName("timestr").getComponent(cc.Label).string = "00:" + this.M_havtiem;
          } else {
            var t = l.default.readNum(l.SaveDef.ModelTime);
            if (null != t) {
              var i = ((e = new Date().getTime()) - t) / 1e3;
              if ((i = Math.floor(i)) > 50) this.Star2Button.interactable = !0, this.timeLayout.active = !1;else {
                this.Star2Button.interactable = !1, this.timeLayout.active = !0;
                var a = 50 - i;
                this.timeLayout.getChildByName("timestr").getComponent(cc.Label).string = "00:" + a, this.M_havtiem = a;
              }
            }
          }
          var o = cc.scaleTo(.2, 1.7),
            d = cc.scaleTo(.2, 1.5),
            h = cc.sequence(cc.repeat(cc.sequence(o, d), 3), cc.delayTime(2)),
            p = cc.repeatForever(h);
          this.movegame.runAction(p), c.default.CreatGameIcon(), c.default.setGameiconVisible(!0);
        }, t.prototype.ChaShumo = function () {
          console.log("\u5237\u65B0\u6210\u5C31");
          for (var e = 0, t = 0; t < r.default.instance.m_Kteskdata.length; t++) r.default.instance.m_Kteskdata[t].fnisun >= r.default.instance.m_Kteskdata[t].nesun && 1 == r.default.instance.m_Kteskdata[t].lening && e++;
          e > 0 ? (this.dianSprite[0].active = !0, this.dianSprite[0].getChildByName("sun").getComponent(cc.Label).string = e.toString()) : this.dianSprite[0].active = !1;
          var n = cc.find("Canvas/Assignment");
          s.G.isExistObj(n) && n.active && n.getComponent("NewAssignment").CreatorTask(), e = 0;
          for (t = 0; t < r.default.instance.m_Plishdata.length; t++) r.default.instance.m_Plishdata[t].fnisun >= r.default.instance.m_Plishdata[t].nesun && 1 == r.default.instance.m_Plishdata[t].lening && e++;
          e > 0 ? (this.dianSprite[1].active = !0, this.dianSprite[1].getChildByName("sun").getComponent(cc.Label).string = e.toString()) : this.dianSprite[1].active = !1;
        }, t.prototype.SetPlayerDra = function () {
          var e = r.default.instance.m_playerdragon;
          this.PlayerNode.getComponent(cc.Sprite).spriteFrame = this.PlayersF[e.player], this.CanforceVale();
        }, t.prototype.SetPokeDra = function () {
          var e = r.default.instance.m_playerdragon.poke;
          null != r.default.instance.m_testlong && (e = r.default.instance.m_testlong), this.PokeNode.active = -1 != e, this.CanforceVale();
        }, t.prototype.stargame = function () {
          var e = cc.find("Canvas/LondTou"),
            t = function () {
              s.G.isExistObj(e) && (e.active = !1);
            }.bind(this);
          e.active = !0, e.getChildByName("tizi").getComponent(cc.Label).string = "\u6B63\u5728\u8FDB\u5165\u6E38\u620F\u4E2D...", r.default.instance.changeScene("game_scene", null, t);
        }, t.prototype.CanforceVale = function () {
          var e = r.default.instance.m_playerdragon,
            t = e.poke;
          r.default.instance.m_testlong && (t = r.default.instance.m_testlong), -1 != t ? (s.G.ValueCif.gifadd = s.G.PlayerAddinof[e.player].gifadd + 2 * (r.default.instance.m_PlayerBute[e.player].sensun - 1) + s.G.PokeAddinof[t].gifadd, s.G.ValueCif.soceadd = s.G.PlayerAddinof[e.player].soceadd + 2 * (r.default.instance.m_PlayerBute[e.player].sensun - 1) + s.G.PokeAddinof[t].soceadd, s.G.ValueCif.feiadd = s.G.PlayerAddinof[e.player].feiadd + .3 * r.default.instance.m_PlayerBute[e.player].sensun + s.G.PokeAddinof[t].feiadd, s.G.ValueCif.chiadd = s.G.PlayerAddinof[e.player].chiadd + .3 * r.default.instance.m_PlayerBute[e.player].sensun + s.G.PokeAddinof[t].chiadd, s.G.ValueCif.digadd = s.G.PlayerAddinof[e.player].digadd + .3 * r.default.instance.m_PlayerBute[e.player].sensun + s.G.PokeAddinof[t].digadd) : (s.G.ValueCif.gifadd = s.G.PlayerAddinof[e.player].gifadd + 2 * (r.default.instance.m_PlayerBute[e.player].sensun - 1), s.G.ValueCif.soceadd = s.G.PlayerAddinof[e.player].soceadd + 2 * (r.default.instance.m_PlayerBute[e.player].sensun - 1), s.G.ValueCif.feiadd = s.G.PlayerAddinof[e.player].feiadd + .3 * r.default.instance.m_PlayerBute[e.player].sensun, s.G.ValueCif.chiadd = s.G.PlayerAddinof[e.player].chiadd + .3 * r.default.instance.m_PlayerBute[e.player].sensun, s.G.ValueCif.digadd = s.G.PlayerAddinof[e.player].digadd + .3 * r.default.instance.m_PlayerBute[e.player].sensun), this.DeisoceSroce.string = "\u5F97\u5206\uFF1A" + s.G.ValueCif.soceadd + "%", this.DeisoceGif.string = "\u91D1\u5E01\uFF1A" + s.G.ValueCif.gifadd + "%";
        }, t.prototype.loadDragonBones = function (e, t, n, i, a, o) {
          void 0 === o && (o = 1), cc.loader.loadResDir(t, function (t, s) {
            t || s.length <= 0 || (s.forEach(function (t) {
              t instanceof dragonBones.DragonBonesAsset && (e.dragonAsset = t), t instanceof dragonBones.DragonBonesAtlasAsset && (e.dragonAtlasAsset = t);
            }), e.armatureName = n, e.playAnimation(i, o), a && e.addEventListener(dragonBones.EventObject.COMPLETE, a));
          });
        }, t.prototype.shakefaxi = function (e) {
          e.stopAllActions();
          var t = cc.scaleTo(.3, 1.8),
            n = cc.scaleTo(.3, 1.7),
            i = cc.sequence(cc.repeat(cc.sequence(t, n), 2), cc.delayTime(.5)),
            a = cc.repeatForever(i);
          e.runAction(a);
        }, t.prototype.runcanlayer = function () {
          var e = cc.find("Canvas/7Dayloyer");
          s.G.isExistObj(e) && (e.active = !0, e.getComponent("Dayloyer").init(), 0 == e.getComponent("Dayloyer").rendtimecan() && (e.active = !1), 1 == e.active && this.createShowBanner(1));
        }, t.prototype.createShowBanner = function (e, t) {
          if (void 0 === e && (e = 1), void 0 === t && (t = !1), 2 == e) {
            var n = cc.find("Canvas/Banernode2");
            c.default.addBanner(c.default.ADTYPE.Banner.GAMEING, 350, n, 1, t);
          } else if (1 == e) {
            n = cc.find("Canvas/Banernode1");
            c.default.addBanner(c.default.ADTYPE.Banner.GAMEMENU, 300, n, 1, t);
          } else c.default.addBanner(c.default.ADTYPE.Banner.GAMESTA, 300, null, 1, t);
        }, t.prototype.runzhuanpen = function () {
          var e = cc.find("Canvas/ZhuangPen");
          s.G.isExistObj(e) && (e.active = !0, e.getComponent("ZhuangPen").initfor(), 0 == e.getComponent("ZhuangPen").chisun ? e.active = !1 : c.default.iskinbool = !1);
        }, t.prototype.opetestlong = function (e) {
          if (1 == e && 0 == this.isshowlong && r.default.instance.m_arelong) (t = cc.find("Canvas/Longtest")).active = !0, t.getComponent("Longtest").init(1), this.createShowBanner(2);else if (1 != e) {
            var t;
            if (-1 == r.default.instance.m_playerdragon.poke) (t = cc.find("Canvas/Longtest")).active = !0, t.getComponent("Longtest").init(0), this.createShowBanner(2);
          }
        }, t.prototype.Ongamelayer1 = function () {
          var e = this,
            t = cc.moveTo(.2, cc.v2(-1050, -38)).easing(cc.easeBackOut()),
            n = cc.sequence(t, cc.callFunc(function () {
              e.BuydouNode.active = !1, e.node.getChildByName("BtnshowNode").active = !0, e.node.getChildByName("mainbtnNode").active = !0, e.node.getChildByName("StarGoBtn").active = !1;
            }));
          this.BuydouNode.runAction(n);
          var i = cc.moveTo(.2, cc.v2(358, -500)).easing(cc.easeBackOut());
          this.node.getChildByName("StarGoBtn").runAction(i);
        }, t.prototype.Ongamelayer2 = function (e) {
          this.node.getChildByName("BtnshowNode").active = !1, this.node.getChildByName("mainbtnNode").active = !1, this.BuydouNode.active = !0, this.BuydouNode.getComponent("BuydouNode").init(e), this.BuydouNode.x = -1050;
          var t = cc.moveTo(.2, cc.v2(-250, -38)).easing(cc.easeBackOut());
          this.BuydouNode.runAction(t), this.node.getChildByName("StarGoBtn").active = !0, this.node.getChildByName("StarGoBtn").y = -500;
          var n = cc.moveTo(.2, cc.v2(294, -256)).easing(cc.easeBackOut());
          this.node.getChildByName("StarGoBtn").runAction(n), this.creatorLikeItem(), this.opetestlong(1);
        }, t.prototype.onBtnClick = function (e, t) {
          switch (parseInt(t, 10)) {
            case o.kStart:
            case o.kPain:
              break;
            case o.kSare:
              cc.sys.platform == cc.sys.WECHAT_GAME && c.default.onShareBtn();
              break;
            case o.kQian:
              var n = cc.find("Canvas/7Dayloyer");
              s.G.isExistObj(n) && (n.active = !0, n.getComponent("Dayloyer").init()), this.creatorLikeItem(), this.createShowBanner(1);
              break;
            case o.kSet:
              var i = cc.find("Canvas/GameSet");
              s.G.isExistObj(i) && (i.active = !0), this.creatorLikeItem(), this.createShowBanner(1);
              break;
            case o.kZhuang:
              if (0 == s.G.Game.isCanScene) return;
              var a = cc.find("Canvas/ZhuangPen");
              s.G.isExistObj(a) && (a.active = !0, a.getComponent("ZhuangPen").initfor(), this.creatorLikeItem());
              break;
            case o.kTask:
              var l = cc.find("Canvas/Assignment");
              s.G.isExistObj(l) && (l.getComponent("NewAssignment").CreatorTask(), l.active = !0, this.creatorLikeItem(), this.createShowBanner(1));
              break;
            case o.plishmen:
              var d = cc.find("Canvas/Assignment");
              s.G.isExistObj(d) && (d.getComponent("NewAssignment").CreatorPlish(), d.active = !0, this.creatorLikeItem(), this.createShowBanner(1));
              break;
            case o.kKefucolose:
              var h = cc.find("Canvas/Kefulayout");
              s.G.isExistObj(h) && (h.active = !1);
              break;
            case o.kjiaose:
              var p = cc.find("Canvas/NewChoiceLayer");
              s.G.isExistObj(p) && (p.getComponent("ChoiceLayer").init(0), this.CombakeBtn.active = !0, this.Combake = p, this.creatorLikeItem(), this.createShowBanner(3));
              break;
            case o.KPokeBtn:
              var f = cc.find("Canvas/NewChoiceLayer");
              s.G.isExistObj(f) && (f.getComponent("ChoiceLayer").init(1), this.CombakeBtn.active = !0, this.Combake = f, this.creatorLikeItem(), this.createShowBanner(3));
              break;
            case o.kEquip:
              var m = cc.find("Canvas/EquipLayout");
              s.G.isExistObj(m) && (m.active = !0, this.CombakeBtn.active = !0, this.Combake = m, this.creatorLikeItem(), this.createShowBanner(3));
              break;
            case o.kGo:
              if (0 == r.default.instance.isbord) {
                var g = cc.find("Canvas/LondTou");
                return g.active = !0, void (g.getChildByName("tizi").getComponent(cc.Label).string = "\u6B63\u5728\u52A0\u8F7D\u8D44\u6E90\u4E2D...");
              }
              var y = cc.find("Canvas/LondTou"),
                v = function () {
                  s.G.isExistObj(y) && (y.active = !1);
                }.bind(this);
              y.active = !0, y.getChildByName("tizi").getComponent(cc.Label).string = "\u6B63\u5728\u8FDB\u5165\u6E38\u620F\u4E2D...", r.default.instance.changeScene("game_scene", null, v), r.default.instance.addnxing(-1);
              break;
            case o.star0:
              this.Ongamelayer2(0), this.CombakeBtn.active = !0, s.G.ValueCif.ClassicModel = 0, this.Combake = 2;
              break;
            case o.star1:
              this.Ongamelayer2(1), this.CombakeBtn.active = !0, s.G.ValueCif.ClassicModel = 1, this.Combake = 2;
              break;
            case o.star2:
              this.Ongamelayer2(2), this.CombakeBtn.active = !0, s.G.ValueCif.ClassicModel = 2, this.Combake = 2;
          }
          u.AudioMgr.instance.playEngine(7);
        }, t.prototype.start = function () {}, t.prototype.showtisizi = function (e) {
          var t = cc.find("Canvas/TisiDake");
          t.getChildByName("tisistr").getComponent(cc.Label).string = e, t.opacity = 255;
          var n = cc.fadeOut(2);
          t.runAction(n);
        }, t.prototype.showlong = function () {
          this.isshowlong = !0;
          var e = cc.find("Canvas/zenglongNode");
          e.active = !0;
          var t = e.getChildByName("long").getComponent(dragonBones.ArmatureDisplay);
          this.loadDragonBones(t, "zibaores/long", "armatureName", "dragon_tou", null, 0), e.getChildByName("long").stopAllActions();
          cc.v2(-186, 22);
          var n = cc.v2(10, -15),
            i = cc.v2(-30, -15),
            a = cc.v2(-40, 20),
            o = cc.moveTo(4, n),
            s = cc.callFunc(function () {
              var t = cc.repeatForever(cc.sequence(cc.moveTo(3, i).easing(cc.easeInOut(2)), cc.moveTo(4, a).easing(cc.easeInOut(2)), cc.moveTo(3, n).easing(cc.easeInOut(2))));
              e.getChildByName("long").runAction(t);
            }),
            r = cc.sequence(o, s);
          e.getChildByName("long").runAction(r), u.AudioMgr.instance.playEngine(u.SfxType.long_1);
        }, t.prototype.MayGetZhangLayer = function () {
          return null == this.ZhangLaye ? (this.ZhangLaye = cc.instantiate(this.ZhangLayePrefab), this.AllaboutLayer.addChild(this.ZhangLaye, 1), this.ZhangLaye) : this.ZhangLaye;
        }, t.prototype.BuyForZuang = function (e) {
          return e > r.default.instance.m_Diamond ? (this.MayGetZhangLayer().getComponent("MayGetZhang").init(1), !1) : (r.default.instance.addDiamond(-e), this.initforjons(), !0);
        }, t.prototype.BuyForGif = function (e) {
          return e > r.default.instance.m_gif ? (this.MayGetZhangLayer().getComponent("MayGetZhang").init(2), !1) : (r.default.instance.addGif(-e), this.initforjons(), !0);
        }, t.prototype.GetChisun = function () {
          this.MayGetZhangLayer().getComponent("MayGetZhang").init(3);
        }, t.prototype.initforjons = function () {
          this.Gifstr.string = r.default.instance.m_gif.toString(), this.Diamondstr.string = r.default.instance.m_Diamond.toString(), this.Xingstr.string = r.default.instance.m_xing.toString();
        }, t.prototype.creatorLikeItem = function (e) {
          if (void 0 === e && (e = !1), r.default.instance.m_likeArr_ && r.default.instance.m_likeArr_.length > 1) {
            if (0 == this.m_LikeItemList.length && (0 == this.m_LikeItemList.length || this.m_LikeItemList.length < 20)) for (var t = this.m_LikeItemList.length; t < 20; t++) {
              var n = cc.instantiate(this.LikeItemPre);
              n.active = !1, this.AllaboutLayer.addChild(n, 10), this.m_LikeItemList.push(n);
            }
            if (0 == this.ScrollNode.length) for (t = 0; t < 2; t++) {
              var i = cc.instantiate(this.Scropre);
              i.x = 0 == t ? f[t].x - this.bindposx : f[t].x + this.bindposx, this.AllaboutLayer.addChild(i, 10), this.ScrollNode.push(i);
            }
            this.m_LikeItemList.forEach(function (e) {
              e.stopAllActions(), e.active = !1;
            });
            var a = s.G.randRange(0, r.default.instance.m_likeArr_.length - 1),
              o = function o(e) {
                a > r.default.instance.m_likeArr_.length - 1 && (a = 0), a < 0 && (a = r.default.instance.m_likeArr_.length - 1);
                var t = c.m_LikeItemList[e];
                t.getComponent("nav_item").init(r.default.instance.m_likeArr_[a], !0, !1), t.x = 0, t.setScale(.9), t.parent = e > 9 ? c.ScrollNode[0].getChildByName("view").getChildByName("content") : c.ScrollNode[1].getChildByName("view").getChildByName("content");
                var n = e % 4 * .1,
                  i = cc.delayTime(n);
                t.active = !0, t.opacity = 0;
                var o = cc.sequence(i, cc.callFunc(function () {
                  t.opacity = 255, s.G.rotateScreen(t);
                }));
                t.runAction(o), e >= 9 ? a-- : a++;
              },
              c = this;
            for (t = 0; t < 20; t++) o(t);
            for (t = 0; t < this.ScrollNode.length; t++) this.ScrollNode[t].active = !0, this.ScrollNode[t].getComponent("ScrellviewLike").init();
          }
        }, t.prototype.openSquare = function () {
          this.creatrSquare();
        }, t.prototype.creatrSquare = function () {}, t.prototype.oncolsesq = function () {
          this.isopensq && (this.opetestlong(0), this.isopensq = !1), this.isopenDay && (this.runcanlayer(), this.isopenDay = !1);
        }, t.prototype.update = function (e) {
          1 == this.timeLayout.active && (this.timer_ += e, this.timer_ >= 1 && (this.timer_ = 0, this.M_havtiem > 0 ? (this.M_havtiem--, this.timeLayout.getChildByName("timestr").getComponent(cc.Label).string = "00:" + this.M_havtiem) : (this.Star2Button.interactable = !0, this.timeLayout.active = !1))), r.default.instance.m_gridArr_ && r.default.instance.m_islike && (r.default.instance.m_islike = !1, this.isopenDay = !0, this.openSquare());
        }, t.prototype.OnCombakeClose = function () {
          2 == this.Combake ? this.Ongamelayer1() : this.Combake && (this.Combake.active = !1), this.CombakeBtn.active = !1, this.creatorLikeItem(), c.default.setBannerVisible(!1);
        }, t.prototype.RangnavigateToGame = function () {
          if (this.m_LikeItemList.length > 0) {
            var e = s.G.randRange(0, this.m_LikeItemList.length - 1);
            this.m_LikeItemList[e].getComponent("nav_item").onClick();
          }
        }, t.instance = null, a([p(cc.Node)], t.prototype, "StarGoBtn", void 0), a([p(cc.Node)], t.prototype, "Assignment", void 0), a([p(cc.Node)], t.prototype, "BuydouNode", void 0), a([p(cc.Label)], t.prototype, "DeisoceSroce", void 0), a([p(cc.Label)], t.prototype, "DeisoceGif", void 0), a([p(cc.Node)], t.prototype, "AllaboutLayer", void 0), a([p(cc.Prefab)], t.prototype, "ZhangLayePrefab", void 0), a([p(cc.Label)], t.prototype, "Gifstr", void 0), a([p(cc.Label)], t.prototype, "Diamondstr", void 0), a([p(cc.Label)], t.prototype, "Xingstr", void 0), a([p(cc.Node)], t.prototype, "dianSprite", void 0), a([p(cc.Node)], t.prototype, "PlayerNode", void 0), a([p(cc.Node)], t.prototype, "PokeNode", void 0), a([p(cc.Node)], t.prototype, "CombakeBtn", void 0), a([p(cc.Button)], t.prototype, "Star2Button", void 0), a([p(cc.Node)], t.prototype, "timeLayout", void 0), a([p(cc.Prefab)], t.prototype, "LikeItemPre", void 0), a([p(cc.Prefab)], t.prototype, "Scropre", void 0), a([p(cc.SpriteFrame)], t.prototype, "PlayersF", void 0), a([p(cc.Node)], t.prototype, "movegame", void 0), t = n = a([h], t);
      }(cc.Component);
    n.default = m, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../util/Storage": "Storage",
    "../util/audio_mgr": "audio_mgr",
    "../util/global_def": "global_def",
    "../util/wx_util": "wx_util"
  }],
  NewAssignment: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "dcdcb9PFNBETrJLxk1aNfse", "NewAssignment");
    var i = this && this.__extends || function () {
        var _e16 = function e(t, n) {
          return (_e16 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e16(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../util/wx_util"),
      s = e("../Game"),
      r = cc._decorator,
      c = r.ccclass,
      u = r.property,
      l = [{
        id: 0,
        type: 1,
        sun: 100,
        teskstr: "\u7D2F\u8BA1\u5B8C\u62102\u6B21\u7ECF\u5178\u6A21\u5F0F",
        goustr: "\u82B1\u8D392\u94BB\u8DF3\u8FC7",
        gousun: 0,
        nesun: 2
      }, {
        id: 1,
        type: 0,
        sun: 10,
        teskstr: "\u5B8C\u62101\u6B21\u4EBA\u7269\u5347\u7EA7",
        goustr: "\u82B1\u8D392\u94BB\u8DF3\u8FC7",
        gousun: 1,
        nesun: 1
      }, {
        id: 2,
        type: 0,
        sun: 25,
        teskstr: "\u7D2F\u8BA1\u8DF3\u8F6C\u8BD5\u73A92\u4E2A\u6E38\u620F",
        goustr: "\u82B1\u8D391\u94BB\u8DF3\u8FC7",
        gousun: 2,
        nesun: 2
      }, {
        id: 3,
        type: 1,
        sun: 150,
        teskstr: "\u5728\u6781\u901F\u6A21\u5F0F\u6E38\u620F\u4E2D\u83B7\u5F97700+\u5206",
        goustr: "\u82B1\u8D391\u94BB\u8DF3\u8FC7",
        gousun: 3,
        nesun: 1
      }],
      d = [{
        id: 0,
        type: 0,
        sun: 15,
        Plistr: "\u83B7\u5F971\u53EA\u5BA0\u7269",
        pliLate: "",
        nesun: 1
      }, {
        id: 1,
        type: 1,
        sun: 700,
        Plistr: "\u7D2F\u8BA1\u8DF3\u8F6C\u8BD5\u73A95\u4E2A\u6E38\u620F",
        pliLate: "",
        nesun: 5
      }, {
        id: 2,
        type: 0,
        sun: 120,
        Plistr: "\u7D2F\u8BA1\u767B\u5F55\u6E38\u620F6\u5929",
        pliLate: "",
        nesun: 6
      }, {
        id: 3,
        type: 1,
        sun: 1e3,
        Plistr: "\u7D2F\u8BA1\u8DD1\u52A85000\u7C73",
        pliLate: "",
        nesun: 5e3
      }, {
        id: 4,
        type: 1,
        sun: 3e3,
        Plistr: "\u7D2F\u8BA1\u6B7B\u4EA120\u6B21",
        pliLate: "",
        nesun: 20
      }, {
        id: 5,
        type: 1,
        sun: 1500,
        Plistr: "\u7ECF\u5178\u6A21\u5F0F\u6E38\u620F\u5F97\u5206\u8FBE\u52305000",
        pliLate: "",
        nesun: 1
      }, {
        id: 6,
        type: 1,
        sun: 600,
        Plistr: "\u7D2F\u8BA1\u83B7\u5F97\u88C5\u59078\u4E2A",
        pliLate: "",
        nesun: 8
      }, {
        id: 7,
        type: 1,
        sun: 500,
        Plistr: "\u53CC\u51FB\u8DF3\u8DC3",
        pliLate: "\u7D2F\u8BA1\u4E8C\u6BB5\u8DF3\u8DC3150\u6B21",
        nesun: 150
      }, {
        id: 8,
        type: 1,
        sun: 66,
        Plistr: "\u516D\u516D\u5927\u987A,\u5F97\u5206\u5C3E\u6570\u4E3A6",
        pliLate: "\u5F97\u5206\u5C3E\u6570\u4E3A6",
        nesun: 2
      }, {
        id: 9,
        type: 0,
        sun: 17,
        Plistr: "\u4E03\u661F\u9AD8\u7167,\u5F97\u5206\u5C3E\u6570\u4E3A7",
        pliLate: "",
        nesun: 3
      }, {
        id: 10,
        type: 0,
        sun: 38,
        Plistr: "\u8BD5\u73A9\u8FBE\u4EBA,\u8DF3\u8F6C\u6E38\u620F20\u6B21",
        pliLate: "",
        nesun: 20
      }, {
        id: 11,
        type: 0,
        sun: 30,
        Plistr: "\u6781\u901F\u6A21\u5F0F\u6E38\u620F\u5F97\u5206\u8FBE\u52303000",
        pliLate: "",
        nesun: 3e3
      }, {
        id: 12,
        type: 1,
        sun: 2e3,
        Plistr: "\u767E\u6298\u4E0D\u5C48",
        pliLate: "\u7D2F\u8BA1\u6B7B\u4EA150\u6B21",
        nesun: 50
      }, {
        id: 13,
        type: 1,
        sun: 4e3,
        Plistr: "\u6B7B\u795E\u5BA0\u513F",
        pliLate: "\u7D2F\u8BA1\u6B7B\u4EA1100\u6B21",
        nesun: 100
      }, {
        id: 14,
        type: 0,
        sun: 200,
        Plistr: "\u89C6\u9891\u8FBE\u4EBA",
        pliLate: "\u7D2F\u8BA1\u770B\u89C6\u989150\u6B21",
        nesun: 50
      }],
      h = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.taskscrollview = null, t.plistscrollview = null, t.taskcontent = null, t.plistcontent = null, t.Tillabel = null, t.itmePre = null, t.canban = !1, t;
        }
        return i(t, e), t.prototype.start = function () {}, t.prototype.onEnable = function () {
          s.default.instance.offtime ? (this.node.getChildByName("CloseButton").active = !0, this.node.getChildByName("CloseButton2").active = !1) : (this.node.getChildByName("CloseButton").active = !1, this.node.getChildByName("CloseButton2").active = !0);
        }, t.prototype.CreatorTask = function () {
          if (this.Tillabel.string = "\u6BCF\u65E5\u4EFB\u52A1", this.taskscrollview.active = !0, this.plistscrollview.active = !1, 0 == this.taskcontent.children.length) for (var e = 0; e < l.length; e++) {
            var t = cc.instantiate(this.itmePre);
            this.taskcontent.addChild(t), t.getComponent("NewAssitme").init(l[e], e);
          } else for (e = 0; e < this.taskcontent.children.length; e++) this.taskcontent.children[e].getComponent("NewAssitme").init(l[e], e);
        }, t.prototype.CreatorPlish = function () {
          if (this.Tillabel.string = "\u8F89\u714C\u6210\u5C31", this.taskscrollview.active = !1, this.plistscrollview.active = !0, 0 == this.plistcontent.children.length) for (var e = 0; e < d.length; e++) {
            var t = cc.instantiate(this.itmePre);
            this.plistcontent.addChild(t), t.getComponent("NewAssitme").Plishinit(d[e], e);
          }
        }, t.prototype.onColse = function () {
          this.node.active = !1, o.default.setBannerVisible(!1);
        }, a([u(cc.Node)], t.prototype, "taskscrollview", void 0), a([u(cc.Node)], t.prototype, "plistscrollview", void 0), a([u(cc.Node)], t.prototype, "taskcontent", void 0), a([u(cc.Node)], t.prototype, "plistcontent", void 0), a([u(cc.Label)], t.prototype, "Tillabel", void 0), a([u(cc.Prefab)], t.prototype, "itmePre", void 0), t = a([c], t);
      }(cc.Component);
    n.default = h, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../util/wx_util": "wx_util"
  }],
  NewAssitme: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "512eeSY/ClHDaJs5CFFaVDr", "NewAssitme");
    var i = this && this.__extends || function () {
        var _e17 = function e(t, n) {
          return (_e17 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e17(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("../Game"),
      r = e("../util/Storage"),
      c = e("../UI/Menu"),
      u = cc._decorator,
      l = u.ccclass,
      d = u.property;
    (function (e) {
      e[e.canlen = 0] = "canlen", e[e.canlen2 = 1] = "canlen2", e[e.goubtn = 2] = "goubtn";
    })(o || (o = {}));
    var h = function (e) {
      function t() {
        var t = null !== e && e.apply(this, arguments) || this;
        return t.itmespF = null, t.lenSpriteF = [], t.KingSprF = [], t.id = 0, t.teskitme = null, t;
      }
      return i(t, e), t.prototype.init = function (e, t) {
        this.id = t, this.teskitme = e, this.node.getChildByName("hesun").getComponent(cc.Label).string = e.sun, this.node.getChildByName("lenstr").getComponent(cc.Label).string = e.teskstr;
        var n = Math.min(s.default.instance.m_Kteskdata[t].fnisun, e.nesun);
        this.node.getChildByName("lencout").getComponent(cc.Label).string = n + "/" + e.nesun, this.node.getChildByName("progressBar1").getComponent(cc.ProgressBar).progress = n / e.nesun, 1 == e.type && (this.node.getChildByName("lenSprite").getComponent(cc.Sprite).spriteFrame = this.lenSpriteF[1]), s.default.instance.m_Kteskdata[t].fnisun >= e.nesun ? (this.node.getChildByName("gouButton").active = !1, 1 == s.default.instance.m_Kteskdata[t].lening ? this.node.getChildByName("canlenButton").active = !0 : (this.node.getChildByName("seccdSprite").active = !0, this.node.getChildByName("canlenButton").active = !1, this.node.getComponent(cc.Sprite).spriteFrame = this.itmespF)) : this.node.getChildByName("gouButton").active = !0;
      }, t.prototype.Plishinit = function (e, t) {
        this.id = t, this.teskitme = e, 1 == e.type && (this.node.getChildByName("lenSprite").getComponent(cc.Sprite).spriteFrame = this.lenSpriteF[1]), this.node.getChildByName("hesun").getComponent(cc.Label).string = e.sun, this.node.getChildByName("lenstr").getComponent(cc.Label).string = e.Plistr;
        var n = Math.min(s.default.instance.m_Plishdata[t].fnisun, e.nesun);
        this.node.getChildByName("lencout").getComponent(cc.Label).string = n + "/" + e.nesun, this.node.getChildByName("progressBar1").getComponent(cc.ProgressBar).progress = n / e.nesun, this.node.getChildByName("kingSprite").active = !0, s.default.instance.m_Plishdata[t].fnisun >= e.nesun ? 1 == s.default.instance.m_Plishdata[t].lening ? this.node.getChildByName("canlenButton2").active = !0 : (this.node.getChildByName("seccdSprite").active = !0, this.node.getChildByName("canlenButton2").active = !1, this.node.getComponent(cc.Sprite).spriteFrame = this.itmespF, this.node.getChildByName("kingSprite").getComponent(cc.Sprite).spriteFrame = this.KingSprF[1]) : this.node.getChildByName("NotSprite").active = !0;
      }, t.prototype.onBtnClick = function (e, t) {
        switch (parseInt(t, 10)) {
          case o.canlen:
            s.default.instance.m_Kteskdata[this.id].lening = 0, r.default.writeJSON(r.SaveDef.Kteskdata, s.default.instance.m_Kteskdata), this.upmindata(), this.init(this.teskitme, this.id), c.default.instance.ChaShumo();
            break;
          case o.canlen2:
            s.default.instance.m_Plishdata[this.id].lening = 0, r.default.writeJSON(r.SaveDef.KPlishdata, s.default.instance.m_Plishdata), this.upmindata(), this.Plishinit(this.teskitme, this.id), c.default.instance.ChaShumo();
            break;
          case o.goubtn:
            c.default.instance.RangnavigateToGame();
        }
      }, t.prototype.start = function () {}, t.prototype.upmindata = function () {
        0 == this.teskitme.type ? (c.default.instance.showtisizi("\u606D\u559C\u7B7E\u5230\u6210\u529F\uFF0C\u94BB\u77F3+" + this.teskitme.sun), s.default.instance.addDiamond(this.teskitme.sun)) : (c.default.instance.showtisizi("\u606D\u559C\u7B7E\u5230\u6210\u529F\uFF0C\u91D1\u5E01+" + this.teskitme.sun), s.default.instance.addGif(this.teskitme.sun)), c.default.instance.initforjons();
      }, a([d(cc.SpriteFrame)], t.prototype, "itmespF", void 0), a([d(cc.SpriteFrame)], t.prototype, "lenSpriteF", void 0), a([d(cc.SpriteFrame)], t.prototype, "KingSprF", void 0), t = a([l], t);
    }(cc.Component);
    n.default = h, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../UI/Menu": "Menu",
    "../util/Storage": "Storage"
  }],
  Newsenjinode: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "77c72LuvU1JbJGHzhoKlHT7", "Newsenjinode");
    var i = this && this.__extends || function () {
        var _e18 = function e(t, n) {
          return (_e18 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e18(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("../Game"),
      r = e("../UI/Menu"),
      c = e("../util/Storage"),
      u = e("./ChoiceLayer"),
      l = cc._decorator,
      d = l.ccclass,
      h = l.property;
    (function (e) {
      e[e.senBtn = 0] = "senBtn", e[e.closeBtn = 1] = "closeBtn";
    })(o || (o = {}));
    var p = function (e) {
      function t() {
        var t = null !== e && e.apply(this, arguments) || this;
        return t.PlayerSprite = null, t.ProgregresNoda = [], t.Addsun = [], t.Jisun = null, t.nameLabel = null, t.choicetype = 0, t.senid = 0, t.sengif = 300, t.m_Nesun = 0, t.PlayerSpriteF = null, t;
      }
      return i(t, e), t.prototype.init = function (e, t, n) {
        this.choicetype = e, this.senid = t, this.PlayerSpriteF = n, this.PlayerSprite.spriteFrame = n;
        var i = 1;
        1 == this.choicetype ? (i = s.default.instance.m_PlayerBute[t].sensun, this.nameLabel.string = "\u7CBE\u82F1\u4E0A\u5FCD", this.PlayerSprite.node.setScale(.6)) : 2 == this.choicetype && (i = s.default.instance.m_PokeBute[t].sensun, this.nameLabel.string = "\u78A7\u7389\u795E\u9F99", this.PlayerSprite.node.setScale(1));
        for (var a = 0; a < this.ProgregresNoda.length; a++) this.ProgregresNoda[a].progress = i / 10, this.Addsun[a].string = 3 != a ? "+" + i + "s" : "+" + i + "%";
        this.node.getChildByName("scoreLabel").getComponent(cc.Label).string = "+" + i + "%", this.node.getChildByName("gifscoreLabel").getComponent(cc.Label).string = "+" + i + "%", this.Jisun.string = "Lv." + i, this.m_Nesun = this.sengif * i, this.node.getChildByName("SenButton").getChildByName("GifLabel").getComponent(cc.Label).string = this.m_Nesun.toString(), i >= 10 && (this.node.getChildByName("SenButton").active = !1);
      }, t.prototype.onBtnClick = function (e, t) {
        switch (parseInt(t, 10)) {
          case o.senBtn:
            1 == this.choicetype ? r.default.instance.BuyForGif(this.m_Nesun) && (s.default.instance.m_PlayerBute[this.senid].sensun++, s.default.instance.m_PlayerBute[this.senid].sensun > 10 && (s.default.instance.m_PlayerBute[this.senid].sensun = 10), c.default.writeJSON(c.SaveDef.kPlayerBute, s.default.instance.m_PlayerBute), this.init(this.choicetype, this.senid, this.PlayerSpriteF), u.default.instance.upItmeData(), s.default.instance.m_Kteskdata[1].fnisun++, c.default.writeJSON(c.SaveDef.Kteskdata, s.default.instance.m_Kteskdata)) : 2 == this.choicetype && r.default.instance.BuyForGif(this.m_Nesun) && (s.default.instance.m_PokeBute[this.senid].sensun++, s.default.instance.m_PokeBute[this.senid].sensun > 10 && (s.default.instance.m_MountBute[this.senid].sensun = 10), c.default.writeJSON(c.SaveDef.KHavePokemon, s.default.instance.m_PokeBute), this.init(this.choicetype, this.senid, this.PlayerSpriteF), u.default.instance.upItmeData());
            break;
          case o.closeBtn:
            this.node.active = !1;
        }
      }, t.prototype.start = function () {}, a([h(cc.Sprite)], t.prototype, "PlayerSprite", void 0), a([h(cc.ProgressBar)], t.prototype, "ProgregresNoda", void 0), a([h(cc.Label)], t.prototype, "Addsun", void 0), a([h(cc.Label)], t.prototype, "Jisun", void 0), a([h(cc.Label)], t.prototype, "nameLabel", void 0), t = a([d], t);
    }(cc.Component);
    n.default = p, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../UI/Menu": "Menu",
    "../util/Storage": "Storage",
    "./ChoiceLayer": "ChoiceLayer"
  }],
  PoolMgr: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "a7d3bD1CHlMXZyf2UWA4hb5", "PoolMgr"), Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var i = function () {
      function e(e, t) {
        this.pool = null, this.prefab = null, this.prefab = e, this.pool = new cc.NodePool();
        for (var n = 0; n < t; n++) this.pool.put(cc.instantiate(e));
      }
      return e.prototype.get = function () {
        return 0 == this.pool.size() ? (console.log("\u4E2D\u9014\u521B\u5EFA\u9884\u5236\u4F53" + this.prefab.name), cc.instantiate(this.prefab)) : this.pool.get();
      }, e.prototype.put = function (e) {
        this.pool.put(e);
      }, e.prototype.size = function () {
        return this.pool.size();
      }, e;
    }();
    n.default = i, cc._RF.pop();
  }, {}],
  ScrellviewLike: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "c5444JLk4NDWbvCmfAMowku", "ScrellviewLike");
    var i = this && this.__extends || function () {
        var _e19 = function e(t, n) {
          return (_e19 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e19(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = cc._decorator,
      s = o.ccclass,
      r = o.property,
      c = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.content = null, t.scrollview = null, t.istouch = !1, t.updateTimer = 0, t.stary = 314, t.oncelikey = 130, t;
        }
        return i(t, e), t.prototype.onLoad = function () {
          this.scrollview.node.on("scroll-began", this.callbackbeg, this), this.scrollview.node.on("scroll-ended", this.callbackend, this), this.init();
        }, t.prototype.callbackbeg = function () {
          this.istouch = !0;
        }, t.prototype.callbackend = function () {
          this.istouch = !1, this.updateTimer = 0;
        }, t.prototype.init = function () {
          this.scrollview.scrollToTop(0), this.stary = this.content.y, this.updateTimer = 0;
        }, t.prototype.start = function () {}, t.prototype.update = function (e) {
          if (this.updateTimer += e, !(this.updateTimer < 4 || this.istouch || this.content.childrenCount < 4)) {
            this.updateTimer = 0;
            var t = this.content.y - this.stary;
            t < 0 && (t = 0);
            var n = Math.round(t / this.oncelikey),
              i = Math.floor(n);
            if (i + 5 >= this.content.childrenCount) this.scrollview.scrollToTop(0);else {
              var a = (i + 1) * this.oncelikey;
              this.scrollview.scrollToOffset(cc.v2(0, a), .3);
            }
          }
        }, a([r(cc.Node)], t.prototype, "content", void 0), a([r(cc.ScrollView)], t.prototype, "scrollview", void 0), t = a([s], t);
      }(cc.Component);
    n.default = c, cc._RF.pop();
  }, {}],
  SenJiNode: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "538c8C2d6RFpYosPBeGQpIb", "SenJiNode");
    var i = this && this.__extends || function () {
        var _e20 = function e(t, n) {
          return (_e20 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e20(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("../Game"),
      r = e("./Menu"),
      c = e("../util/Storage"),
      u = cc._decorator,
      l = u.ccclass,
      d = u.property,
      h = ["\u78C1\u94C1\u52A0\u65F6", "\u836F\u6C34\u52A0\u65F6", "\u70B9\u91D1\u624B\u52A0\u65F6", "\u51B2\u523A\u52A0\u65F6", "\u91D1\u5E01\u52A0\u6210", "\u79EF\u5206\u52A0\u6210"];
    (function (e) {
      e[e.senBtn = 0] = "senBtn", e[e.senallBtn = 1] = "senallBtn", e[e.closeBtn = 2] = "closeBtn";
    })(o || (o = {}));
    var p = function (e) {
      function t() {
        var t = null !== e && e.apply(this, arguments) || this;
        return t.SenNode = null, t.douSpriteF = [], t.menLayout = null, t.PlayerSprite = null, t.jisun = null, t.m_senAllnode = [], t.choicetype = 0, t.senid = 0, t.sengif = 1500, t.m_Nesun = 0, t.PlayerSpriteF = null, t;
      }
      return i(t, e), t.prototype.onLoad = function () {
        for (var e = 0; e < 6; e++) {
          var t = cc.instantiate(this.SenNode);
          this.menLayout.addChild(t), t.getChildByName("douSprite").getComponent(cc.Sprite).spriteFrame = this.douSpriteF[e], t.getChildByName("tiLabel").getComponent(cc.Label).string = h[e], this.m_senAllnode[e] = t;
        }
      }, t.prototype.start = function () {}, t.prototype.init = function (e, t, n) {
        this.choicetype = e, this.senid = t, this.PlayerSpriteF = n, this.PlayerSprite.spriteFrame = n;
        var i = 1;
        1 == this.choicetype ? i = s.default.instance.m_PlayerBute[t].sensun : 3 == this.choicetype && (i = s.default.instance.m_MountBute[t].sensun);
        for (var a = 0; a < 6; a++) {
          this.m_senAllnode[a].getChildByName("addLabel").getComponent(cc.Label).string = a < 4 ? i / 10 + "\u79D2/" + (t + 2) + "\u79D2" : i + "%/" + 10 * (t + 2) + "%";
          var o = 10 * (t + 2);
          this.m_senAllnode[a].getChildByName("progressBar1").getComponent(cc.ProgressBar).progress = (i + 1) / o, this.m_senAllnode[a].getChildByName("progressBar2").getComponent(cc.ProgressBar).progress = i / o;
        }
        this.m_Nesun = this.sengif * i, this.node.getChildByName("SenButton").getChildByName("GifLabel").getComponent(cc.Label).string = this.m_Nesun.toString(), i >= 10 * (this.senid + 2) && (this.node.getChildByName("SenButton").active = !1, this.node.getChildByName("SenAllButton").active = !1), this.jisun.string = i.toString();
      }, t.prototype.onBtnClick = function (e, t) {
        switch (parseInt(t, 10)) {
          case o.senBtn:
            1 == this.choicetype ? r.default.instance.BuyForGif(this.m_Nesun) && (s.default.instance.m_PlayerBute[this.senid].sensun++, s.default.instance.m_PlayerBute[this.senid].sensun > 10 * (this.senid + 2) && (s.default.instance.m_PlayerBute[this.senid].sensun = 10 * (this.senid + 2)), c.default.writeJSON(c.SaveDef.kPlayerBute, s.default.instance.m_PlayerBute), this.init(this.choicetype, this.senid, this.PlayerSpriteF)) : 3 == this.choicetype && r.default.instance.BuyForGif(this.m_Nesun) && (s.default.instance.m_MountBute[this.senid].sensun++, s.default.instance.m_MountBute[this.senid].sensun > 10 * (this.senid + 2) && (s.default.instance.m_MountBute[this.senid].sensun = 10 * (this.senid + 2)), c.default.writeJSON(c.SaveDef.KMount, s.default.instance.m_MountBute), this.init(this.choicetype, this.senid, this.PlayerSpriteF));
            break;
          case o.senallBtn:
            1 == this.choicetype ? r.default.instance.BuyForZuang(500) && (s.default.instance.m_PlayerBute[this.senid].sensun = 10 * (this.senid + 2), s.default.instance.m_PlayerBute[this.senid].sensun > 10 * (this.senid + 2) && (s.default.instance.m_PlayerBute[this.senid].sensun = 10 * (this.senid + 2)), c.default.writeJSON(c.SaveDef.kPlayerBute, s.default.instance.m_PlayerBute), this.init(this.choicetype, this.senid, this.PlayerSpriteF)) : 3 == this.choicetype && r.default.instance.BuyForZuang(500) && (s.default.instance.m_MountBute[this.senid].sensun = 10 * (this.senid + 2), s.default.instance.m_MountBute[this.senid].sensun > 10 * (this.senid + 2) && (s.default.instance.m_MountBute[this.senid].sensun = 10 * (this.senid + 2)), c.default.writeJSON(c.SaveDef.KMount, s.default.instance.m_MountBute), this.init(this.choicetype, this.senid, this.PlayerSpriteF));
            break;
          case o.closeBtn:
            this.node.active = !1;
        }
      }, a([d(cc.Prefab)], t.prototype, "SenNode", void 0), a([d(cc.SpriteFrame)], t.prototype, "douSpriteF", void 0), a([d(cc.Node)], t.prototype, "menLayout", void 0), a([d(cc.Sprite)], t.prototype, "PlayerSprite", void 0), a([d(cc.Label)], t.prototype, "jisun", void 0), t = a([l], t);
    }(cc.Component);
    n.default = p, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../util/Storage": "Storage",
    "./Menu": "Menu"
  }],
  Setting: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "26b8frF4EdOf5KknmeIibl+", "Setting");
    var i = this && this.__extends || function () {
        var _e21 = function e(t, n) {
          return (_e21 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e21(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = cc._decorator,
      r = s.ccclass,
      c = s.property,
      u = e("../util/audio_mgr"),
      l = e("../util/global_def"),
      d = e("../util/wx_util");
    (function (e) {
      e[e.kToggleMusic = 0] = "kToggleMusic", e[e.kToggleSound = 1] = "kToggleSound", e[e.kConfirm = 2] = "kConfirm";
    })(o || (o = {}));
    var h = function (e) {
      function t() {
        var t = null !== e && e.apply(this, arguments) || this;
        return t.toggleMusic = null, t.toggleSound = null, t.bg_ = null, t.audioMgrObj_ = null, t.bLocked_ = !1, t;
      }
      return i(t, e), t.prototype.onLoad = function () {
        this.audioMgrObj_ = u.AudioMgr.instance;
      }, t.prototype.onEnable = function () {
        this.toggleMusic.isChecked = !u.AudioMgr.instance.isStopMusic(), this.toggleSound.isChecked = !u.AudioMgr.instance.isStopSound();
      }, t.prototype.onBtnClicked = function (e, t) {
        if (!this.bLocked_) {
          var n = !l.G.isEmptyObj(this.audioMgrObj_);
          switch (parseInt(t, 10)) {
            case o.kToggleMusic:
              !l.G.isEmptyObj(this.toggleMusic) && n && this.audioMgrObj_.setIfMuteMusic(!this.toggleMusic.isChecked);
              break;
            case o.kToggleSound:
              !l.G.isEmptyObj(this.toggleSound) && n && this.audioMgrObj_.setIfMuteSound(!this.toggleSound.isChecked);
              break;
            case o.kConfirm:
              this.node.active = !1, d.default.setBannerVisible(!1);
              break;
            default:
              cc.error("plz check the button com's CustomEventData");
          }
          n && (this.audioMgrObj_._saveData(), this.audioMgrObj_.playEngine(0));
        }
      }, a([c(cc.Toggle)], t.prototype, "toggleMusic", void 0), a([c(cc.Toggle)], t.prototype, "toggleSound", void 0), a([c(cc.Node)], t.prototype, "bg_", void 0), t = a([r], t);
    }(cc.Component);
    n.default = h, cc._RF.pop();
  }, {
    "../util/audio_mgr": "audio_mgr",
    "../util/global_def": "global_def",
    "../util/wx_util": "wx_util"
  }],
  ShopLayer: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "b933csjRlFIrZP0IXA33qp0", "ShopLayer");
    var i = this && this.__extends || function () {
        var _e22 = function e(t, n) {
          return (_e22 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e22(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("../gamescene"),
      r = e("../Game"),
      c = e("../util/wx_util"),
      u = e("./Menu"),
      l = [{
        x: -209,
        y: 165
      }, {
        x: 211,
        y: 162
      }, {
        x: -209,
        y: 54
      }, {
        x: 211,
        y: 54
      }, {
        x: -209,
        y: -58
      }, {
        x: 209,
        y: -58
      }],
      d = cc._decorator,
      h = d.ccclass,
      p = d.property;
    (function (e) {
      e[e.kbuy0 = 0] = "kbuy0", e[e.kbuy1 = 1] = "kbuy1", e[e.kbuy2 = 2] = "kbuy2", e[e.kbuy3 = 3] = "kbuy3", e[e.kbuy4 = 4] = "kbuy4", e[e.kbuy5 = 5] = "kbuy5", e[e.kclose = 6] = "kclose";
    })(o || (o = {}));
    var f = {
        Items: [{
          id: 0,
          state: 3,
          hvend: 1,
          menytype: 1,
          menysun: 120
        }, {
          id: 1,
          state: 0,
          hvend: 1,
          menytype: 0,
          menysun: 10
        }, {
          id: 2,
          state: 4,
          hvend: 1,
          menytype: 1,
          menysun: 300
        }, {
          id: 3,
          state: 2,
          hvend: 1,
          menytype: 1,
          menysun: 280
        }, {
          id: 4,
          state: 1,
          hvend: 1e3,
          menytype: 2,
          menysun: 500
        }, {
          id: 5,
          state: 5,
          hvend: 20,
          menytype: 2,
          menysun: 1e3
        }]
      },
      m = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.prefab = null, t.BuySpritF = [], t.FruitStr = null, t.m_buynode = [], t.m_Diamond = 0, t.m_gif = 0, t;
        }
        return i(t, e), t.prototype.onLoad = function () {}, t.prototype.initforjons = function (e) {
          void 0 === e && (e = 0), this.FruitStr.string = r.default.instance.m_fruit.toString();
        }, t.prototype.start = function () {}, t.prototype.BuyForZuang = function (e) {
          return e > r.default.instance.m_Diamond + r.default.instance.m_PayDiamond ? (s.default.instance.showzhaunglayer(1), !1) : (r.default.instance.LeterDiamond(-e), !0);
        }, t.prototype.BuyForGif = function (e) {
          return e > this.m_gif ? (s.default.instance.showzhaunglayer(2), !1) : (r.default.instance.addGif(-e), !0);
        }, t.prototype.showtisizi = function (e) {
          var t = null;
          (t = 2 == r.default.instance.gameplayscene ? cc.find("Canvas/BndLayer/TisiDake") : cc.find("Canvas/TisiDake")).getChildByName("tisistr").getComponent(cc.Label).string = e, t.opacity = 255;
          var n = cc.fadeOut(2);
          t.runAction(n);
        }, t.prototype.runbuytion = function (e) {
          0 == f.Items[e].menytype ? u.default.instance.BuyForZuang(f.Items[e].menysun) && (this.getrunto(e), this.adddouju(f.Items[e].state), this.initforjons()) : 2 == f.Items[e].menytype ? this.BuyForFuasrt(f.Items[e].menysun) && (this.getrunto(e), this.adddouju(f.Items[e].state), this.initforjons(), u.default.instance.initforjons()) : u.default.instance.BuyForGif(f.Items[e].menysun) && (this.getrunto(e), this.adddouju(f.Items[e].state), this.initforjons());
        }, t.prototype.BuyForFuasrt = function (e) {
          return e > r.default.instance.m_fruit ? (u.default.instance.showtisizi("\u6C34\u679C\u4E0D\u8DB3\uFF0C\u8D2D\u4E70\u5931\u8D25\uFF01(\u6C34\u679C\u53EF\u5728\u6E38\u620F\u4E2D\u6536\u96C6)"), !1) : (r.default.instance.addFruit(-e), !0);
        }, t.prototype.adddouju = function (e) {
          0 == e ? (r.default.instance.addhudun(1), r.default.instance.addxitei(1)) : 1 == e ? r.default.instance.addGif(f.Items[e].hvend) : 2 == e || (3 == e ? r.default.instance.addxitei(f.Items[e].hvend) : 4 == e ? r.default.instance.addhudun(f.Items[e].hvend) : 5 == e && r.default.instance.addDiamond(f.Items[e].hvend));
        }, t.prototype.getrunto = function (e) {
          if (4 == e || 5 == e) for (var t = function t(_t) {
              var i = cc.instantiate(n.prefab);
              i.getComponent("road").setOderTexture(n.BuySpritF[e]), i.setPosition(cc.v2(0, 0)), i.parent = n.node;
              var a = 100 * Math.random() - 50,
                o = 100 * Math.random() - 50,
                s = cc.moveTo(.3, cc.v2(a, o)).easing(cc.easeIn(3)),
                r = cc.delayTime(.3),
                c = cc.moveTo(.5, cc.v2(-400, 800)).easing(cc.easeIn(3)),
                u = cc.callFunc(function () {
                  i.destroy();
                }, n),
                l = cc.sequence(s, r, c, u);
              i.runAction(l);
            }, n = this, i = 0; i < 10; i++) t();else {
            var a = cc.instantiate(this.prefab),
              o = this.BuySpritF[e];
            a.getComponent("road").setOderTexture(o);
            var s = cc.v2(l[e].x, l[e].y);
            a.setPosition(s), this.node.addChild(a);
            var r = cc.moveTo(1.5, cc.v2(-300, 800)),
              c = cc.callFunc(function () {
                a.destroy();
              }, this),
              u = cc.sequence(r, c);
            a.runAction(u);
          }
        }, t.prototype.onBtnClicked = function (e, t) {
          switch (parseInt(t, 10)) {
            case o.kbuy0:
              this.runbuytion(0);
              break;
            case o.kbuy1:
              this.runbuytion(1);
              break;
            case o.kbuy2:
              this.runbuytion(2);
              break;
            case o.kbuy3:
              this.runbuytion(3);
              break;
            case o.kbuy4:
              this.runbuytion(4);
              break;
            case o.kbuy5:
              this.runbuytion(5);
              break;
            case o.kclose:
              2 == r.default.instance.gameplayscene && (s.default.instance.pasgame = !1), this.node.destroy(), c.default.setBannerVisible(!1);
          }
        }, a([p(cc.Prefab)], t.prototype, "prefab", void 0), a([p(cc.SpriteFrame)], t.prototype, "BuySpritF", void 0), a([p(cc.Label)], t.prototype, "FruitStr", void 0), t = a([h], t);
      }(cc.Component);
    n.default = m, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../gamescene": "gamescene",
    "../util/wx_util": "wx_util",
    "./Menu": "Menu"
  }],
  SqLayer: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "4a83bD/brJAAo+7LvcibHFp", "SqLayer");
    var i = this && this.__extends || function () {
        var _e23 = function e(t, n) {
          return (_e23 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e23(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../Game"),
      s = e("../util/wx_util"),
      r = e("../UI/Menu"),
      c = cc._decorator,
      u = c.ccclass,
      l = c.property,
      d = [{
        x: -420,
        y: 104
      }, {
        x: -210,
        y: 104
      }, {
        x: 0,
        y: 104
      }, {
        x: 210,
        y: 104
      }, {
        x: 420,
        y: 104
      }, {
        x: -420,
        y: -159
      }, {
        x: -210,
        y: -159
      }, {
        x: 0,
        y: -159
      }, {
        x: 210,
        y: -159
      }, {
        x: 420,
        y: -159
      }],
      h = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.Layout = null, t.likeiconPre = null, t.isload = !1, t.bannervies = !1, t.scretimer = 0, t.ide = 0, t;
        }
        return i(t, e), t.prototype.start = function () {}, t.prototype.onEnable = function () {
          s.default.BannerShow_ ? this.bannervies = !0 : this.bannervies = !1;
        }, t.prototype.init = function () {
          if (o.default.instance.m_gridArr_ && o.default.instance.m_gridArr_.length > 1) for (var e = 0, t = 0; t < d.length; t++) {
            var n = o.default.instance.m_gridArr_[e],
              i = cc.instantiate(this.likeiconPre);
            i.getComponent("nav_item").init(n, !1, !1), i.x = d[t].x, i.y = d[t].y, this.Layout.addChild(i), ++e >= o.default.instance.m_gridArr_.length && (e = 0);
          }
        }, t.prototype.Oncolse = function () {
          this.node.active = !1, this.bannervies && s.default.bannerAd_ && (console.log("\u663E\u793AbannerAd_.show()"), s.default.bannerAd_.show(), s.default.BannerShow_ = !0), 1 == o.default.instance.gameplayscene && r.default.instance.oncolsesq();
        }, t.prototype.update = function (e) {
          this.baoxian(e);
        }, t.prototype.baoxian = function (e) {
          this.scretimer += e, this.scretimer >= 1.2 && (this.scretimer = 0, 0 != this.Layout.children.length && (this.shakefaxi(this.Layout.children[this.ide]), this.ide++, this.ide >= this.Layout.children.length && (this.ide = 0)));
        }, t.prototype.shakefaxi = function (e) {
          if (e) {
            e.stopAllActions();
            var t = cc.scaleTo(.2, 1.5),
              n = cc.scaleTo(.2, 1.3),
              i = cc.repeat(cc.sequence(t, n), 2);
            e.runAction(i);
          }
        }, a([l(cc.Node)], t.prototype, "Layout", void 0), a([l(cc.Prefab)], t.prototype, "likeiconPre", void 0), t = a([u], t);
      }(cc.Component);
    n.default = h, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../UI/Menu": "Menu",
    "../util/wx_util": "wx_util"
  }],
  Storage: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "1b63bbiB4tPJYchWVff1Yr0", "Storage"), Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.SaveDef = void 0;
    var i = e("./global_def"),
      a = function () {
        function e() {}
        return e.kPlayerInof = "playerInof", e.kPlayerBute = "PlayerBute", e.kSuperTime = "SuperTime", e.kGameData = "gameDat", e.kAudio = "audio", e.kGuide = "guide", e.kWxStatus = "wxStatus", e.kDiamond = "Ndiamond", e.kPayDiamond = "PayDiamond", e.kfruit = "Nfruit", e.kGif = "Ngif", e.nxing = "nxing", e.kdouju = "douju", e.kcantime = "cantime", e.ModelTime = "ModelTime", e.kzhuansun = "zhuansun", e.kzhuantime = "zhuantime", e.KDayInof = "DayInof", e.KxiteiTime = "xiteiTime", e.KhuTime = "huTime", e.KsuanTime = "suanTime", e.KfeiTime = "feiTime", e.KonceGame = "onceGame", e.kRestSared = "RestSared", e.kLodSared = "LodSared", e.Knewtime = "newtime", e.KgouSorce = "gouSorce", e.Khveplay = "hveplay", e.KGuanSun = "GuanSunt", e.KHveJinen = "HveJinens", e.KHavePokemon = "HavePokemon", e.KHaveMecha = "HaveMecha", e.LuckyCout = "LuckyCout", e.Kteskdata = "teskdata", e.KPlishdata = "Plishdata", e.KMount = "Mount", e.KCurrency = "Currency", e.KDouguinof = "Douguinof", e.KselfPai = "selfPai", e.Kplayerdragon = "playerdragon", e.Karenachisun = "arenachisun", e.Equipdate = "Equipdate", e.EquipbtnDa = "EquipbtnDa", e;
      }();
    n.SaveDef = a;
    var o = function () {
      function e() {}
      return e.clearAllStorage = function () {
        cc.sys.localStorage.clear();
      }, e.writeBoolean = function (e, t) {
        var n = t ? 1 : 0;
        cc.sys.localStorage.setItem(e, n);
      }, e.readBoolean = function (e) {
        var t = !1,
          n = cc.sys.localStorage.getItem(e);
        return null != n && (t = 1 == n), t;
      }, e.writeNum = function (e, t) {
        var n = t.toString();
        i.G.console("\u5199\u5165", 1, n), cc.sys.localStorage.setItem(e, n);
      }, e.readNum = function (e) {
        var t = 0,
          n = cc.sys.localStorage.getItem(e);
        return i.G.console("\u5199\u51FA", 1, n), null != n && (t = Number(n)), t;
      }, e.writeJSON = function (e, t) {
        var n = JSON.stringify(t);
        cc.sys.localStorage.setItem(e, n);
      }, e.readJSON = function (e) {
        var t = null,
          n = cc.sys.localStorage.getItem(e);
        return i.G.isExistObj(n) && (t = JSON.parse(n)), t;
      }, e.remove = function (e) {
        cc.sys.localStorage.removeItem(e);
      }, e;
    }();
    n.default = o, cc._RF.pop();
  }, {
    "./global_def": "global_def"
  }],
  TisiEquipLa: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "5c6b6uJ39lMYqo9QIFbmDTA", "TisiEquipLa");
    var i = this && this.__extends || function () {
        var _e24 = function e(t, n) {
          return (_e24 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e24(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("../Game"),
      r = e("../UI/Menu"),
      c = e("./EquipLayout"),
      u = e("../util/wx_util"),
      l = cc._decorator,
      d = l.ccclass,
      h = l.property,
      p = [{
        namestr: "S\u9636\uFF1A\u672A\u6765\u4E4B\u5FC3",
        saostr: "\u8868\u73B0\u5206\u589E\u52A050%"
      }, {
        namestr: "A\u9636\uFF1A\u9EC4\u91D1\u6302\u724C",
        saostr: "\u83B7\u5F97\u91D1\u5E01\u589E\u52A014%"
      }, {
        namestr: "B\u9636\uFF1A\u94F6\u8868\u6302\u9970",
        saostr: "\u8868\u73B0\u5206\u589E\u52A05%"
      }, {
        namestr: "S\u9636\uFF1A\u4E94\u5F69\u6302\u9970",
        saostr: "\u8868\u73B0\u5206\u4E0E\u65B9\u5757\u5F97\u5206\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "S\u9636\uFF1A\u91D1\u53F6\u62A4\u7B26",
        saostr: "\u91D1\u5E01\u4E0E\u94BB\u77F3\u83B7\u53D6\u91CF\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "S\u9636\uFF1A\u94F6\u94BB\u6307\u73AF",
        saostr: "\u98DE\u94BB\u51FA\u73B0\u51E0\u7387\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "S\u9636\uFF1A\u767E\u6218\u5FCD\u6CD5",
        saostr: "\u78C1\u94C1\u548C\u5DE8\u4EBA\u6301\u7EED\u65F6\u95F4\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "S\u9636\uFF1A\u72C2\u70ED\u5FCD\u6CD5",
        saostr: "\u72C2\u70ED\u6A21\u5F0F\u96C6\u6C14\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "S\u9636\uFF1A\u7D2B\u6C34\u6676\u5FCD\u94A9",
        saostr: "\u4E8C\u6BB5\u8DF3\u8DC3\u65F6\u83B7\u5F97\u5927\u91CF\u5206\u6570"
      }, {
        namestr: "S\u9636\uFF1A\u6D3B\u529B\u996E\u6599",
        saostr: "\u5F00\u5C40\u83B7\u5F97\u989D\u5916\u7684\u51B2\u523A\u8DDD\u79BB"
      }, {
        namestr: "S\u9636\uFF1A\u91D1\u661F\u5FCD\u724C",
        saostr: "\u52A0\u901F\u6C34\u6676\u6548\u679C\u5927\u526F\u589E\u52A0"
      }, {
        namestr: "S\u9636\uFF1A\u67AB\u53F6\u62A4\u7B26",
        saostr: "\u6BCF30\u79D2\u51FA\u73B0\u4E00\u6B21\u8D85\u7EA7\u6276\u68AF"
      }, {
        namestr: "S\u9636\uFF1A\u9B45\u5F71\u7FBD\u7EB1",
        saostr: "\u88AB\u653B\u51FB\u65F6\u4E00\u5B9A\u51E0\u7387\u51FA\u73B0\u4E00\u523B\u98DE\u94BB"
      }, {
        namestr: "S\u9636\uFF1A\u8DC3\u52A8\u5B9D\u77F3",
        saostr: "\u591A\u6BB5\u8DF3\u8DC3\u53EF\u4EE5\u83B7\u5F97\u66F4\u591A\u5F97\u5206"
      }, {
        namestr: "S\u9636\uFF1A\u91D1\u724C\u795E\u77F3",
        saostr: "\u4E00\u5B9A\u95F4\u9694\u5185\u83B7\u5F97\u70B9\u77F3\u6210\u91D1\u6548\u679C"
      }, {
        namestr: "S\u9636\uFF1A\u4E0A\u53E4\u65F6\u8BA1",
        saostr: "\u75BE\u98CE\u6A21\u5F0F\u6301\u7EED\u65F6\u95F4\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u91D1\u8868\u6302\u9970",
        saostr: "\u8868\u73B0\u5206\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u5341\u5B57\u6302\u9970",
        saostr: "\u65B9\u5757\u5F97\u5206\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u98DE\u5708\u96F7\u8FBE",
        saostr: "\u98DE\u5708\u5F97\u5206\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u94BB\u77F3\u5DE5\u5FBD\u8BB0",
        saostr: "\u83B7\u5F97\u94BB\u77F3\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u6C34\u6676\u7FBD\u73AF",
        saostr: "\u98DE\u94BB\u51FA\u73B0\u51E0\u7387\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u5438\u91D1\u5315\u9996",
        saostr: "\u98DE\u91D1\u5E01\u51FA\u73B0\u51E0\u7387\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u78C1\u529B\u6C34\u6676",
        saostr: "\u78C1\u94C1\u6301\u7EED\u65F6\u95F4\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u500D\u5316\u79D8\u836F",
        saostr: "\u5DE8\u4EBA\u6301\u7EED\u65F6\u95F4\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u9AD8\u7EA7\u8DD1\u978B",
        saostr: "\u51B2\u523A\u6301\u7EED\u65F6\u95F4\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u72C2\u70ED\u79D8\u836F",
        saostr: "\u72C2\u70ED\u6A21\u5F0F\u96C6\u6C14\u65F6\u95F4\u5927\u5E45\u7F29\u77ED"
      }, {
        namestr: "A\u9636\uFF1A\u89C9\u9192\u795E\u6C34",
        saostr: "\u72C2\u70ED\u6A21\u5F0F\u5F97\u5206\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u9EC4\u91D1\u94A9\u5200",
        saostr: "\u4F7F\u7528\u94A9\u5B50\u6210\u529F\u65F6\u83B7\u5F97\u66F4\u591A\u989D\u5916\u5206\u6570"
      }, {
        namestr: "A\u9636\uFF1A\u5F3A\u5316\u5F39\u529B\u8DF3\u978B",
        saostr: "\u4E8C\u6BB5\u8DF3\u8DC3\u65F6\u83B7\u5F97\u66F4\u591A\u989D\u5916\u5206\u6570"
      }, {
        namestr: "A\u9636\uFF1A\u5F3A\u5316\u5F39\u529B\u8DD1\u978B",
        saostr: "\u5F00\u5C40\u51B2\u523A\u65F6\u83B7\u5F97\u66F4\u591A\u989D\u5916\u51B2\u523A\u8DDD\u79BB"
      }, {
        namestr: "A\u9636\uFF1A\u75BE\u98CE\u91D1\u73AF",
        saostr: "\u52A0\u901F\u6C34\u6676\u6548\u679C\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u9F99\u9CDE\u6B65\u5C65",
        saostr: "\u6025\u901F\u6A21\u5F0F\u6D88\u8017\u5927\u5E45\u964D\u4F4E"
      }, {
        namestr: "A\u9636\uFF1A\u75BE\u98CE\u79D8\u77F3",
        saostr: "\u75BE\u98CE\u6A21\u5F0F\u6301\u7EED\u65F6\u95F4\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "A\u9636\uFF1A\u65B9\u5757\u6302\u9970",
        saostr: "\u65B9\u5757\u5F97\u5206\u589E\u52A0"
      }, {
        namestr: "B\u9636\uFF1A\u98DE\u5708\u88C5\u7F6E",
        saostr: "\u98DE\u5708\u5F97\u5206\u589E\u52A0"
      }, {
        namestr: "B\u9636\uFF1A\u9540\u91D1\u6302\u5760",
        saostr: "\u83B7\u5F97\u91D1\u5E01\u589E\u52A0"
      }, {
        namestr: "B\u9636\uFF1A\u94BB\u77F3\u5DE5\u5370\u7AE0",
        saostr: "\u83B7\u5F97\u94BB\u77F3\u589E\u52A0"
      }, {
        namestr: "B\u9636\uFF1A\u6C34\u6676\u7FBD\u9970",
        saostr: "\u98DE\u94BB\u51FA\u73B0\u51E0\u7387\u589E\u52A0"
      }, {
        namestr: "B\u9636\uFF1A\u78C1\u529B\u5315\u9996",
        saostr: "\u98DE\u91D1\u5E01\u51FA\u73B0\u51E0\u7387\u589E\u52A0"
      }, {
        namestr: "B\u9636\uFF1A\u78C1\u529B\u539F\u77F3",
        saostr: "\u78C1\u94C1\u6301\u7EED\u65F6\u95F4\u589E\u52A0"
      }, {
        namestr: "B\u9636\uFF1A\u5DE8\u4EBA\u836F\u4E38",
        saostr: "\u5DE8\u4EBA\u6301\u7EED\u65F6\u95F4\u589E\u52A0"
      }, {
        namestr: "B\u9636\uFF1A\u51B2\u523A\u8DD1\u978B",
        saostr: "\u51B2\u523A\u6301\u7EED\u65F6\u95F4\u589E\u52A0"
      }, {
        namestr: "B\u9636\uFF1A\u72C2\u70ED\u79D8\u836F",
        saostr: "\u72C2\u70ED\u6A21\u5F0F\u96C6\u6C14\u65F6\u95F4\u5927\u5E45\u7F29\u77ED"
      }, {
        namestr: "B\u9636\uFF1A\u89C9\u9192\u836F\u5242",
        saostr: "\u72C2\u70ED\u6A21\u5F0F\u5F97\u5206\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "B\u9636\uFF1A\u767D\u94F6\u94A9\u5200",
        saostr: "\u4F7F\u7528\u94A9\u5B50\u6210\u529F\u65F6\u83B7\u5F97\u66F4\u591A\u989D\u5916\u5206\u6570"
      }, {
        namestr: "B\u9636\uFF1A\u5F39\u529B\u8DF3\u978B",
        saostr: "\u4E8C\u6BB5\u8DF3\u8DC3\u65F6\u83B7\u5F97\u66F4\u591A\u989D\u5916\u5206\u6570"
      }, {
        namestr: "B\u9636\uFF1A\u5F39\u529B\u8DD1\u978B",
        saostr: "\u5F00\u5C40\u51B2\u523A\u65F6\u83B7\u5F97\u66F4\u591A\u989D\u5916\u51B2\u523A\u8DDD\u79BB"
      }, {
        namestr: "B\u9636\uFF1A\u52A0\u901F\u6307\u73AF",
        saostr: "\u52A0\u901F\u6C34\u6676\u6548\u679C\u5927\u5E45\u589E\u52A0"
      }, {
        namestr: "B\u9636\uFF1A\u98DE\u9F99\u5FCD\u978B",
        saostr: "\u6025\u901F\u6A21\u5F0F\u6D88\u8017\u5927\u5E45\u964D\u4F4E"
      }, {
        namestr: "B\u9636\uFF1A\u94DC\u5236\u6C99\u6F0F",
        saostr: "\u75BE\u98CE\u6A21\u5F0F\u6301\u7EED\u65F6\u95F4\u5927\u5E45\u589E\u52A0"
      }];
    (function (e) {
      e[e.getBtn = 0] = "getBtn", e[e.equBtn = 1] = "equBtn", e[e.unloadBtn = 2] = "unloadBtn";
    })(o || (o = {}));
    var f = function (e) {
      function t() {
        var t = null !== e && e.apply(this, arguments) || this;
        return t.jiSprite = null, t.equipSprite = null, t.stateSprite = null, t.namestr = null, t.equipjisunLabel = null, t.jisunLabel = null, t.lenbtn = null, t.m_id = 0, t;
      }
      return i(t, e), t.prototype.init = function (e, t, n) {
        this.m_id = e, this.jiSprite.spriteFrame = t, this.equipSprite.spriteFrame = n, this.namestr.string = p[e].namestr, this.equipjisunLabel.string = p[e].saostr, 0 == s.default.instance.m_EquipData[e] ? (this.node.getChildByName("getButton").active = !0, this.node.getChildByName("equipButton").active = !1, this.node.getChildByName("unloadButton").active = !1) : 2 == s.default.instance.m_EquipData[e] ? (this.node.getChildByName("getButton").active = !1, this.node.getChildByName("equipButton").active = !1, this.node.getChildByName("unloadButton").active = !0) : (this.node.getChildByName("getButton").active = !1, this.node.getChildByName("equipButton").active = !0, this.node.getChildByName("unloadButton").active = !1), this.lenbtn.getComponent(cc.Button).interactable = !0;
      }, t.prototype.start = function () {}, t.prototype.onBtnClick = function (e, t) {
        switch (parseInt(t, 10)) {
          case o.getBtn:
            this.videoGetDoubleAwards();
            break;
          case o.equBtn:
            for (var n = -1, i = 0; i < 3; i++) 1 == s.default.instance.m_EquipbtnDtn[i].isget && -1 == s.default.instance.m_EquipbtnDtn[i].equsu && (n = i);
            -1 != n ? (s.default.instance.m_EquipbtnDtn[n].equsu = this.m_id, s.default.instance.m_EquipData[this.m_id] = 2, c.default.instance.init(), this.node.active = !1, r.default.instance.showtisizi("\u88C5\u5907\u6210\u529F\uFF01")) : r.default.instance.showtisizi("\u88C5\u5907\u680F\u5DF2\u6EE1\uFF0C\u8BF7\u5148\u5378\u8F7D\u4E00\u4E2A\uFF01");
            break;
          case o.unloadBtn:
            s.default.instance.m_EquipData[this.m_id] = 1;
            for (i = 0; i < 3; i++) s.default.instance.m_EquipbtnDtn[i].equsu == this.m_id && (s.default.instance.m_EquipbtnDtn[i].equsu = -1);
            c.default.instance.init(), this.node.active = !1, r.default.instance.showtisizi("\u5378\u8F7D\u6210\u529F\uFF01");
        }
      }, t.prototype.onClose = function () {
        this.node.active = !1;
      }, t.prototype.videoGetDoubleAwards = function () {
        var e = this;
        this.lenbtn.getComponent(cc.Button).interactable = !1, u.default.watchVideoAds22(u.default.ADTYPE.Video.QIAN, function () {
          e.getseccd();
        }, function () {
          e.lenbtn.getComponent(cc.Button).interactable = !0, r.default.instance.showtisizi("\u672A\u5B8C\u6574\u89C2\u770B\u89C6\u9891");
        }, function () {
          e.lenbtn.getComponent(cc.Button).interactable = !0, r.default.instance.showtisizi("\u8BF7\u6C42\u89C6\u9891\u4E0D\u8DB3,\u8BF7\u7A0D\u540E\u518D\u8BD5");
        });
      }, t.prototype.getseccd = function () {
        s.default.instance.m_EquipData[this.m_id] = 1, this.init(this.m_id, this.jiSprite.spriteFrame, this.equipSprite.spriteFrame);
      }, a([h(cc.Sprite)], t.prototype, "jiSprite", void 0), a([h(cc.Sprite)], t.prototype, "equipSprite", void 0), a([h(cc.Node)], t.prototype, "stateSprite", void 0), a([h(cc.Label)], t.prototype, "namestr", void 0), a([h(cc.Label)], t.prototype, "equipjisunLabel", void 0), a([h(cc.Node)], t.prototype, "jisunLabel", void 0), a([h(cc.Node)], t.prototype, "lenbtn", void 0), t = a([d], t);
    }(cc.Component);
    n.default = f, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../UI/Menu": "Menu",
    "../util/wx_util": "wx_util",
    "./EquipLayout": "EquipLayout"
  }],
  ZhuangPen: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "d323601y/FN8ISbJVm0UheB", "ZhuangPen");
    var i = this && this.__extends || function () {
        var _e25 = function e(t, n) {
          return (_e25 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e25(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("../util/global_def"),
      r = e("../Game"),
      c = e("../util/Storage"),
      u = e("./Menu"),
      l = e("../util/wx_util"),
      d = e("../util/statistic_tool"),
      h = {
        hideTime: 0,
        dateTime: 0
      };
    (function (e) {
      e[e.kGo = 0] = "kGo", e[e.kSeran = 1] = "kSeran", e[e.kclose = 2] = "kclose", e[e.kSuan = 3] = "kSuan", e[e.kgetli = 4] = "kgetli", e[e.kdian = 5] = "kdian";
    })(o || (o = {}));
    var p = [{
        id: 0,
        state: 1,
        hvend: 20,
        dis: "\u94BB\u77F3"
      }, {
        id: 1,
        state: 3,
        hvend: 1,
        dis: "\u62A4\u76FE"
      }, {
        id: 2,
        state: 1,
        hvend: 5,
        dis: "\u94BB\u77F3"
      }, {
        id: 3,
        state: 4,
        hvend: 1,
        dis: "\u78C1\u94C1"
      }, {
        id: 4,
        state: 2,
        hvend: 25,
        dis: "\u91D1\u5E01"
      }, {
        id: 5,
        state: 6,
        hvend: 1,
        dis: "\u98DE\u884C"
      }],
      f = cc._decorator,
      m = f.ccclass,
      g = f.property,
      y = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.Sprite0 = null, t.Sprite1 = null, t.BackGround = null, t.Dayallnode = [], t.prefab = null, t.zhuangzi = null, t.SeranButton = null, t.zhuntoggle = null, t.timeid = 0, t.chisun = 0, t.iscanzhuan = !1, t.rotatisun = 0, t.Linsun = 0, t.issuan = 1, t.canonbtn = !1, t.m_iscanshare = !1, t.iszhuanging = !1, t;
        }
        return i(t, e), t.prototype.onLoad = function () {
          this.init();
        }, t.prototype.init = function () {
          this.FundouBan(), this.schedule(this.FundouBan, 10);
        }, t.prototype.FundouBan = function () {
          if (this.Sprite0.active = !0, this.Sprite1.active = !0, 0 == this.timeid) {
            var e = cc.blink(10, 20);
            this.Sprite0.runAction(e);
            var t = cc.blink(10, 10),
              n = cc.sequence(cc.delayTime(0), t);
            this.Sprite1.runAction(n), this.timeid = 1;
          } else {
            e = cc.blink(10, 50);
            this.Sprite0.runAction(e);
            var i = cc.blink(10, 100);
            this.Sprite1.runAction(i), this.timeid = 0;
          }
        }, t.prototype.initfor = function () {
          null == c.default.readJSON(c.SaveDef.kzhuantime) && c.default.writeJSON(c.SaveDef.kzhuantime, h), this.rendtimecan() && (c.default.writeNum(c.SaveDef.kzhuansun, 3), this.chisun = 3);
          var e = c.default.readNum(c.SaveDef.kzhuansun);
          null == e ? (c.default.writeNum(c.SaveDef.kzhuansun, 3), this.chisun = 3) : this.chisun = e, this.zhuangzi.string = "\u4ECA\u65E5\u6B21\u6570\uFF1A" + this.chisun + "/3", this.chisun > 0 ? this.iscanzhuan = !0 : this.iscanzhuan = !1;
        }, t.prototype.iscanshare = function () {
          var e = c.default.readNum(c.SaveDef.kRestSared);
          r.default.instance.canshareoff && e < r.default.instance.AllShared ? (this.m_iscanshare = !0, this.SeranButton.active = !0, this.zhuntoggle.isChecked ? (this.SeranButton.getChildByName("AVSprite").active = !0, this.SeranButton.getChildByName("ShareSprite").active = !1) : (this.SeranButton.getChildByName("AVSprite").active = !1, this.SeranButton.getChildByName("ShareSprite").active = !0)) : (this.m_iscanshare = !1, this.SeranButton.active = !0, this.SeranButton.getChildByName("zhuntoggle").active = !1, this.SeranButton.getChildByName("sharezitext").active = !1, this.SeranButton.getChildByName("AVSprite").active = !0, this.SeranButton.getChildByName("ShareSprite").active = !1);
        }, t.prototype.zhuangrun = function () {
          if (!this.iszhuanging) {
            this.iszhuanging = !0, this.SeranButton.active = !1, this.BackGround.rotation = 0;
            var e = 1080,
              t = s.G.randRange(0, 360);
            e += t;
            var n = cc.rotateBy(5, e);
            n.easing(cc.easeOut(3));
            var i = cc.callFunc(function () {
                this.rotatisun = t, this.setinitLi(), r.default.instance.canshareoff ? this.iscanshare() : this.getlenbao(this.Linsun), this.iszhuanging = !1;
              }, this),
              a = cc.sequence(n, i);
            this.BackGround.runAction(a), this.chisun--, c.default.writeNum(c.SaveDef.kzhuansun, this.chisun), this.sevecnatime(), this.initfor(), d.default.aldSendEventWt("\u8F6C\u76D8\u62BD\u5956"), this.issuan = 1;
          }
        }, t.prototype.setinitLi = function () {
          this.runsttrod(this.rotatisun);
        }, t.prototype.runsttrod = function (e) {
          this.Linsun = e >= 0 && e < 60 ? 0 : e >= 60 && e < 120 ? 1 : e >= 120 && e < 180 ? 2 : e >= 180 && e < 240 ? 3 : e >= 240 && e < 300 ? 4 : 5;
        }, t.prototype.getlenbao = function (e) {
          if (1 == p[e].state) {
            var t = p[e].hvend * this.issuan;
            r.default.instance.addDiamond(t), u.default.instance.showtisizi("\u606D\u559C\u83B7\u5F97\uFF01\u94BB\u77F3+" + t);
          } else if (3 == p[e].state) {
            t = p[e].hvend * this.issuan;
            r.default.instance.addhudun(t), u.default.instance.showtisizi("\u606D\u559C\u83B7\u5F97\uFF01\u62A4\u76FE+" + t);
          } else if (4 == p[e].state) {
            t = p[e].hvend * this.issuan;
            r.default.instance.addxitei(t), u.default.instance.showtisizi("\u606D\u559C\u83B7\u5F97\uFF01\u78C1\u94C1+" + t);
          } else if (2 == p[e].state) {
            t = p[e].hvend * this.issuan;
            r.default.instance.addGif(t), u.default.instance.showtisizi("\u606D\u559C\u83B7\u5F97\uFF01\u91D1\u5E01+" + t);
          } else if (6 == p[e].state) {
            t = p[e].hvend * this.issuan;
            u.default.instance.showtisizi("\u606D\u559C\u83B7\u5F97\uFF01\u6ED1\u677F+" + t);
          }
          this.getrunto(e);
        }, t.prototype.getrunto = function (e) {
          var t = cc.instantiate(this.prefab),
            n = this.Dayallnode[e].getChildByName(" Sprite0").getComponent(cc.Sprite);
          t.getComponent("road").setOderTexture(n.spriteFrame);
          var i = cc.v2(0, 72);
          t.setPosition(i), this.node.addChild(t);
          var a = cc.moveTo(1.5, cc.v2(-300, 800)),
            o = cc.callFunc(function () {
              t.destroy();
            }.bind(this)),
            s = cc.sequence(cc.delayTime(1), a, o);
          t.runAction(s);
        }, t.prototype.rendtimecan = function () {
          var e = c.default.readJSON(c.SaveDef.kzhuantime);
          if (0 == e.dateTime) return !0;
          var t = new Date();
          return 0 != r.default.instance.SeveTimestamp && (t = new Date(r.default.instance.SeveTimestamp)), e.dateTime != t.getDate();
        }, t.prototype.sevecnatime = function () {
          var e = new Date();
          0 != r.default.instance.SeveTimestamp && (e = new Date(r.default.instance.SeveTimestamp));
          var t = h;
          t.dateTime = e.getDate(), c.default.writeJSON(c.SaveDef.kzhuantime, t);
        }, t.prototype.start = function () {}, t.prototype.onBtnClick = function (e, t) {
          switch (parseInt(t, 10)) {
            case o.kGo:
              if (this.iszhuanging) return;
              if (0 == this.iscanzhuan) {
                u.default.instance.showtisizi("\u4ECA\u5929\u6B21\u6570\u7528\u5B8C\u4E86,\u8BF7\u660E\u5929\u518D\u6765\u3002");
                break;
              }
              this.zhuangrun();
              break;
            case o.kSeran:
              this.zhuntoggle.isChecked ? this.videoGetDoubleAwards2() : this.onsetshare2();
              break;
            case o.kSuan:
              this.videoGetDoubleAwards2();
              break;
            case o.kgetli:
              this.node.getChildByName("LigetNode").active = !1, l.default.setBannerVisible(!1), this.getlenbao(this.Linsun);
              break;
            case o.kclose:
              this.node.active = !1;
              break;
            case o.kdian:
              this.zhuntoggle.isChecked ? (this.SeranButton.getChildByName("AVSprite").active = !0, this.SeranButton.getChildByName("ShareSprite").active = !1) : (this.SeranButton.getChildByName("AVSprite").active = !1, this.SeranButton.getChildByName("ShareSprite").active = !0);
          }
        }, t.prototype.onsetshare = function () {
          if (!this.canonbtn) {
            this.canonbtn = !0;
            var e = function () {
                this.canonbtn = !1, this.zhuangrun();
              }.bind(this),
              t = function () {
                this.canonbtn = !1, l.default.modalDialog("\u63D0\u793A", "\u53D1\u9001\u5230\u4E0D\u540C\u7FA4\u624D\u80FD\u83B7\u5F97\u5956\u52B1", this.onsetshare.bind(this));
              }.bind(this);
            r.default.instance.shared_(e, t);
          }
        }, t.prototype.onsetshare2 = function () {
          if (!this.canonbtn) {
            this.canonbtn = !0;
            var e = function () {
                this.canonbtn = !1, this.getlenbao(this.Linsun), this.SeranButton.active = !1;
                var e = c.default.readNum(c.SaveDef.kRestSared);
                e++, c.default.writeNum(c.SaveDef.kRestSared, e);
              }.bind(this),
              t = function () {
                this.canonbtn = !1, l.default.modalDialog("\u63D0\u793A", "\u53D1\u9001\u5230\u4E0D\u540C\u7FA4\u624D\u80FD\u83B7\u5F97\u5956\u52B1", this.onsetshare2.bind(this));
              }.bind(this);
            r.default.instance.shared_(e, t);
          }
        }, t.prototype.videoGetDoubleAwards = function () {
          var e = this;
          this.canonbtn || (this.canonbtn = !0, l.default.watchVideoAds22(l.default.ADTYPE.Video.QIAN, function () {
            e.canonbtn = !1, e.zhuangrun();
          }, function () {
            e.canonbtn = !1, u.default.instance.showtisizi("\u672A\u5B8C\u6574\u89C2\u770B\u89C6\u9891");
          }, function () {
            e.canonbtn = !1, e.onsetshare();
          }));
        }, t.prototype.videoGetDoubleAwards2 = function () {
          var e = this;
          this.canonbtn || (this.canonbtn = !0, l.default.watchVideoAds22(l.default.ADTYPE.Video.QIAN, function () {
            e.canonbtn = !1, e.issuan = 2, e.getlenbao(e.Linsun), e.SeranButton.active = !1;
          }, function () {
            e.canonbtn = !1, u.default.instance.showtisizi("\u672A\u5B8C\u6574\u89C2\u770B\u89C6\u9891");
          }, function () {
            e.canonbtn = !1, e.onsetshare2();
          }));
        }, t.prototype.onDisable = function () {}, a([g(cc.Node)], t.prototype, "Sprite0", void 0), a([g(cc.Node)], t.prototype, "Sprite1", void 0), a([g(cc.Node)], t.prototype, "BackGround", void 0), a([g(cc.Node)], t.prototype, "Dayallnode", void 0), a([g(cc.Prefab)], t.prototype, "prefab", void 0), a([g(cc.Label)], t.prototype, "zhuangzi", void 0), a([g(cc.Node)], t.prototype, "SeranButton", void 0), a([g(cc.Toggle)], t.prototype, "zhuntoggle", void 0), t = a([m], t);
      }(cc.Component);
    n.default = y, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../util/Storage": "Storage",
    "../util/global_def": "global_def",
    "../util/statistic_tool": "statistic_tool",
    "../util/wx_util": "wx_util",
    "./Menu": "Menu"
  }],
  audio_mgr: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "a3032yTr8hMuYzzfFM5cYC5", "audio_mgr");
    var i = this && this.__extends || function () {
        var _e26 = function e(t, n) {
          return (_e26 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e26(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.AudioMgr = n.SfxType = n.BgmType = void 0;
    var o,
      s = e("./global_def"),
      r = e("./Storage"),
      c = e("./structure/hd_map"),
      u = cc._decorator,
      l = u.ccclass;
    u.property;
    (function (e) {
      e[e.kMenu = 0] = "kMenu", e[e.kGmae1 = 1] = "kGmae1", e[e.kGmae2 = 2] = "kGmae2", e[e.kNone = 9999] = "kNone";
    })(o = n.BgmType || (n.BgmType = {}));
    var d = ["menu_1", "game1", "game2"];
    (function (e) {
      e[e.kcoin = 0] = "kcoin", e[e.kfei = 1] = "kfei", e[e.kjump = 2] = "kjump", e[e.kmosh = 3] = "kmosh", e[e.kDeath = 4] = "kDeath", e[e.kover = 5] = "kover", e[e.long_1 = 6] = "long_1", e[e.button = 7] = "button", e[e.kNone = 9999] = "kNone";
    })(n.SfxType || (n.SfxType = {}));
    var h = ["coin", "fei", "jump", "moshi2jiesuo", "Death", "25_game_over", "long_1", "button"],
      p = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.bMuteMusic_ = !1, t.bMuteSound_ = !1, t.curBgmType_ = o.kGmae1, t.bgmId_ = 0, t.maxBgmVol_ = 1, t.maxSfxVol_ = 1, t.maxFadeVol_ = 0, t.bgms_ = new c.default(), t.sfxMap_ = new c.default(), t.timer_ = 0, t.playing = !1, t;
        }
        var n;
        return i(t, e), n = t, t.prototype.isStopMusic = function () {
          return this.bMuteMusic_;
        }, t.prototype.isStopSound = function () {
          return this.bMuteSound_;
        }, t.prototype.onLoad = function () {
          n.instance = this, this._readData(), cc.game.addPersistRootNode(this.node);
        }, t.prototype.start = function () {}, t.prototype.preloadAll = function () {
          for (var e = 0; e < d.length; ++e) this.bgms_.containsKey(e) || s.G.readAudio("audio/" + d[e], this._loadBgm.bind(this), e);
          for (e = 0; e < h.length; ++e) this.sfxMap_.containsKey(e) || s.G.readAudio("audio/" + h[e], this._loadSfx.bind(this), e);
        }, t.prototype.preloadBgmInEnumRange = function (e, t) {
          if (void 0 === t && (t = o.kNone), t != o.kNone) for (var n = e; n <= t; ++n) this.bgms_.containsKey(n) || s.G.readAudio("audio/" + d[n], this._loadBgm.bind(this), n);else this.bgms_.containsKey(e) || s.G.readAudio("audio/" + d[e], this._loadBgm.bind(this), e);
        }, t.prototype.releaseBgmInEnumRange = function (e, t) {
          if (void 0 === t && (t = o.kNone), cc.audioEngine.stopMusic(), t == o.kNone) this.bgms_.containsKey(t) && (cc.loader.release(this.bgms_.get(t)), this.bgms_.remove(t));else for (var n = e; n <= t; ++n) this.bgms_.containsKey(n) && (cc.loader.release(this.bgms_.get(n)), this.bgms_.remove(n));
        }, t.prototype.preloadSfxInEnumRange = function (e, t) {
          for (var n = e; n <= t; ++n) this.sfxMap_.containsKey(n) || s.G.readAudio("audio/" + h[n], this._loadSfx.bind(this), n);
        }, t.prototype.releaseSfxInEnumRange = function (e, t) {
          cc.audioEngine.stopAllEffects();
          for (var n = e; n <= t; ++n) this.sfxMap_.containsKey(n) || (cc.loader.release(this.sfxMap_.get(n)), this.sfxMap_.remove(n));
        }, t.prototype._loadBgm = function (e, t) {
          this.bgms_.put(t, e);
        }, t.prototype._loadSfx = function (e, t) {
          this.sfxMap_.put(t, e);
        }, t.prototype.setIfMuteMusic = function (e) {
          this.bMuteMusic_ = e, e ? cc.audioEngine.stopMusic() : this.bgmId_ = cc.audioEngine.playMusic(this.bgms_.get(this.curBgmType_), !0), this.bMuteMusic_ != e && this._saveData();
        }, t.prototype.setIfMuteSound = function (e) {
          this.bMuteSound_ = e, this.bMuteSound_ != e && this._saveData();
        }, t.prototype.setBgmVolume = function (e) {
          this.maxBgmVol_ = e, cc.audioEngine.setMusicVolume(e), s.G.isEqualF(e, this.maxBgmVol_) || this._saveData();
        }, t.prototype.setSfxVolume = function (e) {
          this.maxSfxVol_ = e, cc.audioEngine.setEffectsVolume(e), s.G.isEqualF(e, this.maxSfxVol_) || this._saveData();
        }, t.prototype._saveData = function () {
          var e = {
            bMuteBgm: this.bMuteMusic_,
            bMuteSfx: this.bMuteSound_,
            maxBgmVol: this.maxBgmVol_,
            maxSfxVol: this.maxSfxVol_
          };
          r.default.writeJSON(r.SaveDef.kAudio, e);
        }, t.prototype._readData = function () {
          var e = r.default.readJSON(r.SaveDef.kAudio);
          s.G.isExistObj(e) ? (this.bMuteMusic_ = e.bMuteBgm, this.bMuteSound_ = e.bMuteSfx, this.maxBgmVol_ = e.maxBgmVol, this.maxSfxVol_ = e.maxSfxVol) : this._saveData(), this.setBgmVolume(this.maxBgmVol_), this.setSfxVolume(this.maxSfxVol_);
        }, t.prototype.playMusic = function (e) {
          this.bMuteMusic_ || (cc.audioEngine.stopMusic(), this.curBgmType_ = e, this.bgmId_ = cc.audioEngine.playMusic(this.bgms_.get(e), !0));
        }, t.prototype.replayMusic = function () {
          s.G.console("\u6062\u590D\u97F3\u4E50"), this.curBgmType_ && this.bgms_.containsKey(this.curBgmType_) && (s.G.console("\u6062\u590D\u97F3\u4E50\u6210\u529F"), cc.audioEngine.stopMusic(), this.bgmId_ = cc.audioEngine.playMusic(this.bgms_.get(this.curBgmType_), !0));
        }, t.prototype.pauseMusic = function () {
          cc.audioEngine.pauseMusic();
        }, t.prototype.resumeMusic = function () {
          cc.audioEngine.resumeMusic();
        }, t.prototype.stopEffects = function () {
          cc.audioEngine.stopAllEffects();
        }, t.prototype.stopMusic = function () {
          cc.audioEngine.stopMusic();
        }, t.prototype.changeBgmWithFade = function (e, t) {
          void 0 === t && (t = 1), this.unscheduleAllCallbacks(), this.maxFadeVol_ > 0 && (this.maxBgmVol_ = this.maxFadeVol_), this.maxFadeVol_ = this.maxBgmVol_;
          var n = this.maxBgmVol_,
            i = t / 10,
            a = this.maxFadeVol_ / 10 * 2,
            o = !1;
          this.schedule(function () {
            this.maxBgmVol_ > 0 && !o ? (this.maxBgmVol_ -= a, this.maxBgmVol_ <= 0 && (this.maxBgmVol_ = 0, this.playMusic(e), o = !0)) : (this.maxBgmVol_ += a, this.maxBgmVol_ >= n && (this.maxBgmVol_ = n)), cc.log(this.maxBgmVol_), this.setBgmVolume(this.maxBgmVol_);
          }.bind(this), i, 10);
        }, t.prototype._playSfx2 = function (e) {
          this.bMuteSound_ || this.playing && (this.playing = !1, this.timer_ = 0, cc.audioEngine.playEffect(e, !1));
        }, t.prototype._playSfx = function (e) {
          this.bMuteSound_ || cc.audioEngine.playEffect(e, !1);
        }, t.prototype.playEngine = function (e) {
          this._playSfx2(this.sfxMap_.get(e));
        }, t.prototype.update = function (e) {
          0 == this.playing && (this.timer_ += e, this.timer_ >= .08 && (this.playing = !0));
        }, t.instance = null, t = n = a([l], t);
      }(cc.Component);
    n.AudioMgr = p, cc._RF.pop();
  }, {
    "./Storage": "Storage",
    "./global_def": "global_def",
    "./structure/hd_map": "hd_map"
  }],
  choltme: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "773f04e4FdLnKljJG9pRVQS", "choltme");
    var i = this && this.__extends || function () {
        var _e27 = function e(t, n) {
          return (_e27 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e27(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o,
      s = e("../Game"),
      r = e("../UI/Menu"),
      c = e("../util/Storage"),
      u = e("./ChoiceLayer"),
      l = cc._decorator,
      d = l.ccclass,
      h = l.property;
    (function (e) {
      e[e.buyBtn = 0] = "buyBtn", e[e.senBtn = 1] = "senBtn", e[e.seleBtn = 2] = "seleBtn";
    })(o || (o = {}));
    var p = function (e) {
      function t() {
        var t = null !== e && e.apply(this, arguments) || this;
        return t.Name = null, t.JinLabel = null, t.porgress2 = null, t.PlayerSpf = [], t.PokeSpf = [], t.NenLabel = null, t.GifspF = [], t.PlayerInfo = null, t.PokeInfo = null, t.choicetype = 0, t.m_Nesun = 0, t;
      }
      return i(t, e), t.prototype.init = function (e) {
        this.PlayerInfo = e, this.choicetype = 1, this.Name.string = e.name, this.node.getChildByName("playerSprite").getComponent(cc.Sprite).spriteFrame = this.PlayerSpf[e.id], this.node.getChildByName("playerSprite").setScale(.4), this.node.getChildByName("suostr").getComponent(cc.Label).string = e.stpestr, this.node.getChildByName("BuyButton").active = !1, this.node.getChildByName("SenButton").active = !0, this.node.getChildByName("BuyButton").getChildByName("GifSprite").getComponent(cc.Sprite).spriteFrame = this.GifspF[e.type], this.upPlayerInfo();
      }, t.prototype.upPlayerInfo = function () {
        this.JinLabel.string = "Lv." + s.default.instance.m_PlayerBute[this.PlayerInfo.id].sensun, this.porgress2.progress = s.default.instance.m_PlayerBute[this.PlayerInfo.id].sensun / 10, this.node.getChildByName("SenButton").active = !1, 1 == s.default.instance.m_PlayerBute[this.PlayerInfo.id].idhave ? (this.node.getChildByName("BuyButton").active = !1, this.node.getChildByName("SenButton").active = !0, 1 == s.default.instance.m_PlayerBute[this.PlayerInfo.id].select ? this.node.getChildByName("seletSprite").active = !0 : this.node.getChildByName("seletSprite").active = !1) : (this.node.getChildByName("BuyButton").active = !0, this.NenLabel.string = this.PlayerInfo.price, this.m_Nesun = this.PlayerInfo.price, this.node.getChildByName("seletSprite").active = !1);
      }, t.prototype.Pokeinit = function (e) {
        this.PokeInfo = e, this.choicetype = 2, this.Name.string = e.name, this.node.getChildByName("playerSprite").getComponent(cc.Sprite).spriteFrame = this.PokeSpf[e.id], this.node.getChildByName("playerSprite").setScale(1), this.node.getChildByName("suostr").getComponent(cc.Label).string = e.stpestr, this.upPokeInfo();
      }, t.prototype.upPokeInfo = function () {
        this.JinLabel.string = "Lv." + s.default.instance.m_PokeBute[this.PokeInfo.id].sensun, this.porgress2.progress = s.default.instance.m_PokeBute[this.PokeInfo.id].sensun / 10, this.node.getChildByName("SenButton").active = !1, 1 == s.default.instance.m_PokeBute[this.PokeInfo.id].idhave ? (this.node.getChildByName("BuyButton").active = !1, this.node.getChildByName("SenButton").active = !0, 1 == s.default.instance.m_PokeBute[this.PokeInfo.id].select ? this.node.getChildByName("seletSprite").active = !0 : this.node.getChildByName("seletSprite").active = !1, this.JinLabel.string = "Lv." + s.default.instance.m_PokeBute[this.PokeInfo.id].sensun, this.porgress2.progress = s.default.instance.m_PokeBute[this.PokeInfo.id].sensun / 10) : (this.node.getChildByName("BuyButton").active = !0, this.NenLabel.string = this.PokeInfo.price, this.m_Nesun = this.PokeInfo.price, this.node.getChildByName("seletSprite").active = !1);
      }, t.prototype.onBtnClick = function (e, t) {
        switch (parseInt(t, 10)) {
          case o.buyBtn:
            1 == this.choicetype ? 1 == this.PlayerInfo.type ? r.default.instance.BuyForZuang(this.m_Nesun) && this.playerget() : r.default.instance.BuyForGif(this.m_Nesun) && this.playerget() : 2 == this.choicetype && (1 == this.PokeInfo.type ? r.default.instance.BuyForZuang(this.m_Nesun) && (this.candouget(), s.default.instance.getAddPlish(0)) : r.default.instance.BuyForGif(this.m_Nesun) && (this.candouget(), s.default.instance.getAddPlish(0)));
            break;
          case o.senBtn:
            var n = cc.find("Canvas/NewSenJiNode");
            n.active = !0;
            var i = this.node.getChildByName("playerSprite").getComponent(cc.Sprite).spriteFrame;
            1 == this.choicetype ? n.getComponent("Newsenjinode").init(this.choicetype, this.PlayerInfo.id, i) : 2 == this.choicetype && n.getComponent("Newsenjinode").init(this.choicetype, this.PokeInfo.id, i);
            break;
          case o.seleBtn:
            if (1 == this.choicetype) {
              if (1 == s.default.instance.m_PlayerBute[this.PlayerInfo.id].idhave && 1 != s.default.instance.m_PlayerBute[this.PlayerInfo.id].select) {
                for (var a = 0; a < s.default.instance.m_PlayerBute.length; a++) a == this.PlayerInfo.id ? s.default.instance.m_PlayerBute[this.PlayerInfo.id].select = 1 : s.default.instance.m_PlayerBute[a].select = 0;
                c.default.writeJSON(c.SaveDef.kPlayerBute, s.default.instance.m_PlayerBute), s.default.instance.m_playerdragon.player = this.PlayerInfo.id, c.default.writeJSON(c.SaveDef.Kplayerdragon, s.default.instance.m_playerdragon), u.default.instance.upItmeData();
              }
            } else if (2 == this.choicetype && 1 == s.default.instance.m_PokeBute[this.PokeInfo.id].idhave) if (1 != s.default.instance.m_PokeBute[this.PokeInfo.id].select) {
              for (a = 0; a < s.default.instance.m_PokeBute.length; a++) a == this.PokeInfo.id ? s.default.instance.m_PokeBute[this.PokeInfo.id].select = 1 : s.default.instance.m_PokeBute[a].select = 0;
              c.default.writeJSON(c.SaveDef.KHavePokemon, s.default.instance.m_PokeBute), s.default.instance.m_playerdragon.poke = this.PokeInfo.id, c.default.writeJSON(c.SaveDef.Kplayerdragon, s.default.instance.m_playerdragon), u.default.instance.upItmeData();
            } else if (1 == s.default.instance.m_PokeBute[this.PokeInfo.id].select) {
              for (a = 0; a < s.default.instance.m_PokeBute.length; a++) s.default.instance.m_PokeBute[a].select = 0;
              c.default.writeJSON(c.SaveDef.KHavePokemon, s.default.instance.m_PokeBute), s.default.instance.m_playerdragon.poke = -1, c.default.writeJSON(c.SaveDef.Kplayerdragon, s.default.instance.m_playerdragon), u.default.instance.upItmeData();
            }
        }
      }, t.prototype.candouget = function () {
        s.default.instance.m_PokeBute[this.PokeInfo.id].idhave = 1;
        for (var e = 0; e < s.default.instance.m_PokeBute.length; e++) e == this.PokeInfo.id ? s.default.instance.m_PokeBute[this.PokeInfo.id].select = 1 : s.default.instance.m_PokeBute[e].select = 0;
        c.default.writeJSON(c.SaveDef.KHavePokemon, s.default.instance.m_PokeBute), s.default.instance.m_playerdragon.poke = this.PokeInfo.id, c.default.writeJSON(c.SaveDef.Kplayerdragon, s.default.instance.m_playerdragon), u.default.instance.upItmeData();
      }, t.prototype.playerget = function () {
        s.default.instance.m_PlayerBute[this.PlayerInfo.id].idhave = 1;
        for (var e = 0; e < s.default.instance.m_PlayerBute.length; e++) e == this.PlayerInfo.id ? s.default.instance.m_PlayerBute[this.PlayerInfo.id].select = 1 : s.default.instance.m_PlayerBute[e].select = 0;
        c.default.writeJSON(c.SaveDef.kPlayerBute, s.default.instance.m_PlayerBute), s.default.instance.m_playerdragon.player = this.PlayerInfo.id, c.default.writeJSON(c.SaveDef.Kplayerdragon, s.default.instance.m_playerdragon), u.default.instance.upItmeData();
      }, t.prototype.start = function () {}, a([h(cc.Label)], t.prototype, "Name", void 0), a([h(cc.Label)], t.prototype, "JinLabel", void 0), a([h(cc.ProgressBar)], t.prototype, "porgress2", void 0), a([h(cc.SpriteFrame)], t.prototype, "PlayerSpf", void 0), a([h(cc.SpriteFrame)], t.prototype, "PokeSpf", void 0), a([h(cc.Label)], t.prototype, "NenLabel", void 0), a([h(cc.SpriteFrame)], t.prototype, "GifspF", void 0), t = a([d], t);
    }(cc.Component);
    n.default = p, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../UI/Menu": "Menu",
    "../util/Storage": "Storage",
    "./ChoiceLayer": "ChoiceLayer"
  }],
  event_mgr: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "cb4511woHpOZ6FgmZCneWh7", "event_mgr"), Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.EventType = void 0;
    var i,
      a = e("./structure/hd_map");
    (function (e) {
      e[e.kNone = 0] = "kNone", e[e.kLoadOver = 1] = "kLoadOver", e[e.KCreateCoin = 2] = "KCreateCoin";
    })(i = n.EventType || (n.EventType = {}));
    var o = function () {
        function e() {
          this.type_ = i.kNone, this.id_ = 0, this.sender_ = null, this.data_ = null;
        }
        return e.prototype.init = function (e, t, n, i) {
          this.id_ = e, this.type_ = t, this.sender_ = n, this.data_ = i;
        }, Object.defineProperty(e.prototype, "type", {
          get: function get() {
            return this.type_;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(e.prototype, "id", {
          get: function get() {
            return this.id_;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(e.prototype, "sender", {
          get: function get() {
            return this.sender_;
          },
          enumerable: !1,
          configurable: !0
        }), Object.defineProperty(e.prototype, "data", {
          get: function get() {
            return this.data_;
          },
          enumerable: !1,
          configurable: !0
        }), e;
      }(),
      s = function () {
        function e() {
          this.id_ = 0, this.callback_ = null;
        }
        return Object.defineProperty(e.prototype, "id", {
          get: function get() {
            return this.id_;
          },
          enumerable: !1,
          configurable: !0
        }), e.prototype.init = function (e, t) {
          this.id_ = e, this.callback_ = t;
        }, e.prototype.excute = function (e, t) {
          this.callback_ && this.callback_(e, t);
        }, e;
      }(),
      r = function () {
        function e() {
          this.baseEvtId_ = 0, this.baseListenerId_ = 0, this.listenerMap_ = null, this.evtLst_ = null, this.bExe_ = !1;
        }
        return e.prototype.init = function () {
          this.baseEvtId_ = 0, this.baseListenerId_ = 0, null == this.listenerMap_ && (this.listenerMap_ = new a.default()), this.listenerMap_.clear(), null == this.evtLst_ && (this.evtLst_ = new Array()), this.evtLst_ = [], this.bExe_ = !1;
        }, e.prototype.addEvent = function (e, t, n, i) {
          void 0 === i && (i = !1), ++this.baseEvtId_;
          var a = new o();
          if (a.init(this.baseEvtId_, e, t, n), i) {
            var s = this.listenerMap_.get(e);
            if (null != s) for (var r = 0; r < s.length; ++r) s[r].excute(a.sender, a.data);
          } else this.bExe_ = !0, this.evtLst_.push(a);
        }, e.prototype.addListener = function (e, t) {
          ++this.baseListenerId_;
          var n,
            i = new s();
          (i.init(this.baseListenerId_, t), this.listenerMap_.containsKey(e)) ? null != (n = this.listenerMap_.get(e)) && n.push(i) : ((n = new Array()).push(i), this.listenerMap_.put(e, n));
          return this.baseListenerId_;
        }, e.prototype.removeListener = function (e, t) {
          if (this.listenerMap_.containsKey(e)) {
            var n = this.listenerMap_.get(e);
            if (null != n) {
              for (var i = 0; i < n.length; ++i) if (n[i].id == t) {
                n.splice(i, 1);
                break;
              }
              0 == n.length && this.listenerMap_.remove(e);
            }
          }
        }, e.prototype.excuteEvents = function () {
          if (this.bExe_) {
            for (var e = 0; e < this.evtLst_.length; ++e) {
              var t = this.evtLst_[e];
              if (null == t) {
                cc.error("can not find the approriate game event");
                break;
              }
              var n = this.listenerMap_.get(t.type);
              if (n) for (var i = 0; i < n.length; ++i) n[i].excute(t.sender, t.data);else cc.warn("Can not find the listeners about event ", t.type.toString());
            }
            this.evtLst_ = [];
          }
        }, e;
      }();
    n.default = r, cc._RF.pop();
  }, {
    "./structure/hd_map": "hd_map"
  }],
  gamescene: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "e071fVmCJJKabbosQI0F5Pm", "gamescene");
    var i = this && this.__extends || function () {
        var _e28 = function e(t, n) {
          return (_e28 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e28(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.ShakeType = void 0;
    var o,
      s,
      r = e("./util/global_def"),
      c = e("./UI/player"),
      u = e("./UI/PoolMgr"),
      l = e("./util/Storage"),
      d = e("./util/audio_mgr"),
      h = e("./Game"),
      p = e("./util/wx_util"),
      f = e("./util/statistic_tool");
    (function (e) {
      e[e.run = 0] = "run", e[e.fei = 1] = "fei", e[e.xiahua = 2] = "xiahua", e[e.lose = 3] = "lose", e[e.dun = 4] = "dun", e[e.huaxing = 5] = "huaxing";
    })(o || (o = {})), function (e) {
      e[e.kstopbtn = 0] = "kstopbtn", e[e.kfeibtn = 1] = "kfeibtn", e[e.hubtn = 2] = "hubtn", e[e.chitn = 3] = "chitn", e[e.Futn = 4] = "Futn", e[e.caofei = 5] = "caofei";
    }(s || (s = {}));
    var m = [{
      x: -583,
      y: -38
    }, {
      x: 583,
      y: -38
    }];
    (function (e) {
      e[e.kHor = 0] = "kHor", e[e.kHorReg = 1] = "kHorReg", e[e.kVer = 2] = "kVer", e[e.kVerReg = 3] = "kVerReg", e[e.kRand = 4] = "kRand";
    })(n.ShakeType || (n.ShakeType = {}));
    var g = cc._decorator,
      y = g.ccclass,
      v = g.property,
      _ = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.LaymapCamera = null, t.mapCamera = null, t.uiCamera = null, t.isCameraScale = 0, t.mapIndex = 0, t.player = null, t.digplayer = null, t.roadManager = [], t.hunroadManager = [], t.OderManager = [], t.OdeJiManager = [], t.mujiaManager = [], t.xiancuManager = [], t.gifManager = [], t.diciManager = [], t.citenManager = [], t.huangManager = [], t.jiachudainManager = [], t.shengziManager = [], t.libaoManager = [], t.PowerManager = [], t.yezhuManager = [], t.playerprefab = null, t.rodePrefab = null, t.OderPrefab = null, t.gifPrefab = null, t.libaoPrefab = null, t.AllduguSpriteF = [], t.roadPool = null, t.OderPool = null, t.xiancuPool = null, t.gifpool = null, t.libaopool = null, t.pokejinenPool = [], t.yezhuPool = null, t.BakeLayou = null, t.BakeLayou1 = null, t.BackBgPrefab = null, t.BackBgPool = null, t.BackBgManager = [], t.BackBg2Manager = [], t.BackBg3Manager = [], t.BackBgSpriteF = null, t.winroadPrefab = [], t.winroadPool = [], t.winroadManager = [], t.cranePrefab = [], t.cranePool = [], t.creneManager = [], t.gifSprF = [], t.roadjumbPrefab = null, t.roadjumpManager = [], t.roadjumbPool = null, t.LiziPrefab = null, t.LiziPool = null, t.Jumpbao = null, t.JumpbaoPool = null, t.Jumption = null, t.JumptionPool = null, t.zhuondian = 0, t.LongProgress = null, t.GetzhanNode = null, t.SuperModo = null, t.Backhoun = null, t.progmisun = 0, t.isfudi = !1, t.ChibangPre = null, t.ChibanPool = null, t.ChibanManager = [], t.flysun = null, t.husun = null, t.chisun = null, t.fusun = null, t.rocketManager = [], t.IsArenaM = !1, t.opptsorce = 0, t.lastRoadPos = cc.v2(-300, 0), t.mapCameraPos = cc.v2(0, 0), t.LaymapCameraPos = cc.v2(0, 0), t.PromLayout3 = null, t.PromLayout4 = null, t.PromLayout5 = null, t.PromLayout6 = null, t.PromLayout7 = null, t.PromLayout8 = null, t.PromLayout2 = null, t.PromLayout1 = null, t.PlayerLayout = null, t.OnDownBtn = null, t.jumpbutton = null, t.LoadjumpButton = null, t.ScoreLabel = null, t.LongSroce = null, t.Longsun = 0, t.xinGif = 0, t.JinGif = 0, t.chizhang = 0, t.getzhan = 0, t.PokeNode = null, t.XlineSprite = null, t.XlineSpritePre = null, t.XlineSpritePool = null, t.LikeItemPre = null, t.Scropre = null, t.libaolong = 1e5, t.dugulong = 1e5, t.xinglong = 1e5, t.xingli = 0, t.AllaboutLayer = null, t.ZhangLayePrefab = null, t.ZhangLaye = null, t.daojuBg = null, t.Timeout = null, t.JiachuNode = null, t.windowSize = null, t.gamestar = !1, t.isDowing = !1, t.DiCistar = !1, t.GameCout = 1, t.readcout = 0, t.Scenecout = 1, t.GameLong = 0, t.Duoyulong = 200, t.m_Itemlist = [], t.m_Windlist = [], t.m_Baolist = [], t.m_EnemyList = [], t.m_PowerBridgeList = [], t.isbool = !1, t.isResult = !1, t.m_PlayerInfo = null, t.winsise = 0, t.m_doukou = 0, t.m_doumei = 0, t.Discount = 1, t.pasgame = !1, t.ShowQizhi = !0, t.m_isOnceplay = !1, t.Tisisun = null, t.creinlong = 150, t.upstoplong = 0, t.jumpBtnNode = null, t.stopBtnNode = null, t.BannerShowSun = 0, t.BannerCurret = 0, t.BannerCurret2 = 0, t.connumber = 0, t.m_pokeplyer = null, t.feijinenbtn = null, t.JiJiaBtn = null, t.SuperTimedates = null, t.PokemonTimedates = null, t.MechaTimedates = null, t.playovrNumber = 0, t.pokeyerstar = 0, t.m_pokejinen = null, t.m_mujianbao = null, t.timer_ = 0, t.MechaState = !1, t.PokeLayer = !1, t.Jijiastar = !1, t.Pokefanjinen = 0, t.Jijiafanjinen = 0, t.feijinen = 0, t.Pokefunin = null, t.Jijiafunin = null, t.feifunin = null, t.bindposx = 0, t.iscrate = 2, t.LastRoad = null, t.PiaRoad = null, t.roadF = [], t.bakeF = [], t.orderF = [], t.winnumF = [], t.backGF = [], t.m_back0 = null, t.feiing = !1, t.audio = !0, t.isShow = !0, t.ca_target_y = 0, t.ca_speed_y = 5, t.ca_stop = !0, t.d_time = 0, t.d_gress = 1, t.m_SquaredNode = null, t.m_LikeItemList = [], t.ScrollNode = [], t;
        }
        var n;
        return i(t, e), n = t, t.prototype.onLoad = function () {
          var e = this;
          console.log("\u5F00\u59CBOnload"), n.instance = this, h.default.instance.gameplayscene = 2, this.windowSize = cc.view.getVisibleSize(), cc.director.getCollisionManager().enabled = !0, cc.director.getPhysicsManager().enabled = !0, this.jumpBtnNode = cc.find("Canvas/BndLayer/JumpBtn"), this.stopBtnNode = cc.find("Canvas/BndLayer/StopBtn"), p.default.setBannerVisible(!1), cc.winSize.width > 1480 ? this.bindposx = 80 : cc.winSize.width >= 1440 && (this.bindposx = 50), this.init(), 1 != l.default.readNum(l.SaveDef.KonceGame) && (this.m_isOnceplay = !0), this.loadRoadRes(), this.initplayer(), this.initRoadPool(), this.OnDownBtn.on(cc.Node.EventType.TOUCH_START, this.OnDowStart, this), this.OnDownBtn.on(cc.Node.EventType.TOUCH_MOVE, this.OnDowMove, this), this.OnDownBtn.on(cc.Node.EventType.TOUCH_END, this.OnDowEnd, this), this.jumpbutton.on(cc.Node.EventType.TOUCH_START, this.OnjumpBtn, this), cc.systemEvent.on("keydown", this.onKeyDown, this), cc.systemEvent.on("keyup", this.onKeyUp, this), d.AudioMgr.instance.stopMusic(), d.AudioMgr.instance.stopEffects(), this.winsise = cc.winSize.width;
          (console.log("winsise=" + this.winsise), this.winsise, p.default.islibaobool = !0, this.schedule(function () {
            e.ordervoer();
          }, 1), this.SetPokeDra(), h.default.instance.m_Douguinof.starfei > 0 && 2 != r.G.ValueCif.ClassicModel && (this.daojuBg.active = !0, this.daojuBg.getChildByName("progressBarBg").getComponent(cc.ProgressBar).progress = 1, this.d_gress = 1), this.createShowBanner(1, !0), 2 == r.G.ValueCif.ClassicModel) ? (d.AudioMgr.instance.playMusic(d.BgmType.kGmae2), this.OnDownBtn.active = !1, this.jumpbutton.active = !1, cc.find("Canvas/BndLayer/LongProgress").active = !1, cc.find("Canvas/BndLayer/FeiBtn").active = !1, cc.find("Canvas/BndLayer/chiBtn").active = !1, cc.find("Canvas/BndLayer/FuBtn").active = !1, cc.find("Canvas/BndLayer/huBtn").active = !1, this.LoadjumpButton.active = !0, this.LoadjumpButton.on(cc.Node.EventType.TOUCH_START, this.OnjumpBtn, this), this.scheduleOnce(function () {
            if (0 != r.G.Game.m_cbPlayStatus) {
              e.Timeout.active = !0, e.Timeout.setScale(.1);
              var t = cc.scaleTo(.5, 1.2);
              e.Timeout.runAction(t), c.default.instance.node.active = !1, e.playovr(1.5);
            }
          }, 30)) : d.AudioMgr.instance.playMusic(d.BgmType.kGmae1);
          1 == r.G.ValueCif.ClassicModel && h.default.instance.m_arelong && this.scheduleOnce(function () {
            e.JiachuNode.active = !0;
            var t = e.JiachuNode.getComponent(dragonBones.ArmatureDisplay),
              n = function () {
                this.JiachuNode.active = !1;
              }.bind(e);
            e.loadDragonBones(t, "zibaores/jiachu", "armatureName", "Animation1", n, 1);
          }, 2), 0 == r.G.ValueCif.ClassicModel && (h.default.instance.m_Kteskdata[0].fnisun++, l.default.writeJSON(l.SaveDef.Kteskdata, h.default.instance.m_Kteskdata)), p.default.setGameiconVisible(!1);
        }, t.prototype.SetPokeDra = function () {
          if (h.default.instance.canpoke) {
            var e = h.default.instance.m_playerdragon,
              t = "";
            if (null != h.default.instance.m_testlong && (e.poke = h.default.instance.m_testlong), -1 != e.poke) {
              t = "poke" + e.poke, this.PokeNode.active = !0;
              var n = "dragon/" + t,
                i = this.PokeNode.getComponent(dragonBones.ArmatureDisplay);
              this.loadDragonBones(i, n, "armatureName", "move", null, 0);
            } else this.PokeNode.active = !1;
          }
        }, t.prototype.loadDragonBones = function (e, t, n, i, a, o) {
          void 0 === o && (o = 1), cc.loader.loadResDir(t, function (t, s) {
            t || s.length <= 0 || (s.forEach(function (t) {
              t instanceof dragonBones.DragonBonesAsset && (e.dragonAsset = t), t instanceof dragonBones.DragonBonesAtlasAsset && (e.dragonAtlasAsset = t);
            }), e.armatureName = n, e.playAnimation(i, o), a && e.addEventListener(dragonBones.EventObject.COMPLETE, a));
          });
        }, t.prototype.ordervoer = function () {
          null != this.player && 0 != r.G.Game.m_cbPlayStatus && this.player.y < -360 && 0 == c.default.instance.playerbink && this.playovr();
        }, t.prototype.createShowBanner = function (e, t) {
          if (void 0 === e && (e = 1), void 0 === t && (t = !1), 1 == e) {
            var n = cc.find("Canvas/BndLayer/LodPanResult/CloseButton");
            r.G.isExistObj(n) && p.default.addBanner(p.default.ADTYPE.Banner.GAMEPAA, 300, n, 1, t);
          } else p.default.addBanner(p.default.ADTYPE.Banner.GAMESTA, 300, null, 1, t);
        }, t.prototype.onBtnClick = function (e, t) {
          var n = this;
          switch (parseInt(t, 10)) {
            case s.kstopbtn:
              var i = cc.find("Canvas/BndLayer/GameStop");
              r.G.isExistObj(i) && (cc.director.pause(), i.active = !0, h.default.instance.isGameping = 2, this.createShowBanner(0));
              break;
            case s.kfeibtn:
              if (this.player.getComponent("player").m_Feiing) break;
              this.gamestar = !0, this.daojuBg.active = !1, this.player.getComponent("player").playfei(r.G.ValueCif.feiadd), h.default.instance.addstarfei(-1);
              break;
            case s.hubtn:
              if (this.player.getComponent("player").hudun.active) break;
              if (h.default.instance.m_Douguinof.hudou > 0) this.player.getComponent("player").playhudun(), h.default.instance.addhudun(-1), this.husun.string = h.default.instance.m_Douguinof.hudou;else {
                if (this.showtisizi("\u6570\u91CF\u5DF2\u7528\u5B8C"), 0 == h.default.instance.canshareoff) break;
                var a = function () {
                    this.player.getComponent("player").playhudun();
                  }.bind(this),
                  o = function () {
                    p.default.modalDialog("\u63D0\u793A", "\u53D1\u9001\u5230\u6210\u529F\u624D\u80FD\u83B7\u5F97\u4F7F\u7528", this.ShareSeccd.bind(this));
                  }.bind(this);
                h.default.instance.shared_(a, o);
              }
              break;
            case s.chitn:
              if (this.player.getComponent("player").xitie.active) break;
              if (h.default.instance.m_Douguinof.chitei > 0) this.player.getComponent("player").playxitie(), h.default.instance.addxitei(-1), this.chisun.string = h.default.instance.m_Douguinof.chitei;else {
                if (this.showtisizi("\u6570\u91CF\u5DF2\u7528\u5B8C"), 0 == h.default.instance.canshareoff) break;
                a = function () {
                  this.player.getComponent("player").playxitie();
                }.bind(this), o = function () {
                  p.default.modalDialog("\u63D0\u793A", "\u53D1\u9001\u5230\u6210\u529F\u624D\u80FD\u83B7\u5F97\u4F7F\u7528", this.ShareSeccd.bind(this));
                }.bind(this);
                h.default.instance.shared_(a, o);
              }
              break;
            case s.Futn:
              if (h.default.instance.m_Douguinof.caofu > 0) this.isfudi = !0, h.default.instance.addcaofu(-1), this.fusun.string = h.default.instance.m_Douguinof.caofu, this.scheduleOnce(function () {
                n.isfudi = !1;
              }, 10);else {
                if (this.showtisizi("\u6570\u91CF\u5DF2\u7528\u5B8C"), 0 == h.default.instance.canshareoff) break;
                a = function () {
                  this.isfudi = !0;
                }.bind(this), o = function () {
                  p.default.modalDialog("\u63D0\u793A", "\u53D1\u9001\u5230\u6210\u529F\u624D\u80FD\u83B7\u5F97\u4F7F\u7528", this.ShareSeccd.bind(this));
                }.bind(this);
                h.default.instance.shared_(a, o);
              }
              break;
            case s.caofei:
              if (this.player.getComponent("player").m_Feiing) break;
              if (h.default.instance.m_Douguinof.caofei > 0) this.player.getComponent("player").playfei(r.G.ValueCif.feiadd), h.default.instance.addcaofei(-1), this.flysun.string = h.default.instance.m_Douguinof.caofei, d.AudioMgr.instance.playEngine(d.SfxType.kcoin);else {
                if (this.showtisizi("\u6570\u91CF\u5DF2\u7528\u5B8C"), 0 == h.default.instance.canshareoff) break;
                a = function () {
                  this.player.getComponent("player").playfei(r.G.ValueCif.feiadd);
                }.bind(this), o = function () {
                  p.default.modalDialog("\u63D0\u793A", "\u53D1\u9001\u5230\u6210\u529F\u624D\u80FD\u83B7\u5F97\u4F7F\u7528", this.ShareSeccd.bind(this));
                }.bind(this);
                h.default.instance.shared_(a, o);
              }
          }
        }, t.prototype.onmechabtn = function (e) {
          var t = this;
          void 0 === e && (e = 0), this.Jijiafanjinen > 0 && (this.Jijiafanjinen--, this.JiJiaBtn.getChildByName("SunLabel").getComponent(cc.Label).string = this.Jijiafanjinen), this.Jijiafanjinen <= 0 && (this.JiJiaBtn.getChildByName("SunLabel").active = !1), this.MechaState = !0, c.default.instance.DigPlayerTion();
          var n = r.G.Game.Mechacantime + 2 * this.MechaTimedates.sencout;
          e > 0 && (n = e);
          this.scheduleOnce(function () {
            0 == e && t.setJinentime(), t.allkanfan(), c.default.instance.DestoyDigPlayer();
          }, n);
        }, t.prototype.allkanfan = function () {}, t.prototype.offalllentime = function () {
          var e = this.JiJiaBtn.getChildByName("jinenSprite").getComponent(cc.Sprite);
          0 != e.fillRange && null != this.Jijiafunin && (e.fillRange = 0, this.unschedule(this.Jijiafunin));
          var t = this.feijinenbtn.getChildByName("jinenSprite").getComponent(cc.Sprite);
          0 != t.fillRange && null != this.feifunin && (t.fillRange = 0, this.unschedule(this.feifunin));
        }, t.prototype.onjinenbtn = function (e) {
          void 0 === e && (e = 0), this.feijinen > 0 && this.feijinen--, this.feijinenbtn.getChildByName("SunLabel").active = !1, this.gamestar = !0;
          var t = r.G.Game.Jinecantime + this.SuperTimedates.sencout;
          e > 0 && (t = e), this.player.getComponent("player").playfei(t);
        }, t.prototype.PlayFeiXing = function () {
          this.player.getComponent("player").playfei(11);
        }, t.prototype.setjinengtime = function () {
          var e = this,
            t = this.feijinenbtn.getChildByName("jinenSprite").getComponent(cc.Sprite);
          t.fillRange = 1;
          var n = this.SuperTimedates,
            i = 1 / (10 * (r.G.Game.Jinelentime - 5 * n.sencout));
          this.feifunin = function () {
            t.fillRange >= i ? t.fillRange -= i : t.fillRange = 0, t.fillRange <= 0 && e.unschedule(e.feifunin);
          }, this.schedule(this.feifunin, .1);
        }, t.prototype.setJinentime = function () {
          var e = this,
            t = this.JiJiaBtn.getChildByName("jinenSprite").getComponent(cc.Sprite);
          t.fillRange = 1;
          var n = this.MechaTimedates,
            i = 1 / (10 * (r.G.Game.Mechalentime - 5 * n.sencout));
          this.Jijiafunin = function () {
            t.fillRange >= i ? t.fillRange -= i : t.fillRange = 0, t.fillRange <= 0 && e.unschedule(e.Jijiafunin);
          }, this.schedule(this.Jijiafunin, .1);
        }, t.prototype.getsuantime = function () {
          return 8;
        }, t.prototype.init = function () {
          this.zhuondian = 0, h.default.instance.BannerinLigif = 0, r.G.Game.m_cbPlayStatus = !1, this.scheduleOnce(function () {
            r.G.Game.m_cbPlayStatus = !0;
          }, .5), h.default.instance.isGameping = 1, r.G.Game.LodResNumber = 0, this.flysun.string = h.default.instance.m_Douguinof.caofei, this.husun.string = h.default.instance.m_Douguinof.hudou, this.chisun.string = h.default.instance.m_Douguinof.chitei, this.fusun.string = h.default.instance.m_Douguinof.caofu, this.playovrNumber = 0, this.gamestar = !1, this.m_pokeplyer = !1, this.isbool = !0, this.ScoreLabel.string = "0", this.LongSroce.string = "0", this.isResult = !1, this.connumber = r.G.randRange(1, 99), this.libaolong = r.G.randRange(2e4, 3e4), Math.random() > .3 && (this.xinglong = r.G.randRange(5e3, 15e3)), Math.random() > .9 && (this.dugulong = r.G.randRange(25e3, 3e4)), 1 != this.readcout && 4 != this.readcout && 6 != this.readcout || (this.dugulong = 5e3);
        }, t.prototype.runbtnskin1 = function (e) {
          e.stopAllActions();
          var t = cc.scaleTo(0, .2),
            n = cc.scaleTo(1, 1.5),
            i = cc.fadeIn(0),
            a = cc.fadeOut(0),
            o = cc.sequence(cc.repeat(cc.sequence(i, t, n, a), 2), cc.delayTime(24)),
            s = cc.repeatForever(o);
          e.runAction(s);
        }, t.prototype.runbtnskin2 = function (e) {
          e.stopAllActions();
          var t = cc.scaleTo(0, .2),
            n = cc.scaleTo(1, 1.5),
            i = cc.fadeIn(0),
            a = cc.fadeOut(0),
            o = cc.sequence(cc.delayTime(4), cc.repeat(cc.sequence(i, t, n, a), 2), cc.delayTime(8)),
            s = cc.repeatForever(o);
          e.runAction(s);
        }, t.prototype.runbtnskin3 = function (e) {
          e.stopAllActions();
          var t = cc.scaleTo(0, .2),
            n = cc.scaleTo(1, 1.5),
            i = cc.fadeIn(0),
            a = cc.fadeOut(0),
            o = cc.sequence(cc.delayTime(8), cc.repeat(cc.sequence(i, t, n, a), 2), cc.delayTime(4)),
            s = cc.repeatForever(o);
          e.runAction(s);
        }, t.prototype.updoujusun = function () {}, t.prototype.PlaygouGang = function () {}, t.prototype.playovr = function (e) {
          var t = this;
          void 0 === e && (e = .5), r.G.Game.m_cbPlayStatus = !1, c.default.instance.setCoulan(), h.default.instance.isGameping = 3, this.scheduleOnce(function () {
            if (d.AudioMgr.instance.pauseMusic(), r.G.Game.LodResNumber < h.default.instance.LodPanSun && 2 != r.G.ValueCif.ClassicModel) {
              var e = cc.find("Canvas/BndLayer/LodPanResult");
              r.G.isExistObj(e) && (e.active = !0, e.getComponent("LodPanResult").init(.5), h.default.instance.isGameping = 3);
            } else t.seleDrefei();
          }, e), h.default.instance.getAddPlish(4), r.G.Game.LodResNumber < h.default.instance.LodPanSun && this.createShowBanner(1), d.AudioMgr.instance.playEngine(d.SfxType.kDeath);
        }, t.prototype.seleDrefei = function () {
          if (h.default.instance.m_Douguinof.diefei > 0 && 2 != r.G.ValueCif.ClassicModel) c.default.instance.node.active = !0, this.player.getComponent("player").Endplayfei(5), p.default.setBannerVisible(!1);else {
            var e = cc.find("Canvas/BndLayer/EndLayer");
            r.G.isExistObj(e) && (e.active = !0, e.getComponent("EndLayer").init(), h.default.instance.isGameping = 3), h.default.instance.canshareoff && this.createShowBanner(0);
          }
        }, t.prototype.outEedlayer = function () {
          r.G.Game.m_cbPlayStatus = !1, c.default.instance.node.active = !1, c.default.instance.setCoulan();
          var e = cc.find("Canvas/BndLayer/EndLayer");
          r.G.isExistObj(e) && (e.active = !0, e.getComponent("EndLayer").init(), h.default.instance.isGameping = 3), this.createShowBanner(0);
        }, t.prototype.ToJudgeDeath = function () {
          if (0 != r.G.Game.m_cbPlayStatus) {
            return c.default.instance.node.active = !1, this.playovr(), !0;
          }
        }, t.prototype.LoseRaod = function (e) {
          var t = e,
            n = null,
            i = null,
            a = null,
            o = this.mapCamera.y + this.windowSize.height / 2 - 100;
          return this.roadManager.forEach(function (e) {
            e.x >= t && null == n && e.y < o && (n = cc.v2(e.x, e.y));
          }), this.roadjumpManager.forEach(function (e) {
            e.x >= t && null == i && e.y < o && (i = cc.v2(e.x, e.y));
          }), n && i ? a = n.x < i.x ? n : i : n ? a = n : i && (a = i), a;
        }, t.prototype.PanResult = function () {
          var e = cc.find("Canvas/BndLayer/ResdLayer");
          r.G.isExistObj(e) && 1 == e.active ? (e.active = !1, r.G.Game.ManResNumber++) : r.G.Game.LodResNumber++, p.default.setBannerVisible(!1), p.default.setGameiconVisible(!1), n.instance.creatorLikeItem(!1), c.default.instance.node.active = !0;
          var t = cc.find("Canvas/BndLayer/LodPanResult");
          if (r.G.isExistObj(t) && (t.active = !1), r.G.Game.m_cbPlayStatus = !0, c.default.instance.DigPlayerTion(), c.default.instance.PartlyShow(), c.default.instance.node.x > n.instance.mapCamera.x - n.instance.windowSize.width / 2) {
            var i = this.LoseRaod(c.default.instance.node.x);
            c.default.instance.Resontheroad(i, !1), this.PlayerRunIon(o.run);
          } else c.default.instance.playfei(2);
          d.AudioMgr.instance.replayMusic();
        }, t.prototype.PanviodResult = function () {
          if (this.showtisizi("\u6EE1\u8840\u590D\u6D3B\uFF01"), c.default.instance.PartlyShow(), 0 == this.DiCistar) {
            var e = this.LoseRaod(c.default.instance.node.x);
            c.default.instance.Resontheroad(e, !1);
          } else {
            var t = c.default.instance.node.x;
            c.default.instance.Resontheroad(cc.v2(t, -50), !1);
          }
          f.default.add(f.default.rType.reviveCnt, 1, 0);
        }, t.prototype.Runshaker = function () {}, t.prototype.Feigetgif = function (e) {
          var t = this.LiziPool.get();
          t.position = e.position, t.parent = e.parent;
          var n = cc.callFunc(function () {
              this.LiziPool.put(t);
            }, this),
            i = cc.sequence(cc.delayTime(.1), n);
          if (t.runAction(i), this.ChibanPool.put(e), r.G.Game.rmFromArray(e, this.ChibanManager), 0 == e.Itemid) {
            var a = parseInt(this.ScoreLabel.string);
            a++, this.xinGif++, this.JinGif++, this.ScoreLabel.string = a.toString(), d.AudioMgr.instance.playEngine(d.SfxType.kcoin);
          }
        }, t.prototype.getgif = function (e) {
          var t = this.LiziPool.get();
          t.position = e.position, t.parent = e.parent;
          var n = cc.callFunc(function () {
              this.LiziPool.put(t);
            }, this),
            i = cc.sequence(cc.delayTime(.3), n);
          if (t.runAction(i), e.stopAllActions(), this.gifpool.put(e), r.G.Game.rmFromArray(e, this.gifManager), e.Itemid < 3) {
            var a = parseInt(this.ScoreLabel.string);
            a++, this.xinGif++, this.ScoreLabel.string = a.toString(), d.AudioMgr.instance.playEngine(d.SfxType.kcoin);
          } else if (3 == e.Itemid) {
            0 == this.player.getComponent("player").xitie.active && this.player.getComponent("player").playxitie();
            a = parseInt(this.ScoreLabel.string);
            a += 3, this.ScoreLabel.string = a.toString(), d.AudioMgr.instance.playEngine(d.SfxType.kcoin);
          } else if (4 == e.Itemid) {
            0 == this.player.getComponent("player").SenDig && this.player.getComponent("player").DigPlayerTion();
            a = parseInt(this.ScoreLabel.string);
            a += 3, this.ScoreLabel.string = a.toString(), d.AudioMgr.instance.playEngine(d.SfxType.kcoin), h.default.instance.getAddPlish(6);
          } else if (5 == e.Itemid) {
            0 == this.player.getComponent("player").m_Feiing && (0 == r.G.ValueCif.feiadd && (r.G.ValueCif.feiadd = 3.3), this.player.getComponent("player").playfei(r.G.ValueCif.feiadd));
            a = parseInt(this.ScoreLabel.string);
            a += 3, this.ScoreLabel.string = a.toString(), d.AudioMgr.instance.playEngine(d.SfxType.kcoin);
          } else if (7 == e.Itemid) {
            0 == this.player.getComponent("player").hudun.active && this.player.getComponent("player").playhudun();
            a = parseInt(this.ScoreLabel.string);
            a += 3, this.ScoreLabel.string = a.toString(), d.AudioMgr.instance.playEngine(d.SfxType.kcoin), h.default.instance.getAddPlish(5);
          } else if (8 == e.Itemid) if (this.GetzhanNode.active = !0, this.chizhang++, this.chizhang < 20) this.GetzhanNode.getChildByName("progressBar").getComponent(cc.ProgressBar).progress = this.chizhang / 20;else {
            this.chizhang = 0, this.GetzhanNode.getChildByName("progressBar").getComponent(cc.ProgressBar).progress = 0;
            var o = this.GetzhanNode.getChildByName("addLabel");
            o.opacity = 255;
            var s = cc.fadeOut(2);
            o.runAction(s), this.getzhan++;
          }
        }, t.prototype.DeleteGrade = function (e) {
          var t = this.JumpbaoPool.get();
          t.parent = e.parent, t.x = c.default.instance.node.x + 130, t.y = c.default.instance.node.y + 50, t.getComponent(cc.Animation).play("jumpbaoClip");
          var n = cc.callFunc(function () {
              this.JumpbaoPool.put(t);
            }, this),
            i = cc.sequence(cc.delayTime(.2), n);
          t.runAction(i);
          var a = e.Itemid;
          this.winroadPool[a].put(e), r.G.Game.rmFromArray(e, this.winroadManager);
        }, t.prototype.DeleteGrade2 = function (e) {
          var t = this.JumpbaoPool.get();
          t.parent = e.parent, t.x = c.default.instance.node.x + 130, t.y = c.default.instance.node.y + 50, t.getComponent(cc.Animation).play("jumpbaoClip");
          var n = cc.callFunc(function () {
              this.JumpbaoPool.put(t);
            }, this),
            i = cc.sequence(cc.delayTime(.2), n);
          t.runAction(i);
          var a = e.Itemid;
          this.cranePool[a].put(e), r.G.Game.rmFromArray(e, this.creneManager);
        }, t.prototype.DeleteJumpRord = function (e) {
          var t = this.JumpbaoPool.get();
          t.parent = e.parent, t.position = e.position, t.getComponent(cc.Animation).play("jumpbaoClip");
          var n = cc.callFunc(function () {
              this.JumpbaoPool.put(t);
            }, this),
            i = cc.sequence(cc.delayTime(.2), n);
          t.runAction(i), this.roadjumbPool.put(e), r.G.Game.rmFromArray(e, this.roadjumpManager);
        }, t.prototype.DeleteEnemy = function (e) {
          var t = e.Itemid;
          this.winroadPool[t].put(e), r.G.Game.rmFromArray(e, this.winroadManager);
          var n = this.ChibanPool.get();
          n.parent = this.PromLayout1, n.position = e.position, n.feijin = !0, n.senxiang = !0, n.heaposy = r.G.randRange(80, 240);
          n.Itemid = 0, n.getChildByName("chiSprite").getComponent(cc.Sprite).spriteFrame = this.gifSprF[0], this.ChibanManager.push(n);
        }, t.prototype.DeleteRoke = function (e) {
          var t = e.Itemid;
          this.winroadPool[t].put(e), r.G.Game.rmFromArray(e, this.rocketManager);
          var n = this.JumpbaoPool.get();
          n.parent = e.parent, n.position = e.position, n.getComponent(cc.Animation).play("jumpbaoClip");
          var i = cc.callFunc(function () {
              this.JumpbaoPool.put(n);
            }, this),
            a = cc.sequence(cc.delayTime(.2), i);
          n.runAction(a);
        }, t.prototype.ChibanTion = function () {
          var e = this;
          this.ChibanManager.forEach(function (t) {
            t.feijin ? t.x < e.mapCamera.x + e.windowSize.width / 2 ? (t.x += 35, t.y += 4) : t.feijin = !1 : (t.x += 7.5, t.senxiang ? t.y < t.heaposy + 50 ? t.y += 4 : t.senxiang = !1 : t.y > t.heaposy - 50 ? t.y -= 4 : t.senxiang = !0, t.x + e.Duoyulong + e.windowSize.width / 2 + t.width / 2 < e.mapCamera.x && (e.ChibanPool.put(t), r.G.Game.rmFromArray(t, e.ChibanManager)));
          });
        }, t.prototype.penlibao = function (e) {
          var t = e.getComponent("road").id;
          if (this.libaopool.put(e), r.G.Game.rmFromArray(e, this.libaoManager), 0 == t) {
            var n = cc.find("Canvas/BndLayer/LibaoLayer");
            r.G.isExistObj(n) && (this.pasgame = !0, h.default.instance.isGameping = 3, n.active = !0, n.getComponent("LibaoLayer").init(), this.createShowBanner(0));
          } else 1 == t || 2 == t && this.onmechabtn(15);
        }, t.prototype.initsene = function () {
          var e = this;
          this.PromLayout3.children.forEach(function (t) {
            "rode" == t.name && e.roadManager.push(t), "OreImage" == t.name && e.OderManager.push(t);
          }), this.PromLayout4.children.forEach(function (t) {
            "rode" == t.name && e.roadManager.push(t), "OreImage" == t.name && e.OderManager.push(t);
          }), this.PromLayout5.children.forEach(function (t) {
            "OreImage" == t.name && e.OderManager.push(t);
          });
        }, t.prototype.OnDowStart = function () {
          this.player.getComponent("player").m_Feiing || 0 == r.G.Game.m_cbPlayStatus || (this.PlayerRunIon(o.xiahua), this.isDowing = !0, c.default.instance.onZhuxianhun());
        }, t.prototype.OnDowMove = function () {
          this.player.getComponent("player").m_Feiing || 0 == r.G.Game.m_cbPlayStatus || (this.PlayerRunIon(o.xiahua), this.isDowing = !0);
        }, t.prototype.OnDowEnd = function () {
          this.player.getComponent("player").m_Feiing || 0 == r.G.Game.m_cbPlayStatus || (this.PlayerRunIon(o.run), this.isDowing = !1, c.default.instance.fankaixianhun());
        }, t.prototype.onKeyDown = function (e) {
          switch (e.keyCode) {
            case cc.macro.KEY.enter:
              this.OnjumpBtn();
              break;
            case cc.macro.KEY.ctrl:
              this.OnDowStart();
          }
        }, t.prototype.onKeyUp = function (e) {
          switch (e.keyCode) {
            case cc.macro.KEY.ctrl:
              this.OnDowEnd();
          }
        }, t.prototype.OnjumpBtn = function () {
          0 != r.G.Game.m_cbPlayStatus && (this.LoadjumpButton.active && (this.LoadjumpButton.getChildByName("ziLabel").active = !1), c.default.instance.OnjumpBtn());
        }, t.prototype.setJumption = function (e) {
          var t = this.JumptionPool.get();
          t.parent = this.PlayerLayout, t.position = e, t.getComponent(cc.Animation).play("jumptionClip");
          var n = cc.callFunc(function () {
              this.JumptionPool.put(t);
            }, this),
            i = cc.sequence(cc.delayTime(.2), n);
          t.runAction(i);
        }, t.prototype.setTiaoption = function (e) {
          var t = this.JumptionPool.get();
          t.parent = this.PlayerLayout, t.position = e;
          var n = t.getComponent(dragonBones.ArmatureDisplay);
          n.playAnimation("Animation1", 1);
          var i = function () {
            this.JumptionPool.put(t);
          }.bind(this);
          n.addEventListener(dragonBones.EventObject.COMPLETE, i);
        }, t.prototype.OnAttackBtn = function () {
          0 == this.gamestar && (this.PlayerRunIon(o.run), this.gamestar = !0);
        }, t.prototype.PlayerRunIon = function (e) {
          e == o.run ? this.player.getComponent("player").playdragon("run", -1) : e == o.fei ? this.player.getComponent("player").playdragon("fly", 1) : e == o.xiahua ? this.player.getComponent("player").playdragon("jump_down", 1) : e == o.lose || (e == o.dun ? this.player.getComponent("player").playdragon("jump_down", 1) : e == o.huaxing && this.player.getComponent("player").playdragon("jump_down", -1));
        }, t.prototype.initRoadPool = function () {
          this.roadPool = new u.default(this.rodePrefab, 80), this.OderPool = new u.default(this.OderPrefab, 5), this.gifpool = new u.default(this.gifPrefab, 150), this.libaopool = new u.default(this.libaoPrefab, 2), this.XlineSpritePool = new u.default(this.XlineSpritePre, 3), this.BackBgPool = new u.default(this.BackBgPrefab, 26);
          for (var e = 0; e < this.winroadPrefab.length; e++) this.winroadPool[e] = 0 == e || 1 == e ? new u.default(this.winroadPrefab[e], 20) : new u.default(this.winroadPrefab[e], 10);
          this.roadjumbPool = new u.default(this.roadjumbPrefab, 60), this.LiziPool = new u.default(this.LiziPrefab, 80), this.JumpbaoPool = new u.default(this.Jumpbao, 10), this.ChibanPool = new u.default(this.ChibangPre, 50), this.JumptionPool = new u.default(this.Jumption, 2);
        }, t.prototype.isroinfish = function () {
          this.isbool && this.roadPool && this.OderPool && this.roadF.length > 0 && this.bakeF.length > 0 && this.orderF.length > 0 && (this.isbool = !1);
        }, t.prototype.DeleteGradeWid = function () {
          for (var e, t = function t(_t2) {
              var i = n.winroadManager[_t2].x - n.winroadManager[_t2].width / 2,
                a = n.winroadManager[_t2].Itemid;
              if (i < n.mapCamera.x + n.windowSize.width / 2 && 9 != a && 7 != a && 6 != a) {
                var o = n.JumpbaoPool.get();
                o.parent = n.winroadManager[_t2].parent, o.x = n.winroadManager[_t2].x, o.y = n.winroadManager[_t2].y, o.getComponent(cc.Animation).play("jumpbaoClip");
                var s = cc.callFunc(function () {
                    this.JumpbaoPool.put(o);
                  }, n),
                  r = cc.sequence(cc.delayTime(.2), s);
                o.runAction(r), n.winroadPool[a].put(n.winroadManager[_t2]), n.winroadManager.splice(_t2, 1), _t2--;
              }
              e = _t2;
            }, n = this, i = 0; i < this.winroadManager.length; i++) t(i), i = e;
        }, t.prototype.cairRoad = function () {
          var e = this;
          this.winroadManager.forEach(function (t) {
            if (t.x + e.Duoyulong + e.windowSize.width / 2 + t.width / 2 < e.mapCamera.x) {
              var n = t.Itemid;
              t.stopAllActions(), e.winroadPool[n].put(t), r.G.Game.rmFromArray(t, e.winroadManager);
            }
          }), this.rocketManager.forEach(function (t) {
            if (t.x -= 11, t.x + e.Duoyulong + e.windowSize.width / 2 + t.width / 2 < e.mapCamera.x) {
              var n = t.Itemid;
              t.stopAllActions(), e.winroadPool[n].put(t), r.G.Game.rmFromArray(t, e.rocketManager);
            }
          }), this.gifManager.forEach(function (t) {
            t.x + e.Duoyulong + e.windowSize.width / 2 + t.width / 2 < e.mapCamera.x && (e.gifpool.put(t), r.G.Game.rmFromArray(t, e.gifManager));
          }), this.libaoManager.forEach(function (t) {
            t.x + e.Duoyulong + e.windowSize.width / 2 + t.width / 2 < e.mapCamera.x && (e.libaopool.put(t), r.G.Game.rmFromArray(t, e.libaoManager));
          }), this.roadjumpManager.forEach(function (t) {
            t.x + e.Duoyulong + e.windowSize.width / 2 + t.width / 2 < e.mapCamera.x && (e.roadjumbPool.put(t), r.G.Game.rmFromArray(t, e.roadjumpManager), e.iscrate++);
          }), this.hunroadManager.forEach(function (t) {
            t.x + e.Duoyulong + e.windowSize.width / 2 + t.width / 2 < e.mapCamera.x && (e.roadPool.put(t), r.G.Game.rmFromArray(t, e.hunroadManager));
          }), this.roadManager.forEach(function (t) {
            t.x + e.Duoyulong + e.windowSize.width / 2 + t.width / 2 < e.mapCamera.x && (e.roadPool.put(t), r.G.Game.rmFromArray(t, e.roadManager), e.iscrate++);
          }), this.iscrate > 0 && (this.iscrate = 0, this.createMapByData()), this.upBakeBgPos();
        }, t.prototype.createRoad = function () {
          2 == r.G.ValueCif.ClassicModel && (this.GameCout = 4);
          var e = null;
          r.G.readJson("data/BigHead", function (t) {
            null != (e = t[this.GameCout]) && (this.mapIndex++, e.Itemlist && (this.m_Itemlist = e.Itemlist), e.Windlist && (this.m_Windlist = e.Windlist), e.Baolist && (this.m_Baolist = e.Baolist), e.Enemlist && (this.m_EnemyList = e.Enemlist), e.BridgeList && (this.m_PowerBridgeList = e.BridgeList), this.createMapByData());
          }.bind(this));
        }, t.prototype.getGameCout = function (e) {
          var t = [1, 2, 3, 4, 3, 2, 3, 2, 3, 4, 3, 2, 3, 2, 3, 2];
          if (e > t.length - 1) {
            return 3;
          }
          return t[e];
        }, t.prototype.GointoSuper = function () {
          var e = this;
          2 == this.GameCout ? (cc.loader.loadRes("BackGround/BackGround_4", cc.SpriteFrame, function (t, n) {
            if (t) cc.log(t);else {
              e.m_back0.getComponent(cc.Sprite).spriteFrame = n;
              for (var i = 0; i < e.BackBgManager.length; i++) e.BackBgManager[i].active = !1;
              for (i = 0; i < e.BackBg2Manager.length; i++) e.BackBg2Manager[i].active = !1;
              for (i = 0; i < e.BackBg3Manager.length; i++) e.BackBg3Manager[i].active = !1;
            }
          }), cc.loader.loadRes("gameui/order/order_0", cc.SpriteFrame, function (t, n) {
            t ? cc.log(t) : (e.Backhoun.active = !0, e.Backhoun.getComponent(cc.Sprite).spriteFrame = n);
          })) : cc.loader.loadRes("BackGround/BackGround_5", cc.SpriteFrame, function (t, n) {
            if (t) cc.log(t);else {
              e.m_back0.getComponent(cc.Sprite).spriteFrame = n;
              for (var i = 0; i < e.BackBgManager.length; i++) e.BackBgManager[i].active = !1;
              for (i = 0; i < e.BackBg2Manager.length; i++) e.BackBg2Manager[i].active = !1;
              for (i = 0; i < e.BackBg3Manager.length; i++) e.BackBg3Manager[i].active = !1;
            }
          }), this.SuperModo.active = !0, this.SuperModo.getChildByName("Font").active = !0, this.SuperModo.opacity = 0;
          var t = cc.fadeIn(.5),
            n = cc.delayTime(1),
            i = cc.callFunc(function () {
              e.SuperModo.active = !1;
            }),
            a = cc.sequence(t, n, i);
          this.SuperModo.runAction(a), 0 == this.player.getComponent("player").m_Feiing && this.player.getComponent("player").playfei(2);
        }, t.prototype.ExitSuper = function () {
          var e = this;
          this.m_back0.getComponent(cc.Sprite).spriteFrame = this.BackBgSpriteF;
          for (var t = 0; t < this.BackBgManager.length; t++) this.BackBgManager[t].active = !0;
          for (t = 0; t < this.BackBg2Manager.length; t++) this.BackBg2Manager[t].active = !0;
          for (t = 0; t < this.BackBg3Manager.length; t++) this.BackBg3Manager[t].active = !0;
          this.Backhoun.active = !1, this.SuperModo.active = !0, this.SuperModo.getChildByName("Font").active = !1, this.SuperModo.opacity = 0;
          var n = cc.fadeIn(.5),
            i = cc.delayTime(1),
            a = cc.callFunc(function () {
              e.SuperModo.active = !1;
            }),
            o = cc.sequence(n, i, a);
          this.SuperModo.runAction(o), 0 == this.player.getComponent("player").m_Feiing && this.player.getComponent("player").playfei(2);
        }, t.prototype.createMapByData = function () {
          var e = this.mapCamera.x + 1900;
          e -= this.GameLong;
          for (var t = 0; t < this.m_Itemlist.length; t) {
            if (!((i = this.m_Itemlist[t]).x < e)) break;
            if (5 == i.id || 6 == i.id ? (c.default.instance.m_Feiing || this.isfudi) && this.createhouItem(i) : this.createItem(i), t == this.m_Itemlist.length - 1) if (this.readcout++, this.GameLong += i.x, 2 == r.G.ValueCif.ClassicModel) this.createRoad();else if (2 != this.GameCout && 4 != this.GameCout || (this.ExitSuper(), this.GetzhanNode.active = !1), this.GameCout = this.getGameCout(this.readcout), this.createRoad(), 2 == this.GameCout || 4 == this.GameCout) {
              this.GointoSuper();
              var n = Math.floor(this.mapCamera.x / 50);
              this.progmisun = n + 200;
            } else if (3 == this.GameCout) {
              n = Math.floor(this.mapCamera.x / 50);
              this.progmisun = n;
            }
            this.m_Itemlist.splice(t, 1);
          }
          for (t = 0; t < this.m_Baolist.length; t) {
            if (!((i = this.m_Baolist[t]).x < e)) break;
            this.createOder(i, r.G.Game.def_bake), this.m_Baolist.splice(t, 1);
          }
          for (t = 0; t < this.m_Windlist.length; t) {
            var i;
            if (!((i = this.m_Windlist[t]).x < e)) break;
            this.createOder(i, r.G.Game.def_order), this.m_Windlist.splice(t, 1);
          }
          var a,
            o = function o(t) {
              var n = s.m_EnemyList[t];
              if (n.x < e && (0 == n.id || 1 == n.id)) {
                var i = n.id,
                  o = s.winroadPool[i].get(),
                  r = n.x + s.GameLong,
                  c = n.y;
                o.getChildByName("image").getComponent(cc.Sprite).spriteFrame = s.winnumF[i], o.setPosition(cc.v2(r, c)), s.injoinlayer(o, n.LayNum), s.m_EnemyList.splice(t, 1), o.Itemid = i, s.winroadManager.push(o), t--;
              } else if (n.x < e && 2 == n.id) {
                i = n.id, o = s.winroadPool[i].get(), r = n.x + s.GameLong, c = n.y;
                o.getChildByName("image").getComponent(cc.Sprite).spriteFrame = s.winnumF[i], o.setPosition(cc.v2(r, c)), s.injoinlayer(o, n.LayNum), s.m_EnemyList.splice(t, 1), o.Itemid = i, s.winroadManager.push(o), o.getChildByName("image").stopAllActions();
                var u = cc.scaleTo(.8, 1, 1),
                  l = cc.scaleTo(.6, 1, 1.2),
                  d = cc.sequence(u, l),
                  h = cc.repeatForever(d);
                o.getChildByName("image").runAction(h), t--;
              } else if (n.x < e && (3 == n.id || 4 == n.id)) {
                i = n.id, o = s.winroadPool[i].get(), r = n.x + s.GameLong, c = n.y;
                o.setPosition(cc.v2(r, c)), s.injoinlayer(o, n.LayNum), s.m_EnemyList.splice(t, 1), o.Itemid = i, s.winroadManager.push(o), t--;
              } else if (n.x < e && 5 == n.id) {
                var p = n.id,
                  f = s.XlineSpritePool.get();
                f.y = n.y, f.x = 0, s.XlineSprite.addChild(f);
                var m = cc.blink(1.5, 3),
                  g = cc.callFunc(function () {
                    this.XlineSpritePool.put(f);
                    var e = this.winroadPool[p].get(),
                      t = this.mapCamera.x + this.windowSize.width / 2 + this.Duoyulong,
                      i = n.y;
                    e.setPosition(cc.v2(t, i)), this.injoinlayer(e, n.LayNum), e.Itemid = p, this.rocketManager.push(e);
                  }, s),
                  y = cc.sequence(m, g);
                f.runAction(y), s.m_EnemyList.splice(t, 1), t--;
              } else if (n.x < e && 8 == n.id) {
                (o = s.gifpool.get()).getChildByName("image").getComponent(cc.Sprite).spriteFrame = s.gifSprF[n.ft];
                r = n.x + s.GameLong, c = n.y;
                o.Itemid = n.ft, n.ft > 2 && n.ft < 8 ? o.setScale(2) : o.setScale(1), o.setPosition(cc.v2(r, c)), s.injoinlayer(o, n.LayNum), s.m_EnemyList.splice(t, 1), s.gifManager.push(o), t--;
              } else if (n.x < e && 6 == n.id) s.createJumpItem(n), s.m_EnemyList.splice(t, 1), t--;else if (n.x > e) return a = t, "break";
              a = t;
            },
            s = this;
          for (t = 0; t < this.m_EnemyList.length; t++) {
            var u = o(t);
            if (t = a, "break" === u) break;
          }
        }, t.prototype.setYezhuAcion = function (e) {
          var t = cc.v2(e.x - 300, e.y),
            n = cc.v2(e.x, e.y);
          e.stopAllActions(), e.scaleX = 1;
          var i = cc.moveTo(3, t),
            a = cc.moveTo(3, n),
            o = cc.callFunc(function () {
              e.scaleX = -1;
            }, this),
            s = cc.callFunc(function () {
              e.scaleX = 1;
            }, this),
            r = cc.sequence(i, o, a, s),
            c = cc.repeatForever(r);
          e.runAction(c);
        }, t.prototype.runsenxin = function (e) {
          e.stopAllActions();
          var t = e.x,
            n = e.y,
            i = cc.moveTo(.3, cc.v2(t, n + 400)).easing(cc.easeOut(1)),
            a = cc.moveTo(.1, cc.v2(t, n)).easing(cc.easeIn(1)),
            o = cc.sequence(i, cc.delayTime(.4), a, cc.delayTime(.5)),
            s = cc.repeatForever(o);
          e.runAction(s);
        }, t.prototype.runshengtun = function (e) {
          e.stopAllActions(), e.rotation = 60;
          var t = cc.rotateTo(1.8, -60).easing(cc.easeInOut(1.8)),
            n = cc.rotateTo(1.95, 60).easing(cc.easeInOut(1.8)),
            i = cc.sequence(t, n),
            a = cc.repeatForever(i);
          e.runAction(a);
        }, t.prototype.runpaitun = function (e) {
          e.stopAllActions(), e.rotation = -60;
          var t = cc.rotateTo(2, 60).easing(cc.easeInOut(3)),
            n = cc.rotateTo(2, -60).easing(cc.easeInOut(3)),
            i = cc.sequence(t, n),
            a = cc.repeatForever(i);
          e.runAction(a);
        }, t.prototype.runtouxin = function (e) {
          e.stopAllActions();
          var t = cc.scaleTo(.6, 0).easing(cc.easeOut(1)),
            n = cc.scaleTo(.2, 1).easing(cc.easeOut(1)),
            i = cc.sequence(t, cc.delayTime(.8), n, cc.delayTime(1)),
            a = cc.repeatForever(i);
          e.runAction(a);
        }, t.prototype.createItem = function (e) {
          var t,
            n = this.roadPool.get(),
            i = e.id;
          t = this.roadF[i], n.getComponent("road").setTexture(e.id, t, this.Scenecout), n.scaleX = 1, n.Itemid = i;
          var a = e.x + this.GameLong,
            o = e.y;
          if (this.LastRoad) {
            var s = cc.v2(0, 0);
            s.x = a - n.width / 2, s.y = o + n.height / 2 - 50;
            var r = cc.v2(0, 0);
            r.x = this.LastRoad.x + this.LastRoad.width / 2, r.y = this.LastRoad.y + this.LastRoad.height / 2 - 50, Math.abs(s.y - r.y) < 10 && (o = this.LastRoad.y);
          }
          if (this.LastRoad = n, n.setPosition(cc.v2(a, o)), this.injoinlayer(n, e.LayNum), this.roadManager.push(n), e.n && e.n > 1) for (var c = 0, u = 0; u < e.n - 1; u++) {
            var l = this.roadPool.get();
            l.getComponent("road").setTexture(e.id, t, this.Scenecout), l.scaleX = 1, 1 == i ? c += 80 : 2 == i ? c += 80 : 3 == i && (c += 131), l.setPosition(cc.v2(a + c, o)), this.injoinlayer(l, e.LayNum), this.roadManager.push(l);
          }
        }, t.prototype.createhouItem = function (e) {
          var t,
            n = this.roadPool.get(),
            i = e.id;
          t = this.roadF[i], n.getComponent("road").setTexture(e.id, t, this.Scenecout), n.scaleX = 1, n.Itemid = i;
          var a = e.x + this.GameLong,
            o = e.y;
          if (this.LastRoad) {
            var s = cc.v2(0, 0);
            s.x = a - n.width / 2, s.y = o + n.height / 2 - 50;
            var r = cc.v2(0, 0);
            r.x = this.LastRoad.x + this.LastRoad.width / 2, r.y = this.LastRoad.y + this.LastRoad.height / 2 - 50, Math.abs(s.y - r.y) < 10 && (o = this.LastRoad.y);
          }
          n.setPosition(cc.v2(a, o)), this.injoinlayer(n, e.LayNum), this.hunroadManager.push(n);
        }, t.prototype.createJumpItem = function (e) {
          var t = this.roadjumbPool.get(),
            n = e.x + this.GameLong,
            i = e.y;
          t.setPosition(cc.v2(n, i)), this.injoinlayer(t, e.LayNum), this.roadjumpManager.push(t);
        }, t.prototype.createOder = function (e, t) {
          var n = this.OderPool.get(),
            i = null,
            a = e.id;
          t == r.G.Game.def_bake && 0 == a && (this.zhuondian = e.x + this.GameLong), t == r.G.Game.def_bake && (i = this.bakeF[a]), t == r.G.Game.def_order && (i = this.orderF[e.id]), n.getComponent("road").setOderTexture(i);
          var o = e.x + this.GameLong,
            s = e.y;
          n.setPosition(cc.v2(o, s)), this.injoinlayer(n, e.LayNum), this.OderManager.push(n);
        }, t.prototype.loadRoadRes = function () {
          var e = this;
          this.Scenecout = r.G.randRange(1, 2);
          var t = function t(e, _t3) {
              var n = e.name.indexOf("_"),
                i = e.name.substring(n + 1, e.name.length),
                a = _t3.name.indexOf("_"),
                o = _t3.name.substring(a + 1, _t3.name.length);
              return Number(i) > Number(o) ? 1 : Number(i) == Number(o) ? 0 : -1;
            },
            n = 0,
            i = "gameui/road/num" + this.Scenecout;
          cc.loader.loadResDir(i, function (i, a) {
            if (null == i) {
              for (var o in a) a[o] instanceof cc.SpriteFrame && e.roadF.push(a[o]);
              e.roadF.sort(t), ++n > 3 && e.createRoad();
            }
          }), i = "gameui/road/num", cc.loader.loadResDir(i, function (i, a) {
            if (null == i) {
              for (var o in a) a[o] instanceof cc.SpriteFrame && e.roadF.push(a[o]);
              e.roadF.sort(t), ++n > 3 && e.createRoad();
            }
          }), i = "gameui/order", cc.loader.loadResDir(i, function (i, a) {
            if (null == i) {
              for (var o in a) a[o] instanceof cc.SpriteFrame && e.orderF.push(a[o]);
              e.orderF.sort(t), ++n > 3 && e.createRoad();
            }
          });
          var a = "gameui/winroad/num" + this.Scenecout;
          if (cc.loader.loadResDir(a, function (i, a) {
            if (null == i) {
              for (var o in a) a[o] instanceof cc.SpriteFrame && e.winnumF.push(a[o]);
              e.winnumF.sort(t), ++n > 3 && e.createRoad();
            }
          }), 2 == r.G.ValueCif.ClassicModel) cc.loader.loadRes("BackGround/BackGround_5", cc.SpriteFrame, function (t, n) {
            if (t) cc.log(t);else {
              e.BackBgSpriteF = n;
              for (var i = 0; i < 3; i++) {
                var a = e.BackBgPool.get();
                a.getComponent(cc.Sprite).spriteFrame = e.BackBgSpriteF, a.width = 1280, a.height = 720, a.x = 1280 * i, a.y = 0, a.parent = e.BakeLayou1, e.BackBgManager.push(a);
              }
            }
          });else {
            cc.loader.loadRes("BackGround/BackGround_" + this.Scenecout, cc.SpriteFrame, function (t, n) {
              t ? cc.log(t) : (e.BackBgSpriteF = n, e.m_back0 = e.BackBgPool.get(), e.m_back0.getComponent(cc.Sprite).spriteFrame = e.BackBgSpriteF, e.m_back0.width = 1560, e.m_back0.height = 720, e.m_back0.x = 0, e.m_back0.y = 0, e.m_back0.parent = e.BakeLayou);
            });
            var o = "BackGround2/num" + this.Scenecout;
            cc.loader.loadResDir(o, function (n, i) {
              if (null == n) {
                for (var a in i) i[a] instanceof cc.SpriteFrame && e.backGF.push(i[a]);
                e.backGF.sort(t), e.creatBake();
              }
            });
          }
        }, t.prototype.injoinlayer = function (e, t) {
          1 == t && (e.parent = this.PromLayout1), 2 == t && (e.parent = this.PromLayout2), 3 == t && (e.parent = this.PromLayout3), 4 == t && (e.parent = this.PromLayout4), 5 == t && (e.parent = this.PromLayout5), 6 == t && (e.parent = this.PromLayout6), 7 == t && (e.parent = this.PromLayout7), 8 == t && (e.parent = this.PromLayout8);
        }, t.prototype.createRandMap = function () {
          var e = this.roadPool.get(),
            t = e.getComponent("road").imageF.length,
            n = r.G.randRange(0, t - 1);
          e.getComponent("road").setTexture(n);
          var i = this.lastRoadPos.x + e.width / 2,
            a = this.lastRoadPos.y - e.height / 2;
          e.setPosition(cc.v2(i, a)), this.lastRoadPos.x = e.x + e.width / 2, this.lastRoadPos.y = e.y + e.height / 2, e.parent = this.PromLayout3, this.roadManager.push(e);
        }, t.prototype.initplayer = function () {
          this.player = cc.instantiate(this.playerprefab), this.player.getComponent("player").init(), this.PlayerLayout.addChild(this.player), this.mapCameraPos.x = this.creinlong, this.mapCamera.setPosition(this.mapCameraPos), this.LaymapCameraPos.x = this.creinlong, this.LaymapCamera.setPosition(this.LaymapCameraPos);
        }, t.prototype.MayGetZhangLayer = function () {
          return null == this.ZhangLaye ? (this.ZhangLaye = cc.instantiate(this.ZhangLayePrefab), this.AllaboutLayer.addChild(this.ZhangLaye, 1), this.ZhangLaye) : this.ZhangLaye;
        }, t.prototype.PassRewardLayer = function () {}, t.prototype.creatbaoBake = function () {}, t.prototype.creatBake = function () {
          if (1 == this.Scenecout) {
            for (var e = 0; e < 6; e++) {
              var t = this.BackBgPool.get(),
                n = r.G.randRange(0, 1);
              t.getComponent(cc.Sprite).spriteFrame = this.backGF[n], t.width = 522, t.height = 720, t.x = 326 * e - 617, t.y = 0, t.parent = this.BakeLayou1, this.BackBgManager.push(t);
            }
            for (e = 0; e < 5; e++) {
              (t = this.BackBgPool.get()).getComponent(cc.Sprite).spriteFrame = this.backGF[2], t.width = t.getComponent(cc.Sprite).spriteFrame.getRect().width, t.height = t.getComponent(cc.Sprite).spriteFrame.getRect().height, t.x = 450 * e - 780, t.y = 0, t.parent = this.PromLayout8, this.BackBg2Manager.push(t);
            }
            for (e = 0; e < 5; e++) {
              (t = this.BackBgPool.get()).getComponent(cc.Sprite).spriteFrame = this.backGF[3], t.width = t.getComponent(cc.Sprite).spriteFrame.getRect().width, t.height = t.getComponent(cc.Sprite).spriteFrame.getRect().height, t.x = t.width / 2 - 780 + t.width * e, t.y = -305, t.parent = this.PromLayout1, this.BackBg3Manager.push(t);
            }
          } else if (2 == this.Scenecout) {
            for (e = 0; e < 4; e++) {
              (t = this.BackBgPool.get()).getComponent(cc.Sprite).spriteFrame = this.backGF[0], t.width = 1534, t.height = 525, t.x = 1534 * e - 13, t.y = -100, t.parent = this.BakeLayou1, this.BackBgManager.push(t);
            }
            for (e = 0; e < 4; e++) {
              (t = this.BackBgPool.get()).getComponent(cc.Sprite).spriteFrame = this.backGF[1], t.width = 1024, t.height = 720, t.x = 1024 * e - 268, t.y = 0, t.parent = this.PromLayout8, this.BackBg2Manager.push(t);
            }
            for (e = 0; e < 4; e++) {
              (t = this.BackBgPool.get()).getComponent(cc.Sprite).spriteFrame = this.backGF[2], t.width = t.getComponent(cc.Sprite).spriteFrame.getRect().width, t.height = t.getComponent(cc.Sprite).spriteFrame.getRect().height, t.x = t.width / 2 - 780 + t.width * e, t.y = -325, t.parent = this.PromLayout1, this.BackBg3Manager.push(t);
            }
          }
        }, t.prototype.upBakeBgPos = function () {
          for (var e = 0; e < this.BackBgManager.length; e++) {
            if (this.BackBgManager[e].x + this.BackBgManager[e].width / 2 + this.windowSize.width / 2 + this.Duoyulong < this.LaymapCamera.x) {
              for (var t = 0, n = 0; n < this.BackBgManager.length; n++) this.BackBgManager[n].x > t && (t = this.BackBgManager[n].x);
              1 == this.Scenecout ? this.BackBgManager[e].x = t + 326 : this.BackBgManager[e].x = t + this.BackBgManager[e].width;
            }
          }
          for (e = 0; e < this.BackBg2Manager.length; e++) {
            if (this.BackBg2Manager[e].x + this.BackBg2Manager[e].width / 2 + this.windowSize.width / 2 + this.Duoyulong < this.mapCamera.x) {
              for (t = 0, n = 0; n < this.BackBg2Manager.length; n++) this.BackBg2Manager[n].x > t && (t = this.BackBg2Manager[n].x);
              1 == this.Scenecout ? this.BackBg2Manager[e].x = t + 450 : this.BackBg2Manager[e].x = t + this.BackBg2Manager[e].width;
            }
          }
          for (e = 0; e < this.BackBg3Manager.length; e++) {
            if (this.BackBg3Manager[e].x + this.BackBg3Manager[e].width / 2 + this.windowSize.width / 2 + this.Duoyulong < this.mapCamera.x) {
              for (t = 0, n = 0; n < this.BackBg3Manager.length; n++) this.BackBg3Manager[n].x > t && (t = this.BackBg3Manager[n].x);
              this.BackBg3Manager[e].x = t + this.BackBg3Manager[e].width;
            }
          }
        }, t.prototype.moveMap = function (e) {
          c.default.instance.node.x > this.mapCamera.x - 50 && (e.x += 3), this.mapCamera.x += e.x, this.LaymapCamera.x += e.x / 8;
          var t = Math.floor(this.mapCamera.x / 50);
          if (this.Longsun, this.LongSroce.string = t.toString(), t - this.Longsun > 2) {
            var n = 4 * r.G.ValueCif.soceadd,
              i = parseInt(this.ScoreLabel.string);
            i += n, this.ScoreLabel.string = i.toString(), this.Longsun = t;
          }
          var a = t / 1e3;
          1 == this.GameCout ? a = t / 1280 : 2 == this.GameCout ? a = (this.progmisun - t) / 200 : 3 == this.GameCout && (a = (t - this.progmisun) / 400), a > 1 && (a = 1), this.LongProgress.progress = a, cc.moveBy(.35, e.x, 0).easing(cc.easeOut(1)), this.cairRoad(), this.ChibanTion();
        }, t.prototype.OncePlayTisi = function (e) {}, t.prototype.BtndouRun = function (e) {
          this.jumpBtnNode.stopAllActions(), this.stopBtnNode.stopAllActions();
          var t = cc.scaleTo(.8, 1.1),
            n = cc.scaleTo(1, 1),
            i = cc.sequence(t, n),
            a = cc.repeatForever(i);
          e.runAction(a);
        }, t.prototype.movestopMap = function (e) {
          var t = e.x - this.mapCamera.x,
            n = cc.moveBy(.35, t, 0);
          n.easing(cc.easeInOut(1)), this.mapCamera.runAction(n);
        }, t.prototype.update_map = function () {
          if (0 == this.MechaState) {
            if (c.default.instance.playerbink && c.default.instance.node.y < -this.windowSize.height / 2 && 0 == this.DiCistar) {
              var e = this.LoseRaod(c.default.instance.node.x);
              c.default.instance.Resontheroad(e, !1);
            }
            if (c.default.instance.node.y - c.default.instance.node.height / 2 < this.mapCamera.y - this.windowSize.height / 2 + 100 && (this.mapCamera.y = c.default.instance.node.y + this.windowSize.height / 2 - c.default.instance.node.height / 2 - 100, this.mapCamera.y < 0)) return void (this.mapCamera.y = 0);
          }
          if (!this.ca_stop) {
            var t = this.ca_target_y - this.mapCamera.y,
              n = t / Math.abs(t);
            return this.mapCamera.y += n * this.ca_speed_y, Math.abs(t) <= this.ca_speed_y ? (this.mapCamera.y = this.ca_target_y, void (this.ca_stop = !0)) : this.mapCamera.y < 0 ? (this.ca_stop = !0, void (this.mapCamera.y = 0)) : void 0;
          }
        }, t.prototype.start = function () {}, t.prototype.upgiftion = function () {
          this.gifManager.forEach(function (e) {
            var t = c.default.instance.node.x,
              n = c.default.instance.node.y + 50;
            if (e.x < t + 400 && e.x > t - 400) {
              var i = e.x - t,
                a = i / Math.abs(i);
              0 != i && (e.x -= 23 * a);
              var o = e.y - n,
                s = o / Math.abs(o);
              0 != o && (e.y -= 1 * s + .1 * o);
            }
          });
        }, t.prototype.showtisizi = function (e) {
          var t = cc.find("Canvas/BndLayer/TisiDake");
          t.getChildByName("tisistr").getComponent(cc.Label).string = e, t.opacity = 255;
          var n = cc.fadeOut(2);
          t.runAction(n);
        }, t.prototype.showzhaunglayer = function (e) {
          if (1 == e) this.MayGetZhangLayer().getComponent("MayGetZhang").init(1);else if (2 == e) {
            this.MayGetZhangLayer().getComponent("MayGetZhang").init(2);
          }
        }, t.prototype.Isshowpower = function (e) {
          this.PowerManager.forEach(function (t) {
            t.active = e;
          });
        }, t.prototype.Setpokeyer = function () {}, t.prototype.update = function (e) {
          this.daojuBg.active && (this.d_time += e, this.d_time > .25 && (this.d_time = 0, this.d_gress -= .05, this.d_gress > 0 ? this.daojuBg.getChildByName("progressBarBg").getComponent(cc.ProgressBar).progress = this.d_gress : this.daojuBg.active = !1)), 0 != r.G.Game.m_cbPlayStatus && (this.pasgame || (c.default.instance.xitieing && this.upgiftion(), 0 != this.gamestar && (h.default.instance.isGameping = 1, this.timer_ += e, this.timer_ > 10 && (this.timer_ = 0, this.ordervoer()))));
        }, t.prototype.creatrSquare = function () {}, t.prototype.creatorLikeItem = function (e, t) {
          if (void 0 === t && (t = !1), h.default.instance.m_likeArr_ && e && h.default.instance.m_likeArr_.length > 1) {
            if (0 == this.m_LikeItemList.length && (0 == this.m_LikeItemList.length || this.m_LikeItemList.length < 20)) for (var n = this.m_LikeItemList.length; n < 20; n++) {
              var i = cc.instantiate(this.LikeItemPre);
              i.active = !1, this.AllaboutLayer.addChild(i, 10), this.m_LikeItemList.push(i);
            }
            if (0 == this.ScrollNode.length) for (n = 0; n < 2; n++) {
              var a = cc.instantiate(this.Scropre);
              a.x = 0 == n ? m[n].x - this.bindposx : m[n].x + this.bindposx, this.AllaboutLayer.addChild(a, 10), this.ScrollNode.push(a);
            }
            this.m_LikeItemList.forEach(function (e) {
              e.stopAllActions(), e.active = !1;
            });
            var o = r.G.randRange(0, h.default.instance.m_likeArr_.length - 1),
              s = function s(e) {
                o > h.default.instance.m_likeArr_.length - 1 && (o = 0), o < 0 && (o = h.default.instance.m_likeArr_.length - 1);
                var t = c.m_LikeItemList[e];
                t.getComponent("nav_item").init(h.default.instance.m_likeArr_[o], !0, !1), t.x = 0, t.setScale(.9), t.parent = e > 9 ? c.ScrollNode[0].getChildByName("view").getChildByName("content") : c.ScrollNode[1].getChildByName("view").getChildByName("content");
                var n = e % 4 * .1,
                  i = cc.delayTime(n);
                t.active = !0, t.opacity = 0;
                var a = cc.sequence(i, cc.callFunc(function () {
                  t.opacity = 255, r.G.rotateScreen(t);
                }));
                t.runAction(a), e >= 9 ? o-- : o++;
              },
              c = this;
            for (n = 0; n < 20; n++) s(n);
            for (var u = 0; u < this.ScrollNode.length; u++) this.ScrollNode[u].active = !0, this.ScrollNode[u].getComponent("ScrellviewLike").init();
          } else {
            this.m_LikeItemList.forEach(function (e) {
              e.stopAllActions(), e.active = !1;
            });
            for (n = 0; n < this.ScrollNode.length; n++) this.ScrollNode[n].active = !1;
          }
        }, t.instance = null, a([v(cc.Node)], t.prototype, "LaymapCamera", void 0), a([v(cc.Node)], t.prototype, "mapCamera", void 0), a([v(cc.Node)], t.prototype, "uiCamera", void 0), a([v(cc.Prefab)], t.prototype, "playerprefab", void 0), a([v(cc.Prefab)], t.prototype, "rodePrefab", void 0), a([v(cc.Prefab)], t.prototype, "OderPrefab", void 0), a([v(cc.Prefab)], t.prototype, "gifPrefab", void 0), a([v(cc.Prefab)], t.prototype, "libaoPrefab", void 0), a([v(cc.SpriteFrame)], t.prototype, "AllduguSpriteF", void 0), a([v(cc.Node)], t.prototype, "BakeLayou", void 0), a([v(cc.Node)], t.prototype, "BakeLayou1", void 0), a([v(cc.Prefab)], t.prototype, "BackBgPrefab", void 0), a([v(cc.Prefab)], t.prototype, "winroadPrefab", void 0), a([v(cc.Prefab)], t.prototype, "cranePrefab", void 0), a([v(cc.SpriteFrame)], t.prototype, "gifSprF", void 0), a([v(cc.Prefab)], t.prototype, "roadjumbPrefab", void 0), a([v(cc.Prefab)], t.prototype, "LiziPrefab", void 0), a([v(cc.Prefab)], t.prototype, "Jumpbao", void 0), a([v(cc.Prefab)], t.prototype, "Jumption", void 0), a([v(cc.ProgressBar)], t.prototype, "LongProgress", void 0), a([v(cc.Node)], t.prototype, "GetzhanNode", void 0), a([v(cc.Node)], t.prototype, "SuperModo", void 0), a([v(cc.Node)], t.prototype, "Backhoun", void 0), a([v(cc.Prefab)], t.prototype, "ChibangPre", void 0), a([v(cc.Label)], t.prototype, "flysun", void 0), a([v(cc.Label)], t.prototype, "husun", void 0), a([v(cc.Label)], t.prototype, "chisun", void 0), a([v(cc.Label)], t.prototype, "fusun", void 0), a([v(cc.Node)], t.prototype, "PromLayout3", void 0), a([v(cc.Node)], t.prototype, "PromLayout4", void 0), a([v(cc.Node)], t.prototype, "PromLayout5", void 0), a([v(cc.Node)], t.prototype, "PromLayout6", void 0), a([v(cc.Node)], t.prototype, "PromLayout7", void 0), a([v(cc.Node)], t.prototype, "PromLayout8", void 0), a([v(cc.Node)], t.prototype, "PromLayout2", void 0), a([v(cc.Node)], t.prototype, "PromLayout1", void 0), a([v(cc.Node)], t.prototype, "PlayerLayout", void 0), a([v(cc.Node)], t.prototype, "OnDownBtn", void 0), a([v(cc.Node)], t.prototype, "jumpbutton", void 0), a([v(cc.Node)], t.prototype, "LoadjumpButton", void 0), a([v(cc.Label)], t.prototype, "ScoreLabel", void 0), a([v(cc.Label)], t.prototype, "LongSroce", void 0), a([v(cc.Node)], t.prototype, "PokeNode", void 0), a([v(cc.Node)], t.prototype, "XlineSprite", void 0), a([v(cc.Prefab)], t.prototype, "XlineSpritePre", void 0), a([v(cc.Prefab)], t.prototype, "LikeItemPre", void 0), a([v(cc.Prefab)], t.prototype, "Scropre", void 0), a([v(cc.Node)], t.prototype, "AllaboutLayer", void 0), a([v(cc.Prefab)], t.prototype, "ZhangLayePrefab", void 0), a([v(cc.Node)], t.prototype, "daojuBg", void 0), a([v(cc.Node)], t.prototype, "Timeout", void 0), a([v(cc.Node)], t.prototype, "JiachuNode", void 0), t = n = a([y], t);
      }(cc.Component);
    n.default = _, cc._RF.pop();
  }, {
    "./Game": "Game",
    "./UI/PoolMgr": "PoolMgr",
    "./UI/player": "player",
    "./util/Storage": "Storage",
    "./util/audio_mgr": "audio_mgr",
    "./util/global_def": "global_def",
    "./util/statistic_tool": "statistic_tool",
    "./util/wx_util": "wx_util"
  }],
  global_def: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "cdef6H9LbZEe7LVSvFzVyrV", "global_def"), Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.G = void 0;
    var i = function () {
      function e() {}
      return Object.defineProperty(e, "isMingame", {
        get: function get() {
          return "undefined" != typeof wx;
        },
        enumerable: !1,
        configurable: !0
      }), e.isEmptyObj = function (e) {
        if (e) for (var t in e) return !1;
        return !0;
      }, e.isExistObj = function (e) {
        return !this.isEmptyObj(e);
      }, e.isEqualF = function (e, t) {
        var n = !1;
        return Math.abs(e - t) <= 1e-6 && (n = !0), n;
      }, e.randRange = function (e, t) {
        return Math.round(Math.random() * (t - e)) + e;
      }, e.dispatchCustomEvent = function (t, n, i) {
        var a = new cc.Event.EventCustom(n, !0);
        e.isEmptyObj(i) || a.setUserData(i), t.dispatchEvent(a);
      }, e.readJson = function (e, t) {
        cc.loader.loadRes(e, cc.JsonAsset, function (e, n) {
          e ? cc.log(e) : (t && t(n.json), cc.loader.release(n));
        });
      }, e.readAudio = function (e, t, n, i) {
        void 0 === i && (i = !1), cc.loader.loadRes(e, cc.AudioClip, function (e, i) {
          e ? cc.log(e) : t && t(i, n);
        });
      }, e.shakeScreen = function (e) {
        if (cc.isValid(e)) {
          var t = e;
          e.stopAllActions(), t.runAction(cc.repeatForever(cc.sequence(cc.moveBy(.02, cc.v2(10, 0)), cc.moveBy(.04, cc.v2(-20)), cc.moveBy(.02, cc.v2(10)), cc.moveBy(.02, cc.v2(0, 10)), cc.moveBy(.04, cc.v2(0, -20)), cc.moveBy(.02, cc.v2(0, 10)), cc.moveBy(.02, cc.v2(5, 0)), cc.moveBy(.04, cc.v2(-10, 0)), cc.moveBy(.02, cc.v2(5, 0)), cc.moveBy(.02, cc.v2(0, 5)), cc.moveBy(.04, cc.v2(0, -10)), cc.moveBy(.02, cc.v2(0, 5)), cc.delayTime(2))));
        }
      }, e.shakefaxi = function (e) {
        e.stopAllActions();
        var t = cc.scaleTo(.3, 1.1),
          n = cc.scaleTo(.3, 1),
          i = cc.sequence(cc.repeat(cc.sequence(t, n), 2), cc.delayTime(.5)),
          a = cc.repeatForever(i);
        e.runAction(a);
      }, e.rotateScreen = function (e) {
        e.stopAllActions();
        var t = cc.rotateTo(.1, 15),
          n = cc.rotateTo(.2, -15),
          i = cc.rotateTo(.1, 0),
          a = cc.delayTime(2),
          o = cc.sequence(t, n, i, a),
          s = cc.repeatForever(o);
        e.runAction(s);
      }, e.readImgAsSpFrm = function (e, t, n, i) {
        cc.loader.loadRes(e, cc.SpriteFrame, function (e, a) {
          e ? cc.log(e) : (t && (t.getComponent(cc.Sprite).spriteFrame = a, t.getComponent(cc.Sprite).sizeMode = n || cc.Sprite.SizeMode.TRIMMED), i && i(a));
        });
      }, e.console = function (e, t) {
        void 0 === t && (t = 1);
        for (var n = [], i = 2; i < arguments.length; i++) n[i - 2] = arguments[i];
      }, e.ValueCif = {
        gifadd: 0,
        soceadd: 0,
        feiadd: 0,
        chiadd: 0,
        digadd: 0,
        ClassicModel: 0
      }, e.PlayerAddinof = [{
        gifadd: 5,
        soceadd: 2,
        feiadd: 3,
        chiadd: 5,
        digadd: 6
      }, {
        gifadd: 10,
        soceadd: 8,
        feiadd: 5,
        chiadd: 5,
        digadd: 6
      }, {
        gifadd: 15,
        soceadd: 20,
        feiadd: 5,
        chiadd: 5,
        digadd: 6
      }], e.MountAddinof = [{
        gifadd: 1,
        soceadd: 1,
        feiadd: .1,
        chiadd: .1,
        digadd: .1
      }], e.PokeAddinof = [{
        gifadd: 10,
        soceadd: 8,
        feiadd: 2,
        chiadd: 0,
        digadd: 0
      }, {
        gifadd: 20,
        soceadd: 0,
        feiadd: 0,
        chiadd: 0,
        digadd: 2
      }], e.Game = {
        m_cbPlayStatus: !1,
        roadTag: 100,
        roadjumpTag: 210,
        playerTag: 300,
        donTag: 200,
        EnemyTag: 208,
        huangTag: 206,
        DinTag: 201,
        gifTag: 202,
        rokeTag: 211,
        feigifTag: 203,
        ciTag: 204,
        teicitag: 205,
        jiachudia: 207,
        dounTag: 2055,
        qizhiTag: 115,
        shengziTag: 116,
        libaoTag: 117,
        xiteiTag: 119,
        hudunTag: 120,
        feiplaTag: 121,
        yezhuTag: 122,
        roadKind: 0,
        playerSpeedX: 300,
        playerSpeedY: 0,
        GamePlayer: 0,
        JijiaStar: !1,
        CreunCout: 1,
        GameNumber: 0,
        PlayeIsTest: !1,
        LodResNumber: 0,
        ManResNumber: 1,
        isCanScene: !0,
        Pokelentime: 50,
        Pokecantime: 5,
        Mechalentime: 50,
        Mechacantime: 15,
        Jinelentime: 50,
        Jinecantime: 3,
        dir: {
          up: 0,
          down: 1,
          right: 2,
          left: 3
        },
        def_road: "road",
        def_order: "order",
        def_winroad: "winroad",
        def_bake: "bake",
        rmFromArray: function rmFromArray(e, t) {
          for (var n = 0; t.length; ++n) if (t[n] == e) {
            t.splice(n, 1);
            break;
          }
        },
        getDir: function getDir(t) {
          var n = t.getWorldManifold().normal;
          return n.y > 0 ? e.Game.dir.up : n.y < 0 ? e.Game.dir.down : n.x < 0 ? e.Game.dir.right : n.x > 0 ? e.Game.dir.left : void 0;
        },
        getDir2: function getDir2(t) {
          var n = t.getWorldManifold().normal;
          return n.y > 0 ? e.Game.dir.up : n.x > 0 ? e.Game.dir.left : n.y < 0 ? e.Game.dir.down : n.x < 0 ? e.Game.dir.right : void 0;
        }
      }, e;
    }();
    n.G = i, cc._RF.pop();
  }, {}],
  hd_map: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "c02b1oyS6JALrqGy/PLATtD", "hd_map"), Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var i = function () {
      function e() {
        this.keys_ = null, this.values_ = null, this.keys_ = new Array(), this.values_ = new Object();
      }
      return e.prototype.toString = function () {
        for (var e = "{ ", t = 0, n = this.keys_.length; t < n; ++t, e += ", ") {
          var i = this.keys_[t];
          e += i + " = " + this.values_[i];
        }
        return e = e.substring(0, e.length - 1), e += " }";
      }, e.prototype.size = function () {
        return this.keys_.length;
      }, e.prototype.put = function (e, t) {
        var n = e.toString();
        null == this.values_[n] ? (this.values_[n] = t, this.keys_.push(n)) : this.values_[n] = t;
      }, e.prototype.get = function (e) {
        var t = e.toString();
        return this.values_[t];
      }, e.prototype.remove = function (e) {
        var t = e.toString(),
          n = this.indexOf(t);
        -1 != n && this.keys_.splice(n, 1), this.values_[t] = null;
      }, e.prototype.clear = function () {
        for (var e = 0, t = this.keys_.length; e < t; ++e) this.values_[this.keys_[e]] = null;
        this.keys_ = [];
      }, e.prototype.containsKey = function (e) {
        var t = e.toString();
        return null != this.values_[t];
      }, e.prototype.isEmpty = function () {
        return 0 === this.keys_.length;
      }, e.prototype.each = function (e) {
        if (e) for (var t = 0; t < this.keys_.length; ++t) {
          var n = this.keys_[t];
          e(t, n, this.values_[n]);
        }
      }, e.prototype.indexOf = function (e) {
        var t = -1,
          n = this.size();
        if (n > 0) for (var i = e.toString(), a = 0, o = n; a < o; ++a) if (this.keys_[a] == i) {
          t = a;
          break;
        }
        return t;
      }, e.prototype.values = function () {
        for (var e = new Array(), t = 0; t < this.keys_.length; ++t) e.push(this.values_[this.keys_[t]]);
        return e;
      }, e;
    }();
    n.default = i, cc._RF.pop();
  }, {}],
  http_req: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "fc973sFPBpJD6286u+HIaSL", "http_req"), Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.SendData = void 0;
    var i = e("../../Game"),
      a = "https://login.joyfulh.com/comLogin",
      o = "http://119.23.108.126:8900/comLogin",
      s = "https://statistic.joyfulh.com/statistic",
      r = "http://120.55.46.25:8900/statistic",
      c = "/user/getShareSwitch",
      u = "/user/getTitles",
      l = "/data/getTimeMillis",
      d = "/user/getTimeSwitch",
      h = "/userPlayRecord/batchUpdRecord",
      p = "/userPlayRecord/getUserPlayRecord",
      f = "/user/getUid",
      m = "/data/updStatistic",
      g = "/data/batchUpdStat",
      y = "https://login.joyfulh.com/order/orderValid",
      v = "/rank/getPayRank",
      _ = "/rank/getRankRecord",
      b = "/rank/updRankRecord",
      S = "/IPScreen/getScreen",
      B = function () {
        return function () {
          this.url = "", this.data = "";
        };
      }();
    n.SendData = B;
    var C = function () {
      function e() {}
      return e.common = function (e, t, n, i) {
        if (null != t) {
          var a = new B();
          if (a.url = e, "object" == _typeof2(t)) {
            for (var o in t) if (t.hasOwnProperty(o)) {
              var s = t[o];
              if (null == s) continue;
              if ("" != a.data && (a.data += "&"), "object" == _typeof2(s)) {
                var r = JSON.stringify(s);
                a.data += o + "=" + escape(r);
              } else "string" == typeof s || "number" == typeof s || "boolean" == typeof s ? a.data += o + "=" + s.toString() : (a.data += o + "=" + s.toString(), cc.error("[HttpRequest] please check your data type,only support object,string,number or boolean"));
            }
          } else a.data = t;
          this._send(a, n, i), a = null;
        } else cc.error("[HttpRequest] failed");
      }, e.getTimestamp = function (e, t) {
        var n = a + l;
        1 == i.default.instance.testServer && (n = o + l), this.common(n, "", e, t);
      }, e.getFuncSwitch = function (e, t, n) {
        var s = a + c;
        1 == i.default.instance.testServer && (s = o + c);
        var r = {
          proName: i.default.instance.m_kProjName,
          version: e
        };
        this.common(s, r, t, n);
      }, e.getShareTitle = function (e, t) {
        var n = a + u;
        1 == i.default.instance.testServer && (n = o + u);
        var s = {
          proName: i.default.instance.m_kProjName
        };
        this.common(n, s, e, t);
      }, e.checkIP = function (e, t) {
        var n,
          o = a + S;
        n = {
          proName: i.default.instance.m_kProjName
        }, this.common(o, n, e, t);
      }, e.getTimeSwtich = function (e, t, n) {
        var s = a + d;
        1 == i.default.instance.testServer && (s = o + d);
        var r = {
          proName: i.default.instance.m_kProjName,
          keys: e
        };
        this.common(s, r, t, n);
      }, e.getUserId = function (e, t, n, a) {
        var o = s + f;
        1 == i.default.instance.testServer && (o = r + f);
        var c = {
          proName: i.default.instance.m_kProjName,
          openId: e,
          unionId: t
        };
        this.common(o, c, n, a);
      }, e.batchUpload = function (e, t, n, s, r) {
        void 0 === r && (r = !1);
        var c = i.default.instance.m_openId;
        if (null == c || "" == c) return n && n(2), void console.warn("fetchUserData - no valid user id");
        var u = a + h;
        1 == i.default.instance.testServer && (u = o + h), r = r || !1;
        var l = {
          proName: i.default.instance.m_kProjName,
          wxId: c,
          data: e
        };
        this.common(u, l, function (e) {
          0 == e.status ? t && t(e) : n(e.status);
        }, s);
      }, e.fetchUserData = function (e, t, n, s) {
        void 0 === s && (s = !1);
        var r = i.default.instance.m_openId;
        if (null == r || "" == r) return t && t(2), void console.warn("fetchUserData - no valid user id");
        var c = a + p;
        1 == i.default.instance.testServer && (c = o + p);
        var u = {
          proName: i.default.instance.m_kProjName,
          wxId: r
        };
        this.common(c, u, function (n) {
          0 == n.status ? e && e(n) : t(n.status);
        }, n);
      }, e.uppaidata = function (e, t, n, o) {
        var s = a + v,
          r = {
            proName: i.default.instance.m_kProjName,
            page: e,
            limit: 20
          };
        this.common(s, r, function (e) {
          0 == e.status ? t && t(e) : n(e.status);
        }, o);
      }, e.upplaypaidata = function (e, t, n, o) {
        var s = a + _,
          r = {
            proName: i.default.instance.m_kProjName,
            type: "PlayerBoard",
            page: e,
            limit: 20
          };
        this.common(s, r, function (e) {
          0 == e.status ? t && t(e) : n(e.status);
        }, o);
      }, e.upReportScore = function (e, t, n, o) {
        var s = a + b,
          r = {
            proName: i.default.instance.m_kProjName,
            type: "PlayerBoard",
            meter: e,
            openId: i.default.instance.m_openId
          };
        this.common(s, r, null, o);
      }, e.updateStatistic = function (e, t, n, a, o, c) {
        var u = s + m;
        1 == i.default.instance.testServer && (u = r + m);
        var l = {
          proName: i.default.instance.m_kProjName,
          uid: e,
          key: t,
          value: n,
          choose: a || 0
        };
        this.common(u, l, o, c);
      }, e.updatePollrun = function (e, t, n, i) {
        var a = y,
          o = {
            coin: e,
            param: t
          };
        this.common(a, o, n, i);
      }, e.batchUpdateStat = function (e, t, n) {
        var a = s + g;
        1 == i.default.instance.testServer && (a = r + g);
        var o = {
          proName: i.default.instance.m_kProjName,
          uid: i.default.instance.gameId,
          data: e
        };
        this.common(a, o, t, n);
      }, e._send = function (e, t, n) {
        var i = new XMLHttpRequest();
        i.onreadystatechange = function () {
          4 == i.readyState && i.status >= 200 && i.status < 400 ? (cc.log("[HttpRequest] req succ", i.responseText), t && t(JSON.parse(i.responseText))) : (i.status < 200 || i.status >= 400) && cc.log("[HttpRequest] conn", i.readyState, i.status);
        }, i.onerror = function () {
          cc.log("[HttpRequest] error", i.status), n && n();
        };
        var a = e.url + "?" + e.data;
        i.open("GET", a, !0), i.send();
      }, e;
    }();
    n.default = C, cc._RF.pop();
  }, {
    "../../Game": "Game"
  }],
  loadScene: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "f9087/IcnJLLrD8TA9qUQki", "loadScene");
    var i = this && this.__extends || function () {
        var _e29 = function e(t, n) {
          return (_e29 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e29(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = cc._decorator,
      s = o.ccclass,
      r = o.property,
      c = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.Progre = null, t.mProgre = 0, t.isbool = !0, t.time_ = 0, t;
        }
        return i(t, e), t.prototype.onLoad = function () {
          cc.assetManager.loadBundle("scene", function (e) {
            cc.director.loadScene("game_main");
          });
        }, t.prototype.start = function () {}, t.prototype.update = function (e) {
          this.mProgre += e, this.mProgre > 1 && (this.mProgre = 1), this.Progre.progress = this.mProgre;
        }, a([r(cc.ProgressBar)], t.prototype, "Progre", void 0), t = a([s], t);
      }(cc.Component);
    n.default = c, cc._RF.pop();
  }, {}],
  nav_item: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "9b5090KWb1DxoDd4zRPrKSj", "nav_item");
    var i = this && this.__extends || function () {
        var _e30 = function e(t, n) {
          return (_e30 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e30(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../Game"),
      s = e("./Menu"),
      r = e("../gamescene"),
      c = e("../util/statistic_tool"),
      u = e("../util/Storage"),
      l = cc._decorator,
      d = l.ccclass,
      h = l.property,
      p = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.icon_ = null, t.name_ = null, t.dianspre = null, t.path_ = "", t.appId_ = "", t.extraData_ = null, t.showSquared = !0, t.stopgame = !1, t.namestr = "", t;
        }
        return i(t, e), t.prototype.init = function (e, t, n, i) {
          var a = this;
          if (void 0 === t && (t = !0), void 0 === n && (n = !1), void 0 === i && (i = 0), this.showSquared = t, this.stopgame = n, cc.loader.load(e.logoUrl, function (e, t) {
            e ? cc.log(e) : (a.icon_.getComponent(cc.Sprite).spriteFrame = new cc.SpriteFrame(t), a.icon_.getComponent(cc.Sprite).sizeMode = cc.Sprite.SizeMode.CUSTOM);
          }), this.appId_ = e.appid, this.path_ = e.path, this.namestr = e.name, t) {
            this.dianspre.active = !0, this.dianspre.stopAllActions();
            var o = cc.blink(1.5, 3),
              s = cc.repeatForever(o);
            this.dianspre.runAction(s);
          } else this.name_.string = e.name;
        }, t.prototype.onClick = function () {
          var e = this;
          this.stopgame && (r.default.instance.pasgame = !1), this.dianspre.active = !1;
          var t = null;
          this.showSquared && (t = function () {
            1 == o.default.instance.gameplayscene ? s.default.instance.creatrSquare() : r.default.instance.creatrSquare();
          }.bind(this)), wx.navigateToMiniProgram({
            appId: this.appId_,
            path: this.path_,
            success: function success() {
              c.default.aldSendEventWt(e.namestr + "_\u8DF3\u8F6C\u6210\u529F"), o.default.instance.m_Kteskdata[2].fnisun++, u.default.writeJSON(u.SaveDef.Kteskdata, o.default.instance.m_Kteskdata), o.default.instance.getAddPlish(1);
            },
            fail: function fail() {
              t && t();
            }
          });
        }, t.prototype.start = function () {}, a([h(cc.Node)], t.prototype, "icon_", void 0), a([h(cc.Label)], t.prototype, "name_", void 0), a([h(cc.Node)], t.prototype, "dianspre", void 0), t = a([d], t);
      }(cc.Component);
    n.default = p, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../gamescene": "gamescene",
    "../util/Storage": "Storage",
    "../util/statistic_tool": "statistic_tool",
    "./Menu": "Menu"
  }],
  player: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "9d828q/iVNLPIc8+8jFm4f0", "player");
    var i = this && this.__extends || function () {
        var _e31 = function e(t, n) {
          return (_e31 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e31(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../util/global_def"),
      s = e("../gamescene"),
      r = e("../util/audio_mgr"),
      c = e("../util/Storage"),
      u = e("../Game"),
      l = cc._decorator,
      d = l.ccclass,
      h = l.property,
      p = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.skidsSprite = [], t.rigidBody = null, t.id = 0, t.ArmatName = "Armature", t.Dragon = null, t.lastPos = cc.v2(-300, -130), t.speedpos = cc.v2(0, 0), t.speed = cc.v2(0, 0), t.PandDowSionX = 0, t.PandDowSionY = 1, t.gravity = -3500, t.jumpSpeed = 1150, t.m_setx = 6, t.IsIsJumping = !1, t.plnersp = cc.v2(8, 0), t.maxSpeed = cc.v2(0, 2e3), t.IsTarhuning = !1, t.isjiachuing = 0, t.tanhuangX = 3, t.feiX = 10, t.jiachuX = 18, t.D_gravity = -800, t.D_jumpSpeed = 500, t.D_maxSpeed = cc.v2(0, 900), t.roaduuid = "", t.lastroaduuid = "", t.NextRoad = null, t.LastRoad = null, t.RunjumpCount = 2, t.maxjump = 2, t.Cranlong = 0, t.playerbink = !1, t.m_Feiing = !1, t.inputbake = null, t.xitie = null, t.xitieing = !1, t.hudun = null, t.biansen = null, t.jansun = null, t.playerDrepla = null, t.shengziing = !1, t.shengNode = null, t.shengcan = !0, t.m_JiJia = null, t.SenDig = !1, t.boxwhit = 50, t.isreson = !1, t.ResPos = null, t.iscan = !1, t.GouGuang = !1, t.canmovtop = !1, t.Wardoff = !1, t.m_dt = .016, t;
        }
        var n;
        return i(t, e), n = t, t.prototype.init = function () {
          n.instance = this, this.playerDrepla = this.node.getChildByName("player"), this.Dragon = this.playerDrepla.getComponent(dragonBones.ArmatureDisplay), this.node.x = this.lastPos.x, this.node.y = this.lastPos.y, this.rigidBody = this.node.getComponent(cc.RigidBody), this.rigidBody.linearDamping = 20, this.rigidBody.bullet = !0, this.inputbake = this.node.getChildByName("bake"), this.xitie = this.node.getChildByName("xitie"), this.hudun = this.node.getChildByName("hudun"), this.biansen = this.node.getChildByName("biansen"), this.jansun = this.node.getChildByName("jansun"), this.playdragon("run", 0), this.fankaixianhun(), 0 == o.G.ValueCif.ClassicModel ? this.plnersp = cc.v2(8, 0) : this.plnersp = cc.v2(11, 0), this.SetPlayerDra();
        }, t.prototype.SetPlayerDra = function () {
          var e = u.default.instance.m_playerdragon;
          2 == e.player && (this.maxjump = 3);
          var t;
          t = "player" + e.player, this.boxwhit = 50;
          var n = "Bigdragon/" + t;
          this.loadDragonBones(this.Dragon, n, "armatureName", "run", null, 0);
        }, t.prototype.loadDragonBones = function (e, t, n, i, a, o) {
          void 0 === o && (o = 1), cc.loader.loadResDir(t, function (t, s) {
            t || s.length <= 0 || (s.forEach(function (t) {
              t instanceof dragonBones.DragonBonesAsset && (e.dragonAsset = t), t instanceof dragonBones.DragonBonesAtlasAsset && (e.dragonAtlasAsset = t);
            }), e.armatureName = n, e.playAnimation(i, o), a && e.addEventListener(dragonBones.EventObject.COMPLETE, a));
          });
        }, t.prototype.onZhuxianhun = function () {
          var e = this.node.getComponent(cc.PhysicsBoxCollider);
          e.size = cc.size(this.boxwhit, 80), e.offset.y = 30, e.apply();
          var t = this.node.getComponent(cc.BoxCollider);
          t.size = cc.size(this.boxwhit, 80), t.offset.y = 30;
        }, t.prototype.fankaixianhun = function () {
          var e = this.node.getComponent(cc.PhysicsBoxCollider);
          e.size = cc.size(this.boxwhit, 140), e.offset.y = 60, e.apply();
          var t = this.node.getComponent(cc.BoxCollider);
          t.size = cc.size(this.boxwhit, 140), t.offset.y = 60;
        }, t.prototype.bainsenComd = function () {
          event.type == dragonBones.EventObject.FADE_OUT_COMPLETE && this.runfeiing();
        }, t.prototype.playxitie = function () {
          var e = this;
          if (0 == this.xitie.active) {
            this.xitieing = !0, this.xitie.active = !0;
            var t = o.G.ValueCif.chiadd;
            return this.scheduleOnce(function () {
              e.xitie.active = !1, e.xitieing = !1;
            }, t), !0;
          }
          return !1;
        }, t.prototype.getfeitime = function () {
          var e = c.default.readJSON(c.SaveDef.KfeiTime);
          return null == e ? 3 : e.Items[this.id].chutime;
        }, t.prototype.playhudun = function () {
          var e = this;
          return 0 == this.hudun.active && (this.hudun.active = !0, this.scheduleOnce(function () {
            e.hudun.active = !1;
          }, 15), !0);
        }, t.prototype.playfei = function (e) {
          var t = this;
          if (!this.m_Feiing) {
            r.AudioMgr.instance.playEngine(r.SfxType.kfei), this.playdragon("jump_up", 1), this.m_Feiing = !0, cc.director.getPhysicsManager().enabled = !1, this.biansen.active = !0, this.biansen.getComponent(dragonBones.ArmatureDisplay).playAnimation("newAnimation", 1), this.node.runAction(cc.sequence(cc.delayTime(.2), cc.callFunc(function () {
              t.runfeiing();
            })));
            var n = e;
            this.scheduleOnce(function () {
              "fly" == t.Dragon.animationName && (t.biansen.active = !0, t.PartlyShow(), t.PandDowSionY = 1, cc.director.getPhysicsManager().enabled = !0, t.biansen.getComponent(dragonBones.ArmatureDisplay).playAnimation("newAnimation", 1), t.node.runAction(cc.sequence(cc.delayTime(.2), cc.callFunc(function () {
                t.runfeiing();
              }))));
            }, n), 0 == this.xitie.active && (this.xitieing = !0, this.scheduleOnce(function () {
              t.xitieing = !1;
            }, n));
          }
        }, t.prototype.Endplayfei = function (e) {
          var t = this;
          if (!this.m_Feiing) {
            o.G.Game.m_cbPlayStatus = !0, u.default.instance.adddiefei(-1), r.AudioMgr.instance.playEngine(r.SfxType.kfei), this.playdragon("jump_up", 1), this.m_Feiing = !0, cc.director.getPhysicsManager().enabled = !1, this.biansen.active = !0, this.biansen.getComponent(dragonBones.ArmatureDisplay).playAnimation("newAnimation", 1), this.node.runAction(cc.sequence(cc.delayTime(.2), cc.callFunc(function () {
              t.runfeiing();
            })));
            var n = e;
            this.scheduleOnce(function () {
              "fly" == t.Dragon.animationName && (t.biansen.active = !0, t.PartlyShow(), t.PandDowSionY = 1, cc.director.getPhysicsManager().enabled = !0, t.biansen.getComponent(dragonBones.ArmatureDisplay).playAnimation("newAnimation", 1), t.node.runAction(cc.sequence(cc.delayTime(.2), cc.callFunc(function () {
                t.runfeiing(), s.default.instance.outEedlayer();
              }))));
            }, n), 0 == this.xitie.active && (this.xitieing = !0, this.scheduleOnce(function () {
              t.xitieing = !1;
            }, n));
          }
        }, t.prototype.runfeiing = function () {
          this.biansen.active = !1, "fly" != this.Dragon.animationName ? (this.jansun.active = !0, this.playdragon("fly", 1)) : (this.jansun.active = !1, this.playdragon("jump_up", 1), this.PandDowSionY = 0, this.m_Feiing = !1);
        }, t.prototype.playdragon = function (e, t) {
          this.Dragon.animationName = e, this.Dragon.playAnimation(e, t), "run" == e && 0 == this.inputbake.active ? this.inputbake.active = !0 : this.inputbake.active = !1;
        }, t.prototype.onCollisionEnter = function (e, t) {
          if (0 != o.G.Game.m_cbPlayStatus && (!this.m_Feiing || e.tag == o.G.Game.gifTag)) if (e.tag == o.G.Game.DinTag) {
            if (this.SeleMechGrade(e.node)) return;
            if (this.playerbink) return;
            if (1 == this.hudun.active) return void (this.hudun.active = !1);
            s.default.instance.ToJudgeDeath();
          } else if (e.tag == o.G.Game.rokeTag) {
            if (this.SeleMechGrade(e.node, o.G.Game.rokeTag)) return;
            if (s.default.instance.DeleteRoke(e.node), this.playerbink) return;
            if (1 == this.hudun.active) return void (this.hudun.active = !1);
            s.default.instance.ToJudgeDeath();
          } else if (e.tag == o.G.Game.gifTag) s.default.instance.getgif(e.node);else if (e.tag == o.G.Game.feigifTag) 0 == e.node.feijin && s.default.instance.Feigetgif(e.node);else if (e.tag == o.G.Game.libaoTag) s.default.instance.penlibao(e.node);else if (e.tag == o.G.Game.roadTag) {
            this.IsTarhuning = !1;
            var n = t.world.aabb.clone(),
              i = e.world.aabb,
              a = t.world.preAabb;
            n.x = a.x, n.y = a.y;
            var r = 0;
            n.x = t.world.aabb.x, cc.Intersection.rectRect(n, i) && (r = 1), n.y = t.world.aabb.y, cc.Intersection.rectRect(n, i) && this.plnersp.y < 0 && n.yMax > i.yMax && (this.plnersp.y = 0, 0 == r && (this.PandDowSionY = 1), this.RunjumpCount = 0, "run" != this.Dragon.animationName && 0 == s.default.instance.isDowing && this.playdragon("run", -1));
          } else e.tag == o.G.Game.jiachudia && this.isjiachuing++;
        }, t.prototype.OnAttackBtn = function () {
          var e = this;
          this.isjiachuing++, this.jansun.active = !0, this.scheduleOnce(function () {
            e.isjiachuing--, e.isjiachuing <= 0 && (e.jansun.active = !1);
          }, .2);
        }, t.prototype.onCollisionExit = function (e, t) {
          e.tag == o.G.Game.jiachudia && (this.isjiachuing--, this.isjiachuing <= 0 && (this.jansun.active = !1));
        }, t.prototype.Newrunshengtun = function (e) {
          var t = cc.rotateTo(1.4, -60).easing(cc.easeInOut(1.8)),
            n = cc.rotateTo(1.5, 60).easing(cc.easeInOut(1.8)),
            i = cc.sequence(t, n),
            a = cc.repeatForever(i);
          e.runAction(a);
        }, t.prototype.runtouxin = function (e) {
          e.stopAllActions();
          var t = cc.scaleTo(.05, .6).easing(cc.easeElasticOut(.05)),
            n = cc.scaleTo(.5, 1).easing(cc.easeElasticOut(.5)),
            i = cc.sequence(t, n);
          e.runAction(i);
        }, t.prototype.onBeginContact = function (e, t, n) {
          if (0 != o.G.Game.m_cbPlayStatus && "fly" != this.Dragon.animationName && !this.m_Feiing) {
            var i = o.G.Game.getDir(e);
            if (n.tag == o.G.Game.roadTag) this.IsTarhuning = !1, this.collisionPlatform(i, n), null != this.shengNode && (this.shengcan = !0, this.shengNode = null);else if (n.tag == o.G.Game.EnemyTag) {
              if (i == o.G.Game.dir.down) this.RunjumpCount = 0, this.PandDowSionY = 1, this.IsIsJumping = !0, this.plnersp.y = 900, s.default.instance.DeleteEnemy(n.node);else {
                if (this.SeleMechGrade(n.node)) return;
                if (this.playerbink) return;
                if (this.hudun.active) return this.hudun.active = !1, void this.PartlyShow();
                s.default.instance.ToJudgeDeath();
              }
            } else if (n.tag == o.G.Game.roadjumpTag) i == o.G.Game.dir.down ? (this.RunjumpCount = 0, this.PandDowSionY = 1, this.playdragon("jump_up", 1), this.IsIsJumping = !0, this.plnersp.y = 900, s.default.instance.DeleteJumpRord(n.node)) : i == o.G.Game.dir.up && (this.plnersp.y > 0 && (this.plnersp.y = -500), s.default.instance.DeleteJumpRord(n.node));else if (n.tag == o.G.Game.huangTag) i == o.G.Game.dir.down && (this.RunjumpCount = 1, this.playdragon("jump_up", 1), this.IsTarhuning = !0, this.plnersp.y = this.jumpSpeed + 200, this.PandDowSionY = 0, this.runtouxin(n.node));else if (n.tag == o.G.Game.donTag) {
              if (this.SeleMechGrade(n.node)) return;
            } else if (n.tag == o.G.Game.dounTag && this.SeleMechGrade(n.node, 2)) return;
          }
        }, t.prototype.onEndContact = function (e, t, n) {
          this.PandDowSionY = 0;
        }, t.prototype.SeleMechGrade = function (e, t) {
          return void 0 === t && (t = 1), !!this.SenDig && (r.AudioMgr.instance.playEngine(r.SfxType.kmosh), 2 == t ? s.default.instance.DeleteGrade2(e) : t == o.G.Game.rokeTag ? s.default.instance.DeleteRoke(e) : s.default.instance.DeleteGrade(e), !0);
        }, t.prototype.collisionPlatform2 = function (e, t) {
          this.LastRoad != t && this.NextRoad != t && (this.LastRoad = this.NextRoad, this.NextRoad = t);
          this.QingRoad();
        }, t.prototype.collisionPlatform = function (e, t) {
          this.LastRoad != t && this.NextRoad != t && (this.LastRoad = this.NextRoad, this.NextRoad = t);
          var n = this.QingRoad();
          if (e == o.G.Game.dir.down) {
            0 == s.default.instance.isDowing && "run" != this.Dragon.animationName && this.playdragon("run", -1), this.PandDowSionY = 1;
            var i = t.uuid;
            this.lastroaduuid != i && this.roaduuid != i && (this.lastroaduuid = this.roaduuid, this.roaduuid = i), this.RunjumpCount = 0, this.plnersp.y = 0;
          }
          e == o.G.Game.dir.left && (n.y > 10 && n.x < this.node.width ? this.PandDowSionX = 1 : n.x < 50 ? this.speedpos.y += 200 : 5 != t.node.Itemid && 6 != t.node.Itemid || (this.speedpos.y += 500));
        }, t.prototype.DigPlayerTion = function () {
          var e = this;
          this.SenDig = !0, this.node.setScale(1.5), this.playerDrepla.color = cc.color(216, 47, 47);
          var t = o.G.ValueCif.digadd;
          this.scheduleOnce(function () {
            e.DestoyDigPlayer();
          }, t);
        }, t.prototype.DestoyDigPlayer = function () {
          this.SenDig = !1, this.node.setScale(1), this.playerDrepla.color = cc.color(255, 255, 255);
        }, t.prototype.PartlyShow = function (e) {
          void 0 === e && (e = !1), this.playerbink = !0;
          var t = !0,
            n = 6;
          this.schedule(function (i) {
            t ? (t = !1, this.node.opacity = 50, this.playerDrepla.color = e ? cc.color(216, 47, 47) : cc.color(255, 255, 255)) : (t = !0, this.node.opacity = 255, this.playerDrepla.color = e ? cc.color(216, 47, 47) : cc.color(255, 255, 255), e = !1), --n < 1 && (this.node.opacity = 255, this.playerbink = !1);
          }.bind(this), .2, 6);
        }, t.prototype.Resontheroad = function (e, t) {
          var n = this;
          s.default.instance.gamestar = !1, this.isreson = !0, this.ResPos = e, this.iscan = t, this.biansen.active = !0, this.biansen.getComponent(dragonBones.ArmatureDisplay).playAnimation("newAnimation", 1), this.node.runAction(cc.sequence(cc.delayTime(.2), cc.callFunc(function () {
            n.biansen.active = !1;
          })));
        }, t.prototype.QingRoad = function () {
          var e = cc.v2(0, 0);
          if (this.LastRoad && this.NextRoad) {
            var t = cc.v2(0, 0);
            t.x = this.NextRoad.node.x - this.NextRoad.size.width / 2, t.y = this.NextRoad.node.y + this.NextRoad.size.height / 2 - 25;
            var n = cc.v2(0, 0);
            n.x = this.LastRoad.node.x + this.LastRoad.size.width / 2, n.y = this.LastRoad.node.y + this.LastRoad.size.height / 2 - 25, e.x = t.x - n.x, e.y = t.y - n.y;
          }
          return e;
        }, t.prototype.onShengzipos = function (e) {
          if (null != e) {
            var t = cc.v2(0, 0),
              n = e.parent;
            t.x = n.x - 285, t.y = n.y - 190;
            var i = e.rotation,
              a = 160 * (Math.abs(i) / 60);
            t.y += a;
            var o = (60 - i) / 120 * 570;
            t.x += o, this.node.x = t.x, this.node.y = t.y, this.node.rotation = i;
          }
        }, t.prototype.OnjumpBtn = function () {
          if ("fly" == this.Dragon.animationName) return this.plnersp.y = this.D_jumpSpeed, void (this.PandDowSionY = 0);
          this.RunjumpCount++, this.RunjumpCount > this.maxjump || (1 == this.RunjumpCount && (this.playdragon("jump_up", 1), s.default.instance.setTiaoption(this.node.position)), 2 != this.RunjumpCount && 3 != this.RunjumpCount || (this.playdragon("jump_uping", 1), u.default.instance.getAddPlish(7)), this.IsIsJumping = !0, this.plnersp.y = this.jumpSpeed, this.PandDowSionY = 0, r.AudioMgr.instance.playEngine(r.SfxType.kjump));
        }, t.prototype.setCoulan = function () {
          var e = this.rigidBody.linearVelocity;
          e.x = 0, this.rigidBody.linearVelocity = e;
        }, t.prototype.start = function () {}, t.prototype.moveMap = function () {
          s.default.instance.moveMap(cc.v2(this.node.x - this.lastPos.x, this.node.y)), this.lastPos = this.node.getPosition();
        }, t.prototype.moveMap2 = function () {
          var e = this.plnersp.x;
          this.IsTarhuning ? e += this.tanhuangX : this.m_Feiing ? e += this.feiX : this.isjiachuing > 0 && (e += this.jiachuX), s.default.instance.moveMap(cc.v2(e, this.node.y));
        }, t.prototype.ShengzimoveMap = function () {
          s.default.instance.moveMap(cc.v2(5, this.node.y)), this.lastPos = this.node.getPosition(), this.lastPos.x += this.Cranlong;
        }, t.prototype.movestopMap = function () {
          s.default.instance.movestopMap(cc.v2(this.node.x + s.default.instance.creinlong, this.node.y)), this.lastPos = this.node.getPosition();
        }, t.prototype.WardoffLeft = function () {
          var e = !1;
          1 == this.hudun.active ? this.hudun.active = !1 : e = s.default.instance.ToJudgeDeath(), 0 == e && this.playfei(2);
        }, t.prototype.update = function (e) {
          if (0 != o.G.Game.m_cbPlayStatus) if (s.default.instance.pasgame) this.rigidBody.gravityScale = 0;else {
            this.rigidBody.gravityScale = 2, this.speedpos.y > 0 && (this.rigidBody.linearVelocity = this.speedpos, this.speedpos.y = 0);
            var t = cc.v2(0, 0);
            if (this.isreson) return this.node.x = this.ResPos.x, this.node.y = this.ResPos.y + 50, this.lastPos = this.node.getPosition(), this.lastPos.x += this.Cranlong, this.isreson = !1, void (this.iscan && (this.iscan = !1));
            var n = 0;
            if (this.moveMap2(), this.node.x < s.default.instance.mapCamera.x - 200 ? (n = 1, this.node.x < s.default.instance.mapCamera.x - s.default.instance.windowSize.width / 2 - 50 ? 0 == this.Wardoff && (this.WardoffLeft(), this.Wardoff = !0) : this.Wardoff = !1) : this.node.x = s.default.instance.mapCamera.x - 200, t.x += this.plnersp.x + n, (this.IsTarhuning || this.m_Feiing) && (t.x += this.tanhuangX), this.isjiachuing > 0 && (t.x += this.jiachuX), this.m_Feiing) return this.plnersp.y += this.D_gravity * this.m_dt, Math.abs(this.plnersp.y) > this.D_maxSpeed.y && (this.plnersp.y = this.plnersp.y > 0 ? this.D_maxSpeed.y : -this.D_maxSpeed.y), void (this.node.y >= 135 ? (this.node.y = 135, this.node.x += this.plnersp.x + this.feiX) : (this.node.x += this.plnersp.x + this.feiX + 4, this.node.y += 6));
            0 === this.PandDowSionY && (this.plnersp.y += this.gravity * this.m_dt, Math.abs(this.plnersp.y) > this.maxSpeed.y && (this.plnersp.y = this.plnersp.y > 0 ? this.maxSpeed.y : -this.maxSpeed.y)), t.y = this.plnersp.y * this.m_dt, t.y, this.node.x += t.x, this.node.y += t.y;
          }
        }, t.instance = null, a([h(cc.SpriteFrame)], t.prototype, "skidsSprite", void 0), t = n = a([d], t);
      }(cc.Component);
    n.default = p, cc._RF.pop();
  }, {
    "../Game": "Game",
    "../gamescene": "gamescene",
    "../util/Storage": "Storage",
    "../util/audio_mgr": "audio_mgr",
    "../util/global_def": "global_def"
  }],
  road: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "1bd8cZqDt5DipgzKopqO2J1", "road");
    var i = this && this.__extends || function () {
        var _e32 = function e(t, n) {
          return (_e32 = Object.setPrototypeOf || {
            __proto__: []
          } instanceof Array && function (e, t) {
            e.__proto__ = t;
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
          })(t, n);
        };
        return function (t, n) {
          function i() {
            this.constructor = t;
          }
          _e32(t, n), t.prototype = null === n ? Object.create(n) : (i.prototype = n.prototype, new i());
        };
      }(),
      a = this && this.__decorate || function (e, t, n, i) {
        var a,
          o = arguments.length,
          s = o < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, t, n, i);else for (var r = e.length - 1; r >= 0; r--) (a = e[r]) && (s = (o < 3 ? a(s) : o > 3 ? a(t, n, s) : a(t, n)) || s);
        return o > 3 && s && Object.defineProperty(t, n, s), s;
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var o = e("../util/global_def"),
      s = cc._decorator,
      r = s.ccclass,
      c = s.property,
      u = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.image = null, t.id = null, t.boxHeight = 100, t;
        }
        return i(t, e), t.prototype.init = function (e, t) {
          o.G.Game.def_road;
        }, t.prototype.setTexture = function (e, t, n) {
          void 0 === n && (n = 1), this.image.spriteFrame = t, this.node.width = this.image.spriteFrame.getRect().width, this.node.height = this.image.spriteFrame.getRect().height;
          var i = this.node.getComponent(cc.PhysicsBoxCollider),
            a = 210,
            o = -30;
          2 == n && (a = 190), 5 != e && 6 != e || (a = 135), 3 != e && 4 != e || (a = 20, o = -15), i.size = cc.size(this.node.width, a), i.offset.y = o, i.apply();
          var s = this.node.getComponent(cc.BoxCollider);
          s.size = cc.size(this.node.width, a), s.offset.y = o;
        }, t.prototype.setOderTexture = function (e) {
          this.image.spriteFrame = e, this.node.width = this.image.spriteFrame.getRect().width, this.node.height = this.image.spriteFrame.getRect().height;
        }, t.prototype.setduguTexture = function (e, t) {
          this.image.spriteFrame = e, this.id = t;
        }, t.prototype.setWidtture = function (e) {
          this.image.node.width = e, this.node.width = e;
          var t = this.node.getComponent(cc.PhysicsBoxCollider);
          t.size = cc.size(this.node.width, this.node.height), t.apply();
        }, t.prototype.onBeginContact = function (e, t, n) {}, t.prototype.start = function () {}, a([c(cc.Sprite)], t.prototype, "image", void 0), t = a([r], t);
      }(cc.Component);
    n.default = u, cc._RF.pop();
  }, {
    "../util/global_def": "global_def"
  }],
  statistic_tool: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "b1796zxBqBIxJy1vYf5fMbQ", "statistic_tool"), Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var i = e("./structure/hd_map"),
      a = e("./network/http_req"),
      o = e("../Game"),
      s = function () {
        function e() {}
        return e.add = function (e, t, n) {}, e.upload = function () {
          if ("" !== o.default.instance.gameId && 0 != this.bucket_.size()) {
            console.log("upload stat data");
            var e = this.bucket_.values();
            a.default.batchUpdateStat(e), this.bucket_.clear();
          }
        }, e.schedule = function (e) {
          this.timer_ += e, this.timer_ >= 5 && (this.upload(), this.timer_ = 0);
        }, e.aldSendEventWt = function (e, t) {
          void 0 === t && (t = null);
        }, e.bucket_ = new i.default(), e.timer_ = 0, e.rType = {
          turntableCnt: "turntableCnt",
          signInCnt: "signInCnt",
          skillUpCnt: "skillUpCnt",
          roleUpCnt: "roleUpCnt",
          diamandGetCnt: "diamandGetCnt",
          diamandConsumeCnt: "diamandConsumeCnt",
          coinGetCnt: "coinGetCnt",
          coinConsumeCnt: "coinConsumeCnt",
          distance: "distance",
          itemUseCnt: "itemUseCnt",
          itemBuyCnt: "itemBuyCnt",
          barrierBumpCnt: "barrierBumpCnt",
          wallBumpCnt: "wallBumpCnt",
          dropCnt: "dropCnt",
          deadCnt: "deadCnt",
          reviveCnt: "reviveCnt",
          charOwnCnt: "charOwnCnt ",
          normShareSucc: "normShareSucc",
          playertryCnt: "playertryCnt"
        }, e;
      }();
    n.default = s, cc._RF.pop();
  }, {
    "../Game": "Game",
    "./network/http_req": "http_req",
    "./structure/hd_map": "hd_map"
  }],
  "use_v2.0.x_cc.Toggle_event": [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "66006bj4KlEq7i3y4ifjWQb", "use_v2.0.x_cc.Toggle_event"), cc.Toggle && (cc.Toggle._triggerEventInScript_check = !0), cc._RF.pop();
  }, {}],
  wx_util: [function (e, t, n) {
    "use strict";

    cc._RF.push(t, "ddd35rF9ldDko6TQsndGHNu", "wx_util"), Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.kChannel = n.Channel = void 0;
    var i,
      a = e("./global_def"),
      o = e("./audio_mgr"),
      s = e("../Game"),
      r = e("./statistic_tool"),
      c = e("./structure/hd_map");
    (function (e) {
      e[e.kSelf = 0] = "kSelf", e[e.kReadyGo = 1] = "kReadyGo";
    })(i = n.Channel || (n.Channel = {})), n.kChannel = i.kReadyGo;
    var u = function () {
      function e() {}
      return e.fetchSdkInfo = function () {
        this.sdkInfo = wx.getSystemInfoSync(), console.log("\u8BBE\u5907\u54C1\u724C", this.sdkInfo.brand), console.log("\u8BBE\u5907\u578B\u53F7", this.sdkInfo.model), console.log("\u8BBE\u5907\u7CFB\u7EDF", this.sdkInfo.system);
        var e = this.sdkInfo.model.length;
        if (console.log("lng:", e), e >= 8) {
          var t = this.sdkInfo.model.substring(0, 8);
          console.log("tsr:", t), "iPhone X" == t && (s.default.instance.pionmodel = !0, console.log("iPhone X\u624B\u673A"));
        }
        var n = ["adunit-423944b7b706ace8", "adunit-54ece1b1fae05a28", "adunit-815616b4ceaa6cfb", "adunit-f2e9ffc4a0f8d78d"],
          i = a.G.randRange(0, 3);
        this.ADTYPE.Banner.GAMEMENU = n[i], ++i > 3 && (i = 0), this.ADTYPE.Banner.GAMEING = n[i], ++i > 3 && (i = 0), this.ADTYPE.Banner.GAMEPAA = n[i], ++i > 3 && (i = 0), this.ADTYPE.Banner.GAMESTA = n[i];
      }, e.compareVersionForWx = function (e, t) {
        for (var n = e.split("."), i = t.split("."), a = Math.max(n.length, i.length); n.length < a;) n.push("0");
        for (; i.length < a;) i.push("0");
        for (var o = 0; o < a; o++) {
          var s = parseInt(n[o]),
            r = parseInt(i[o]);
          if (s > r) return 1;
          if (s < r) return -1;
        }
        return 0;
      }, e.showForward = function (e) {
        wx.showShareMenu({
          withShareTicket: !1,
          success: function success(e) {},
          fail: function fail() {},
          complete: function complete() {}
        }), wx.onShareAppMessage(function () {
          var t = null;
          return e && (t = e()), t;
        });
      }, e.shareNorm = function (e, t, n, i, a) {
        var o = this;
        wx.shareAppMessage({
          title: e,
          imageUrl: t,
          imageUrlId: n,
          query: "snk=1&gid=",
          cancel: function cancel() {
            console.log("norm share\u5206\u4EA8\u53D6\u6D88 "), o.bNormShareCancel = !0, o.normShareFailCallback && (o.normShareFailCallback(), o.normShareFailCallback = null);
          }
        }), this.normShareTimestamp = Date.now(), this.normShareSuccCallback = i, this.normShareFailCallback = a, this.bNormShareCancel = !1;
      }, e.normShareResult = function () {
        var e = this;
        this.normShareTimestamp > 0 && (Date.now() - this.normShareTimestamp >= 4e3 ? setTimeout(function () {
          e.bNormShareCancel || (e.normShareSuccCallback && (e.normShareSuccCallback(), e.normShareSuccCallback = null, r.default.add(r.default.rType.normShareSucc, 1, 0)), a.G.console("norm share succ"));
        }, 100) : this.normShareFailCallback && (this.normShareFailCallback(), this.normShareFailCallback = null), this.normShareTimestamp = 0);
      }, e.onShareBtn = function () {
        wx.shareAppMessage({
          title: "\u4E09\u5927\u6A21\u5F0F\uFF0C\u91CD\u91CD\u5173\u5361\uFF0C\u7B49\u4F60\u6765\u95EF\uFF01",
          imageUrl: "https://mmocgame.qpic.cn/wechatgame/6bQuIc1pKEGG2C1psmIrnXSjC78KUpM5wCkUdYuAavSA3IhGPBRmpOwcwtcdKIuR/0",
          imageUrlId: "fl_4X66_SrK2mwSCRnsARQ",
          query: ""
        });
      }, e.updateAdsRequestTimer = function (e) {
        this.adsRequestTimer -= e;
      }, e.watchVideoAds22 = function (t, n, i, a, s, r) {
        if (!(this.adsRequestTimer > 0)) {
          this.adsRequestTimer = 5;
          var c = e.sdkInfo;
          if (console.log(c.SDKVersion), -1 != e.compareVersionForWx(c.SDKVersion, "2.1.0")) {
            var u = function u(t) {
                console.log("Ads Close callback", t.isEnded), o.AudioMgr.instance.resumeMusic(), t.isEnded ? n && n() : i && i(), e.adsRequestTimer = 0, h.offClose(u);
              },
              l = function l(e) {
                console.log("Ads load callback", e), r && r(), h.offLoad(l);
              },
              d = function d(t) {
                console.log("Ads error callback", t.errMsg), e.adsRequestTimer = 0, a && a(t), h.offError(d);
              },
              h = wx.createRewardedVideoAd({
                adUnitId: t
              });
            h.load().then(function () {
              return h.show();
            }).catch(function (e) {
              return console.log(e.errMsg);
            }), h.onClose(u), h.onLoad(l), h.onError(d), s && s(), o.AudioMgr.instance.pauseMusic();
          } else e.modalDialog("\u63D0\u793A", "\u5FAE\u4FE1\u7248\u672C\u8F83\u4F4E\uFF0C\u6682\u4E0D\u652F\u6301\u89C6\u9891\u89C2\u770B", null, null, !1);
        }
      }, e.addInterstitialAd = function (t) {
        if (a.G.isMingame) {
          var n = e.sdkInfo;
          if (-1 != e.compareVersionForWx(n.SDKVersion, "2.6.0")) try {
            this.interAd = wx.createInterstitialAd({
              adUnitId: t
            });
          } catch (e) {
            console.log("addInterstitialAd", e);
          }
        }
      }, e.showInterstitialAd = function () {
        if (a.G.isMingame) {
          var t = e.sdkInfo;
          if (-1 != e.compareVersionForWx(t.SDKVersion, "2.6.0") && this.interAd) try {
            this.interAd.show();
          } catch (e) {
            console.log("showInterstitialAd", e);
          }
        }
      }, e.createBanner3 = function (e, t) {}, e.createBanner4 = function (e, t, n) {}, e.destroyBanner = function () {
        null != this.bannerAd_M && (this.bannerAd_M.hide(), this.bannerAd_M.destroy(), this.bannerAd_M = null, console.log("\u5220\u9664\u5E7F\u544A"));
      }, e.checkVersionUpdate = function (t, n) {
        var i = e.sdkInfo;
        if (-1 != e.compareVersionForWx(i.SDKVersion, "1.9.90")) {
          var o = i.system;
          if (-1 !== o.indexOf("Android")) {
            var s = o.substr(7).trim();
            if (-1 == e.compareVersionForWx(s, "6.6.7")) return a.G.console("skip update cause the system version is too low", 1, s), void (n && n());
          }
          a.G.console("check version update", i.system);
          var r = wx.getUpdateManager();
          r.onCheckForUpdate(function (e) {
            console.log(e.hasUpdate), e.hasUpdate ? t && t() : n && n();
          }), r.onUpdateReady(function () {
            e.modalDialog("\u66F4\u65B0\u63D0\u793A", "\u65B0\u7248\u672C\u5DF2\u7ECF\u51C6\u5907\u597D\uFF0C\u8BF7\u91CD\u542F\u6E38\u620F", function () {
              r.applyUpdate();
            }, null, !1);
          }), r.onUpdateFailed(function () {
            e.modalDialog("\u66F4\u65B0\u63D0\u793A", "\u65B0\u7248\u672C\u4E0B\u8F7D\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u7F51\u7EDC\u73AF\u5883\u662F\u5426\u826F\u597D\u6216\u8005\u91CD\u542F\u5FAE\u4FE1", function () {
              wx.exitMiniProgram({});
            }, null, !1);
          });
        } else e.modalDialog("\u5FAE\u4FE1\u66F4\u65B0\u63D0\u793A", "\u5F53\u524D\u5FAE\u4FE1\u7248\u672C\u8F83\u4F4E\uFF0C\u5EFA\u8BAE\u5347\u7EA7\u4EE5\u4FDD\u969C\u6E38\u620F\u4F53\u9A8C", null, null, !1), n && n();
      }, e.modalDialog = function (e, t, n, i, a, o, s, r, c) {
        void 0 === a && (a = !0), void 0 === o && (o = "\u6B8B\u5FCD\u62D2\u7EDD"), void 0 === s && (s = "#000000"), void 0 === r && (r = "\u518D\u8BD5\u4E00\u6B21"), void 0 === c && (c = "#3cc51f"), wx.showModal({
          title: e,
          content: t,
          showCancel: a,
          cancelText: o,
          cancelColor: s,
          confirmText: r,
          confirmColor: c,
          success: function success(e) {
            e.confirm ? n && n() : e.cancel && i && i();
          }
        });
      }, e.showGameClub = function (t, n, i, a) {
        -1 != e.compareVersionForWx(this.sdkInfo.SDKVersion, "2.0.3") && (null == this.gameClub_ && (this.gameClub_ = wx.createGameClubButton({
          type: "image",
          text: "",
          image: "",
          style: {
            left: t,
            top: n,
            width: i,
            height: a
          },
          icon: "dark"
        })), this.gameClub_.show());
      }, e.hideGameClub = function () {
        a.G.isExistObj(this.gameClub_) && this.gameClub_.hide();
      }, e.removeGameClub = function () {
        a.G.isExistObj(this.gameClub_) && (this.gameClub_.destroy(), this.gameClub_ = null);
      }, e._calBannerPos = function (e, t, n) {
        void 0 === n && (n = 1);
        var i = this.sdkInfo.screenWidth;
        e && (i = e);
        var a = 120 * (i / 300),
          o = 0;
        if (t) {
          var r = cc.view.getVisibleSize().height,
            c = t.convertToWorldSpaceAR(cc.Vec2.ZERO),
            u = 30;
          s.default.instance.canshareoff && (u = 5);
          var l = t.height * t.anchorY + u,
            d = (r - c.y + l) / r;
          o = this.sdkInfo.screenHeight * d, console.log("addBanner node", t, d, c.y, l, r - c.y, r, o, this.sdkInfo.screenHeight);
        } else o = this.sdkInfo.screenHeight - a + 9, 0 == n && (o = 0);
        var h = .5 * this.sdkInfo.screenWidth - .5 * i;
        return s.default.instance.M_baner && t && "CloseButton" == t.name && (h = this.sdkInfo.screenWidth - 350), {
          x: h,
          y: o,
          w: i,
          h: a
        };
      }, e.addBanner = function (t, n, i, o, s, r, c, u) {
        var l = this;
        if (void 0 === o && (o = 1), void 0 === s && (s = !1), void 0 === r && (r = ""), void 0 === c && (c = null), void 0 === u && (u = 5), a.G.isMingame && -1 != e.compareVersionForWx(this.sdkInfo.SDKVersion, "2.0.4")) {
          this.bannervis = !0, "" !== r ? (this.bannerPreservedMap_.put(t, r), this.preservedIdMap_.put(r, 1), null != c && this.preservedFailCbMap_.put(r, c)) : null != c && this.preservedFailCbMap_.put(t, c);
          var d = this.replacedIdMap_.get(t);
          null != d && (t = d, a.G.console("replace banner id", 1, d)), s && this.refreshRuleMap_.put(t, u);
          var h = this.refreshRuleMap_.get(t) || 5,
            p = this.bannerRefreshCntMap_.get(t) || 0;
          console.log("banner refresh", p, h, t);
          var f = !1,
            m = !1;
          if (h > 0 && h < 1e3 ? (m = !(f = p > 0 && p < 1e3)) && (p = h) : h >= 1e3 && (p <= 1e3 && (m = !0, s && (p = h)), f = !0), this.bannerAd_ && (this.bannerAd_.hide(), this.bannerAd_ = null), this.bannerId_ = t, i && this.bannerRuleMap_.containsKey(i.name) ? (this.bannerAd_ = this.bannerRuleMap_.get(i.name), console.log("rule bannerAd show", i.name)) : null == i && this.bannerNormMap_.containsKey(t) ? (this.bannerAd_ = this.bannerNormMap_.get(t), console.log("norm bannerAd show", t)) : (f = !1, m = !0, console.log("banner no buffer")), f && !s) {
            if (this.failFlagMap_.containsKey(t)) {
              var g = this.preservedFailCbMap_.get(t);
              g && (g(), a.G.console("banner refresh show failed callback"));
            }
            return this.bannerAd_.show().then(function (e) {
              console.log("banner show", t), l.BannerShow_ = !0;
            }).catch(function (e) {
              console.log("banner show err", t, e), l.bannerRefreshCntMap_.put(t, --p);
            }), this.bannerRefreshCntMap_.put(t, --p), void (this.BannerShow_ = !0);
          }
          if (!m) return;
          this.bannerRefreshCntMap_.put(t, --p), i && i.name && this.bannerRuleMap_.containsKey(i.name) ? (this.bannerAd_ = this.bannerRuleMap_.get(i.name), this.delBanner(!0), this.bannerRuleMap_.remove(i.name)) : null == i && this.bannerNormMap_.containsKey(t) && (this.bannerAd_ = this.bannerNormMap_.get(t), this.delBanner(!0), this.bannerNormMap_.remove(t));
          var y = this._calBannerPos(n, i, o),
            v = wx.createBannerAd({
              adUnitId: t,
              style: {
                left: y.x,
                top: y.y,
                width: y.w,
                height: y.h
              }
            });
          this.failFlagMap_.containsKey(t) && this.failFlagMap_.remove(t), this.bannerAd_ = v, s ? console.log("banner preload") : this.bannerAd_.show().then(function (e) {
            console.log("banner show", t), l.BannerShow_ = !0;
          }).catch(function (e) {
            console.log("banner show err", e), l.bannerRefreshCntMap_.put(t, --p);
          });
          var _ = function (r) {
            if (a.G.console("Banner Ads pull failed", 3, r), this.bannerAd_.offError(), this.bannerRefreshCntMap_.put(t, --p), this.preservedIdMap_.containsKey(t)) this.failFlagMap_.put(t, 1), (u = this.preservedFailCbMap_.get(t)) && (u(), a.G.console("preserved banner load failed callback"));else if (this.bannerPreservedMap_.containsKey(t)) {
              var c = this.bannerPreservedMap_.get(t);
              e.addBanner(c, n, i, o, s), this.replacedIdMap_.put(t, c), a.G.console("preserved banner add", 1, c);
            } else if (this.preservedFailCbMap_.containsKey(t)) {
              var u;
              this.failFlagMap_.put(t, 1), (u = this.preservedFailCbMap_.get(t)) && !s && (u(), a.G.console("banner load failed callback"));
            }
          }.bind(this);
          this.bannerAd_.onError(_), i ? this.bannerRuleMap_.put(i.name, v) : this.bannerNormMap_.put(t, v), console.log("add banner");
        }
      }, e.delBanner = function (e) {
        void 0 === e && (e = !1), this.bannerAd_ && (e ? (console.log("del banner"), this.bannerAd_.destroy(), this.bannerAd_ = null) : (this.bannerAd_.hide(), this.BannerShow_ = !1, console.log("hide banner")));
      }, e.clearBanner = function () {
        this.bannerNormMap_.each(function (e, t, n) {
          n && n.destroy();
        }), this.bannerNormMap_.clear(), this.bannerRuleMap_.each(function (e, t, n) {
          n && n.destroy();
        }), this.bannerRuleMap_.clear(), this.delBanner(!0), console.log("clear all banner");
      }, e.bannerStat = function (e) {
        "" != this.bannerId_ && e && e.mode && e.targetAction && ("back" == e.mode && 3 == e.targetAction || "hide" == e.mode && e.targetAction);
      }, e.setBannerVisible = function (e) {
        0 == e && (this.delBanner(), this.bannervis = !1);
      }, e.CreatGameIcon = function () {}, e.setGameiconVisible = function (e) {
        a.G.isMingame && null != this.iconAd && (e ? this.iconAd.show() : this.iconAd.hide());
      }, e.sdkInfo = null, e.kinbtn = null, e.iskinbool = !0, e.islibaobool = !0, e.domain_ = "https://login.joyfulh.com/comLogin", e.ADTYPE = {
        Banner: {
          GAMEMENU: "adunit-423944b7b706ace8",
          GAMEING: "adunit-54ece1b1fae05a28",
          GAMEPAA: "adunit-815616b4ceaa6cfb",
          GAMESTA: "adunit-f2e9ffc4a0f8d78d"
        },
        Video: {
          QIAN: "adunit-7ae173e4dbce96d9",
          TEST: "adunit-8b5fcd7571eb96a4",
          LIBAO: "adunit-25c3c6f5b408dea9",
          RESD: "adunit-c93207236e0e2d5c"
        },
        InterAd: "adunit-028d4f9f5b91cf59"
      }, e.normShareTimestamp = 0, e.normShareSuccCallback = null, e.normShareFailCallback = null, e.bNormShareCancel = !1, e.adsRequestTimer = 0, e.interAd = null, e.bannerAd_M = null, e.gameClub_ = null, e.BannerShow_ = !1, e.bannerAd_ = null, e.bannerId_ = "", e.bannerRuleMap_ = new c.default(), e.bannerNormMap_ = new c.default(), e.bannerPreservedMap_ = new c.default(), e.preservedFailCbMap_ = new c.default(), e.preservedIdMap_ = new c.default(), e.replacedIdMap_ = new c.default(), e.failFlagMap_ = new c.default(), e.bannerRefreshCntMap_ = new c.default(), e.refreshRuleMap_ = new c.default(), e.bannervis = !1, e.iconAd = null, e;
    }();
    n.default = u, cc._RF.pop();
  }, {
    "../Game": "Game",
    "./audio_mgr": "audio_mgr",
    "./global_def": "global_def",
    "./statistic_tool": "statistic_tool",
    "./structure/hd_map": "hd_map"
  }]
}, {}, ["use_v2.0.x_cc.Toggle_event", "Game", "BuydouNode", "Dayloyer", "DouItem", "EndLayer", "GameStop", "Lestgotime", "LibaoLayer", "LodPanResult", "MayGetZhang", "Menu", "PoolMgr", "ScrellviewLike", "SenJiNode", "Setting", "ShopLayer", "ZhuangPen", "nav_item", "player", "road", "gamescene", "ChoiceLayer", "EquipItem", "EquipLayout", "Longtest", "NewAssignment", "NewAssitme", "Newsenjinode", "SqLayer", "TisiEquipLa", "choltme", "loadScene", "Storage", "audio_mgr", "event_mgr", "global_def", "http_req", "statistic_tool", "hd_map", "wx_util"]); 
 			}); 	require("subpackages/main/game.js");
 	
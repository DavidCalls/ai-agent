
	define("@babel/runtime/helpers/Arrayincludes.js", function(require, module, exports){ 			
Array.prototype.includes||Object.defineProperty(Array.prototype,"includes",{value:function(r,e){if(null==this)throw new TypeError('"this" is null or not defined');var t=Object(this),n=t.length>>>0;if(0==n)return!1;for(var i,o,a=0|e,u=Math.max(0<=a?a:n-Math.abs(a),0);u<n;){if((i=t[u])===(o=r)||"number"==typeof i&&"number"==typeof o&&isNaN(i)&&isNaN(o))return!0;u++}return!1}}); 
 			});
 		define("@babel/runtime/helpers/typeof.js", function(require, module, exports){ 			
function _typeof(o){return module.exports=_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			});
 		define("adapter-min.js", function(require, module, exports){ 			
"use strict";

var _typeof2 = require("@babel/runtime/helpers/typeof");
!function r(o, i, a) {
  function c(t, e) {
    if (!i[t]) {
      if (!o[t]) {
        var n = "function" == typeof require && require;
        if (!e && n) return n(t, !0);
        if (u) return u(t, !0);
        throw (e = new Error("Cannot find module '" + t + "'")).code = "MODULE_NOT_FOUND", e;
      }
      n = i[t] = {
        exports: {}
      }, o[t][0].call(n.exports, function (e) {
        return c(o[t][1][e] || e);
      }, n, n.exports, r, o, i, a);
    }
    return i[t].exports;
  }
  for (var u = "function" == typeof require && require, e = 0; e < a.length; e++) c(a[e]);
  return c;
}({
  1: [function (e, t, n) {}, {}],
  2: [function (e, t, n) {
    "use strict";

    function l(e) {
      return (l = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    var r = window.fsUtils,
      o = r.getUserDataPath,
      i = r.readJsonSync,
      c = r.makeDirSync,
      a = r.writeFileSync,
      f = r.copyFile,
      d = r.downloadFile,
      u = r.writeFile,
      s = r.deleteFile,
      p = r.rmdirSync,
      h = r.unzip,
      m = r.isOutOfStorage,
      y = !1,
      b = null,
      g = !1,
      v = [],
      w = [],
      _ = !1,
      E = 0,
      S = /^https?:\/\/.*/;
    cc.assetManager.cacheManager = t.exports = {
      cacheDir: "gamecaches",
      cachedFileName: "cacheList.json",
      cacheEnabled: !0,
      autoClear: !0,
      cacheInterval: 500,
      deleteInterval: 500,
      writeFileInterval: 2e3,
      outOfStorage: !1,
      tempFiles: null,
      cachedFiles: null,
      cacheQueue: {},
      version: "1.0",
      getCache: function getCache(e) {
        return this.cachedFiles.has(e) ? this.cachedFiles.get(e).url : "";
      },
      getTemp: function getTemp(e) {
        return this.tempFiles.has(e) ? this.tempFiles.get(e) : "";
      },
      init: function init() {
        this.cacheDir = o() + "/" + this.cacheDir;
        var e = this.cacheDir + "/" + this.cachedFileName,
          t = i(e);
        t instanceof Error || !t.version ? (t instanceof Error || p(this.cacheDir, !0), this.cachedFiles = new cc.AssetManager.Cache(), c(this.cacheDir, !0), a(e, JSON.stringify({
          files: this.cachedFiles._map,
          version: this.version
        }), "utf8")) : this.cachedFiles = new cc.AssetManager.Cache(t.files), this.tempFiles = new cc.AssetManager.Cache();
      },
      updateLastTime: function updateLastTime(e) {
        this.cachedFiles.has(e) && (this.cachedFiles.get(e).lastTime = Date.now());
      },
      _write: function _write() {
        g = !(b = null), u(this.cacheDir + "/" + this.cachedFileName, JSON.stringify({
          files: this.cachedFiles._map,
          version: this.version
        }), "utf8", function () {
          g = !1;
          for (var e = 0, t = w.length; e < t; e++) w[e]();
          w.length = 0, w.push.apply(w, v), v.length = 0;
        });
      },
      writeCacheFile: function writeCacheFile(e) {
        !b && (b = setTimeout(this._write.bind(this), this.writeFileInterval), !0 === g) ? e && v.push(e) : e && w.push(e);
      },
      _cache: function _cache() {
        var t,
          e,
          n = this,
          r = this;
        for (t in this.cacheQueue) {
          s = void 0, e = function e(_e) {
            if (y = !1, _e) {
              if (m(_e.message)) return r.outOfStorage = !0, void (r.autoClear && r.clearLRU());
            } else r.cachedFiles.add(t, {
              bundle: a,
              url: u,
              lastTime: c
            }), delete r.cacheQueue[t], r.writeCacheFile();
            cc.js.isEmptyObject(r.cacheQueue) || (y = !0, setTimeout(r._cache.bind(r), r.cacheInterval));
          }, s = n.cacheQueue[t], o = s.srcUrl, i = s.isCopy, a = s.cacheBundleRoot, c = Date.now().toString(), u = "", u = (a ? "".concat(n.cacheDir, "/").concat(a, "/") : "".concat(n.cacheDir, "/")).concat(c).concat(E++).concat(cc.path.extname(t)), i ? f(o, u, e) : d(o, u, null, e);
          var o,
            i,
            a,
            c,
            u,
            s = {
              v: void 0
            };
          if ("object" === l(s)) return s.v;
        }
        y = !1;
      },
      cacheFile: function cacheFile(e, t, n, r, o) {
        !(n = void 0 !== n ? n : this.cacheEnabled) || this.cacheQueue[e] || this.cachedFiles.has(e) || (this.cacheQueue[e] = {
          srcUrl: t,
          cacheBundleRoot: r,
          isCopy: o
        }, y) || (y = !0, this.outOfStorage ? y = !1 : setTimeout(this._cache.bind(this), this.cacheInterval));
      },
      clearCache: function clearCache() {
        var t = this,
          e = (p(this.cacheDir, !0), this.cachedFiles = new cc.AssetManager.Cache(), c(this.cacheDir, !0), this.cacheDir + "/" + this.cachedFileName);
        this.outOfStorage = !1, a(e, JSON.stringify({
          files: this.cachedFiles._map,
          version: this.version
        }), "utf8"), cc.assetManager.bundles.forEach(function (e) {
          S.test(e.base) && t.makeBundleFolder(e.name);
        });
      },
      clearLRU: function clearLRU() {
        if (!_) {
          _ = !0;
          var n = [],
            r = this;
          if (this.cachedFiles.forEach(function (t, e) {
            "internal" === t.bundle || r._isZipFile(e) && cc.assetManager.bundles.find(function (e) {
              return -1 !== e.base.indexOf(t.url);
            }) || n.push({
              originUrl: e,
              url: t.url,
              lastTime: t.lastTime
            });
          }), n.sort(function (e, t) {
            return e.lastTime - t.lastTime;
          }), n.length = Math.floor(n.length / 3), 0 !== n.length) {
            for (var e = 0, t = n.length; e < t; e++) this.cachedFiles.remove(n[e].originUrl);
            this.writeCacheFile(function () {
              setTimeout(function e() {
                var t = n.pop();
                r._isZipFile(t.originUrl) ? (p(t.url, !0), r._deleteFileCB()) : s(t.url, r._deleteFileCB.bind(r)), 0 < n.length ? setTimeout(e, r.deleteInterval) : _ = !1;
              }, r.deleteInterval);
            });
          }
        }
      },
      removeCache: function removeCache(e) {
        var t, n;
        this.cachedFiles.has(e) && (n = (t = this).cachedFiles.remove(e).url, this.writeCacheFile(function () {
          t._isZipFile(e) ? (p(n, !0), t._deleteFileCB()) : s(n, t._deleteFileCB.bind(t));
        }));
      },
      _deleteFileCB: function _deleteFileCB(e) {
        e || (this.outOfStorage = !1);
      },
      makeBundleFolder: function makeBundleFolder(e) {
        c(this.cacheDir + "/" + e, !0);
      },
      unzipAndCacheBundle: function unzipAndCacheBundle(t, e, n, r) {
        var o = Date.now().toString(),
          i = "".concat(this.cacheDir, "/").concat(n, "/").concat(o).concat(E++),
          a = this;
        c(i, !0), h(e, i, function (e) {
          e ? (p(i, !0), m(e.message) && (a.outOfStorage = !0, a.autoClear) && a.clearLRU(), r && r(e)) : (a.cachedFiles.add(t, {
            bundle: n,
            url: i,
            lastTime: o
          }), a.writeCacheFile(), r && r(null, i));
        });
      },
      _isZipFile: function _isZipFile(e) {
        return ".zip" === e.slice(-4);
      }
    };
  }, {}],
  3: [function (e, L, F) {
    "use strict";

    var r,
      f,
      d = e("../cache-manager"),
      e = window.fsUtils,
      p = e.fs,
      h = e.downloadFile,
      o = e.readText,
      i = e.readArrayBuffer,
      a = e.readJson,
      m = e.loadSubpackage,
      y = e.getUserDataPath,
      c = e.exists,
      b = /^https?:\/\/.*/,
      g = {},
      e = cc.assetManager.downloader,
      t = cc.assetManager.parser,
      n = cc.assetManager.presets,
      v = __globalAdapter.isSubContext,
      w = (e.maxConcurrency = 8, e.maxRequestsPerFrame = 64, n.scene.maxConcurrency = 10, n.scene.maxRequestsPerFrame = 64, {}),
      _ = {};
    function u(e, t, n) {
      "function" == typeof t && (n = t, t = null), b.test(e) ? n && n(new Error("Can not load remote scripts")) : (__cocos_require__(e), n && n(null));
    }
    function s(e, t, n) {
      "function" == typeof t && (n = t, t = null);
      t = cc.sys, t = (t.platform === t.TAOBAO || t.platform === t.TAOBAO_MINIGAME ? window.document : document).createElement("audio");
      t.src = e, n && n(null, t);
    }
    function l(r, t, o, e, i) {
      var n = R(r, o);
      n.inLocal ? t(n.url, o, i) : n.inCache ? (d.updateLastTime(r), t(n.url, o, function (e, t) {
        e && d.removeCache(r), i(e, t);
      })) : h(r, null, o.header, e, function (e, n) {
        e ? i(e, null) : t(n, o, function (e, t) {
          e || (d.tempFiles.add(r, n), d.cacheFile(r, n, o.cacheEnabled, o.__cacheBundleRoot__, !0)), i(e, t);
        });
      });
    }
    function E(e, t, n) {
      i(e, n);
    }
    function S(e, t, n) {
      o(e, n);
    }
    function x(e, t, n) {
      a(e, n);
    }
    var O = v ? function (e, t, n) {
        e = (e = R(e, t).url).slice(r.length + 1);
        t = __cocos_require__(cc.path.changeExtname(e, ".js"));
        n && n(null, t);
      } : function (e, t, n) {
        l(e, x, t, t.onFileProgress, n);
      },
      n = v ? function (e, t, n) {
        n(null, "Arial");
      } : function (e, t, n) {
        n(null, __globalAdapter.loadFont(e) || "Arial");
      };
    function T(t, e, n) {
      c(t, function (e) {
        e ? n(null, t) : n(new Error("file ".concat(t, " does not exist!")));
      });
    }
    function N(e, t, n) {
      l(e, T, t, t.onFileProgress, n);
    }
    function A(e, n, r) {
      i(e, function (e, t) {
        if (e) return r(e);
        P(t, n, r);
      });
    }
    function M(e, n, r) {
      i(e, function (e, t) {
        if (e) return r(e);
        D(t, n, r);
      });
    }
    function C(e, n, r) {
      i(e, function (e, t) {
        if (e) return r(e);
        k(t, n, r);
      });
    }
    var P = t.parsePVRTex,
      D = t.parseASTCTex,
      k = t.parsePKMTex;
    var j,
      I = v ? function (e, t, n) {
        n(null, e = R(e, t).url);
      } : N,
      R = (e.downloadDomAudio = s, e.downloadScript = u, t.parsePVRTex = A, t.parsePKMTex = C, t.parseASTCTex = M, e.register({
        ".js": u,
        ".mp3": N,
        ".ogg": N,
        ".wav": N,
        ".m4a": N,
        ".png": I,
        ".jpg": I,
        ".bmp": I,
        ".jpeg": I,
        ".gif": I,
        ".ico": I,
        ".tiff": I,
        ".image": I,
        ".webp": I,
        ".pvr": N,
        ".pkm": N,
        ".astc": N,
        ".font": N,
        ".eot": N,
        ".ttf": N,
        ".woff": N,
        ".svg": N,
        ".ttc": N,
        ".txt": N,
        ".xml": N,
        ".vsh": N,
        ".fsh": N,
        ".atlas": N,
        ".tmx": N,
        ".tsx": N,
        ".plist": N,
        ".fnt": N,
        ".json": O,
        ".ExportJson": N,
        ".binary": N,
        ".bin": N,
        ".dbbin": N,
        ".skel": N,
        ".mp4": N,
        ".avi": N,
        ".mov": N,
        ".mpg": N,
        ".mpeg": N,
        ".rm": N,
        ".rmvb": N,
        bundle: function bundle(e, t, a) {
          var n,
            o = cc.path.basename(e),
            r = t.version || cc.assetManager.downloader.bundleVers[o],
            i = r ? "".concat(r, ".") : "";
          if (w[o]) {
            var c = ((n = cc.sys).platform === n.TAOBAO_MINIGAME ? "" : "subpackages/").concat(o, "/config.").concat(i, "json"),
              u = function u() {
                O(c, t, function (e, t) {
                  var n, r;
                  (n = t) && ((r = cc.sys).platform === r.TAOBAO_MINIGAME ? n.base = "".concat(o, "/") : n.base = "subpackages/".concat(o, "/")), a(e, t);
                });
              };
            if (g[o]) return u();
            m(o, t.onFileProgress, function (e) {
              e ? a(e, null) : (g[o] = !0, u());
            });
          } else {
            b.test(e) || !v && e.startsWith(y()) ? (l = e, s = "src/scripts/".concat(o, "/index.js"), d.makeBundleFolder(o)) : _[o] ? (l = "".concat(f, "remote/").concat(o), s = "src/scripts/".concat(o, "/index.js"), d.makeBundleFolder(o)) : (l = "assets/".concat(o), s = "assets/".concat(o, "/index.js")), __cocos_require__(s), t.__cacheBundleRoot__ = o;
            var s,
              l,
              c = "".concat(l, "/config.").concat(r ? r + "." : "", "json");
            O(c, t, function (e, n) {
              var r, o, i;
              e ? a && a(e) : n.isZip ? (e = n.zipVersion, e = "".concat(l, "/res.").concat(e ? e + "." : "", "zip"), r = e, o = t, i = function i(e, t) {
                e ? a && a(e) : (n.base = t + "/res/", (e = cc.sys).platform === e.ALIPAY_GAME && e.os === e.OS_ANDROID && p.accessSync({
                  path: e = t + "res/"
                }).success && (n.base = e), a && a(null, n));
              }, (e = d.cachedFiles.get(r)) ? (d.updateLastTime(r), i && i(null, e.url)) : b.test(r) ? h(r, null, o.header, o.onFileProgress, function (e, t) {
                e ? i && i(e) : d.unzipAndCacheBundle(r, t, o.__cacheBundleRoot__, i);
              }) : d.unzipAndCacheBundle(r, r, o.__cacheBundleRoot__, i)) : (n.base = l + "/", a && a(null, n));
            });
          }
        },
        default: function _default(e, t, n) {
          l(e, S, t, t.onFileProgress, n);
        }
      }), t.register({
        ".png": e.downloadDomImage,
        ".jpg": e.downloadDomImage,
        ".bmp": e.downloadDomImage,
        ".jpeg": e.downloadDomImage,
        ".gif": e.downloadDomImage,
        ".ico": e.downloadDomImage,
        ".tiff": e.downloadDomImage,
        ".image": e.downloadDomImage,
        ".webp": e.downloadDomImage,
        ".pvr": A,
        ".pkm": C,
        ".astc": M,
        ".font": n,
        ".eot": n,
        ".ttf": n,
        ".woff": n,
        ".svg": n,
        ".ttc": n,
        ".mp3": s,
        ".ogg": s,
        ".wav": s,
        ".m4a": s,
        ".txt": S,
        ".xml": S,
        ".vsh": S,
        ".fsh": S,
        ".atlas": S,
        ".tmx": S,
        ".tsx": S,
        ".fnt": S,
        ".plist": function plist(e, t, r) {
          o(e, function (e, t) {
            var n = null;
            e || (n = cc.plistParser.parse(t)) || (e = new Error("parse failed")), r && r(e, n);
          });
        },
        ".binary": E,
        ".bin": E,
        ".dbbin": E,
        ".skel": E,
        ".ExportJson": x
      }), v ? function (e, t) {
        return {
          url: e = b.test(e) ? e : r + "/" + e
        };
      } : function (e, t) {
        var n = !1,
          r = !1;
        return !e.startsWith(y()) && b.test(e) ? t.reload || ((t = d.cachedFiles.get(e)) ? (r = !0, e = t.url) : (t = d.tempFiles.get(e)) && (n = !0, e = t)) : n = !0, {
          url: e,
          inLocal: n,
          inCache: r
        };
      });
    v ? (j = cc.assetManager.init, cc.assetManager.init = function (e) {
      j.call(cc.assetManager, e), r = e.subContextRoot || "";
    }) : (cc.assetManager.transformPipeline.append(function (e) {
      for (var t = e.output = e.input, n = 0, r = t.length; n < r; n++) {
        var o = t[n],
          i = o.options;
        o.config ? i.__cacheBundleRoot__ = o.config.name : "bundle" !== o.ext && (i.cacheEnabled = void 0 !== i.cacheEnabled && i.cacheEnabled);
      }
    }), j = cc.assetManager.init, cc.assetManager.init = function (e) {
      j.call(cc.assetManager, e), e.subpackages && e.subpackages.forEach(function (e) {
        return w[e] = "subpackages/" + e;
      }), e.remoteBundles && e.remoteBundles.forEach(function (e) {
        return _[e] = !0;
      }), (f = e.server || "") && !f.endsWith("/") && (f += "/"), d.init();
    });
  }, {
    "../cache-manager": 2
  }],
  4: [function (e, t, n) {
    "use strict";

    var r,
      o = cc._Audio;
    o && (r = o.prototype.getDuration, Object.assign(o.prototype, {
      _createElement: function _createElement() {
        var e = this._src._nativeAsset;
        this._element || (this._element = __globalAdapter.createInnerAudioContext()), this._element.src = e.src;
      },
      destroy: function destroy() {
        this._element && (this._element.destroy(), this._element = null);
      },
      setCurrentTime: function setCurrentTime(e) {
        var t = this;
        this._src && this._src._ensureLoaded(function () {
          t._element.seek(e);
        });
      },
      stop: function stop() {
        var e = this;
        this._src && this._src._ensureLoaded(function () {
          e._element.seek(0), e._element.stop(), e._unbindEnded(), e.emit("stop"), e._state = o.State.STOPPED;
        });
      },
      _bindEnded: function _bindEnded() {
        var e = this._element;
        e && e.onEnded && !this._onended._binded && (this._onended._binded = !0, e.onEnded(this._onended));
      },
      _unbindEnded: function _unbindEnded() {
        var e = this._element;
        e && e.offEnded && this._onended._binded && (this._onended._binded = !1, e.offEnded) && e.offEnded(this._onended);
      },
      getDuration: function getDuration() {
        return r.call(this) || (this._element ? this._element.duration : 0);
      },
      _touchToPlay: function _touchToPlay() {},
      _forceUpdatingState: function _forceUpdatingState() {}
    }));
  }, {}],
  5: [function (e, t, n) {
    "use strict";

    cc && cc.audioEngine && (cc.audioEngine._maxAudioInstance = 10);
  }, {}],
  6: [function (e, t, n) {
    "use strict";

    var r = cc.internal.inputManager,
      o = window.__globalAdapter;
    Object.assign(r, {
      setAccelerometerEnabled: function setAccelerometerEnabled(e) {
        var t = cc.director.getScheduler();
        t.enableForTarget(this), e ? (this._registerAccelerometerEvent(), t.scheduleUpdate(this)) : (this._unregisterAccelerometerEvent(), t.unscheduleUpdate(this));
      },
      _registerAccelerometerEvent: function _registerAccelerometerEvent() {
        this._accelCurTime = 0;
        var t = this;
        this._acceleration = new cc.Acceleration(), o.startAccelerometer(function (e) {
          t._acceleration.x = e.x, t._acceleration.y = e.y, t._acceleration.z = e.y;
        });
      },
      _unregisterAccelerometerEvent: function _unregisterAccelerometerEvent() {
        this._accelCurTime = 0, o.stopAccelerometer();
      }
    });
  }, {}],
  7: [function (e, t, n) {
    "use strict";

    function r() {
      s.call(this), this._eventListeners = {
        onKeyboardInput: null,
        onKeyboardConfirm: null,
        onKeyboardComplete: null
      };
    }
    var o, i, a, c, u, s;
    cc && cc.EditBox && (o = cc.EditBox, i = cc.js, a = o.KeyboardReturnType, u = c = null, s = o._ImplClass, i.extend(r, s), o._ImplClass = r, Object.assign(r.prototype, {
      init: function init(e) {
        e ? this._delegate = e : cc.error("EditBox init failed");
      },
      beginEditing: function beginEditing() {
        var t = this;
        this._editing || this._ensureKeyboardHide(function () {
          var e = t._delegate;
          t._showKeyboard(), t._registerKeyboardEvent(), t._editing = !0, u = t, e.editBoxEditingDidBegan();
        });
      },
      endEditing: function endEditing() {
        this._hideKeyboard();
        var e = this._eventListeners;
        e.onKeyboardComplete && e.onKeyboardComplete();
      },
      _registerKeyboardEvent: function _registerKeyboardEvent() {
        var n = this,
          r = this._delegate,
          e = this._eventListeners;
        e.onKeyboardInput = function (e) {
          r._string !== e.value && r.editBoxTextChanged(e.value);
        }, e.onKeyboardConfirm = function (e) {
          r.editBoxEditingReturn();
          var t = n._eventListeners;
          t.onKeyboardComplete && t.onKeyboardComplete(e);
        }, e.onKeyboardComplete = function (e) {
          n._editing = !1, u = null, n._unregisterKeyboardEvent(), e && e.value && r._string !== e.value && r.editBoxTextChanged(e.value), r.editBoxEditingDidEnded();
        }, __globalAdapter.onKeyboardInput(e.onKeyboardInput), __globalAdapter.onKeyboardConfirm(e.onKeyboardConfirm), __globalAdapter.onKeyboardComplete(e.onKeyboardComplete);
      },
      _unregisterKeyboardEvent: function _unregisterKeyboardEvent() {
        var e = this._eventListeners;
        e.onKeyboardInput && (__globalAdapter.offKeyboardInput(e.onKeyboardInput), e.onKeyboardInput = null), e.onKeyboardConfirm && (__globalAdapter.offKeyboardConfirm(e.onKeyboardConfirm), e.onKeyboardConfirm = null), e.onKeyboardComplete && (__globalAdapter.offKeyboardComplete(e.onKeyboardComplete), e.onKeyboardComplete = null);
      },
      _otherEditing: function _otherEditing() {
        return !!u && u !== this && u._editing;
      },
      _ensureKeyboardHide: function _ensureKeyboardHide(e) {
        var t = this._otherEditing();
        if (!t && !c) return e();
        c && clearTimeout(c), t && u.endEditing(), c = setTimeout(function () {
          c = null, e();
        }, 600);
      },
      _showKeyboard: function _showKeyboard() {
        var e = this._delegate,
          t = e.inputMode === o.InputMode.ANY,
          n = e.maxLength < 0 ? 65535 : e.maxLength;
        __globalAdapter.showKeyboard({
          defaultValue: e._string,
          maxLength: n,
          multiple: t,
          confirmHold: !1,
          confirmType: function (e) {
            switch (e) {
              case a.DEFAULT:
              case a.DONE:
                return "done";
              case a.SEND:
                return "send";
              case a.SEARCH:
                return "search";
              case a.GO:
                return "go";
              case a.NEXT:
                return "next";
            }
            return "done";
          }(e.returnType),
          success: function success(e) {},
          fail: function fail(e) {
            cc.warn(e.errMsg);
          }
        });
      },
      _hideKeyboard: function _hideKeyboard() {
        __globalAdapter.hideKeyboard({
          success: function success(e) {},
          fail: function fail(e) {
            cc.warn(e.errMsg);
          }
        });
      }
    }));
  }, {}],
  8: [function (e, t, n) {
    "use strict";

    var r = cc.internal.inputManager,
      o = cc.renderer,
      i = cc.game,
      a = cc.dynamicAtlasManager,
      c = i.run;
    Object.assign(i, {
      _banRunningMainLoop: __globalAdapter.isSubContext,
      _firstSceneLaunched: !1,
      run: function run() {
        var e = this;
        cc.director.once(cc.Director.EVENT_AFTER_SCENE_LAUNCH, function () {
          e._firstSceneLaunched = !0;
        }), c.apply(this, arguments);
      },
      setFrameRate: function setFrameRate(e) {
        this.config.frameRate = e, __globalAdapter.setPreferredFramesPerSecond ? __globalAdapter.setPreferredFramesPerSecond(e) : (this._intervalId && window.cancelAnimFrame(this._intervalId), this._intervalId = 0, this._paused = !0, this._setAnimFrame(), this._runMainLoop());
      },
      _runMainLoop: function _runMainLoop() {
        var e, _t, n, r, o, i;
        this._banRunningMainLoop || (n = (e = this).config, r = cc.director, o = !0, i = n.frameRate, cc.debug.setDisplayStats(n.showFPS), _t = function t() {
          e._paused || (e._intervalId = window.requestAnimFrame(_t), 30 === i && !__globalAdapter.setPreferredFramesPerSecond && (o = !o)) || r.mainLoop();
        }, e._intervalId = window.requestAnimFrame(_t), e._paused = !1);
      },
      _initRenderer: function _initRenderer() {
        var e, t;
        this._rendererInitialized || ((e = cc.sys).platform === e.TAOBAO || e.platform === e.TAOBAO_MINIGAME ? this.frame = this.container = window.document.createElement("DIV") : this.frame = this.container = document.createElement("DIV"), e = __globalAdapter.isSubContext ? window.sharedCanvas || __globalAdapter.getSharedCanvas() : e.platform === e.TAOBAO || e.platform === e.TAOBAO_MINIGAME ? window.canvas : canvas, this.canvas = e, this._determineRenderType(), this.renderType === this.RENDER_TYPE_WEBGL && (t = {
          stencil: !0,
          antialias: cc.macro.ENABLE_WEBGL_ANTIALIAS,
          alpha: cc.macro.ENABLE_TRANSPARENT_CANVAS,
          preserveDrawingBuffer: !1
        }, o.initWebGL(e, t), this._renderContext = o.device._gl, !cc.macro.CLEANUP_IMAGE_CACHE) && a && (a.enabled = !0), this._renderContext || (this.renderType = this.RENDER_TYPE_CANVAS, o.initCanvas(e), this._renderContext = o.device._ctx), this._rendererInitialized = !0);
      },
      _initEvents: function _initEvents() {
        var e = cc.sys,
          t = (this.config.registerSystemEvent && r.registerSystemEvent(this.canvas), !1);
        e.platform !== e.BYTEDANCE_GAME && (__globalAdapter.onAudioInterruptionEnd && __globalAdapter.onAudioInterruptionEnd(function () {
          cc.audioEngine && cc.audioEngine._restore();
        }), __globalAdapter.onAudioInterruptionBegin) && __globalAdapter.onAudioInterruptionBegin(function () {
          cc.audioEngine && cc.audioEngine._break();
        }), __globalAdapter.onShow && __globalAdapter.onShow(function (e) {
          t && (t = !1, i.renderType === i.RENDER_TYPE_WEBGL && i._renderContext.finish(), i.emit(i.EVENT_SHOW, e));
        }), __globalAdapter.onHide && __globalAdapter.onHide(function () {
          t || (t = !0, i.emit(i.EVENT_HIDE));
        }), this.on(i.EVENT_HIDE, function () {
          i.pause();
        }), this.on(i.EVENT_SHOW, function () {
          i.resume();
        });
      },
      end: function end() {}
    });
  }, {}],
  9: [function (e, t, n) {
    "use strict";

    var r = cc.internal.inputManager,
      o = {
        left: 0,
        top: 0,
        width: window.innerWidth,
        height: window.innerHeight
      };
    r && Object.assign(r, {
      _updateCanvasBoundingRect: function _updateCanvasBoundingRect() {},
      registerSystemEvent: function registerSystemEvent(e) {
        if (!this._isRegisterEvent) {
          this._glView = cc.view;
          var t,
            n = this,
            r = {
              onTouchStart: this.handleTouchesBegin,
              onTouchMove: this.handleTouchesMove,
              onTouchEnd: this.handleTouchesEnd,
              onTouchCancel: this.handleTouchesCancel
            };
          for (t in r) !function (e) {
            var t = r[e];
            __globalAdapter[e](function (e) {
              e.changedTouches && t.call(n, n.getTouchesByEvent(e, o));
            });
          }(t);
          this._isRegisterEvent = !0;
        }
      }
    });
  }, {}],
  10: [function (e, t, n) {
    "use strict";

    Object.assign(cc.screen, {
      autoFullScreen: function autoFullScreen(e, t) {}
    });
  }, {}],
  11: [function (e, t, n) {
    "use strict";

    var r = cc.Texture2D;
    r && Object.assign(r.prototype, {
      initWithElement: function initWithElement(e) {
        e && (this._image = e, this.handleLoadedTexture());
      }
    });
  }, {}],
  12: [function (e, t, n) {
    "use strict";

    t.exports = function (e, t) {
      var n = (t = t || __globalAdapter.getSystemInfoSync()).language || "",
        r = t.system || "iOS",
        o = t.platform || "iOS",
        n = (e.isNative = !1, e.isBrowser = !1, e.isMobile = !0, e.language = n.substr(0, 2), e.languageCode = n.toLowerCase(), "android" === (o = o.toLowerCase()) ? e.os = e.OS_ANDROID : "ios" === o && (e.os = e.OS_IOS), r = r.toLowerCase(), /[\d\.]+/.exec(r = "android p" === r ? "android p 9.0" : r)),
        o = (e.osVersion = n ? n[0] : r, e.osMainVersion = parseInt(e.osVersion), e.browserType = null, e.browserVersion = null, t.windowWidth),
        n = t.windowHeight,
        r = t.pixelRatio || 1,
        t = (e.windowPixelResolution = {
          width: r * o,
          height: r * n
        }, e.localStorage = window.localStorage, !__globalAdapter.isSubContext),
        o = !1;
      try {
        o = document.createElement("canvas").toDataURL("image/webp").startsWith("data:image/webp");
      } catch (e) {}
      e.capabilities = {
        canvas: !0,
        opengl: !!t,
        webp: o
      }, e.__audioSupport = {
        ONLY_ONE: !1,
        WEB_AUDIO: !1,
        DELAY_CREATE_CTX: !1,
        format: [".mp3"]
      };
    };
  }, {}],
  13: [function (e, t, n) {
    "use strict";

    t.exports = function (e) {
      e._setupContainer = function (e, t, n) {
        var r = e._devicePixelRatio = 1;
        e.isRetinaEnabled() && (r = e._devicePixelRatio = Math.min(e._maxPixelRatio, window.devicePixelRatio || 1)), __globalAdapter.isSubContext || (n *= r, (e = cc.game.canvas).width === (t *= r) && e.height === n) || (e.width = t, e.height = n);
      };
    };
  }, {}],
  14: [function (e, t, n) {
    "use strict";

    t.exports = function (e) {
      Object.assign(e, {
        _adjustViewportMeta: function _adjustViewportMeta() {},
        setRealPixelResolution: function setRealPixelResolution(e, t, n) {
          this.setDesignResolutionSize(e, t, n);
        },
        enableAutoFullScreen: function enableAutoFullScreen(e) {
          cc.warn("cc.view.enableAutoFullScreen() is not supported on minigame platform.");
        },
        isAutoFullScreenEnabled: function isAutoFullScreenEnabled() {
          return !1;
        },
        setCanvasSize: function setCanvasSize() {
          cc.warn("cc.view.setCanvasSize() is not supported on minigame platform.");
        },
        setFrameSize: function setFrameSize() {
          cc.warn("frame size is readonly on minigame platform.");
        },
        _initFrameSize: function _initFrameSize() {
          var e,
            t = this._frameSize;
          __globalAdapter.isSubContext ? (e = window.sharedCanvas || __globalAdapter.getSharedCanvas(), t.width = e.width, t.height = e.height) : (t.width = window.innerWidth, t.height = window.innerHeight);
        }
      });
    };
  }, {}],
  15: [function (e, t, n) {
    "use strict";

    var r = window.__globalAdapter;
    Object.assign(r, {
      adaptSys: e("./BaseSystemInfo"),
      adaptView: e("./View"),
      adaptContainerStrategy: e("./ContainerStrategy")
    });
  }, {
    "./BaseSystemInfo": 12,
    "./ContainerStrategy": 13,
    "./View": 14
  }],
  16: [function (e, t, n) {
    "use strict";

    e("./Audio"), e("./AudioEngine"), e("./DeviceMotionEvent"), e("./Editbox"), e("./Game"), e("./InputManager"), e("./AssetManager"), e("./Screen"), e("./Texture2D"), e("./misc");
  }, {
    "./AssetManager": 3,
    "./Audio": 4,
    "./AudioEngine": 5,
    "./DeviceMotionEvent": 6,
    "./Editbox": 7,
    "./Game": 8,
    "./InputManager": 9,
    "./Screen": 10,
    "./Texture2D": 11,
    "./misc": 17
  }],
  17: [function (e, t, n) {
    "use strict";

    cc.macro.DOWNLOAD_MAX_CONCURRENT = 10;
  }, {}],
  18: [function (e, t, n) {
    "use strict";

    var r = {
      cloneMethod: function cloneMethod(e, t, n, r) {
        t[n] && (e[r = r || n] = t[n].bind(t));
      },
      encode: function encode(e) {
        for (var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", n = String(e), r = "", o = 0, i = void 0; n.charAt(0 | o) || (t = "=", o % 1);) {
          o += .75;
          var a = n.charCodeAt(o);
          if (255 < a) throw new Error('"btoa" failed');
          i = i << 8 | a;
          r += t.charAt(63 & i >> 8 - o % 1 * 8);
        }
        return r;
      },
      decode: function decode(e) {
        for (var t, n, r = "", o = String(e).replace(/[=]+$/, ""), i = 0, a = 0; n = o.charAt(a);) a += 1, ~(n = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=".indexOf(n)) && (t = i % 4 ? 64 * t + n : n, i++ % 4) && (r += String.fromCharCode(255 & t >> (-2 * i & 6)));
        return r;
      },
      arrayBufferToBase64: function arrayBufferToBase64(e) {
        return r.encode(r.arrayBufferToString(e));
      },
      base64ToArrayBuffer: function base64ToArrayBuffer(e) {
        return r.stringToArrayBuffer(r.decode(e));
      },
      arrayBufferToString: function arrayBufferToString(e) {
        for (var t = "", n = new Uint8Array(e), r = n.byteLength, o = 0; o < r; o++) t += String.fromCharCode(n[o]);
        return t;
      },
      stringToArrayBuffer: function stringToArrayBuffer(e) {
        for (var t = e.length, n = new Uint8Array(t), r = 0; r < t; r++) n[r] = e.charCodeAt(r);
        return n.buffer;
      }
    };
    t.exports = r;
  }, {}],
  19: [function (e, t, n) {
    "use strict";

    function r(e) {
      this.options = e || {
        locator: {}
      };
    }
    function s() {
      this.cdata = !1;
    }
    function l(e, t) {
      t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber;
    }
    function f(e) {
      if (e) return "\n@" + (e.systemId || "") + "#[line:" + e.lineNumber + ",col:" + e.columnNumber + "]";
    }
    function o(e, t, n) {
      return "string" == typeof e ? e.substr(t, n) : e.length >= t + n || t ? new java.lang.String(e, t, n) + "" : e;
    }
    function d(e, t) {
      (e.currentElement || e.doc).appendChild(t);
    }
    r.prototype.parseFromString = function (e, t) {
      var n = this.options,
        r = new h(),
        o = n.domBuilder || new s(),
        i = n.errorHandler,
        a = n.locator,
        c = n.xmlns || {},
        t = /\/x?html?$/.test(t),
        u = t ? p.entityMap : {
          lt: "<",
          gt: ">",
          amp: "&",
          quot: '"',
          apos: "'"
        };
      return a && o.setDocumentLocator(a), r.errorHandler = function (r, e, o) {
        if (!r) {
          if (e instanceof s) return e;
          r = e;
        }
        var i = {},
          a = r instanceof Function;
        function t(t) {
          var n = r[t];
          !n && a && (n = 2 == r.length ? function (e) {
            r(t, e);
          } : r), i[t] = n ? function (e) {
            n("[xmldom " + t + "]\t" + e + f(o));
          } : function () {};
        }
        return o = o || {}, t("warning"), t("error"), t("fatalError"), i;
      }(i, o, a), r.domBuilder = n.domBuilder || o, t && (c[""] = "http://www.w3.org/1999/xhtml"), c.xml = c.xml || "http://www.w3.org/XML/1998/namespace", e ? r.parse(e, c, u) : r.errorHandler.error("invalid doc source"), o.doc;
    }, s.prototype = {
      startDocument: function startDocument() {
        this.doc = new i().createDocument(null, null, null), this.locator && (this.doc.documentURI = this.locator.systemId);
      },
      startElement: function startElement(e, t, n, r) {
        var o = this.doc,
          i = o.createElementNS(e, n || t),
          a = r.length;
        d(this, i), this.currentElement = i, this.locator && l(this.locator, i);
        for (var c = 0; c < a; c++) {
          var e = r.getURI(c),
            u = r.getValue(c),
            n = r.getQName(c),
            s = o.createAttributeNS(e, n);
          this.locator && l(r.getLocator(c), s), s.value = s.nodeValue = u, i.setAttributeNode(s);
        }
      },
      endElement: function endElement(e, t, n) {
        var r = this.currentElement;
        r.tagName;
        this.currentElement = r.parentNode;
      },
      startPrefixMapping: function startPrefixMapping(e, t) {},
      endPrefixMapping: function endPrefixMapping(e) {},
      processingInstruction: function processingInstruction(e, t) {
        e = this.doc.createProcessingInstruction(e, t);
        this.locator && l(this.locator, e), d(this, e);
      },
      ignorableWhitespace: function ignorableWhitespace(e, t, n) {},
      characters: function characters(e, t, n) {
        var r;
        (e = o.apply(this, arguments)) && (r = this.cdata ? this.doc.createCDATASection(e) : this.doc.createTextNode(e), this.currentElement ? this.currentElement.appendChild(r) : /^\s*$/.test(e) && this.doc.appendChild(r), this.locator) && l(this.locator, r);
      },
      skippedEntity: function skippedEntity(e) {},
      endDocument: function endDocument() {
        this.doc.normalize();
      },
      setDocumentLocator: function setDocumentLocator(e) {
        (this.locator = e) && (e.lineNumber = 0);
      },
      comment: function comment(e, t, n) {
        e = o.apply(this, arguments);
        e = this.doc.createComment(e);
        this.locator && l(this.locator, e), d(this, e);
      },
      startCDATA: function startCDATA() {
        this.cdata = !0;
      },
      endCDATA: function endCDATA() {
        this.cdata = !1;
      },
      startDTD: function startDTD(e, t, n) {
        var r = this.doc.implementation;
        r && r.createDocumentType && (r = r.createDocumentType(e, t, n), this.locator && l(this.locator, r), d(this, r));
      },
      warning: function warning(e) {
        console.warn("[xmldom warning]\t" + e, f(this.locator));
      },
      error: function error(e) {
        console.error("[xmldom error]\t" + e, f(this.locator));
      },
      fatalError: function fatalError(e) {
        throw console.error("[xmldom fatalError]\t" + e, f(this.locator)), e;
      }
    }, "endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl".replace(/\w+/g, function (e) {
      s.prototype[e] = function () {
        return null;
      };
    });
    var p = e("./entities"),
      h = e("./sax").XMLReader,
      i = n.DOMImplementation = e("./dom").DOMImplementation;
    n.XMLSerializer = e("./dom").XMLSerializer, n.DOMParser = r;
  }, {
    "./dom": 20,
    "./entities": 21,
    "./sax": 22
  }],
  20: [function (L, F, e) {
    "use strict";

    function d(e) {
      return (d = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function t(e, t) {
      for (var n in e) t[n] = e[n];
    }
    function n(e, t) {
      var n = e.prototype;
      if (!(n instanceof t)) {
        var r,
          o = function o() {};
        for (r in o.prototype = t.prototype, o = new o(), n) o[r] = n[r];
        e.prototype = n = o;
      }
      n.constructor != e && ("function" != typeof e && console.error("unknow Class:" + e), n.constructor = e);
    }
    var r,
      o = {},
      i = (o.ELEMENT_NODE = 1, o.ATTRIBUTE_NODE = 2, o.TEXT_NODE = 3, o.CDATA_SECTION_NODE = 4, o.ENTITY_REFERENCE_NODE = 5, o.ENTITY_NODE = 6, o.PROCESSING_INSTRUCTION_NODE = 7, o.COMMENT_NODE = 8, o.DOCUMENT_NODE = 9, o.DOCUMENT_TYPE_NODE = 10, o.DOCUMENT_FRAGMENT_NODE = 11, o.NOTATION_NODE = 12, {}),
      a = {};
    i.INDEX_SIZE_ERR = (a[1] = "Index size error", 1), i.DOMSTRING_SIZE_ERR = (a[2] = "DOMString size error", 2), i.HIERARCHY_REQUEST_ERR = (a[3] = "Hierarchy request error", 3), i.WRONG_DOCUMENT_ERR = (a[4] = "Wrong document", 4), i.INVALID_CHARACTER_ERR = (a[5] = "Invalid character", 5), i.NO_DATA_ALLOWED_ERR = (a[6] = "No data allowed", 6), i.NO_MODIFICATION_ALLOWED_ERR = (a[7] = "No modification allowed", 7), i.NOT_FOUND_ERR = (a[8] = "Not found", 8), i.NOT_SUPPORTED_ERR = (a[9] = "Not supported", 9), i.INUSE_ATTRIBUTE_ERR = (a[10] = "Attribute in use", 10), i.INVALID_STATE_ERR = (a[11] = "Invalid state", 11), i.SYNTAX_ERR = (a[12] = "Syntax error", 12), i.INVALID_MODIFICATION_ERR = (a[13] = "Invalid modification", 13), i.NAMESPACE_ERR = (a[14] = "Invalid namespace", 14), i.INVALID_ACCESS_ERR = (a[15] = "Invalid access", 15);
    function c(e, t) {
      var n;
      return t instanceof Error ? n = t : (n = this, Error.call(this, a[e]), this.message = a[e], Error.captureStackTrace && Error.captureStackTrace(this, c)), n.code = e, t && (this.message = this.message + ": " + t), n;
    }
    function p() {}
    function u(e, t) {
      this._node = e, this._refresh = t, s(this);
    }
    function s(e) {
      var t = e._node._inc || e._node.ownerDocument._inc;
      if (e._inc != t) {
        var n,
          r = e._refresh(e._node);
        for (n in V(e, "length", r.length), r) e[n] = r[n];
        e._inc = t;
      }
    }
    function h() {}
    function l(e, t) {
      for (var n = e.length; n--;) if (e[n] === t) return n;
    }
    function f(e, t, n, r) {
      r ? t[l(t, r)] = n : t[t.length++] = n, e && (t = (n.ownerElement = e).ownerDocument) && (r && _(t, e, r), r = e, e = n, (n = t) && n._inc++, "http://www.w3.org/2000/xmlns/" == e.namespaceURI) && (r._nsMap[e.prefix ? e.localName : ""] = e.value);
    }
    function m(e, t, n) {
      var r = l(t, n);
      if (!(0 <= r)) throw c(8, new Error(e.tagName + "@" + n));
      for (var o, i = t.length - 1; r < i;) t[r] = t[++r];
      t.length = i, e && (o = e.ownerDocument) && (_(o, e, n), n.ownerElement = null);
    }
    function y(e) {
      if (this._features = {}, e) for (var t in e) this._features = e[t];
    }
    function b() {}
    function g(e) {
      return ("<" == e ? "&lt;" : ">" == e && "&gt;") || ("&" == e ? "&amp;" : '"' == e && "&quot;") || "&#" + e.charCodeAt() + ";";
    }
    function v(e, t) {
      if (t(e)) return 1;
      if (e = e.firstChild) do {
        if (v(e, t)) return 1;
      } while (e = e.nextSibling);
    }
    function w() {}
    function _(e, t, n) {
      e && e._inc++, "http://www.w3.org/2000/xmlns/" == n.namespaceURI && delete t._nsMap[n.prefix ? n.localName : ""];
    }
    function E(e, t, n) {
      if (e && e._inc) {
        e._inc++;
        var r = t.childNodes;
        if (n) r[r.length++] = n;else {
          for (var o = t.firstChild, i = 0; o;) o = (r[i++] = o).nextSibling;
          r.length = i;
        }
      }
    }
    function S(e, t) {
      var n = t.previousSibling,
        r = t.nextSibling;
      return n ? n.nextSibling = r : e.firstChild = r, r ? r.previousSibling = n : e.lastChild = n, E(e.ownerDocument, e), t;
    }
    function x(e, t, n) {
      var r = t.parentNode;
      if (r && r.removeChild(t), 11 === t.nodeType) {
        var o = t.firstChild;
        if (null == o) return t;
        var i = t.lastChild;
      } else o = i = t;
      r = n ? n.previousSibling : e.lastChild;
      for (o.previousSibling = r, i.nextSibling = n, r ? r.nextSibling = o : e.firstChild = o, null == n ? e.lastChild = i : n.previousSibling = i; o.parentNode = e, o !== i && (o = o.nextSibling););
      return E(e.ownerDocument || e, e), 11 == t.nodeType && (t.firstChild = t.lastChild = null), t;
    }
    function O() {
      this._nsMap = {};
    }
    function T() {}
    function N() {}
    function A() {}
    function M() {}
    function C() {}
    function P() {}
    function k() {}
    function B() {}
    function D() {}
    function j() {}
    function I() {}
    function H() {}
    function U(e, t) {
      var n,
        r = [],
        o = 9 == this.nodeType && this.documentElement || this,
        i = o.prefix,
        a = o.namespaceURI;
      return R(this, r, e, t, n = a && null == i && null == o.lookupPrefix(a) ? [{
        namespace: a,
        prefix: null
      }] : n), r.join("");
    }
    function W(e, t, n) {
      var r = e.prefix || "",
        o = e.namespaceURI;
      if ((r || o) && ("xml" !== r || "http://www.w3.org/XML/1998/namespace" !== o) && "http://www.w3.org/2000/xmlns/" != o) {
        for (var i = n.length; i--;) {
          var a = n[i];
          if (a.prefix == r) return a.namespace != o;
        }
        return 1;
      }
    }
    function R(e, t, n, r, o) {
      if (r) {
        if (!(e = r(e))) return;
        if ("string" == typeof e) return void t.push(e);
      }
      switch (e.nodeType) {
        case 1:
          o = o || [];
          var i = e.attributes,
            a = i.length,
            c = e.firstChild,
            u = e.tagName;
          n = "http://www.w3.org/1999/xhtml" === e.namespaceURI || n, t.push("<", u);
          for (var s = 0; s < a; s++) "xmlns" == (l = i.item(s)).prefix ? o.push({
            prefix: l.localName,
            namespace: l.value
          }) : "xmlns" == l.nodeName && o.push({
            prefix: "",
            namespace: l.value
          });
          for (var l, f, d, s = 0; s < a; s++) W(l = i.item(s), 0, o) && (f = l.prefix || "", d = l.namespaceURI, t.push(f ? " xmlns:" + f : " xmlns", '="', d, '"'), o.push({
            prefix: f,
            namespace: d
          })), R(l, t, n, r, o);
          if (W(e, 0, o) && (f = e.prefix || "", d = e.namespaceURI, t.push(f ? " xmlns:" + f : " xmlns", '="', d, '"'), o.push({
            prefix: f,
            namespace: d
          })), c || n && !/^(?:meta|link|img|br|hr|input)$/i.test(u)) {
            if (t.push(">"), n && /^script$/i.test(u)) for (; c;) c.data ? t.push(c.data) : R(c, t, n, r, o), c = c.nextSibling;else for (; c;) R(c, t, n, r, o), c = c.nextSibling;
            t.push("</", u, ">");
          } else t.push("/>");
          return;
        case 9:
        case 11:
          for (c = e.firstChild; c;) R(c, t, n, r, o), c = c.nextSibling;
          return;
        case 2:
          return t.push(" ", e.name, '="', e.value.replace(/[<&"]/g, g), '"');
        case 3:
          return t.push(e.data.replace(/[<&]/g, g));
        case 4:
          return t.push("<![CDATA[", e.data, "]]>");
        case 8:
          return t.push("\x3c!--", e.data, "--\x3e");
        case 10:
          var u = e.publicId,
            p = e.systemId;
          return t.push("<!DOCTYPE ", e.name), void (u ? (t.push(' PUBLIC "', u), p && "." != p && t.push('" "', p), t.push('">')) : p && "." != p ? t.push(' SYSTEM "', p, '">') : ((u = e.internalSubset) && t.push(" [", u, "]"), t.push(">")));
        case 7:
          return t.push("<?", e.target, " ", e.data, "?>");
        case 5:
          return t.push("&", e.nodeName, ";");
        default:
          t.push("??", e.nodeName);
      }
    }
    function V(e, t, n) {
      e[t] = n;
    }
    c.prototype = Error.prototype, t(i, c), p.prototype = {
      length: 0,
      item: function item(e) {
        return this[e] || null;
      },
      toString: function toString(e, t) {
        for (var n = [], r = 0; r < this.length; r++) R(this[r], n, e, t);
        return n.join("");
      }
    }, u.prototype.item = function (e) {
      return s(this), this[e];
    }, n(u, p), h.prototype = {
      length: 0,
      item: p.prototype.item,
      getNamedItem: function getNamedItem(e) {
        for (var t = this.length; t--;) {
          var n = this[t];
          if (n.nodeName == e) return n;
        }
      },
      setNamedItem: function setNamedItem(e) {
        var t = e.ownerElement;
        if (t && t != this._ownerElement) throw new c(10);
        t = this.getNamedItem(e.nodeName);
        return f(this._ownerElement, this, e, t), t;
      },
      setNamedItemNS: function setNamedItemNS(e) {
        var t = e.ownerElement;
        if (t && t != this._ownerElement) throw new c(10);
        return t = this.getNamedItemNS(e.namespaceURI, e.localName), f(this._ownerElement, this, e, t), t;
      },
      removeNamedItem: function removeNamedItem(e) {
        e = this.getNamedItem(e);
        return m(this._ownerElement, this, e), e;
      },
      removeNamedItemNS: function removeNamedItemNS(e, t) {
        e = this.getNamedItemNS(e, t);
        return m(this._ownerElement, this, e), e;
      },
      getNamedItemNS: function getNamedItemNS(e, t) {
        for (var n = this.length; n--;) {
          var r = this[n];
          if (r.localName == t && r.namespaceURI == e) return r;
        }
        return null;
      }
    }, y.prototype = {
      hasFeature: function hasFeature(e, t) {
        e = this._features[e.toLowerCase()];
        return !(!e || t && !(t in e));
      },
      createDocument: function createDocument(e, t, n) {
        var r = new w();
        return r.implementation = this, r.childNodes = new p(), (r.doctype = n) && r.appendChild(n), t && (n = r.createElementNS(e, t), r.appendChild(n)), r;
      },
      createDocumentType: function createDocumentType(e, t, n) {
        var r = new P();
        return r.name = e, r.nodeName = e, r.publicId = t, r.systemId = n, r;
      }
    }, b.prototype = {
      firstChild: null,
      lastChild: null,
      previousSibling: null,
      nextSibling: null,
      attributes: null,
      parentNode: null,
      childNodes: null,
      ownerDocument: null,
      nodeValue: null,
      namespaceURI: null,
      prefix: null,
      localName: null,
      insertBefore: function insertBefore(e, t) {
        return x(this, e, t);
      },
      replaceChild: function replaceChild(e, t) {
        this.insertBefore(e, t), t && this.removeChild(t);
      },
      removeChild: function removeChild(e) {
        return S(this, e);
      },
      appendChild: function appendChild(e) {
        return this.insertBefore(e, null);
      },
      hasChildNodes: function hasChildNodes() {
        return null != this.firstChild;
      },
      cloneNode: function cloneNode(e) {
        return function e(t, n, r) {
          var o = new n.constructor();
          for (var i in n) {
            var a = n[i];
            "object" != d(a) && a != o[i] && (o[i] = a);
          }
          n.childNodes && (o.childNodes = new p());
          o.ownerDocument = t;
          switch (o.nodeType) {
            case 1:
              var c = n.attributes,
                u = o.attributes = new h(),
                s = c.length;
              u._ownerElement = o;
              for (var l = 0; l < s; l++) o.setAttributeNode(e(t, c.item(l), !0));
              break;
            case 2:
              r = !0;
          }
          if (r) for (var f = n.firstChild; f;) o.appendChild(e(t, f, r)), f = f.nextSibling;
          return o;
        }(this.ownerDocument || this, this, e);
      },
      normalize: function normalize() {
        for (var e = this.firstChild; e;) {
          var t = e.nextSibling;
          t && 3 == t.nodeType && 3 == e.nodeType ? (this.removeChild(t), e.appendData(t.data)) : (e.normalize(), e = t);
        }
      },
      isSupported: function isSupported(e, t) {
        return this.ownerDocument.implementation.hasFeature(e, t);
      },
      hasAttributes: function hasAttributes() {
        return 0 < this.attributes.length;
      },
      lookupPrefix: function lookupPrefix(e) {
        for (var t = this; t;) {
          var n = t._nsMap;
          if (n) for (var r in n) if (n[r] == e) return r;
          t = 2 == t.nodeType ? t.ownerDocument : t.parentNode;
        }
        return null;
      },
      lookupNamespaceURI: function lookupNamespaceURI(e) {
        for (var t = this; t;) {
          var n = t._nsMap;
          if (n && e in n) return n[e];
          t = 2 == t.nodeType ? t.ownerDocument : t.parentNode;
        }
        return null;
      },
      isDefaultNamespace: function isDefaultNamespace(e) {
        return null == this.lookupPrefix(e);
      }
    }, t(o, b), t(o, b.prototype), w.prototype = {
      nodeName: "#document",
      nodeType: 9,
      doctype: null,
      documentElement: null,
      _inc: 1,
      insertBefore: function insertBefore(e, t) {
        if (11 == e.nodeType) for (var n = e.firstChild; n;) {
          var r = n.nextSibling;
          this.insertBefore(n, t), n = r;
        } else null == this.documentElement && 1 == e.nodeType && (this.documentElement = e), x(this, e, t), e.ownerDocument = this;
        return e;
      },
      removeChild: function removeChild(e) {
        return this.documentElement == e && (this.documentElement = null), S(this, e);
      },
      importNode: function importNode(e, t) {
        return function e(t, n, r) {
          var o;
          switch (n.nodeType) {
            case 1:
              (o = n.cloneNode(!1)).ownerDocument = t;
            case 11:
              break;
            case 2:
              r = !0;
          }
          o = o || n.cloneNode(!1);
          o.ownerDocument = t;
          o.parentNode = null;
          if (r) for (var i = n.firstChild; i;) o.appendChild(e(t, i, r)), i = i.nextSibling;
          return o;
        }(this, e, t);
      },
      getElementById: function getElementById(t) {
        var n = null;
        return v(this.documentElement, function (e) {
          if (1 == e.nodeType && e.getAttribute("id") == t) return n = e, !0;
        }), n;
      },
      createElement: function createElement(e) {
        var t = new O();
        return t.ownerDocument = this, t.nodeName = e, t.tagName = e, t.childNodes = new p(), (t.attributes = new h())._ownerElement = t;
      },
      createDocumentFragment: function createDocumentFragment() {
        var e = new j();
        return e.ownerDocument = this, e.childNodes = new p(), e;
      },
      createTextNode: function createTextNode(e) {
        var t = new A();
        return t.ownerDocument = this, t.appendData(e), t;
      },
      createComment: function createComment(e) {
        var t = new M();
        return t.ownerDocument = this, t.appendData(e), t;
      },
      createCDATASection: function createCDATASection(e) {
        var t = new C();
        return t.ownerDocument = this, t.appendData(e), t;
      },
      createProcessingInstruction: function createProcessingInstruction(e, t) {
        var n = new I();
        return n.ownerDocument = this, n.tagName = n.target = e, n.nodeValue = n.data = t, n;
      },
      createAttribute: function createAttribute(e) {
        var t = new T();
        return t.ownerDocument = this, t.name = e, t.nodeName = e, t.localName = e, t.specified = !0, t;
      },
      createEntityReference: function createEntityReference(e) {
        var t = new D();
        return t.ownerDocument = this, t.nodeName = e, t;
      },
      createElementNS: function createElementNS(e, t) {
        var n = new O(),
          r = t.split(":"),
          o = n.attributes = new h();
        return n.childNodes = new p(), n.ownerDocument = this, n.nodeName = t, n.tagName = t, n.namespaceURI = e, 2 == r.length ? (n.prefix = r[0], n.localName = r[1]) : n.localName = t, o._ownerElement = n;
      },
      createAttributeNS: function createAttributeNS(e, t) {
        var n = new T(),
          r = t.split(":");
        return n.ownerDocument = this, n.nodeName = t, n.name = t, n.namespaceURI = e, n.specified = !0, 2 == r.length ? (n.prefix = r[0], n.localName = r[1]) : n.localName = t, n;
      }
    }, n(w, b), w.prototype.getElementsByTagName = (O.prototype = {
      nodeType: 1,
      hasAttribute: function hasAttribute(e) {
        return null != this.getAttributeNode(e);
      },
      getAttribute: function getAttribute(e) {
        e = this.getAttributeNode(e);
        return e && e.value || "";
      },
      getAttributeNode: function getAttributeNode(e) {
        return this.attributes.getNamedItem(e);
      },
      setAttribute: function setAttribute(e, t) {
        e = this.ownerDocument.createAttribute(e);
        e.value = e.nodeValue = "" + t, this.setAttributeNode(e);
      },
      removeAttribute: function removeAttribute(e) {
        e = this.getAttributeNode(e);
        e && this.removeAttributeNode(e);
      },
      appendChild: function appendChild(e) {
        return 11 === e.nodeType ? this.insertBefore(e, null) : (t = this, (n = (e = e).parentNode) && (r = t.lastChild, n.removeChild(e), r = t.lastChild), r = t.lastChild, e.parentNode = t, e.previousSibling = r, e.nextSibling = null, r ? r.nextSibling = e : t.firstChild = e, t.lastChild = e, E(t.ownerDocument, t, e), e);
        var t, n, r;
      },
      setAttributeNode: function setAttributeNode(e) {
        return this.attributes.setNamedItem(e);
      },
      setAttributeNodeNS: function setAttributeNodeNS(e) {
        return this.attributes.setNamedItemNS(e);
      },
      removeAttributeNode: function removeAttributeNode(e) {
        return this.attributes.removeNamedItem(e.nodeName);
      },
      removeAttributeNS: function removeAttributeNS(e, t) {
        e = this.getAttributeNodeNS(e, t);
        e && this.removeAttributeNode(e);
      },
      hasAttributeNS: function hasAttributeNS(e, t) {
        return null != this.getAttributeNodeNS(e, t);
      },
      getAttributeNS: function getAttributeNS(e, t) {
        e = this.getAttributeNodeNS(e, t);
        return e && e.value || "";
      },
      setAttributeNS: function setAttributeNS(e, t, n) {
        e = this.ownerDocument.createAttributeNS(e, t);
        e.value = e.nodeValue = "" + n, this.setAttributeNode(e);
      },
      getAttributeNodeNS: function getAttributeNodeNS(e, t) {
        return this.attributes.getNamedItemNS(e, t);
      },
      getElementsByTagName: function getElementsByTagName(r) {
        return new u(this, function (t) {
          var n = [];
          return v(t, function (e) {
            e === t || 1 != e.nodeType || "*" !== r && e.tagName != r || n.push(e);
          }), n;
        });
      },
      getElementsByTagNameNS: function getElementsByTagNameNS(r, o) {
        return new u(this, function (t) {
          var n = [];
          return v(t, function (e) {
            e === t || 1 !== e.nodeType || "*" !== r && e.namespaceURI !== r || "*" !== o && e.localName != o || n.push(e);
          }), n;
        });
      }
    }).getElementsByTagName, w.prototype.getElementsByTagNameNS = O.prototype.getElementsByTagNameNS, n(O, b), T.prototype.nodeType = 2, n(T, b), N.prototype = {
      data: "",
      substringData: function substringData(e, t) {
        return this.data.substring(e, e + t);
      },
      appendData: function appendData(e) {
        e = this.data + e, this.nodeValue = this.data = e, this.length = e.length;
      },
      insertData: function insertData(e, t) {
        this.replaceData(e, 0, t);
      },
      appendChild: function appendChild(e) {
        throw new Error(a[3]);
      },
      deleteData: function deleteData(e, t) {
        this.replaceData(e, t, "");
      },
      replaceData: function replaceData(e, t, n) {
        var r = this.data.substring(0, e),
          e = this.data.substring(e + t);
        this.nodeValue = this.data = n = r + n + e, this.length = n.length;
      }
    }, n(N, b), A.prototype = {
      nodeName: "#text",
      nodeType: 3,
      splitText: function splitText(e) {
        var t = (n = this.data).substring(e),
          n = n.substring(0, e),
          e = (this.data = this.nodeValue = n, this.length = n.length, this.ownerDocument.createTextNode(t));
        return this.parentNode && this.parentNode.insertBefore(e, this.nextSibling), e;
      }
    }, n(A, N), M.prototype = {
      nodeName: "#comment",
      nodeType: 8
    }, n(M, N), C.prototype = {
      nodeName: "#cdata-section",
      nodeType: 4
    }, n(C, N), P.prototype.nodeType = 10, n(P, b), k.prototype.nodeType = 12, n(k, b), B.prototype.nodeType = 6, n(B, b), D.prototype.nodeType = 5, n(D, b), j.prototype.nodeName = "#document-fragment", j.prototype.nodeType = 11, n(j, b), I.prototype.nodeType = 7, n(I, b), H.prototype.serializeToString = function (e, t, n) {
      return U.call(e, t, n);
    }, b.prototype.toString = U;
    try {
      Object.defineProperty && (r = function e(t) {
        switch (t.nodeType) {
          case 1:
          case 11:
            var n = [];
            for (t = t.firstChild; t;) 7 !== t.nodeType && 8 !== t.nodeType && n.push(e(t)), t = t.nextSibling;
            return n.join("");
          default:
            return t.nodeValue;
        }
      }, Object.defineProperty(u.prototype, "length", {
        get: function get() {
          return s(this), this.$$length;
        }
      }), Object.defineProperty(b.prototype, "textContent", {
        get: function get() {
          return r(this);
        },
        set: function set(e) {
          switch (this.nodeType) {
            case 1:
            case 11:
              for (; this.firstChild;) this.removeChild(this.firstChild);
              (e || String(e)) && this.appendChild(this.ownerDocument.createTextNode(e));
              break;
            default:
              this.data = e, this.value = e, this.nodeValue = e;
          }
        }
      }), V = function V(e, t, n) {
        e["$$" + t] = n;
      });
    } catch (e) {}
    e.DOMImplementation = y, e.XMLSerializer = H;
  }, {}],
  21: [function (e, t, n) {
    "use strict";

    n.entityMap = {
      lt: "<",
      gt: ">",
      amp: "&",
      quot: '"',
      apos: "'",
      Agrave: "À",
      Aacute: "Á",
      Acirc: "Â",
      Atilde: "Ã",
      Auml: "Ä",
      Aring: "Å",
      AElig: "Æ",
      Ccedil: "Ç",
      Egrave: "È",
      Eacute: "É",
      Ecirc: "Ê",
      Euml: "Ë",
      Igrave: "Ì",
      Iacute: "Í",
      Icirc: "Î",
      Iuml: "Ï",
      ETH: "Ð",
      Ntilde: "Ñ",
      Ograve: "Ò",
      Oacute: "Ó",
      Ocirc: "Ô",
      Otilde: "Õ",
      Ouml: "Ö",
      Oslash: "Ø",
      Ugrave: "Ù",
      Uacute: "Ú",
      Ucirc: "Û",
      Uuml: "Ü",
      Yacute: "Ý",
      THORN: "Þ",
      szlig: "ß",
      agrave: "à",
      aacute: "á",
      acirc: "â",
      atilde: "ã",
      auml: "ä",
      aring: "å",
      aelig: "æ",
      ccedil: "ç",
      egrave: "è",
      eacute: "é",
      ecirc: "ê",
      euml: "ë",
      igrave: "ì",
      iacute: "í",
      icirc: "î",
      iuml: "ï",
      eth: "ð",
      ntilde: "ñ",
      ograve: "ò",
      oacute: "ó",
      ocirc: "ô",
      otilde: "õ",
      ouml: "ö",
      oslash: "ø",
      ugrave: "ù",
      uacute: "ú",
      ucirc: "û",
      uuml: "ü",
      yacute: "ý",
      thorn: "þ",
      yuml: "ÿ",
      nbsp: " ",
      iexcl: "¡",
      cent: "¢",
      pound: "£",
      curren: "¤",
      yen: "¥",
      brvbar: "¦",
      sect: "§",
      uml: "¨",
      copy: "©",
      ordf: "ª",
      laquo: "«",
      not: "¬",
      shy: "­­",
      reg: "®",
      macr: "¯",
      deg: "°",
      plusmn: "±",
      sup2: "²",
      sup3: "³",
      acute: "´",
      micro: "µ",
      para: "¶",
      middot: "·",
      cedil: "¸",
      sup1: "¹",
      ordm: "º",
      raquo: "»",
      frac14: "¼",
      frac12: "½",
      frac34: "¾",
      iquest: "¿",
      times: "×",
      divide: "÷",
      forall: "∀",
      part: "∂",
      exist: "∃",
      empty: "∅",
      nabla: "∇",
      isin: "∈",
      notin: "∉",
      ni: "∋",
      prod: "∏",
      sum: "∑",
      minus: "−",
      lowast: "∗",
      radic: "√",
      prop: "∝",
      infin: "∞",
      ang: "∠",
      and: "∧",
      or: "∨",
      cap: "∩",
      cup: "∪",
      int: "∫",
      there4: "∴",
      sim: "∼",
      cong: "≅",
      asymp: "≈",
      ne: "≠",
      equiv: "≡",
      le: "≤",
      ge: "≥",
      sub: "⊂",
      sup: "⊃",
      nsub: "⊄",
      sube: "⊆",
      supe: "⊇",
      oplus: "⊕",
      otimes: "⊗",
      perp: "⊥",
      sdot: "⋅",
      Alpha: "Α",
      Beta: "Β",
      Gamma: "Γ",
      Delta: "Δ",
      Epsilon: "Ε",
      Zeta: "Ζ",
      Eta: "Η",
      Theta: "Θ",
      Iota: "Ι",
      Kappa: "Κ",
      Lambda: "Λ",
      Mu: "Μ",
      Nu: "Ν",
      Xi: "Ξ",
      Omicron: "Ο",
      Pi: "Π",
      Rho: "Ρ",
      Sigma: "Σ",
      Tau: "Τ",
      Upsilon: "Υ",
      Phi: "Φ",
      Chi: "Χ",
      Psi: "Ψ",
      Omega: "Ω",
      alpha: "α",
      beta: "β",
      gamma: "γ",
      delta: "δ",
      epsilon: "ε",
      zeta: "ζ",
      eta: "η",
      theta: "θ",
      iota: "ι",
      kappa: "κ",
      lambda: "λ",
      mu: "μ",
      nu: "ν",
      xi: "ξ",
      omicron: "ο",
      pi: "π",
      rho: "ρ",
      sigmaf: "ς",
      sigma: "σ",
      tau: "τ",
      upsilon: "υ",
      phi: "φ",
      chi: "χ",
      psi: "ψ",
      omega: "ω",
      thetasym: "ϑ",
      upsih: "ϒ",
      piv: "ϖ",
      OElig: "Œ",
      oelig: "œ",
      Scaron: "Š",
      scaron: "š",
      Yuml: "Ÿ",
      fnof: "ƒ",
      circ: "ˆ",
      tilde: "˜",
      ensp: " ",
      emsp: " ",
      thinsp: " ",
      zwnj: "‌",
      zwj: "‍",
      lrm: "‎",
      rlm: "‏",
      ndash: "–",
      mdash: "—",
      lsquo: "‘",
      rsquo: "’",
      sbquo: "‚",
      ldquo: "“",
      rdquo: "”",
      bdquo: "„",
      dagger: "†",
      Dagger: "‡",
      bull: "•",
      hellip: "…",
      permil: "‰",
      prime: "′",
      Prime: "″",
      lsaquo: "‹",
      rsaquo: "›",
      oline: "‾",
      euro: "€",
      trade: "™",
      larr: "←",
      uarr: "↑",
      rarr: "→",
      darr: "↓",
      harr: "↔",
      crarr: "↵",
      lceil: "⌈",
      rceil: "⌉",
      lfloor: "⌊",
      rfloor: "⌋",
      loz: "◊",
      spades: "♠",
      clubs: "♣",
      hearts: "♥",
      diams: "♦"
    };
  }, {}],
  22: [function (e, t, n) {
    "use strict";

    var r = /[A-Z_a-z\xC0-\xD6\xD8-\xF6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,
      o = new RegExp("[\\-\\.0-9" + r.source.slice(1, -1) + "\\u00B7\\u0300-\\u036F\\u203F-\\u2040]"),
      i = new RegExp("^" + r.source + o.source + "*(?::" + r.source + o.source + "*)?$"),
      C = 0,
      P = 1,
      D = 2,
      j = 3,
      I = 4,
      R = 5,
      L = 6,
      F = 7;
    function a() {}
    function k(e, t) {
      return t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber, t;
    }
    function B(e, t, n) {
      for (var r = e.tagName, o = null, i = e.length; i--;) {
        var a = e[i],
          c = a.qName,
          u = a.value,
          c = 0 < (l = c.indexOf(":")) ? (s = a.prefix = c.slice(0, l), f = c.slice(l + 1), "xmlns" === s && f) : (s = null, "xmlns" === (f = c) && "");
        a.localName = f, !1 !== c && (null == o && (o = {}, p(n, n = {})), n[c] = o[c] = u, a.uri = "http://www.w3.org/2000/xmlns/", t.startPrefixMapping(c, u));
      }
      for (var s, i = e.length; i--;) (s = (a = e[i]).prefix) && ("xml" === s && (a.uri = "http://www.w3.org/XML/1998/namespace"), "xmlns" !== s) && (a.uri = n[s || ""]);
      var l,
        f = 0 < (l = r.indexOf(":")) ? (s = e.prefix = r.slice(0, l), e.localName = r.slice(l + 1)) : (s = null, e.localName = r),
        d = e.uri = n[s || ""];
      if (t.startElement(d, f, r, e), !e.closed) return e.currentNSMap = n, e.localNSMap = o, 1;
      if (t.endElement(d, f, r), o) for (s in o) t.endPrefixMapping(s);
    }
    function p(e, t) {
      for (var n in e) t[n] = e[n];
    }
    function H(e) {}
    a.prototype = {
      parse: function parse(e, t, n) {
        var r = this.domBuilder;
        r.startDocument(), p(t, t = {}), function (n, e, r, o, i) {
          function a(e) {
            var t = e.slice(1, -1);
            return t in r ? r[t] : "#" === t.charAt(0) ? 65535 < (t = parseInt(t.substr(1).replace("x", "0x"))) ? (t -= 65536, String.fromCharCode(55296 + (t >> 10), 56320 + (1023 & t))) : String.fromCharCode(t) : (i.error("entity not found:" + e), e);
          }
          function t(e) {
            var t;
            h < e && (t = n.substring(h, e).replace(/&#?\w+;/g, a), f && c(h), o.characters(t, 0, e - h), h = e);
          }
          function c(e, t) {
            for (; s <= e && (t = l.exec(n));) u = t.index, s = u + t[0].length, f.lineNumber++;
            f.columnNumber = e - u + 1;
          }
          var u = 0,
            s = 0,
            l = /.*(?:\r\n?|\n)|.*$/g,
            f = o.locator,
            d = [{
              currentNSMap: e
            }],
            p = {},
            h = 0;
          for (;;) {
            try {
              var m,
                y,
                b = n.indexOf("<", h);
              if (b < 0) return n.substr(h).match(/^\s*$/) || (m = o.doc, y = m.createTextNode(n.substr(h)), m.appendChild(y), o.currentElement = y);
              switch (h < b && t(b), n.charAt(b + 1)) {
                case "/":
                  var g = n.indexOf(">", b + 3),
                    v = n.substring(b + 2, g),
                    w = d.pop(),
                    _ = (g < 0 ? (v = n.substring(b + 2).replace(/[\s<].*/, ""), i.error("end tag name: " + v + " is not complete:" + w.tagName), g = b + 1 + v.length) : v.match(/\s</) && (v = v.replace(/[\s<].*/, ""), i.error("end tag name: " + v + " maybe not complete"), g = b + 1 + v.length), w.localNSMap),
                    E = w.tagName == v;
                  if (E || w.tagName && w.tagName.toLowerCase() == v.toLowerCase()) {
                    if (o.endElement(w.uri, w.localName, v), _) for (var S in _) o.endPrefixMapping(S);
                    E || i.fatalError("end tag name: " + v + " is not match the current start tagName:" + w.tagName);
                  } else d.push(w);
                  g++;
                  break;
                case "?":
                  f && c(b), g = function (e, t, n) {
                    var r = e.indexOf("?>", t);
                    if (r) {
                      e = e.substring(t, r).match(/^<\?(\S*)\s*([\s\S]*?)\s*$/);
                      if (e) return e[0].length, n.processingInstruction(e[1], e[2]), r + 2;
                    }
                    return -1;
                  }(n, b, o);
                  break;
                case "!":
                  f && c(b), g = function (e, t, n, r) {
                    {
                      if ("-" === e.charAt(t + 2)) return "-" === e.charAt(t + 3) ? (i = e.indexOf("--\x3e", t + 4), t < i ? (n.comment(e, t + 4, i - t - 4), i + 3) : (r.error("Unclosed comment"), -1)) : -1;
                      if ("CDATA[" == e.substr(t + 3, 6)) return i = e.indexOf("]]>", t + 9), n.startCDATA(), n.characters(e, t + 9, i - t - 9), n.endCDATA(), i + 3;
                      var o,
                        r = function (e, t) {
                          var n,
                            r = [],
                            o = /'[^']+'|"[^"]+"|[^\s<>\/=]+=?|(\/?\s*>|<)/g;
                          o.lastIndex = t, o.exec(e);
                          for (; n = o.exec(e);) if (r.push(n), n[1]) return r;
                        }(e, t),
                        i = r.length;
                      if (1 < i && /!doctype/i.test(r[0][0])) return e = r[1][0], t = 3 < i && /^public$/i.test(r[2][0]) && r[3][0], o = 4 < i && r[4][0], r = r[i - 1], n.startDTD(e, t && t.replace(/^(['"])(.*?)\1$/, "$2"), o && o.replace(/^(['"])(.*?)\1$/, "$2")), n.endDTD(), r.index + r[0].length;
                    }
                    return -1;
                  }(n, b, o, i);
                  break;
                default:
                  f && c(b);
                  var x = new H(),
                    O = d[d.length - 1].currentNSMap,
                    g = function (e, t, n, r, o, i) {
                      var a,
                        c = ++t,
                        u = C;
                      for (;;) {
                        var s = e.charAt(c);
                        switch (s) {
                          case "=":
                            if (u === P) a = e.slice(t, c);else if (u !== D) throw new Error("attribute equal must after attrName");
                            u = j;
                            break;
                          case "'":
                          case '"':
                            if (u === j || u === P) {
                              if (u === P && (i.warning('attribute value must after "="'), a = e.slice(t, c)), t = c + 1, !(0 < (c = e.indexOf(s, t)))) throw new Error("attribute value no end '" + s + "' match");
                              l = e.slice(t, c).replace(/&#?\w+;/g, o), n.add(a, l, t - 1);
                            } else {
                              if (u != I) throw new Error('attribute value must after "="');
                              l = e.slice(t, c).replace(/&#?\w+;/g, o), n.add(a, l, t), i.warning('attribute "' + a + '" missed start quot(' + s + ")!!"), t = c + 1;
                            }
                            u = R;
                            break;
                          case "/":
                            switch (u) {
                              case C:
                                n.setTagName(e.slice(t, c));
                              case R:
                              case L:
                              case F:
                                u = F, n.closed = !0;
                              case I:
                              case P:
                              case D:
                                break;
                              default:
                                throw new Error("attribute invalid close char('/')");
                            }
                            break;
                          case "":
                            return i.error("unexpected end of input"), u == C && n.setTagName(e.slice(t, c)), c;
                          case ">":
                            switch (u) {
                              case C:
                                n.setTagName(e.slice(t, c));
                              case R:
                              case L:
                              case F:
                                break;
                              case I:
                              case P:
                                "/" === (l = e.slice(t, c)).slice(-1) && (n.closed = !0, l = l.slice(0, -1));
                              case D:
                                u === D && (l = a), u == I ? (i.warning('attribute "' + l + '" missed quot(")!!'), n.add(a, l.replace(/&#?\w+;/g, o), t)) : ("http://www.w3.org/1999/xhtml" === r[""] && l.match(/^(?:disabled|checked|selected)$/i) || i.warning('attribute "' + l + '" missed value!! "' + l + '" instead!!'), n.add(l, l, t));
                                break;
                              case j:
                                throw new Error("attribute value missed!!");
                            }
                            return c;
                          case "":
                            s = " ";
                          default:
                            if (s <= " ") switch (u) {
                              case C:
                                n.setTagName(e.slice(t, c)), u = L;
                                break;
                              case P:
                                a = e.slice(t, c), u = D;
                                break;
                              case I:
                                var l = e.slice(t, c).replace(/&#?\w+;/g, o);
                                i.warning('attribute "' + l + '" missed quot(")!!'), n.add(a, l, t);
                              case R:
                                u = L;
                            } else switch (u) {
                              case D:
                                n.tagName;
                                "http://www.w3.org/1999/xhtml" === r[""] && a.match(/^(?:disabled|checked|selected)$/i) || i.warning('attribute "' + a + '" missed value!! "' + a + '" instead2!!'), n.add(a, a, t), t = c, u = P;
                                break;
                              case R:
                                i.warning('attribute space is required"' + a + '"!!');
                              case L:
                                u = P, t = c;
                                break;
                              case j:
                                u = I, t = c;
                                break;
                              case F:
                                throw new Error("elements closed character '/' and '>' must be connected to");
                            }
                        }
                        c++;
                      }
                    }(n, b, x, O, a, i),
                    T = x.length;
                  if (!x.closed && function (e, t, n, r) {
                    var o = r[n];
                    null == o && ((o = e.lastIndexOf("</" + n + ">")) < t && (o = e.lastIndexOf("</" + n)), r[n] = o);
                    return o < t;
                  }(n, g, x.tagName, p) && (x.closed = !0, r.nbsp || i.warning("unclosed xml attribute")), f && T) {
                    for (var N = k(f, {}), A = 0; A < T; A++) {
                      var M = x[A];
                      c(M.offset), M.locator = k(f, {});
                    }
                    o.locator = N, B(x, o, O) && d.push(x), o.locator = f;
                  } else B(x, o, O) && d.push(x);
                  "http://www.w3.org/1999/xhtml" !== x.uri || x.closed ? g++ : g = function (e, t, n, r, o) {
                    if (/^(?:script|textarea)$/i.test(n)) {
                      var i = e.indexOf("</" + n + ">", t),
                        e = e.substring(t + 1, i);
                      if (/[&<]/.test(e)) return /^script$/i.test(n) ? o.characters(e, 0, e.length) : (e = e.replace(/&#?\w+;/g, r), o.characters(e, 0, e.length)), i;
                    }
                    return t + 1;
                  }(n, g, x.tagName, a, o);
              }
            } catch (e) {
              i.error("element parse error: " + e), g = -1;
            }
            h < g ? h = g : t(Math.max(b, h) + 1);
          }
        }(e, t, n, r, this.errorHandler), r.endDocument();
      }
    }, H.prototype = {
      setTagName: function setTagName(e) {
        if (!i.test(e)) throw new Error("invalid tagName:" + e);
        this.tagName = e;
      },
      add: function add(e, t, n) {
        if (!i.test(e)) throw new Error("invalid attribute:" + e);
        this[this.length++] = {
          qName: e,
          value: t,
          offset: n
        };
      },
      length: 0,
      getLocalName: function getLocalName(e) {
        return this[e].localName;
      },
      getLocator: function getLocator(e) {
        return this[e].locator;
      },
      getQName: function getQName(e) {
        return this[e].qName;
      },
      getURI: function getURI(e) {
        return this[e].uri;
      },
      getValue: function getValue(e) {
        return this[e].value;
      }
    }, n.XMLReader = a;
  }, {}],
  23: [function (e, t, n) {
    "use strict";

    var r = GameGlobal,
      o = r.__globalAdapter = {};
    Object.assign(o, {
      init: function init() {
        e("./wrapper/builtin"), r.DOMParser = e("../../common/xmldom/dom-parser").DOMParser, e("./wrapper/unify"), e("./wrapper/fs-utils"), e("../../common/engine/globalAdapter"), e("./wrapper/systemInfo");
      },
      adaptEngine: function adaptEngine() {
        e("./wrapper/error-reporter"), e("../../common/engine"), e("./wrapper/engine"), e("./wrapper/sub-context-adapter");
      }
    });
  }, {
    "../../common/engine": 16,
    "../../common/engine/globalAdapter": 15,
    "../../common/xmldom/dom-parser": 19,
    "./wrapper/builtin": 46,
    "./wrapper/engine": 53,
    "./wrapper/error-reporter": 55,
    "./wrapper/fs-utils": 56,
    "./wrapper/sub-context-adapter": 1,
    "./wrapper/systemInfo": 57,
    "./wrapper/unify": 58
  }],
  24: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    e = (e = e("./HTMLAudioElement")) && e.__esModule ? e : {
      default: e
    };
    function i(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    function a() {
      return (a = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, n) {
        var r = function (e, t) {
          for (; !Object.prototype.hasOwnProperty.call(e, t) && null !== (e = s(e)););
          return e;
        }(e, t);
        if (r) return (r = Object.getOwnPropertyDescriptor(r, t)).get ? r.get.call(arguments.length < 3 ? e : n) : r.value;
      }).apply(this, arguments);
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function u(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = s(n),
          t = (e = r ? (e = s(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments), this);
        if (e && ("object" === o(e) || "function" == typeof e)) return e;
        if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
        if (void 0 !== t) return t;
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      };
    }
    function s(e) {
      return (s = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    var l = 1,
      f = {},
      e = function (e) {
        var t = o;
        if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
        t.prototype = Object.create(e && e.prototype, {
          constructor: {
            value: t,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(t, "prototype", {
          writable: !1
        }), e && c(t, e);
        var n,
          r = u(o);
        function o(e) {
          var t;
          if (!(this instanceof o)) throw new TypeError("Cannot call a class as a function");
          (t = r.call(this))._$sn = l++, t.HAVE_NOTHING = 0, t.HAVE_METADATA = 1, t.HAVE_CURRENT_DATA = 2, t.HAVE_FUTURE_DATA = 3, t.HAVE_ENOUGH_DATA = 4, t.readyState = 0;
          var n = wx.createInnerAudioContext();
          return f[t._$sn] = n, t._canplayEvents = ["load", "loadend", "canplay", "canplaythrough", "loadedmetadata"], n.onCanplay(function () {
            t._loaded = !0, t.readyState = t.HAVE_CURRENT_DATA, t._canplayEvents.forEach(function (e) {
              t.dispatchEvent({
                type: e
              });
            });
          }), n.onPlay(function () {
            t._paused = f[t._$sn].paused, t.dispatchEvent({
              type: "play"
            });
          }), n.onPause(function () {
            t._paused = f[t._$sn].paused, t.dispatchEvent({
              type: "pause"
            });
          }), n.onEnded(function () {
            t._paused = f[t._$sn].paused, !1 === f[t._$sn].loop && t.dispatchEvent({
              type: "ended"
            }), t.readyState = 4;
          }), n.onError(function () {
            t._paused = f[t._$sn].paused, t.dispatchEvent({
              type: "error"
            });
          }), e ? t.src = e : t._src = "", t._loop = n.loop, t._autoplay = n.autoplay, t._paused = n.paused, t._volume = n.volume, t._muted = !1, t;
        }
        return t = o, (e = [{
          key: "addEventListener",
          value: function value(e, t) {
            var n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : {};
            a(s(o.prototype), "addEventListener", this).call(this, e, t, n), e = String(e).toLowerCase(), this._loaded && -1 !== this._canplayEvents.indexOf(e) && this.dispatchEvent({
              type: e
            });
          }
        }, {
          key: "load",
          value: function value() {}
        }, {
          key: "play",
          value: function value() {
            f[this._$sn].play();
          }
        }, {
          key: "resume",
          value: function value() {
            f[this._$sn].resume();
          }
        }, {
          key: "pause",
          value: function value() {
            f[this._$sn].pause();
          }
        }, {
          key: "stop",
          value: function value() {
            f[this._$sn].stop();
          }
        }, {
          key: "destroy",
          value: function value() {
            f[this._$sn].destroy();
          }
        }, {
          key: "canPlayType",
          value: function value() {
            var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : "";
            return "string" == typeof e && (-1 < e.indexOf("audio/mpeg") || e.indexOf("audio/mp4")) ? "probably" : "";
          }
        }, {
          key: "currentTime",
          get: function get() {
            return f[this._$sn].currentTime;
          },
          set: function set(e) {
            f[this._$sn].seek(e);
          }
        }, {
          key: "duration",
          get: function get() {
            return f[this._$sn].duration;
          }
        }, {
          key: "src",
          get: function get() {
            return this._src;
          },
          set: function set(e) {
            this._src = e, this._loaded = !1, this.readyState = this.HAVE_NOTHING, f[this._$sn].src = e;
          }
        }, {
          key: "loop",
          get: function get() {
            return this._loop;
          },
          set: function set(e) {
            this._loop = e, f[this._$sn].loop = e;
          }
        }, {
          key: "autoplay",
          get: function get() {
            return this.autoplay;
          },
          set: function set(e) {
            this._autoplay = e, f[this._$sn].autoplay = e;
          }
        }, {
          key: "paused",
          get: function get() {
            return this._paused;
          }
        }, {
          key: "volume",
          get: function get() {
            return this._volume;
          },
          set: function set(e) {
            this._volume = e, this._muted || (f[this._$sn].volume = e);
          }
        }, {
          key: "muted",
          get: function get() {
            return this._muted;
          },
          set: function set(e) {
            this._muted = e, f[this._$sn].volume = e ? 0 : this._volume;
          }
        }, {
          key: "cloneNode",
          value: function value() {
            var e = new o();
            return e.loop = this.loop, e.autoplay = this.autoplay, e.src = this.src, e;
          }
        }]) && i(t.prototype, e), n && i(t, n), Object.defineProperty(t, "prototype", {
          writable: !1
        }), o;
      }(e.default);
    n.default = e, t.exports = n.default;
  }, {
    "./HTMLAudioElement": 32
  }],
  25: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = function () {
      var e = wx.createCanvas();
      e.type = "canvas", e.getContext;
      return e.getBoundingClientRect = function () {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight
        };
      }, e.style = {
        top: "0px",
        left: "0px",
        width: r.innerWidth + "px",
        height: r.innerHeight + "px"
      }, e.addEventListener = function (e, t) {
        document.addEventListener(e, t, 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : {});
      }, e.removeEventListener = function (e, t) {
        document.removeEventListener(e, t);
      }, e.dispatchEvent = function () {
        var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : {};
        console.log("canvas.dispatchEvent", e.type, e);
      }, Object.defineProperty(e, "clientWidth", {
        enumerable: !0,
        get: function get() {
          return r.innerWidth;
        }
      }), Object.defineProperty(e, "clientHeight", {
        enumerable: !0,
        get: function get() {
          return r.innerHeight;
        }
      }), e;
    };
    var r = e("./WindowProperties");
    t.exports = n.default;
  }, {
    "./WindowProperties": 43
  }],
  26: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function u(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = i(n),
          t = (e = r ? (e = i(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments), this);
        if (e && ("object" === o(e) || "function" == typeof e)) return e;
        if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
        if (void 0 !== t) return t;
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      };
    }
    function i(e) {
      return (i = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    e = function (e) {
      var t = i;
      if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
      t.prototype = Object.create(e && e.prototype, {
        constructor: {
          value: t,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(t, "prototype", {
        writable: !1
      }), e && c(t, e);
      var n,
        r,
        o = u(i);
      function i() {
        var e;
        if (this instanceof i) return (e = o.call(this)).className = "", e.children = [], e;
        throw new TypeError("Cannot call a class as a function");
      }
      return t = i, n && a(t.prototype, n), r && a(t, r), Object.defineProperty(t, "prototype", {
        writable: !1
      }), t;
    }(((e = e("./Node")) && e.__esModule ? e : {
      default: e
    }).default);
    n.default = e, t.exports = n.default;
  }, {
    "./Node": 40
  }],
  27: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function r(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    function i(e, t, n) {
      return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = i(function e() {
      if (!(this instanceof e)) throw new TypeError("Cannot call a class as a function");
    }), t.exports = n.default;
  }, {}],
  28: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var r = e("../util/index.js");
    function i(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    function a(e, t, n) {
      return t && i(e.prototype, t), n && i(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    var c = a(function e(t) {
      if (!(this instanceof e)) throw new TypeError("Cannot call a class as a function");
      this.touches = [], this.targetTouches = [], this.changedTouches = [], this.preventDefault = r.noop, this.stopPropagation = r.noop, this.type = t, this.target = window.canvas, this.currentTarget = window.canvas;
    });
    function u(n) {
      return function (e) {
        var t = new c(n);
        t.touches = e.touches, t.targetTouches = Array.prototype.slice.call(e.touches), t.changedTouches = e.changedTouches, t.timeStamp = e.timeStamp, document.dispatchEvent(t);
      };
    }
    n.default = c, wx.onTouchStart(u("touchstart")), wx.onTouchMove(u("touchmove")), wx.onTouchEnd(u("touchend")), wx.onTouchCancel(u("touchcancel")), t.exports = n.default;
  }, {
    "../util/index.js": 50
  }],
  29: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), Object.defineProperty(n, "MouseEvent", {
      enumerable: !0,
      get: function get() {
        return o.default;
      }
    }), Object.defineProperty(n, "TouchEvent", {
      enumerable: !0,
      get: function get() {
        return r.default;
      }
    });
    var r = i(e("./TouchEvent")),
      o = i(e("./MouseEvent"));
    function i(e) {
      return e && e.__esModule ? e : {
        default: e
      };
    }
  }, {
    "./MouseEvent": 27,
    "./TouchEvent": 28
  }],
  30: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function i(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var a = new WeakMap(),
      r = function () {
        function e() {
          if (!(this instanceof e)) throw new TypeError("Cannot call a class as a function");
          a.set(this, {});
        }
        var t, n, r;
        return t = e, (n = [{
          key: "addEventListener",
          value: function value(e, t) {
            var n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : {},
              r = a.get(this);
            r || a.set(this, r = {}), r[e] || (r[e] = []), r[e].push(t), n.capture, n.once, n.passive;
          }
        }, {
          key: "removeEventListener",
          value: function value(e, t) {
            var n = a.get(this);
            if (n) {
              var r = n[e];
              if (r && 0 < r.length) for (var o = r.length; o--;) if (r[o] === t) {
                r.splice(o, 1);
                break;
              }
            }
          }
        }, {
          key: "dispatchEvent",
          value: function value() {
            var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : {},
              t = a.get(this)[e.type];
            if (t) for (var n = 0; n < t.length; n++) t[n](e);
          }
        }]) && i(t.prototype, n), r && i(t, r), Object.defineProperty(t, "prototype", {
          writable: !1
        }), e;
      }();
    n.default = r, t.exports = n.default;
  }, {}],
  31: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function i(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var r = function () {
      function e() {
        if (!(this instanceof e)) throw new TypeError("Cannot call a class as a function");
      }
      var t, n, r;
      return t = e, (n = [{
        key: "construct",
        value: function value() {}
      }]) && i(t.prototype, n), r && i(t, r), Object.defineProperty(t, "prototype", {
        writable: !1
      }), e;
    }();
    n.default = r, t.exports = n.default;
  }, {}],
  32: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function u(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = i(n),
          t = (e = r ? (e = i(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments), this);
        if (e && ("object" === o(e) || "function" == typeof e)) return e;
        if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
        if (void 0 !== t) return t;
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      };
    }
    function i(e) {
      return (i = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    e = function (e) {
      var t = i;
      if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
      t.prototype = Object.create(e && e.prototype, {
        constructor: {
          value: t,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(t, "prototype", {
        writable: !1
      }), e && c(t, e);
      var n,
        r,
        o = u(i);
      function i() {
        if (this instanceof i) return o.call(this, "audio");
        throw new TypeError("Cannot call a class as a function");
      }
      return t = i, n && a(t.prototype, n), r && a(t, r), Object.defineProperty(t, "prototype", {
        writable: !1
      }), t;
    }(((e = e("./HTMLMediaElement")) && e.__esModule ? e : {
      default: e
    }).default);
    n.default = e, t.exports = n.default;
  }, {
    "./HTMLMediaElement": 36
  }],
  33: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var r = o(e("./Canvas"));
    o(e("./HTMLElement"));
    function o(e) {
      return e && e.__esModule ? e : {
        default: e
      };
    }
    GameGlobal.screencanvas = GameGlobal.screencanvas || new r.default();
    e = GameGlobal.screencanvas.constructor;
    n.default = e, t.exports = n.default;
  }, {
    "./Canvas": 25,
    "./HTMLElement": 34
  }],
  34: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var r = (r = e("./Element")) && r.__esModule ? r : {
        default: r
      },
      i = e("./util/index.js"),
      a = e("./WindowProperties");
    function c(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    function u(e, t) {
      return (u = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function s(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = l(n),
          t = (e = r ? (e = l(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments), this);
        if (e && ("object" === o(e) || "function" == typeof e)) return e;
        if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
        if (void 0 !== t) return t;
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      };
    }
    function l(e) {
      return (l = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function (e) {
      var t = o;
      if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
      t.prototype = Object.create(e && e.prototype, {
        constructor: {
          value: t,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(t, "prototype", {
        writable: !1
      }), e && u(t, e);
      var n,
        r = s(o);
      function o() {
        var e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : "",
          t = this,
          n = o;
        if (t instanceof n) return (t = r.call(this)).className = "", t.childern = [], t.style = {
          width: "".concat(a.innerWidth, "px"),
          height: "".concat(a.innerHeight, "px")
        }, t.insertBefore = i.noop, t.innerHTML = "", t.tagName = e.toUpperCase(), t;
        throw new TypeError("Cannot call a class as a function");
      }
      return t = o, (e = [{
        key: "setAttribute",
        value: function value(e, t) {
          this[e] = t;
        }
      }, {
        key: "getAttribute",
        value: function value(e) {
          return this[e];
        }
      }, {
        key: "clientWidth",
        get: function get() {
          var e = parseInt(this.style.fontSize, 10) * this.innerHTML.length;
          return Number.isNaN(e) ? 0 : e;
        }
      }, {
        key: "clientHeight",
        get: function get() {
          var e = parseInt(this.style.fontSize, 10);
          return Number.isNaN(e) ? 0 : e;
        }
      }, {
        key: "getBoundingClientRect",
        value: function value() {
          return {
            top: 0,
            left: 0,
            width: a.innerWidth,
            height: a.innerHeight
          };
        }
      }, {
        key: "focus",
        value: function value() {}
      }]) && c(t.prototype, e), n && c(t, n), Object.defineProperty(t, "prototype", {
        writable: !1
      }), o;
    }(r.default);
    n.default = e, t.exports = n.default;
  }, {
    "./Element": 26,
    "./WindowProperties": 43,
    "./util/index.js": 50
  }],
  35: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    (e = e("./HTMLElement")) && e.__esModule;
    e = wx.createImage().constructor;
    n.default = e, t.exports = n.default;
  }, {
    "./HTMLElement": 34
  }],
  36: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function i(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    function a(e, t) {
      return (a = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function c(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = u(n),
          t = (e = r ? (e = u(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments), this);
        if (e && ("object" === o(e) || "function" == typeof e)) return e;
        if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
        if (void 0 !== t) return t;
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      };
    }
    function u(e) {
      return (u = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    e = function (e) {
      var t = o;
      if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
      t.prototype = Object.create(e && e.prototype, {
        constructor: {
          value: t,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(t, "prototype", {
        writable: !1
      }), e && a(t, e);
      var n,
        r = c(o);
      function o(e) {
        if (this instanceof o) return r.call(this, e);
        throw new TypeError("Cannot call a class as a function");
      }
      return t = o, (e = [{
        key: "addTextTrack",
        value: function value() {}
      }, {
        key: "captureStream",
        value: function value() {}
      }, {
        key: "fastSeek",
        value: function value() {}
      }, {
        key: "load",
        value: function value() {}
      }, {
        key: "pause",
        value: function value() {}
      }, {
        key: "play",
        value: function value() {}
      }]) && i(t.prototype, e), n && i(t, n), Object.defineProperty(t, "prototype", {
        writable: !1
      }), o;
    }(((e = e("./HTMLElement")) && e.__esModule ? e : {
      default: e
    }).default);
    n.default = e, t.exports = n.default;
  }, {
    "./HTMLElement": 34
  }],
  37: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function u(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = i(n),
          t = (e = r ? (e = i(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments), this);
        if (e && ("object" === o(e) || "function" == typeof e)) return e;
        if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
        if (void 0 !== t) return t;
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      };
    }
    function i(e) {
      return (i = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    e = function (e) {
      var t = i;
      if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
      t.prototype = Object.create(e && e.prototype, {
        constructor: {
          value: t,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(t, "prototype", {
        writable: !1
      }), e && c(t, e);
      var n,
        r,
        o = u(i);
      function i() {
        if (this instanceof i) return o.call(this, "video");
        throw new TypeError("Cannot call a class as a function");
      }
      return t = i, n && a(t.prototype, n), r && a(t, r), Object.defineProperty(t, "prototype", {
        writable: !1
      }), t;
    }(((e = e("./HTMLMediaElement")) && e.__esModule ? e : {
      default: e
    }).default);
    n.default = e, t.exports = n.default;
  }, {
    "./HTMLMediaElement": 36
  }],
  38: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = function () {
      return wx.createImage();
    };
    (e = e("./HTMLImageElement")) && e.__esModule;
    t.exports = n.default;
  }, {
    "./HTMLImageElement": 35
  }],
  39: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function r(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    function i(e, t, n) {
      return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = i(function e() {
      if (!(this instanceof e)) throw new TypeError("Cannot call a class as a function");
    }), t.exports = n.default;
  }, {}],
  40: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function i(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    function a(e, t) {
      return (a = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function c(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = u(n),
          t = (e = r ? (e = u(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments), this);
        if (e && ("object" === o(e) || "function" == typeof e)) return e;
        if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
        if (void 0 !== t) return t;
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      };
    }
    function u(e) {
      return (u = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    e = function (e) {
      var t = o;
      if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
      t.prototype = Object.create(e && e.prototype, {
        constructor: {
          value: t,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(t, "prototype", {
        writable: !1
      }), e && a(t, e);
      var n,
        r = c(o);
      function o() {
        var e;
        if (this instanceof o) return (e = r.call(this)).childNodes = [], e;
        throw new TypeError("Cannot call a class as a function");
      }
      return t = o, (e = [{
        key: "appendChild",
        value: function value(e) {
          this.childNodes.push(e);
        }
      }, {
        key: "cloneNode",
        value: function value() {
          var e = Object.create(this);
          return Object.assign(e, this), e;
        }
      }, {
        key: "removeChild",
        value: function value(t) {
          var e = this.childNodes.findIndex(function (e) {
            return e === t;
          });
          return -1 < e ? this.childNodes.splice(e, 1) : null;
        }
      }]) && i(t.prototype, e), n && i(t, n), Object.defineProperty(t, "prototype", {
        writable: !1
      }), o;
    }(((e = e("./EventTarget.js")) && e.__esModule ? e : {
      default: e
    }).default);
    n.default = e, t.exports = n.default;
  }, {
    "./EventTarget.js": 30
  }],
  41: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function r(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    function i(e, t, n) {
      return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = i(function e() {
      if (!(this instanceof e)) throw new TypeError("Cannot call a class as a function");
    }), t.exports = n.default;
  }, {}],
  42: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function r(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var a = new WeakMap(),
      i = function () {
        function i(e) {
          var t = this,
            n = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : [],
            r = this,
            o = i;
          if (!(r instanceof o)) throw new TypeError("Cannot call a class as a function");
          if (this.binaryType = "", this.bufferedAmount = 0, this.extensions = "", this.onclose = null, this.onerror = null, this.onmessage = null, this.onopen = null, this.protocol = "", this.readyState = 3, "string" != typeof e || !/(^ws:\/\/)|(^wss:\/\/)/.test(e)) throw new TypeError("Failed to construct 'WebSocket': The URL '".concat(e, "' is invalid"));
          this.url = e, this.readyState = i.CONNECTING;
          r = wx.connectSocket({
            url: e,
            protocols: Array.isArray(n) ? n : [n],
            tcpNoDelay: !0
          });
          return a.set(this, r), r.onClose(function (e) {
            t.readyState = i.CLOSED, "function" == typeof t.onclose && t.onclose(e);
          }), r.onMessage(function (e) {
            "function" == typeof t.onmessage && t.onmessage(e);
          }), r.onOpen(function () {
            t.readyState = i.OPEN, "function" == typeof t.onopen && t.onopen();
          }), r.onError(function (e) {
            "function" == typeof t.onerror && t.onerror(new Error(e.errMsg));
          }), this;
        }
        var e, t, n;
        return e = i, (t = [{
          key: "close",
          value: function value(e, t) {
            this.readyState = i.CLOSING, a.get(this).close({
              code: e,
              reason: t
            });
          }
        }, {
          key: "send",
          value: function value(e) {
            if (!("string" == typeof e || e instanceof ArrayBuffer || ArrayBuffer.isView(e))) throw new TypeError("Failed to send message: The data ".concat(e, " is invalid"));
            a.get(this).send({
              data: e
            });
          }
        }]) && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {
          writable: !1
        }), i;
      }();
    (n.default = i).CONNECTING = 0, i.OPEN = 1, i.CLOSING = 2, i.CLOSED = 3, t.exports = n.default;
  }, {}],
  43: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.screen = n.performance = n.ontouchstart = n.ontouchmove = n.ontouchend = n.innerWidth = n.innerHeight = n.devicePixelRatio = void 0;
    var r = wx.getSystemInfoSync(),
      o = r.screenWidth,
      i = r.screenHeight,
      r = r.devicePixelRatio,
      r = (n.devicePixelRatio = r, o),
      a = i,
      o = {
        width: o,
        height: i,
        availWidth: n.innerWidth = r,
        availHeight: n.innerHeight = a,
        availLeft: 0,
        availTop: 0
      },
      i = (n.screen = o, {
        now: Date.now
      });
    n.performance = i, n.ontouchstart = null, n.ontouchmove = null;
    n.ontouchend = null;
  }, {}],
  44: [function (e, t, n) {
    "use strict";

    function o(e) {
      return (o = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    e = (e = e("./EventTarget.js")) && e.__esModule ? e : {
      default: e
    };
    function i(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, function (e) {
          e = function (e, t) {
            if ("object" !== o(e) || null === e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0 === n) return ("string" === t ? String : Number)(e);
            n = n.call(e, t || "default");
            if ("object" !== o(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }(e, "string");
          return "symbol" === o(e) ? e : String(e);
        }(r.key), r);
      }
    }
    function a(e, t) {
      return (a = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function u(n) {
      var r = function () {
        if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" == typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
        } catch (e) {
          return !1;
        }
      }();
      return function () {
        var e,
          t = c(n),
          t = (e = r ? (e = c(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments), this);
        if (e && ("object" === o(e) || "function" == typeof e)) return e;
        if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
        return s(t);
      };
    }
    function s(e) {
      if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return e;
    }
    function c(e) {
      return (c = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    var l = new WeakMap(),
      f = new WeakMap(),
      d = new WeakMap(),
      p = new WeakMap(),
      h = new WeakMap();
    function m(e) {
      if ("function" == typeof this["on".concat(e)]) {
        for (var t = arguments.length, n = new Array(1 < t ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
        this["on".concat(e)].apply(this, n);
      }
    }
    function y(e) {
      this.readyState = e, m.call(this, "readystatechange");
    }
    e = function (e) {
      var t = c;
      if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
      t.prototype = Object.create(e && e.prototype, {
        constructor: {
          value: t,
          writable: !0,
          configurable: !0
        }
      }), Object.defineProperty(t, "prototype", {
        writable: !1
      }), e && a(t, e);
      var n,
        r = u(c);
      function c() {
        var e;
        if (this instanceof c) return (e = r.call(this)).timeout = 0, e.onabort = null, e.onerror = null, e.onload = null, e.onloadstart = null, e.onprogress = null, e.ontimeout = null, e.onloadend = null, e.onreadystatechange = null, e.readyState = 0, e.response = null, e.responseText = null, e.responseType = "", e.responseXML = null, e.status = 0, e.statusText = "", e.upload = {}, e.withCredentials = !1, d.set(s(e), {
          "content-type": "application/x-www-form-urlencoded"
        }), p.set(s(e), {}), e;
        throw new TypeError("Cannot call a class as a function");
      }
      return t = c, (e = [{
        key: "abort",
        value: function value() {
          var e = h.get(this);
          e && e.abort();
        }
      }, {
        key: "getAllResponseHeaders",
        value: function value() {
          var t = p.get(this);
          return Object.keys(t).map(function (e) {
            return "".concat(e, ": ").concat(t[e]);
          }).join("\n");
        }
      }, {
        key: "getResponseHeader",
        value: function value(e) {
          return p.get(this)[e];
        }
      }, {
        key: "open",
        value: function value(e, t) {
          f.set(this, e), l.set(this, t), y.call(this, c.OPENED);
        }
      }, {
        key: "overrideMimeType",
        value: function value() {}
      }, {
        key: "send",
        value: function value() {
          var a = this,
            e = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : "";
          if (this.readyState !== c.OPENED) throw new Error("Failed to execute 'send' on 'XMLHttpRequest': The object's state must be OPENED.");
          e = wx.request({
            data: e,
            url: l.get(this),
            method: f.get(this),
            header: d.get(this),
            dataType: "other",
            responseType: "arraybuffer" === this.responseType ? "arraybuffer" : "text",
            timeout: this.timeout || void 0,
            success: function success(e) {
              var t = e.data,
                n = e.statusCode,
                e = e.header;
              switch (a.status = n, p.set(a, e), m.call(a, "loadstart"), y.call(a, c.HEADERS_RECEIVED), y.call(a, c.LOADING), a.responseType) {
                case "json":
                  a.responseText = t;
                  try {
                    a.response = JSON.parse(t);
                  } catch (e) {
                    a.response = null;
                  }
                  break;
                case "":
                case "text":
                  a.responseText = a.response = t;
                  break;
                case "arraybuffer":
                  a.response = t, a.responseText = "";
                  for (var r = new Uint8Array(t), o = r.byteLength, i = 0; i < o; i++) a.responseText += String.fromCharCode(r[i]);
                  break;
                default:
                  a.response = null;
              }
              y.call(a, c.DONE), m.call(a, "load"), m.call(a, "loadend");
            },
            fail: function fail(e) {
              e = e.errMsg;
              -1 !== e.indexOf("abort") ? m.call(a, "abort") : -1 !== e.indexOf("timeout") ? m.call(a, "timeout") : m.call(a, "error", e), m.call(a, "loadend");
            }
          });
          h.set(this, e);
        }
      }, {
        key: "setRequestHeader",
        value: function value(e, t) {
          var n = d.get(this);
          n[e] = t, d.set(this, n);
        }
      }, {
        key: "addEventListener",
        value: function value(e, t) {
          var n;
          "function" == typeof t && (n = this, this["on" + e] = function (e) {
            t.call(n, e);
          });
        }
      }]) && i(t.prototype, e), n && i(t, n), Object.defineProperty(t, "prototype", {
        writable: !1
      }), c;
    }(e.default);
    (n.default = e).UNSEND = 0, e.OPENED = 1, e.HEADERS_RECEIVED = 2, e.LOADING = 3, e.DONE = 4, t.exports = n.default;
  }, {
    "./EventTarget.js": 30
  }],
  45: [function (e, t, n) {
    "use strict";

    function a(e) {
      return (a = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var r = function (e, t) {
        if (!t && e && e.__esModule) return e;
        if (null === e || "object" !== a(e) && "function" != typeof e) return {
          default: e
        };
        t = f(t);
        if (t && t.has(e)) return t.get(e);
        var n,
          r = {},
          o = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (n in e) {
          var i;
          "default" !== n && Object.prototype.hasOwnProperty.call(e, n) && ((i = o ? Object.getOwnPropertyDescriptor(e, n) : null) && (i.get || i.set) ? Object.defineProperty(r, n, i) : r[n] = e[n]);
        }
        r.default = e, t && t.set(e, r);
        return r;
      }(e("./window")),
      o = l(e("./HTMLElement")),
      i = l(e("./HTMLVideoElement")),
      c = l(e("./Image")),
      u = l(e("./Audio")),
      s = l(e("./Canvas"));
    function l(e) {
      return e && e.__esModule ? e : {
        default: e
      };
    }
    function f(e) {
      var t, n;
      return "function" != typeof WeakMap ? null : (t = new WeakMap(), n = new WeakMap(), (f = function f(e) {
        return e ? n : t;
      })(e));
    }
    e("./EventIniter/index.js");
    var d = {},
      p = {
        readyState: "complete",
        visibilityState: "visible",
        documentElement: r,
        hidden: !1,
        style: {},
        location: r.location,
        ontouchstart: null,
        ontouchmove: null,
        ontouchend: null,
        head: new o.default("head"),
        body: new o.default("body"),
        createElement: function createElement(e) {
          return "canvas" === e ? new s.default() : "audio" === e ? new u.default() : "img" === e ? new c.default() : "video" === e ? new i.default() : new o.default(e);
        },
        createElementNS: function createElementNS(e, t) {
          return this.createElement(t);
        },
        getElementById: function getElementById(e) {
          return e === r.canvas.id ? r.canvas : null;
        },
        getElementsByTagName: function getElementsByTagName(e) {
          return "head" === e ? [p.head] : "body" === e ? [p.body] : "canvas" === e ? [r.canvas] : [];
        },
        getElementsByName: function getElementsByName(e) {
          return "head" === e ? [p.head] : "body" === e ? [p.body] : "canvas" === e ? [r.canvas] : [];
        },
        querySelector: function querySelector(e) {
          return "head" === e ? p.head : "body" === e ? p.body : "canvas" === e || e === "#".concat(r.canvas.id) ? r.canvas : null;
        },
        querySelectorAll: function querySelectorAll(e) {
          return "head" === e ? [p.head] : "body" === e ? [p.body] : "canvas" === e ? [r.canvas] : [];
        },
        addEventListener: function addEventListener(e, t) {
          d[e] || (d[e] = []), d[e].push(t);
        },
        removeEventListener: function removeEventListener(e, t) {
          var n = d[e];
          if (n && 0 < n.length) for (var r = n.length; r--;) if (n[r] === t) {
            n.splice(r, 1);
            break;
          }
        },
        dispatchEvent: function dispatchEvent(e) {
          var t = d[e.type];
          if (t) for (var n = 0; n < t.length; n++) t[n](e);
        }
      };
    n.default = p, t.exports = n.default;
  }, {
    "./Audio": 24,
    "./Canvas": 25,
    "./EventIniter/index.js": 29,
    "./HTMLElement": 34,
    "./HTMLVideoElement": 37,
    "./Image": 38,
    "./window": 51
  }],
  46: [function (e, t, n) {
    "use strict";

    function a(e) {
      return (a = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    var r = function (e, t) {
        if (!t && e && e.__esModule) return e;
        if (null === e || "object" !== a(e) && "function" != typeof e) return {
          default: e
        };
        t = c(t);
        if (t && t.has(e)) return t.get(e);
        var n,
          r = {},
          o = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (n in e) {
          var i;
          "default" !== n && Object.prototype.hasOwnProperty.call(e, n) && ((i = o ? Object.getOwnPropertyDescriptor(e, n) : null) && (i.get || i.set) ? Object.defineProperty(r, n, i) : r[n] = e[n]);
        }
        r.default = e, t && t.set(e, r);
        return r;
      }(e("./window")),
      o = i(e("./document"));
    i(e("./HTMLElement"));
    function i(e) {
      return e && e.__esModule ? e : {
        default: e
      };
    }
    function c(e) {
      var t, n;
      return "function" != typeof WeakMap ? null : (t = new WeakMap(), n = new WeakMap(), (c = function c(e) {
        return e ? n : t;
      })(e));
    }
    var u = GameGlobal;
    if (!GameGlobal.__isAdapterInjected) {
      GameGlobal.__isAdapterInjected = !0, r.document = o.default, r.addEventListener = function (e, t) {
        r.document.addEventListener(e, t);
      }, r.removeEventListener = function (e, t) {
        r.document.removeEventListener(e, t);
      }, r.dispatchEvent = r.document.dispatchEvent;
      e = wx.getSystemInfoSync().platform;
      if ("undefined" == typeof __devtoolssubcontext && "devtools" === e) {
        for (var s in r) {
          var l = Object.getOwnPropertyDescriptor(u, s);
          l && !0 !== l.configurable || Object.defineProperty(window, s, {
            value: r[s]
          });
        }
        for (var f in r.document) {
          var d = Object.getOwnPropertyDescriptor(u.document, f);
          d && !0 !== d.configurable || Object.defineProperty(u.document, f, {
            value: r.document[f]
          });
        }
        window.parent = window;
      } else {
        for (var p in r) u[p] = r[p];
        u.window = r, (window = u).top = window.parent = window;
      }
    }
  }, {
    "./HTMLElement": 34,
    "./document": 45,
    "./window": 51
  }],
  47: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = {
      get length() {
        return wx.getStorageInfoSync().keys.length;
      },
      key: function key(e) {
        return wx.getStorageInfoSync().keys[e];
      },
      getItem: function getItem(e) {
        return wx.getStorageSync(e);
      },
      setItem: function setItem(e, t) {
        return wx.setStorageSync(e, t);
      },
      removeItem: function removeItem(e) {
        wx.removeStorageSync(e);
      },
      clear: function clear() {
        wx.clearStorageSync();
      }
    }, t.exports = n.default;
  }, {}],
  48: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    n.default = {
      href: "game.js",
      reload: function reload() {}
    }, t.exports = n.default;
  }, {}],
  49: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var e = e("./util/index.js"),
      r = wx.getSystemInfoSync(),
      o = (console.log(r), r.system),
      i = r.platform,
      a = r.language,
      r = r.version,
      o = !!o && -1 !== o.toLowerCase().indexOf("android") ? "Android; CPU ".concat(o) : "iPhone; CPU iPhone OS ".concat(o, " like Mac OS X"),
      r = "Mozilla/5.0 (".concat(o, ") AppleWebKit/603.1.30 (KHTML, like Gecko) Mobile/14E8301 MicroMessenger/").concat(r, " MiniGame NetType/WIFI Language/").concat(a),
      c = {
        platform: i,
        language: a,
        appVersion: "5.0 (".concat(o, ") AppleWebKit/601.1.46 (KHTML, like Gecko) Version/9.0 Mobile/13B143 Safari/601.1"),
        userAgent: r,
        onLine: !0,
        geolocation: {
          getCurrentPosition: e.noop,
          watchPosition: e.noop,
          clearWatch: e.noop
        }
      };
    wx.onNetworkStatusChange && wx.onNetworkStatusChange(function (e) {
      c.onLine = e.isConnected;
    }), n.default = c, t.exports = n.default;
  }, {
    "./util/index.js": 50
  }],
  50: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.noop = function () {};
  }, {}],
  51: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var r = {
        canvas: !0,
        setTimeout: !0,
        setInterval: !0,
        clearTimeout: !0,
        clearInterval: !0,
        requestAnimationFrame: !0,
        cancelAnimationFrame: !0,
        navigator: !0,
        XMLHttpRequest: !0,
        WebSocket: !0,
        Image: !0,
        ImageBitmap: !0,
        Audio: !0,
        FileReader: !0,
        HTMLElement: !0,
        HTMLImageElement: !0,
        HTMLCanvasElement: !0,
        HTMLMediaElement: !0,
        HTMLAudioElement: !0,
        HTMLVideoElement: !0,
        WebGLRenderingContext: !0,
        TouchEvent: !0,
        MouseEvent: !0,
        DeviceMotionEvent: !0,
        localStorage: !0,
        location: !0
      },
      o = (Object.defineProperty(n, "Audio", {
        enumerable: !0,
        get: function get() {
          return l.default;
        }
      }), Object.defineProperty(n, "DeviceMotionEvent", {
        enumerable: !0,
        get: function get() {
          return v.DeviceMotionEvent;
        }
      }), Object.defineProperty(n, "FileReader", {
        enumerable: !0,
        get: function get() {
          return f.default;
        }
      }), Object.defineProperty(n, "HTMLAudioElement", {
        enumerable: !0,
        get: function get() {
          return y.default;
        }
      }), Object.defineProperty(n, "HTMLCanvasElement", {
        enumerable: !0,
        get: function get() {
          return h.default;
        }
      }), Object.defineProperty(n, "HTMLElement", {
        enumerable: !0,
        get: function get() {
          return d.default;
        }
      }), Object.defineProperty(n, "HTMLImageElement", {
        enumerable: !0,
        get: function get() {
          return p.default;
        }
      }), Object.defineProperty(n, "HTMLMediaElement", {
        enumerable: !0,
        get: function get() {
          return m.default;
        }
      }), Object.defineProperty(n, "HTMLVideoElement", {
        enumerable: !0,
        get: function get() {
          return b.default;
        }
      }), Object.defineProperty(n, "Image", {
        enumerable: !0,
        get: function get() {
          return u.default;
        }
      }), Object.defineProperty(n, "ImageBitmap", {
        enumerable: !0,
        get: function get() {
          return s.default;
        }
      }), Object.defineProperty(n, "MouseEvent", {
        enumerable: !0,
        get: function get() {
          return v.MouseEvent;
        }
      }), Object.defineProperty(n, "TouchEvent", {
        enumerable: !0,
        get: function get() {
          return v.TouchEvent;
        }
      }), Object.defineProperty(n, "WebGLRenderingContext", {
        enumerable: !0,
        get: function get() {
          return g.default;
        }
      }), Object.defineProperty(n, "WebSocket", {
        enumerable: !0,
        get: function get() {
          return c.default;
        }
      }), Object.defineProperty(n, "XMLHttpRequest", {
        enumerable: !0,
        get: function get() {
          return a.default;
        }
      }), n.clearTimeout = n.clearInterval = n.canvas = n.cancelAnimationFrame = void 0, Object.defineProperty(n, "localStorage", {
        enumerable: !0,
        get: function get() {
          return w.default;
        }
      }), Object.defineProperty(n, "location", {
        enumerable: !0,
        get: function get() {
          return _.default;
        }
      }), Object.defineProperty(n, "navigator", {
        enumerable: !0,
        get: function get() {
          return i.default;
        }
      }), n.setTimeout = n.setInterval = n.requestAnimationFrame = void 0, S(e("./Canvas"))),
      i = S(e("./navigator")),
      a = S(e("./XMLHttpRequest")),
      c = S(e("./WebSocket")),
      u = S(e("./Image")),
      s = S(e("./ImageBitmap")),
      l = S(e("./Audio")),
      f = S(e("./FileReader")),
      d = S(e("./HTMLElement")),
      p = S(e("./HTMLImageElement")),
      h = S(e("./HTMLCanvasElement")),
      m = S(e("./HTMLMediaElement")),
      y = S(e("./HTMLAudioElement")),
      b = S(e("./HTMLVideoElement")),
      g = S(e("./WebGLRenderingContext")),
      v = e("./EventIniter/index.js"),
      w = S(e("./localStorage")),
      _ = S(e("./location")),
      E = e("./WindowProperties");
    function S(e) {
      return e && e.__esModule ? e : {
        default: e
      };
    }
    Object.keys(E).forEach(function (e) {
      "default" === e || "__esModule" === e || Object.prototype.hasOwnProperty.call(r, e) || e in n && n[e] === E[e] || Object.defineProperty(n, e, {
        enumerable: !0,
        get: function get() {
          return E[e];
        }
      });
    }), GameGlobal.screencanvas = GameGlobal.screencanvas || new o.default();
    var e = GameGlobal.screencanvas,
      o = (n.canvas = e, GameGlobal),
      e = o.setTimeout,
      x = o.setInterval,
      O = o.clearTimeout,
      T = o.clearInterval,
      N = o.requestAnimationFrame,
      o = o.cancelAnimationFrame;
    n.cancelAnimationFrame = o, n.requestAnimationFrame = N, n.clearInterval = T, n.clearTimeout = O, n.setInterval = x, n.setTimeout = e;
  }, {
    "./Audio": 24,
    "./Canvas": 25,
    "./EventIniter/index.js": 29,
    "./FileReader": 31,
    "./HTMLAudioElement": 32,
    "./HTMLCanvasElement": 33,
    "./HTMLElement": 34,
    "./HTMLImageElement": 35,
    "./HTMLMediaElement": 36,
    "./HTMLVideoElement": 37,
    "./Image": 38,
    "./ImageBitmap": 39,
    "./WebGLRenderingContext": 41,
    "./WebSocket": 42,
    "./WindowProperties": 43,
    "./XMLHttpRequest": 44,
    "./localStorage": 47,
    "./location": 48,
    "./navigator": 49
  }],
  52: [function (e, t, n) {
    "use strict";

    cc.Texture2D && (cc.Texture2D.prototype._checkPackable = function () {
      var e,
        t,
        n = cc.dynamicAtlasManager;
      n && (this._isCompressed() || (e = this.width, t = this.height, !this._image) || e > n.maxFrameSize || t > n.maxFrameSize || this._getHash() !== n.Atlas.DEFAULT_HASH ? this._packable = !1 : this._image && this._image.getContext && (this._packable = !0));
    });
  }, {}],
  53: [function (e, t, n) {
    "use strict";

    e("./VideoPlayer"), e("./pc-adapter"), e("./Texture2D");
  }, {
    "./Texture2D": 52,
    "./VideoPlayer": 1,
    "./pc-adapter": 54
  }],
  54: [function (e, t, n) {
    "use strict";

    var r = wx.getSystemInfoSync(),
      i = cc.internal.inputManager,
      a = cc.internal.eventManager,
      c = cc.Event.EventKeyboard,
      u = cc.Event.EventMouse,
      o = {
        backspace: 8,
        tab: 9,
        enter: 13,
        shift: 16,
        control: 17,
        alt: 18,
        pause: 19,
        capslock: 20,
        escape: 27,
        " ": 32,
        pageup: 33,
        pagedown: 34,
        end: 35,
        home: 36,
        arrowleft: 37,
        arrowup: 38,
        arrowright: 39,
        arrowdown: 40,
        insert: 45,
        a: 65,
        b: 66,
        c: 67,
        d: 68,
        e: 69,
        f: 70,
        g: 71,
        h: 72,
        i: 73,
        j: 74,
        k: 75,
        l: 76,
        m: 77,
        n: 78,
        o: 79,
        p: 80,
        q: 81,
        r: 82,
        s: 83,
        t: 84,
        u: 85,
        v: 86,
        w: 87,
        x: 88,
        y: 89,
        z: 90,
        "*": 106,
        "+": 107,
        "-": 109,
        "/": 111,
        f1: 112,
        f2: 113,
        f3: 114,
        f4: 115,
        f5: 116,
        f6: 117,
        f7: 118,
        f8: 119,
        f9: 120,
        f10: 121,
        f11: 122,
        f12: 123,
        numlock: 144,
        scrolllock: 145,
        ";": 186,
        "=": 187,
        ",": 188,
        ".": 190,
        "`": 192,
        "[": 219,
        "\\": 220,
        "]": 221,
        "'": 222
      },
      s = {
        Delete: 46,
        Digit0: 48,
        Digit1: 49,
        Digit2: 50,
        Digit3: 51,
        Digit4: 52,
        Digit5: 53,
        Digit6: 54,
        Digit7: 55,
        Digit8: 56,
        Digit9: 57,
        Numpad0: 96,
        Numpad1: 97,
        Numpad2: 98,
        Numpad3: 99,
        Numpad4: 100,
        Numpad5: 101,
        Numpad6: 102,
        Numpad7: 103,
        Numpad8: 104,
        Numpad9: 105,
        NumpadDecimal: 110
      };
    function l(e) {
      var t = e.key.toLowerCase(),
        e = e.code;
      return /^\d$/.test(t) || "delete" === t ? s[e] : o[t] || 0;
    }
    __globalAdapter.isSubContext || "windows" !== r.platform || (i.registerSystemEvent = function () {
      var o;
      function e(e, n, r) {
        wx[e](function (e) {
          var t = i.getMouseEvent(e, o, n);
          t.setButton(e.button || 0), r(e, t), a.dispatchEvent(t);
        });
      }
      this._isRegisterEvent || (this._glView = cc.view, wx.onKeyDown(function (e) {
        return a.dispatchEvent(new c(l(e), !0));
      }), wx.onKeyUp(function (e) {
        return a.dispatchEvent(new c(l(e), !1));
      }), o = {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight
      }, e("onMouseDown", u.DOWN, function (e, t) {
        i._mousePressed = !0, i.handleTouchesBegin([i.getTouchByXY(e.x, e.y, o)]);
      }), e("onMouseUp", u.UP, function (e, t) {
        i._mousePressed = !1, i.handleTouchesEnd([i.getTouchByXY(e.x, e.y, o)]);
      }), e("onMouseMove", u.MOVE, function (e, t) {
        i.handleTouchesMove([i.getTouchByXY(e.x, e.y, o)]), i._mousePressed || t.setButton(null);
      }), e("onWheel", u.SCROLL, function (e, t) {
        t.setScrollData(0, -e.deltaY);
      }), this._isRegisterEvent = !0);
    });
  }, {}],
  55: [function (e, t, n) {
    "use strict";

    wx.onError && wx.onError(function e(t) {
      wx.offError && wx.offError(e);
      var n,
        r,
        o,
        i = Math.random() < .01;
      !__globalAdapter.isSubContext && (i = i && wx.getSystemInfoSync()) && cc.Canvas.instance && (n = cc.Canvas.instance.node) && ((r = new cc.Node()).color = cc.Color.BLACK, o = r.addComponent(cc.Label), r.height = n.height - 60, r.width = n.width - 60, o.overflow = cc.Label.Overflow.SHRINK, o.horizontalAlign = cc.Label.HorizontalAlign.LEFT, o.verticalAlign = cc.Label.VerticalAlign.TOP, o.fontSize = 24, o.string = "出错了，请截屏发送给游戏开发者（Please send this screenshot to the game developer）\nPlatform: WeChat " + i.version + "\nEngine: Cocos Creator v" + window.CocosEngine + "\nDevice: " + i.brand + " " + i.model + " System: " + i.system + "\nError:\n" + t.message, cc.LabelOutline && (r.addComponent(cc.LabelOutline).color = cc.Color.WHITE), r.once("touchend", function () {
        r.destroy(), setTimeout(function () {
          cc.director.resume();
        }, 1e3);
      }), r.parent = n, cc.director.pause());
    });
  }, {}],
  56: [function (e, t, n) {
    "use strict";

    var o = wx.getFileSystemManager ? wx.getFileSystemManager() : null,
      r = /the maximum size of the file storage/,
      a = {
        fs: o,
        isOutOfStorage: function isOutOfStorage(e) {
          return r.test(e);
        },
        getUserDataPath: function getUserDataPath() {
          return wx.env.USER_DATA_PATH;
        },
        checkFsValid: function checkFsValid() {
          return !!o || (console.warn("can not get the file system!"), !1);
        },
        deleteFile: function deleteFile(t, n) {
          o.unlink({
            filePath: t,
            success: function success() {
              n && n(null);
            },
            fail: function fail(e) {
              console.warn("Delete file failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error(e.errMsg));
            }
          });
        },
        downloadFile: function downloadFile(t, e, n, r, o) {
          var i = {
              url: t,
              success: function success(e) {
                200 === e.statusCode ? o && o(null, e.tempFilePath || e.filePath) : (e.filePath && a.deleteFile(e.filePath), console.warn("Download file failed: path: ".concat(t, " message: ").concat(e.statusCode)), o && o(new Error(e.statusCode), null));
              },
              fail: function fail(e) {
                console.warn("Download file failed: path: ".concat(t, " message: ").concat(e.errMsg)), o && o(new Error(e.errMsg), null);
              }
            },
            e = (e && (i.filePath = e), n && (i.header = n), wx.downloadFile(i));
          r && e.onProgressUpdate(r);
        },
        saveFile: function saveFile(t, e, n) {
          wx.saveFile({
            tempFilePath: t,
            filePath: e,
            success: function success(e) {
              n && n(null);
            },
            fail: function fail(e) {
              console.warn("Save file failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error(e.errMsg));
            }
          });
        },
        copyFile: function copyFile(t, e, n) {
          o.copyFile({
            srcPath: t,
            destPath: e,
            success: function success() {
              n && n(null);
            },
            fail: function fail(e) {
              console.warn("Copy file failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error(e.errMsg));
            }
          });
        },
        writeFile: function writeFile(t, e, n, r) {
          o.writeFile({
            filePath: t,
            encoding: n,
            data: e,
            success: function success() {
              r && r(null);
            },
            fail: function fail(e) {
              console.warn("Write file failed: path: ".concat(t, " message: ").concat(e.errMsg)), r && r(new Error(e.errMsg));
            }
          });
        },
        writeFileSync: function writeFileSync(t, e, n) {
          try {
            return o.writeFileSync(t, e, n), null;
          } catch (e) {
            return console.warn("Write file failed: path: ".concat(t, " message: ").concat(e.message)), new Error(e.message);
          }
        },
        readFile: function readFile(t, e, n) {
          o.readFile({
            filePath: t,
            encoding: e,
            success: function success(e) {
              n && n(null, e.data);
            },
            fail: function fail(e) {
              console.warn("Read file failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error(e.errMsg), null);
            }
          });
        },
        readDir: function readDir(t, n) {
          o.readdir({
            dirPath: t,
            success: function success(e) {
              n && n(null, e.files);
            },
            fail: function fail(e) {
              console.warn("Read directory failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error(e.errMsg), null);
            }
          });
        },
        readText: function readText(e, t) {
          a.readFile(e, "utf8", t);
        },
        readArrayBuffer: function readArrayBuffer(e, t) {
          a.readFile(e, "", t);
        },
        readJson: function readJson(r, o) {
          a.readFile(r, "utf8", function (t, e) {
            var n = null;
            if (!t) try {
              n = JSON.parse(e);
            } catch (e) {
              console.warn("Read json failed: path: ".concat(r, " message: ").concat(e.message)), t = new Error(e.message);
            }
            o && o(t, n);
          });
        },
        readJsonSync: function readJsonSync(t) {
          try {
            var e = o.readFileSync(t, "utf8");
            return JSON.parse(e);
          } catch (e) {
            return console.warn("Read json failed: path: ".concat(t, " message: ").concat(e.message)), new Error(e.message);
          }
        },
        makeDirSync: function makeDirSync(t, e) {
          try {
            return o.mkdirSync(t, e), null;
          } catch (e) {
            return console.warn("Make directory failed: path: ".concat(t, " message: ").concat(e.message)), new Error(e.message);
          }
        },
        rmdirSync: function rmdirSync(t, e) {
          try {
            o.rmdirSync(t, e);
          } catch (e) {
            return console.warn("rm directory failed: path: ".concat(t, " message: ").concat(e.message)), new Error(e.message);
          }
        },
        exists: function exists(e, t) {
          o.access({
            path: e,
            success: function success() {
              t && t(!0);
            },
            fail: function fail() {
              t && t(!1);
            }
          });
        },
        loadSubpackage: function loadSubpackage(t, e, n) {
          var r = wx.loadSubpackage({
            name: t,
            success: function success() {
              n && n();
            },
            fail: function fail(e) {
              console.warn("Load Subpackage failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error("Failed to load subpackage ".concat(t, ": ").concat(e.errMsg)));
            }
          });
          return e && r.onProgressUpdate(e), r;
        },
        unzip: function unzip(t, e, n) {
          o.unzip({
            zipFilePath: t,
            targetPath: e,
            success: function success() {
              n && n(null);
            },
            fail: function fail(e) {
              console.warn("unzip failed: path: ".concat(t, " message: ").concat(e.errMsg)), n && n(new Error("unzip failed: " + e.errMsg));
            }
          });
        }
      };
    window.fsUtils = t.exports = a;
  }, {}],
  57: [function (e, t, n) {
    "use strict";

    var o = window.__globalAdapter,
      r = wx.getSystemInfoSync(),
      i = o.adaptSys;
    Object.assign(o, {
      adaptSys: function adaptSys(e) {
        var t;
        i.call(this, e), "windows" === r.platform ? (e.isMobile = !1, e.os = e.OS_WINDOWS) : o.isDevTool && (-1 < (t = r.system.toLowerCase()).indexOf("android") ? e.os = e.OS_ANDROID : -1 < t.indexOf("ios") && (e.os = e.OS_IOS)), wx.getOpenDataContext ? e.platform = e.WECHAT_GAME : e.platform = e.WECHAT_GAME_SUB, e.getSafeAreaRect = function () {
          var e = cc.view,
            t = o.getSafeArea(),
            n = e.getFrameSize(),
            r = new cc.Vec2(t.left, t.bottom),
            t = new cc.Vec2(t.right, t.top),
            n = {
              left: 0,
              top: 0,
              width: n.width,
              height: n.height
            };
          return e.convertToLocationInView(r.x, r.y, n, r), e.convertToLocationInView(t.x, t.y, n, t), e._convertPointWithScale(r), e._convertPointWithScale(t), cc.rect(r.x, r.y, t.x - r.x, t.y - r.y);
        };
      }
    });
  }, {}],
  58: [function (e, t, n) {
    "use strict";

    var r,
      f,
      d,
      p,
      h,
      o,
      a,
      e = e("../../../common/utils");
    window.__globalAdapter && (r = function r(e) {
      p = wx.getSystemInfoSync(), setTimeout(function () {
        p = wx.getSystemInfoSync(), h = !0;
      }, e || 5e3);
    }, f = function f() {
      return p.deviceOrientation ? "landscape" === p.deviceOrientation : p.screenWidth > p.screenHeight;
    }, d = window.__globalAdapter, h = !1, r(), d.isSubContext = void 0 === wx.getOpenDataContext, d.isDevTool = "devtools" === p.platform, e.cloneMethod(d, wx, "getSystemInfoSync"), e.cloneMethod(d, wx, "onTouchStart"), e.cloneMethod(d, wx, "onTouchMove"), e.cloneMethod(d, wx, "onTouchEnd"), e.cloneMethod(d, wx, "onTouchCancel"), e.cloneMethod(d, wx, "createInnerAudioContext"), e.cloneMethod(d, wx, "onAudioInterruptionEnd"), e.cloneMethod(d, wx, "onAudioInterruptionBegin"), e.cloneMethod(d, wx, "createVideo"), e.cloneMethod(d, wx, "setPreferredFramesPerSecond"), e.cloneMethod(d, wx, "showKeyboard"), e.cloneMethod(d, wx, "hideKeyboard"), e.cloneMethod(d, wx, "updateKeyboard"), e.cloneMethod(d, wx, "onKeyboardInput"), e.cloneMethod(d, wx, "onKeyboardConfirm"), e.cloneMethod(d, wx, "onKeyboardComplete"), e.cloneMethod(d, wx, "offKeyboardInput"), e.cloneMethod(d, wx, "offKeyboardConfirm"), e.cloneMethod(d, wx, "offKeyboardComplete"), e.cloneMethod(d, wx, "getOpenDataContext"), e.cloneMethod(d, wx, "onMessage"), e.cloneMethod(d, wx, "getSharedCanvas"), e.cloneMethod(d, wx, "loadFont"), e.cloneMethod(d, wx, "onShow"), e.cloneMethod(d, wx, "onHide"), e.cloneMethod(d, wx, "onError"), e.cloneMethod(d, wx, "offError"), o = !1, a = 1, wx.onDeviceOrientationChange && wx.onDeviceOrientationChange(function (e) {
      r(), "landscape" === e.value ? a = 1 : "landscapeReverse" === e.value && (a = -1);
    }), wx.onWindowResize && wx.onWindowResize(function () {
      r(), window.dispatchEvent("resize");
    }), Object.assign(d, {
      startAccelerometer: function startAccelerometer(i) {
        o ? wx.startAccelerometer && wx.startAccelerometer({
          fail: function fail(e) {
            console.error("start accelerometer failed", e);
          }
        }) : (o = !0, wx.onAccelerometerChange && wx.onAccelerometerChange(function (e) {
          var t,
            n = {},
            r = e.x,
            o = e.y;
          f() && (t = r, r = -o, o = t), n.x = r * a, n.y = o * a, n.z = e.z, i && i(n);
        }));
      },
      stopAccelerometer: function stopAccelerometer() {
        wx.stopAccelerometer && wx.stopAccelerometer({
          fail: function fail(e) {
            console.error("stop accelerometer failed", e);
          }
        });
      }
    }), d.getSafeArea = function () {
      var e,
        t,
        n,
        r = (p = h ? p : wx.getSystemInfoSync()).windowWidth,
        o = p.windowHeight,
        i = p.safeArea,
        a = i.top,
        c = i.left,
        u = i.bottom,
        s = i.right,
        l = i.width,
        i = i.height;
      return "ios" === p.platform && !d.isDevTool && f() && (t = a, e = c, n = i, a = o - s, c = t, u = o - e - (o = r - (t = u)), s = t, i = l - o, l = n), {
        top: a,
        left: c,
        bottom: u,
        right: s,
        width: l,
        height: i
      };
    });
  }, {
    "../../../common/utils": 18
  }]
}, {}, [23]); 
 			});
 		define("assets/internal/index.js", function(require, module, exports){ 			
"use strict";

(function r(e, n, t) {
  function i(u, f) {
    if (!n[u]) {
      if (!e[u]) {
        var _ = u.split("/");
        if (_ = _[_.length - 1], !e[_]) {
          var p = "function" == typeof __require && __require;
          if (!f && p) return p(_, !0);
          if (o) return o(_, !0);
          throw new Error("Cannot find module '" + u + "'");
        }
        u = _;
      }
      var a = n[u] = {
        exports: {}
      };
      e[u][0].call(a.exports, function (r) {
        return i(e[u][1][r] || r);
      }, a, a.exports, r, e, n, t);
    }
    return n[u].exports;
  }
  for (var o = "function" == typeof __require && __require, u = 0; u < t.length; u++) i(t[u]);
  return i;
})({}, {}, []); 
 			});
 		define("assets/main/index.js", function(require, module, exports){ 			
"use strict";var _typeof2=require("../../@babel/runtime/helpers/typeof");window.__require=function e(t,r,n){function o(a,s){if(!r[a]){if(!t[a]){var l=a.split("/");if(l=l[l.length-1],!t[l]){var c="function"==typeof __require&&__require;if(!s&&c)return c(l,!0);if(i)return i(l,!0);throw new Error("Cannot find module '"+a+"'");}a=l;}var u=r[a]={exports:{}};t[a][0].call(u.exports,function(e){return o(t[a][1][e]||e);},u,u.exports,e,t,r,n);}return r[a].exports;}for(var i="function"==typeof __require&&__require,a=0;a<n.length;a++)o(n[a]);return o;}({AIState:[function(e,t,r){"use strict";cc._RF.push(t,"113186V5wVPDbCb0MxEUc/n","AIState"),Object.defineProperty(r,"__esModule",{value:!0}),r.AIState=void 0,function(e){e[e.INVALID=0]="INVALID",e[e.IDLE=1]="IDLE",e[e.CHASE=2]="CHASE",e[e.ATTACK=3]="ATTACK",e[e.BACK=4]="BACK";}(r.AIState||(r.AIState={})),cc._RF.pop();},{}],AdapterMgr:[function(e,t,r){"use strict";cc._RF.push(t,"1bbc2AVDuFOhIwC1Nf1N9go","AdapterMgr");var n=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0}),r.AdapterType=void 0;var o=0,i=1<<o++,a=1<<o++,s=1<<o++,l=1<<o++,c=1<<o++,u=a|s,p=l|c,d=1<<o++,f=1<<o++,h=1<<o++;(function(e){e[e.Top=l]="Top",e[e.Bottom=c]="Bottom",e[e.Left=a]="Left",e[e.Right=s]="Right",e[e.StretchWidth=u]="StretchWidth",e[e.StretchHeight=p]="StretchHeight",e[e.FullWidth=d]="FullWidth",e[e.FullHeight=f]="FullHeight";})(r.AdapterType||(r.AdapterType={}));var y=cc._decorator,g=y.ccclass,m=(y.property,function(){function e(){}var t;return t=e,Object.defineProperty(e,"inst",{get:function get(){return null==this._instance&&(this._instance=new t(),this._instance.visibleSize=cc.view.getVisibleSize(),console.log("visiable size: "+this._instance.visibleSize)),this._instance;},enumerable:!1,configurable:!0}),e.prototype.adapteByType=function(e,t,r){void 0===r&&(r=0);for(var n=h;n>0;)n&e&&this._doAdapte(n,t,r),n>>=1;var o=t.getComponent(cc.Widget);o.target=cc.find("Canvas"),o.updateAlignment();},e.prototype._doAdapte=function(e,t,r){void 0===r&&(r=0);var n=t.getComponent(cc.Widget);switch(n||(n=t.addComponent(cc.Widget)),e){case i:break;case a:n.isAlignLeft=!0,n.isAbsoluteLeft=!0,n.left=r||0;break;case s:n.isAlignRight=!0,n.isAbsoluteRight=!0,n.right=r||0;break;case l:n.isAlignTop=!0,n.isAbsoluteTop=!0,n.top=r||0;break;case c:n.isAlignBottom=!0,n.isAbsoluteBottom=!0,n.bottom=r||0;break;case d:t.height/=t.width/this.visibleSize.width,t.width=this.visibleSize.width;break;case f:t.width/=t.height/this.visibleSize.height,t.height=this.visibleSize.height;break;case u:n.isAlignLeft=!0,n.isAbsoluteLeft=!0,n.left=r||0,n.isAlignRight=!0,n.isAbsoluteRight=!0,n.right=r||0;break;case p:n.isAlignTop=!0,n.isAbsoluteTop=!0,n.top=r||0,n.isAlignBottom=!0,n.isAbsoluteBottom=!0,n.bottom=r||0;}},e.prototype.removeAdaptater=function(e){e.getComponent(cc.Widget)&&e.removeComponent(cc.Widget);},e._instance=null,t=n([g],e);}());r.default=m,cc._RF.pop();},{}],Ad:[function(e,t,r){"use strict";cc._RF.push(t,"ea011+YT/VIVrbGohAuvdM0","Ad"),Object.defineProperty(r,"__esModule",{value:!0}),e("minigame-api-typings");var n=e("../../Logic/Manager/PlayerCheckPointMgr"),o=e("../../network/RequestHandler"),i=e("../../UIConfig"),a=e("../../UIFrame/EventType"),s=e("../../UIFrame/UIManager"),l=e("../../UIScript/tips/UITip"),c=e("../../Logic/Manager/PlayerMgr"),u=function(){function e(){this.init();}return e.getInstance=function(){return null==this.instance&&(this.instance=new e()),this.instance;},e.prototype.init=function(){cc.sys.platform===cc.sys.WECHAT_GAME?(this.customAd1=this.createCustomAd("adunit-47a41ca4f44da393",1),this.customAd2=this.createCustomAd("adunit-beb3e68a73489c9c",2),this.interstitialAd1=this.createInterstitialAd("adunit-1b600550f365b6c7"),this.videoAd=this.createRewardedVideoAd("adunit-50f78bbcd6fb641e")):cc.sys.platform===cc.sys.BYTEDANCE_GAME&&c.default.getInstance().isShowAd()&&(this.interstitialAd1=this.createInterstitialAd("2mc94w8gsma449fbij"),this.videoAd=this.createRewardedVideoAd("14883f9928ff29dmee"));},e.prototype.createBannerAd=function(e){if(cc.sys.platform===cc.sys.WECHAT_GAME){cc.log("\u5FAE\u4FE1\u5E73\u53F0");var t=wx.getSystemInfoSync(),r=(t.screenWidth,t.screenHeight,wx.createBannerAd({adUnitId:e,adIntervals:30,style:{left:0,top:0,width:10,height:500}}));return r.show(),r.onError(function(e){console.log(e);}),r.onLoad(function(){console.log("banner \u5E7F\u544A\u52A0\u8F7D\u6210\u529F");}),r;}},e.prototype.createRewardedVideoAd=function(e){var t;return cc.sys.platform===cc.sys.WECHAT_GAME?((t=wx.createRewardedVideoAd({adUnitId:e})).onLoad(function(){console.log("\u6FC0\u52B1\u89C6\u9891 \u5E7F\u544A\u52A0\u8F7D\u6210\u529F");}),t.onError(function(e){console.error("\u6FC0\u52B1\u89C6\u9891",e);}),t.onClose(function(e){e&&e.isEnded||void 0===e?console.info("\u6B63\u5E38\u64AD\u653E\u7ED3\u675F\uFF0C\u53EF\u4EE5\u4E0B\u53D1\u6E38\u620F\u5956\u52B1"):console.info("\u64AD\u653E\u4E2D\u9014\u9000\u51FA\uFF0C\u4E0D\u4E0B\u53D1\u6E38\u620F\u5956\u52B1");}),t):cc.sys.platform===cc.sys.BYTEDANCE_GAME?((t=tt.createRewardedVideoAd({adUnitId:e})).onLoad(function(){console.log("\u6296\u97F3 \u6FC0\u52B1\u89C6\u9891 \u5E7F\u544A\u52A0\u8F7D\u6210\u529F");}),t.onError(function(e){console.error("\u6296\u97F3 \u6FC0\u52B1\u89C6\u9891",e);}),t.onClose(function(e){if(e&&e.isEnded||void 0===e){console.info("\u6296\u97F3 \u6B63\u5E38\u64AD\u653E\u7ED3\u675F\uFF0C\u53EF\u4EE5\u4E0B\u53D1\u6E38\u620F\u5956\u52B1"),n.default.getInstance().residueNum+=1;var t=s.default.getInstance().getForm(i.default.UISelectLevelTop.prefabUrl);t&&t.refreshResidueNum(n.default.getInstance().residueNum);var r=s.default.getInstance().getForm(i.default.UISelectLevel.prefabUrl);r&&r.onShow(!1),o.RequestHandler.sendRequest(a.ProtocolId.MAIN_POINT,a.ProtocolId.POINT_AddPhysical,[]),l.default.open("\u83B7\u53D6\u4F53\u529B\u6210\u529F");}else l.default.open("\u4F53\u529B\u83B7\u53D6\u5931\u8D25"),console.info("\u6296\u97F3 \u64AD\u653E\u4E2D\u9014\u9000\u51FA\uFF0C\u4E0D\u4E0B\u53D1\u6E38\u620F\u5956\u52B1");}),t):void 0;},e.prototype.createCustomAd=function(e,t){if(cc.sys.platform===cc.sys.WECHAT_GAME){cc.log("\u5FAE\u4FE1\u5E73\u53F0");var r=wx.getSystemInfoSync(),n=0;1===t||2===t&&(n=r.screenWidth-75),console.log("info.screenWidth:"+r.screenWidth+",info.screenHeight:"+r.screenHeight+",left:"+n+",top:50");var o=wx.createCustomAd({adUnitId:e,adIntervals:30,style:{fixed:!1,left:n,top:50}});return o.show(),o.onError(function(e){console.log(e);}),o.onLoad(function(){console.log("Custom \u5E7F\u544A\u52A0\u8F7D\u6210\u529F");}),o;}},e.prototype.createInterstitialAd=function(e){if(cc.sys.platform===cc.sys.WECHAT_GAME){var t=wx.createInterstitialAd({adUnitId:e});return t.onLoad(function(){console.log("\u63D2\u5C4F\u5E7F\u544A\u52A0\u8F7D\u6210\u529F");}),t.onClose(function(){console.log("\u63D2\u5C4F\u5E7F\u544A\u5173\u95ED");}),t.onError(function(e){console.error("onError \u63D2\u5C4F\u5E7F\u544A\u663E\u793A\u5931\u8D25",e);}),t;}if(cc.sys.platform===cc.sys.BYTEDANCE_GAME){var r=tt.createInterstitialAd({adUnitId:e}),n=!0;return r.onLoad(function(){console.log("\u6296\u97F3 \u63D2\u5C4F\u5E7F\u544A\u52A0\u8F7D\u6210\u529F");}),r.onClose(function(){console.log("\u6296\u97F3 \u63D2\u5C4F\u5E7F\u544A\u5173\u95ED");}),r.onError(function(e){console.error("\u6296\u97F3 onError \u63D2\u5C4F\u5E7F\u544A\u663E\u793A\u5931\u8D25",e),n&&(n=!1,r.load());}),r;}},e.prototype.showInterstitialAd=function(e){var t=this;e?cc.sys.platform===cc.sys.WECHAT_GAME?e.show().catch(function(e){console.error("\u5FAE\u4FE1\u63D2\u5C4F\u5E7F\u544A\u663E\u793A\u5931\u8D25",e);}):cc.sys.platform===cc.sys.BYTEDANCE_GAME&&e.show().catch(function(){e.load().then(function(){return e.show();}).catch(function(r){console.error("\u6296\u97F3\u663E\u793A\u63D2\u5C4F\u5E7F\u544A\u663E\u793A\u5931\u8D25",r),e.destroy(),t.interstitialAd1=t.createInterstitialAd("2mc94w8gsma449fbij");});}):console.info("\u663E\u793A\u63D2\u5C4F\u5E7F\u544A is null");},e.prototype.showRewardedVideoAd=function(e){e?cc.sys.platform===cc.sys.WECHAT_GAME?e.show().catch(function(){e.load().then(function(){return e.show();}).catch(function(e){console.error("\u6FC0\u52B1\u89C6\u9891 \u5E7F\u544A\u663E\u793A\u5931\u8D25",e);});}):cc.sys.platform===cc.sys.BYTEDANCE_GAME&&e.show().catch(function(){e.load().then(function(){return e.show();}).catch(function(e){console.error("\u6296\u97F3\u6FC0\u52B1\u89C6\u9891 \u5E7F\u544A\u663E\u793A\u5931\u8D25",e);});}):console.info("\u663E\u793A\u6FC0\u52B1\u5E7F\u544A is null");},e;}();r.default=u,cc._RF.pop();},{"../../Logic/Manager/PlayerCheckPointMgr":"PlayerCheckPointMgr","../../Logic/Manager/PlayerMgr":"PlayerMgr","../../UIConfig":"UIConfig","../../UIFrame/EventType":"EventType","../../UIFrame/UIManager":"UIManager","../../UIScript/tips/UITip":"UITip","../../network/RequestHandler":"RequestHandler","minigame-api-typings":8}],Alive:[function(e,t,r){"use strict";cc._RF.push(t,"0b3ffryXqRDG6fzR0+JkWHG","Alive");var _n,o=this&&this.__extends||(_n=function n(e,t){return(_n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t;}(e("../ClientDataBase").default);r.default=i,cc._RF.pop();},{"../ClientDataBase":"ClientDataBase"}],Builders:[function(e,t,r){"use strict";cc._RF.push(t,"97604RH9qdFOrcFReWoqHk1","Builders");var _n2,o=this&&this.__extends||(_n2=function n(e,t){return(_n2=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n2(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t;}(e("../ClientDataBase").default);r.default=i,cc._RF.pop();},{"../ClientDataBase":"ClientDataBase"}],BundleMgr:[function(e,t,r){"use strict";cc._RF.push(t,"979fbqzcSdI1JbV5FL5/XG3","BundleMgr");var _n3,o=this&&this.__extends||(_n3=function n(e,t){return(_n3=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n3(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../UIConfig"),s=e("../UIFrame/CocosHelper"),l=e("../UIFrame/EventCenter"),c=e("../UIFrame/EventType"),u=e("../UIFrame/UIManager"),p=e("../UIScript/fixed/UIProgress"),d=cc._decorator,f=d.ccclass,h=(d.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.loadProgress=new s.LoadProgress(),t.openNum=0,t.bundleCfg=[{bundleName:"prefabs",resPath:"towers",resType:cc.Prefab},{bundleName:"prefabs",resPath:"common",resType:cc.Prefab},{bundleName:"prefabs",resPath:"hero",resType:cc.Prefab},{bundleName:"levelData",resPath:"",resType:cc.SpriteFrame}],t;}return o(t,e),t.prototype.onLoad=function(){l.EventCenter.on(c.LoadProgressType.START,function(){this.openNum++,cc.log("\u5F00\u59CB\u52A0\u8F7Dbundle+, \u5F53\u524D\u6253\u5F00\u6570\u91CF: "+this.openNum),this.openNum>1||p.default.open();}.bind(this)),l.EventCenter.on(c.LoadProgressType.PROGRESS,function(e){if(u.default.getInstance().checkFormShowing(a.default.UIProgress.prefabUrl)){var t=u.default.getInstance().getForm(a.default.UIProgress.prefabUrl);t&&t.setProgress(e.completedCount/e.totalCount);}else p.default.open();}),l.EventCenter.on(c.LoadProgressType.COMPLETED,function(){this.openNum--,this.openNum<=0&&(this.openNum=0,p.default.close()),cc.log("\u52A0\u8F7Dbundle\u5B8C\u6210-, \u5F53\u524D\u6253\u5F00\u6570\u91CF: "+this.openNum);}.bind(this));},t.prototype.start=function(){this.loadBundle();},t.prototype.loadBundle=function(){var e=this;this.bundleCfg.forEach(function(t){s.default.loadBundleSync(t.bundleName,null).then(function(r){l.EventCenter.dis(c.LoadProgressType.START),r.preloadDir(t.resPath,t.resType,function(t,r,n){e.loadProgress.completedCount=t,e.loadProgress.totalCount=r,e.loadProgress.item=n,l.EventCenter.dis(c.LoadProgressType.PROGRESS,e.loadProgress);},function(e,r){e?console.log("\u9884\u52A0\u8F7D\u5931\u8D25:"+t.bundleName+", "+t.resPath+", "+t.resType.name+", err: "+e):(console.log("\u9884\u52A0\u8F7D\u6210\u529F:"+t.bundleName+", "+t.resPath+", "+t.resType.name+", \u8D44\u6E90\u6570\u91CF: "+r.length),l.EventCenter.dis(c.LoadProgressType.COMPLETED));});}).catch(function(e){console.log("\u9884\u52A0\u8F7Dbundle\u5931\u8D25: "+t.bundleName+", err: "+e);});});},i([f],t);}(cc.Component));r.default=h,cc._RF.pop();},{"../UIConfig":"UIConfig","../UIFrame/CocosHelper":"CocosHelper","../UIFrame/EventCenter":"EventCenter","../UIFrame/EventType":"EventType","../UIFrame/UIManager":"UIManager","../UIScript/fixed/UIProgress":"UIProgress"}],ButtonPlus:[function(e,t,r){"use strict";cc._RF.push(t,"270ddsW0txOQb3MKgMzP+h8","ButtonPlus");var _n4,o=this&&this.__extends||(_n4=function n(e,t){return(_n4=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n4(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("./module/soundsManager"),s=cc._decorator,l=s.ccclass,c=s.property,u=(s.executeInEditMode,s.menu,s.help,s.inspector,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.audioUrl="",t.openContinuous=!0,t.continuousTime=1,t.continuous=!1,t._continuousTimer=null,t.openLongPress=!1,t.longPressTime=1,t.longPressFlag=!1,t.longPressTimer=null,t;}return o(t,e),t.prototype.onEnable=function(){this.continuous=!1,e.prototype.onEnable.call(this);},t.prototype.onDisable=function(){this._continuousTimer&&(clearTimeout(this._continuousTimer),this._continuousTimer=null),this.longPressTimer&&(clearTimeout(this.longPressTimer),this.longPressTimer=null),e.prototype.onDisable.call(this);},t.prototype._onTouchBegan=function(e){this.interactable&&this.enabledInHierarchy&&(this.openLongPress&&!this.longPressFlag&&(this.longPressTimer&&clearTimeout(this.longPressTimer),this.longPressTimer=setTimeout(function(){this._pressed&&(this.node.emit("longclickStart",this),this.longPressFlag=!0);}.bind(this),1e3*this.longPressTime)),this._pressed=!0,this._updateState(),e.stopPropagation());},t.prototype._onTouchEnded=function(e){this.interactable&&this.enabledInHierarchy&&(this._pressed&&this.longPressFlag?(this.node.emit("longclickEnd",this),this.longPressFlag=!1):this._pressed&&!this.continuous&&(this.continuous=!!this.openContinuous,cc.Component.EventHandler.emitEvents(this.clickEvents,e),this.node.emit("click",e),a.default.ins.playEffect(this.audioUrl),this.openContinuous&&(this._continuousTimer=setTimeout(function(){this.continuous=!1;}.bind(this),1e3*this.continuousTime))),this._pressed=!1,this._updateState(),e.stopPropagation());},t.prototype._onTouchCancel=function(){this.interactable&&this.enabledInHierarchy&&(this._pressed&&this.longPressFlag&&(this.node.emit("longclickEnd",this),this.longPressFlag=!1),this._pressed=!1,this._updateState());},t.prototype.addClick=function(e,t){this.node.off("click"),this.node.on("click",e,t);},t.prototype.addLongClick=function(e,t,r){this.node.off("longclickStart"),this.node.off("longclickEnd"),this.node.on("longclickStart",e,r),this.node.on("longclickEnd",t,r);},i([c({tooltip:"\u97F3\u6548\u8DEF\u5F84",type:"",multiline:!0,formerlySerializedAs:"_N$string"})],t.prototype,"audioUrl",void 0),i([c({tooltip:"\u5C4F\u853D\u8FDE\u7EED\u70B9\u51FB"})],t.prototype,"openContinuous",void 0),i([c({tooltip:"\u5C4F\u853D\u65F6\u95F4, \u5355\u4F4D:\u79D2"})],t.prototype,"continuousTime",void 0),i([c({tooltip:"\u662F\u5426\u5F00\u542F\u957F\u6309\u4E8B\u4EF6"})],t.prototype,"openLongPress",void 0),i([c({tooltip:"\u957F\u6309\u65F6\u95F4"})],t.prototype,"longPressTime",void 0),i([l],t);}(cc.Button));r.default=u,cc._RF.pop();},{"./module/soundsManager":"soundsManager"}],CSVManager:[function(e,t,r){"use strict";cc._RF.push(t,"33794eSxBBDSrpg9MVXdshS","CSVManager"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("./ClientDataBase"),o=function(){function e(){}return e.prototype.initial=function(){},e.readSetting=function(e,t){var r=this;cc.resources.load(e,function(e,n){var o=n.toString(),i=new Array(),a=o.split("\r\n"),s=a[0].split(",");for(var l in a)if("0"!=l&&a[l]){var c=a[l].split(","),u=new Array();for(var p in c)u[s[p]]=r.convertValueFromType(c[p]);i[l]=u;}t(i);});},e.FullData=function(e){var t=new Map();for(var r in e){var o=new n.default();for(var i in e[r])o[i]=e[r][i];t.set(o.id,o);}return t;},e.convertValueFromType=function(e){try{var t=parseFloat(e);return"NaN"==t.toString()?e:t;}catch(r){return e;}},e;}();r.default=o,cc._RF.pop();},{"./ClientDataBase":"ClientDataBase"}],ChatMgr:[function(e,t,r){"use strict";cc._RF.push(t,"3991bTH395GAJ1iMr9cYFxx","ChatMgr");var n=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0}),r.ChatMsgData=void 0;var o=e("../../network/NetworkEvent"),i=e("../../network/proto/protoMsg.js"),a=e("../../UIConfig"),s=e("../../UIFrame/EventCenter"),l=e("../../UIFrame/EventType"),c=e("../../UIFrame/UIManager"),u=cc._decorator,p=u.ccclass,d=(u.property,function(){function e(){this.listMsg=new Array(),this.init();}var t;return t=e,e.getInstance=function(){return null==this.instance&&(this.instance=new t()),this.instance;},e.prototype.init=function(){var e=this;s.EventCenter.on(o.NetworkEvent.getEventKey(l.ProtocolId.MAIN_CHAT,l.ProtocolId.CHAT_AllMessage),function(t){i.ChatListMsg.decode(t).worldListMsg.forEach(function(t){var r=new f();r.channelId=t.channelId,r.fromPlayerId=t.fromPlayerId,r.fromNickname=t.fromNickname,r.toPlayerId=t.toPlayerId,r.toNickname=t.toNickname,r.content=t.content,r.sendTime=t.sendTime,e.listMsg.push(r),cc.log("this.listMsg.length:"+e.listMsg.length+JSON.stringify(r));});}),s.EventCenter.on(o.NetworkEvent.getEventKey(l.ProtocolId.MAIN_CHAT,l.ProtocolId.CHAT_SendMessage),function(t){var r=i.SendMsg.decode(t),n=new f();n.channelId=r.channelId,n.fromPlayerId=r.fromPlayerId,n.fromNickname=r.fromNickname,n.toPlayerId=r.toPlayerId,n.toNickname=r.toNickname,n.content=r.content,n.sendTime=r.sendTime,e.listMsg.push(n);var o=c.default.getInstance().getForm(a.default.UIChat.prefabUrl);o&&(o.refresh(),o.clearMsgBox());});},t=n([p],e);}());r.default=d;var f=function f(){};r.ChatMsgData=f,cc._RF.pop();},{"../../UIConfig":"UIConfig","../../UIFrame/EventCenter":"EventCenter","../../UIFrame/EventType":"EventType","../../UIFrame/UIManager":"UIManager","../../network/NetworkEvent":"NetworkEvent","../../network/proto/protoMsg.js":"protoMsg"}],Chat:[function(e,t,r){"use strict";cc._RF.push(t,"f714dcEjSxGo5mKCuSGbYCM","Chat"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../../network/NetworkEvent"),o=e("../../UIFrame/EventCenter"),i=e("../../UIFrame/EventType"),a=function(){function e(){this.init();}return e.getInstance=function(){return null==this.instance&&(this.instance=new e()),this.instance;},e.prototype.init=function(){o.EventCenter.on(n.NetworkEvent.getEventKey(i.ProtocolId.MAIN_POINT,i.ProtocolId.POINT_PointInfo),function(){});},e;}();r.default=a,cc._RF.pop();},{"../../UIFrame/EventCenter":"EventCenter","../../UIFrame/EventType":"EventType","../../network/NetworkEvent":"NetworkEvent"}],ClientDataBase:[function(e,t,r){"use strict";cc._RF.push(t,"93049MM4qlIu4+doearXYNm","ClientDataBase"),Object.defineProperty(r,"__esModule",{value:!0});r.default=function(){},cc._RF.pop();},{}],CocosHelper:[function(e,t,r){"use strict";cc._RF.push(t,"7dd520J8URMOJK1a1iweSwd","CocosHelper");var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},o=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0}),r.LoadProgress=void 0;var i=e("./EventCenter"),a=e("./EventType"),s=function s(){};r.LoadProgress=s;var l=function(){function e(){}return e.callInNextTick=function(){return n(this,void 0,void 0,function(){return o(this,function(){return[2,new Promise(function(e){setTimeout(function(){e(!0);},0);})];});});},e.runRepeatTweenSync=function(e,t){for(var r=[],i=2;i<arguments.length;i++)r[i-2]=arguments[i];return n(this,void 0,void 0,function(){return o(this,function(){return[2,new Promise(function(n){for(var o=cc.tween(e),i=0,a=r;i<a.length;i++){var s=a[i];o=o.then(s);}t<0?cc.tween(e).repeatForever(o).start():cc.tween(e).repeat(t,o).call(function(){n(!0);}).start();})];});});},e.runTweenSync=function(e){for(var t=[],r=1;r<arguments.length;r++)t[r-1]=arguments[r];return n(this,void 0,Promise,function(){return o(this,function(){return[2,new Promise(function(r){for(var n=cc.tween(e),o=0,i=t;o<i.length;o++){var a=i[o];n=n.then(a);}n.call(function(){r();}).start();})];});});},e.prototype.stopTween=function(e){cc.Tween.stopAllByTarget(e);},e.prototype.stopTweenByTag=function(e){cc.Tween.stopAllByTag(e);},e.runActionSync=function(e){for(var t=[],r=1;r<arguments.length;r++)t[r-1]=arguments[r];return n(this,void 0,void 0,function(){return o(this,function(){return!t||t.length<=0?[2]:[2,new Promise(function(r){t.push(cc.callFunc(function(){r(!0);})),e.runAction(cc.sequence(t));})];});});},e.runAnimSync=function(t,r){return n(this,void 0,void 0,function(){var n,i,a,s;return o(this,function(o){switch(o.label){case 0:if(!(n=t.getComponent(cc.Animation)))return[2];if(i=null,r){if(a=n.getClips(),"number"==typeof r)i=a[r];else if("string"==typeof r)for(s=0;s<a.length;s++)if(a[s].name===r){i=a[s];break;}}else i=n.defaultClip;return i?[4,e.sleepSync(i.duration)]:[2];case 1:return o.sent(),[2];}});});},e.loadResThrowErrorSync=function(){return null;},e.loadRes=function(e,t,r){var n=this;this._loadingMap[e]?this._loadingMap[e].push(r):(this._loadingMap[e]=[r],this.loadResSync(e,t).then(function(t){for(var r=0,o=n._loadingMap[e];r<o.length;r++)(0,o[r])(t);n._loadingMap[e]=null,delete n._loadingMap[e];}));},e.loadResSync=function(e,t,r){var n=this;return new Promise(function(o,s){i.EventCenter.dis(a.LoadProgressType.START),r||(r=n._onLoadProgress),cc.resources.load(e,t,r,function(t,r){t?(cc.error(e+" [\u8D44\u6E90\u52A0\u8F7D] \u9519\u8BEF "+t),s(null)):(i.EventCenter.dis(a.LoadProgressType.COMPLETED),n.addRef(r),o(r));});});},e._onLoadProgress=function(t,r,n){e.loadProgress.completedCount=t,e.loadProgress.totalCount=r,e.loadProgress.item=n,e.loadProgress.cb&&e.loadProgress.cb(t,r,n),i.EventCenter.dis(a.LoadProgressType.PROGRESS,e.loadProgress);},e.findChildInNode=function(e,t){if(t.name==e)return t;for(var r=0;r<t.childrenCount;r++){var n=this.findChildInNode(e,t.children[r]);if(n)return n;}return null;},e.getComponentName=function(e){var t=e.name.match(/<.*>$/);return t&&t.length>0?t[0].slice(1,-1):e.name;},e.loadBundleSync=function(e,t){return new Promise(function(r,n){cc.assetManager.loadBundle(e,t,function(t,o){t?(cc.error("\u52A0\u8F7Dbundle\u5931\u8D25, url: "+e+", err:"+t),n(null)):(cc.log("loadBundleSync \u6210\u529F\u52A0\u8F7Dbundle:"+o.name),r(o));});});},e.loadBundle=function(e,t){cc.assetManager.loadBundle(e,function(r,n){r?cc.error("\u52A0\u8F7Dbundle\u5931\u8D25, url: "+e+", err:"+r):(cc.log("loadBundle \u6210\u529F\u52A0\u8F7Dbundle:"+n.name),t(n));});},e.loadAssetFromBundleSync=function(e,t,r){var n=this,o=cc.assetManager.getBundle(e);return o?new Promise(function(e,i){o.load(t,r,function(o,a){o?(cc.error("\u52A0\u8F7Dbundle\u4E2D\u7684\u8D44\u6E90\u5931\u8D25url:"+t+",type:"+r.name+",err:"+o),i(null)):(n.addRef(a),e(a));});}):(cc.error("\u52A0\u8F7Dbundle\u4E2D\u7684\u8D44\u6E90\u5931\u8D25, \u672A\u627E\u5230bundle, bundleUrl:"+e),null);},e.releaseAsset=function(e){this.decRes(e);},e.addRef=function(e){if(e instanceof Array)for(var t=0,r=e;t<r.length;t++)r[t].addRef();else e.addRef();},e.decRes=function(e){if(e instanceof Array)for(var t=0,r=e;t<r.length;t++)r[t].decRef();else e.decRef();},e.captureScreen=function(e,t){var r=new cc.RenderTexture(),n=e.targetTexture,o=cc.rect(0,0,cc.visibleRect.width,cc.visibleRect.height);t&&(o=t instanceof cc.Node?t.getBoundingBoxToWorld():t),r.initWithSize(cc.visibleRect.width,cc.visibleRect.height,0),e.targetTexture=r,e.render(),e.targetTexture=n;var i=new ArrayBuffer(o.width*o.height*4),a=new Uint8Array(i);return r.readPixels(a,o.x,o.y,o.width,o.height),a;},e.loadProgress=new s(),e.sleepSync=function(e){return new Promise(function(t){cc.Canvas.instance.scheduleOnce(function(){t(!0);},e);});},e._loadingMap={},e;}();r.default=l,cc._RF.pop();},{"./EventCenter":"EventCenter","./EventType":"EventType"}],ConfigMgr:[function(e,t,r){"use strict";cc._RF.push(t,"832e6dtHVlKta9/zrnZk/4J","ConfigMgr"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../../common/module/gameDataManager"),o=e("../../dataUtil/CSVManager"),i=function(){function e(){this.configDir="config/",this.golbalConfig=new Map(),this.alive=new Map(),this.builders=new Map(),this.level=new Map(),this.round=new Map(),this.roundMonster=new Map(),this.hero=new Map(),this.tower=new Map();}return e.prototype.loadConfigs=function(){return __awaiter(this,void 0,void 0,function(){var e=this;return __generator(this,function(){return o.default.readSetting(this.configDir+"global_config",function(t){e.golbalConfig=o.default.FullData(t);}),o.default.readSetting(this.configDir+"alive",function(t){e.alive=o.default.FullData(t);}),o.default.readSetting(this.configDir+"builders",function(t){o.default.FullData(t).forEach(function(t){e.builders.has(t.levelId)||e.builders.set(t.levelId,new Map()),e.builders.get(t.levelId).set(t.id,t);},e),console.log(e.builders);}),o.default.readSetting(this.configDir+"level",function(t){e.level=o.default.FullData(t);}),o.default.readSetting(this.configDir+"round",function(t){o.default.FullData(t).forEach(function(t){e.round.has(t.levelId)||e.round.set(t.levelId,new Map()),e.round.get(t.levelId).set(t.roundnum,t);},e);}),o.default.readSetting(this.configDir+"round_monster",function(t){o.default.FullData(t).forEach(function(t){e.roundMonster.has(t.levelId)||e.roundMonster.set(t.levelId,new Map()),e.roundMonster.get(t.levelId).has(t.roundnum)||e.roundMonster.get(t.levelId).set(t.roundnum,new Map()),e.roundMonster.get(t.levelId).get(t.roundnum).set(t.id,t);},e);}),o.default.readSetting(this.configDir+"tower",function(t){o.default.FullData(t).forEach(function(t){e.tower.has(t.type)||e.tower.set(t.type,new Map()),e.tower.get(t.type).set(t.lv,t);});}),o.default.readSetting(this.configDir+"hero",function(t){e.hero=o.default.FullData(t);}),n.default.init(),[2];});});},e.prototype.onConfigChange=function(){},e.prototype.getStarSum=function(){return 3*this.level.size;},e.prototype.getLevelsSum=function(){return this.level.size;},e.prototype.getDataOfArrowTower=function(){return this.tower.get(1);},e.prototype.getDataOfBarrack=function(){return this.tower.get(2);},e.prototype.getDataOfArtillery=function(){return this.tower.get(3);},e.prototype.getDataOfMagiclan=function(){return this.tower.get(4);},e.prototype.getHeroData=function(e){return this.hero.has(e)?this.hero.get(e):(cc.log("\u82F1\u96C4\u914D\u7F6E\u4E0D\u5B58\u5728\u7B49\u7EA7\uFF1A"+e),null);},e.prototype.getMonster=function(e){return this.alive.has(e)||cc.log("\u602A\u7269\u4E0D\u5B58\u5728id\uFF1A"+e),this.alive.get(e);},e;}();r.default=i,cc._RF.pop();},{"../../common/module/gameDataManager":"gameDataManager","../../dataUtil/CSVManager":"CSVManager"}],CreatureBaseAI:[function(e,t,r){"use strict";cc._RF.push(t,"4c246g8QNhLwoOc4aoA/Yik","CreatureBaseAI"),Object.defineProperty(r,"__esModule",{value:!0});r.default=function(e){this.host=null,this.behaviors=new Map(),this.init(e),this.host=e;},cc._RF.pop();},{}],CreatureBaseBehavior:[function(e,t,r){"use strict";cc._RF.push(t,"d66cerwv+VOWJO26mFTvTm3","CreatureBaseBehavior"),Object.defineProperty(r,"__esModule",{value:!0});var n=function(){function e(e){this.host=null,this.host=e;}return e.prototype.getEnemyOfMinDis=function(e,t){if(0===t.size)return null;var r=e.getWPos(),n=Number.MAX_VALUE,o=null;return t.forEach(function(e){if(e.node){var t=e.getWPos(),i=r.sub(t).mag();i<n&&(n=i,o=e);}else console.error("alive\uFF1A "+e.name+",node is null");}),[o,n];},e;}();r.default=n,cc._RF.pop();},{}],1:[function(e,t){"use strict";t.exports=function(e,t){for(var r=new Array(arguments.length-1),n=0,o=2,i=!0;o<arguments.length;)r[n++]=arguments[o++];return new Promise(function(o,a){r[n]=function(e){if(i)if(i=!1,e)a(e);else{for(var t=new Array(arguments.length-1),r=0;r<t.length;)t[r++]=arguments[r];o.apply(null,t);}};try{e.apply(t||null,r);}catch(s){i&&(i=!1,a(s));}});};},{}],2:[function(e,t,r){"use strict";var n=r;n.length=function(e){var t=e.length;if(!t)return 0;for(var r=0;--t%4>1&&"="===e.charAt(t);)++r;return Math.ceil(3*e.length)/4-r;};for(var o=new Array(64),i=new Array(123),a=0;a<64;)i[o[a]=a<26?a+65:a<52?a+71:a<62?a-4:a-59|43]=a++;n.encode=function(e,t,r){for(var n,i=null,a=[],s=0,l=0;t<r;){var c=e[t++];switch(l){case 0:a[s++]=o[c>>2],n=(3&c)<<4,l=1;break;case 1:a[s++]=o[n|c>>4],n=(15&c)<<2,l=2;break;case 2:a[s++]=o[n|c>>6],a[s++]=o[63&c],l=0;}s>8191&&((i||(i=[])).push(String.fromCharCode.apply(String,a)),s=0);}return l&&(a[s++]=o[n],a[s++]=61,1===l&&(a[s++]=61)),i?(s&&i.push(String.fromCharCode.apply(String,a.slice(0,s))),i.join("")):String.fromCharCode.apply(String,a.slice(0,s));},n.decode=function(e,t,r){for(var n,o=r,a=0,s=0;s<e.length;){var l=e.charCodeAt(s++);if(61===l&&a>1)break;if(void 0===(l=i[l]))throw Error("invalid encoding");switch(a){case 0:n=l,a=1;break;case 1:t[r++]=n<<2|(48&l)>>4,n=l,a=2;break;case 2:t[r++]=(15&n)<<4|(60&l)>>2,n=l,a=3;break;case 3:t[r++]=(3&n)<<6|l,a=0;}}if(1===a)throw Error("invalid encoding");return r-o;},n.test=function(e){return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(e);};},{}],3:[function(e,t){"use strict";function r(){this._listeners={};}t.exports=r,r.prototype.on=function(e,t,r){return(this._listeners[e]||(this._listeners[e]=[])).push({fn:t,ctx:r||this}),this;},r.prototype.off=function(e,t){if(void 0===e)this._listeners={};else if(void 0===t)this._listeners[e]=[];else for(var r=this._listeners[e],n=0;n<r.length;)r[n].fn===t?r.splice(n,1):++n;return this;},r.prototype.emit=function(e){var t=this._listeners[e];if(t){for(var r=[],n=1;n<arguments.length;)r.push(arguments[n++]);for(n=0;n<t.length;)t[n].fn.apply(t[n++].ctx,r);}return this;};},{}],4:[function(e,t){"use strict";function r(e){return"undefined"!=typeof Float32Array?function(){var t=new Float32Array([-0]),r=new Uint8Array(t.buffer),n=128===r[3];function o(e,n,o){t[0]=e,n[o]=r[0],n[o+1]=r[1],n[o+2]=r[2],n[o+3]=r[3];}function i(e,n,o){t[0]=e,n[o]=r[3],n[o+1]=r[2],n[o+2]=r[1],n[o+3]=r[0];}function a(e,n){return r[0]=e[n],r[1]=e[n+1],r[2]=e[n+2],r[3]=e[n+3],t[0];}function s(e,n){return r[3]=e[n],r[2]=e[n+1],r[1]=e[n+2],r[0]=e[n+3],t[0];}e.writeFloatLE=n?o:i,e.writeFloatBE=n?i:o,e.readFloatLE=n?a:s,e.readFloatBE=n?s:a;}():function(){function t(e,t,r,n){var o=t<0?1:0;if(o&&(t=-t),0===t)e(1/t>0?0:2147483648,r,n);else if(isNaN(t))e(2143289344,r,n);else if(t>34028234663852886e22)e((o<<31|2139095040)>>>0,r,n);else if(t<11754943508222875e-54)e((o<<31|Math.round(t/1401298464324817e-60))>>>0,r,n);else{var i=Math.floor(Math.log(t)/Math.LN2);e((o<<31|i+127<<23|8388607&Math.round(t*Math.pow(2,-i)*8388608))>>>0,r,n);}}function r(e,t,r){var n=e(t,r),o=2*(n>>31)+1,i=n>>>23&255,a=8388607&n;return 255===i?a?NaN:o*(1/0):0===i?1401298464324817e-60*o*a:o*Math.pow(2,i-150)*(a+8388608);}e.writeFloatLE=t.bind(null,n),e.writeFloatBE=t.bind(null,o),e.readFloatLE=r.bind(null,i),e.readFloatBE=r.bind(null,a);}(),"undefined"!=typeof Float64Array?function(){var t=new Float64Array([-0]),r=new Uint8Array(t.buffer),n=128===r[7];function o(e,n,o){t[0]=e,n[o]=r[0],n[o+1]=r[1],n[o+2]=r[2],n[o+3]=r[3],n[o+4]=r[4],n[o+5]=r[5],n[o+6]=r[6],n[o+7]=r[7];}function i(e,n,o){t[0]=e,n[o]=r[7],n[o+1]=r[6],n[o+2]=r[5],n[o+3]=r[4],n[o+4]=r[3],n[o+5]=r[2],n[o+6]=r[1],n[o+7]=r[0];}function a(e,n){return r[0]=e[n],r[1]=e[n+1],r[2]=e[n+2],r[3]=e[n+3],r[4]=e[n+4],r[5]=e[n+5],r[6]=e[n+6],r[7]=e[n+7],t[0];}function s(e,n){return r[7]=e[n],r[6]=e[n+1],r[5]=e[n+2],r[4]=e[n+3],r[3]=e[n+4],r[2]=e[n+5],r[1]=e[n+6],r[0]=e[n+7],t[0];}e.writeDoubleLE=n?o:i,e.writeDoubleBE=n?i:o,e.readDoubleLE=n?a:s,e.readDoubleBE=n?s:a;}():function(){function t(e,t,r,n,o,i){var a=n<0?1:0;if(a&&(n=-n),0===n)e(0,o,i+t),e(1/n>0?0:2147483648,o,i+r);else if(isNaN(n))e(0,o,i+t),e(2146959360,o,i+r);else if(n>17976931348623157e292)e(0,o,i+t),e((a<<31|2146435072)>>>0,o,i+r);else{var s;if(n<22250738585072014e-324)e((s=n/5e-324)>>>0,o,i+t),e((a<<31|s/4294967296)>>>0,o,i+r);else{var l=Math.floor(Math.log(n)/Math.LN2);1024===l&&(l=1023),e(4503599627370496*(s=n*Math.pow(2,-l))>>>0,o,i+t),e((a<<31|l+1023<<20|1048576*s&1048575)>>>0,o,i+r);}}}function r(e,t,r,n,o){var i=e(n,o+t),a=e(n,o+r),s=2*(a>>31)+1,l=a>>>20&2047,c=4294967296*(1048575&a)+i;return 2047===l?c?NaN:s*(1/0):0===l?5e-324*s*c:s*Math.pow(2,l-1075)*(c+4503599627370496);}e.writeDoubleLE=t.bind(null,n,0,4),e.writeDoubleBE=t.bind(null,o,4,0),e.readDoubleLE=r.bind(null,i,0,4),e.readDoubleBE=r.bind(null,a,4,0);}(),e;}function n(e,t,r){t[r]=255&e,t[r+1]=e>>>8&255,t[r+2]=e>>>16&255,t[r+3]=e>>>24;}function o(e,t,r){t[r]=e>>>24,t[r+1]=e>>>16&255,t[r+2]=e>>>8&255,t[r+3]=255&e;}function i(e,t){return(e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24)>>>0;}function a(e,t){return(e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3])>>>0;}t.exports=r(r);},{}],5:[function(require,module,exports){"use strict";function inquire(moduleName){try{var mod=eval("quire".replace(/^/,"re"))(moduleName);if(mod&&(mod.length||Object.keys(mod).length))return mod;}catch(e){}return null;}module.exports=inquire;},{}],6:[function(e,t){"use strict";t.exports=function(e,t,r){var n=r||8192,o=n>>>1,i=null,a=n;return function(r){if(r<1||r>o)return e(r);a+r>n&&(i=e(n),a=0);var s=t.call(i,a,a+=r);return 7&a&&(a=1+(7|a)),s;};};},{}],7:[function(e,t,r){"use strict";var n=r;n.length=function(e){for(var t=0,r=0,n=0;n<e.length;++n)(r=e.charCodeAt(n))<128?t+=1:r<2048?t+=2:55296==(64512&r)&&56320==(64512&e.charCodeAt(n+1))?(++n,t+=4):t+=3;return t;},n.read=function(e,t,r){if(r-t<1)return"";for(var n,o=null,i=[],a=0;t<r;)(n=e[t++])<128?i[a++]=n:n>191&&n<224?i[a++]=(31&n)<<6|63&e[t++]:n>239&&n<365?(n=((7&n)<<18|(63&e[t++])<<12|(63&e[t++])<<6|63&e[t++])-65536,i[a++]=55296+(n>>10),i[a++]=56320+(1023&n)):i[a++]=(15&n)<<12|(63&e[t++])<<6|63&e[t++],a>8191&&((o||(o=[])).push(String.fromCharCode.apply(String,i)),a=0);return o?(a&&o.push(String.fromCharCode.apply(String,i.slice(0,a))),o.join("")):String.fromCharCode.apply(String,i.slice(0,a));},n.write=function(e,t,r){for(var n,o,i=r,a=0;a<e.length;++a)(n=e.charCodeAt(a))<128?t[r++]=n:n<2048?(t[r++]=n>>6|192,t[r++]=63&n|128):55296==(64512&n)&&56320==(64512&(o=e.charCodeAt(a+1)))?(n=65536+((1023&n)<<10)+(1023&o),++a,t[r++]=n>>18|240,t[r++]=n>>12&63|128,t[r++]=n>>6&63|128,t[r++]=63&n|128):(t[r++]=n>>12|224,t[r++]=n>>6&63|128,t[r++]=63&n|128);return r-i;};},{}],8:[function(){},{}],9:[function(e,t){"use strict";t.exports=e("./src/index-minimal");},{"./src/index-minimal":10}],10:[function(e,t,r){"use strict";var n=r;function o(){n.util._configure(),n.Writer._configure(n.BufferWriter),n.Reader._configure(n.BufferReader);}n.build="minimal",n.Writer=e("./writer"),n.BufferWriter=e("./writer_buffer"),n.Reader=e("./reader"),n.BufferReader=e("./reader_buffer"),n.util=e("./util/minimal"),n.rpc=e("./rpc"),n.roots=e("./roots"),n.configure=o,o();},{"./reader":11,"./reader_buffer":12,"./roots":13,"./rpc":14,"./util/minimal":17,"./writer":18,"./writer_buffer":19}],11:[function(e,t){"use strict";t.exports=s;var r,n=e("./util/minimal"),o=n.LongBits,i=n.utf8;function a(e,t){return RangeError("index out of range: "+e.pos+" + "+(t||1)+" > "+e.len);}function s(e){this.buf=e,this.pos=0,this.len=e.length;}var l,c="undefined"!=typeof Uint8Array?function(e){if(e instanceof Uint8Array||Array.isArray(e))return new s(e);throw Error("illegal buffer");}:function(e){if(Array.isArray(e))return new s(e);throw Error("illegal buffer");},u=function u(){return n.Buffer?function(e){return(s.create=function(e){return n.Buffer.isBuffer(e)?new r(e):c(e);})(e);}:c;};function p(){var e=new o(0,0),t=0;if(!(this.len-this.pos>4)){for(;t<3;++t){if(this.pos>=this.len)throw a(this);if(e.lo=(e.lo|(127&this.buf[this.pos])<<7*t)>>>0,this.buf[this.pos++]<128)return e;}return e.lo=(e.lo|(127&this.buf[this.pos++])<<7*t)>>>0,e;}for(;t<4;++t)if(e.lo=(e.lo|(127&this.buf[this.pos])<<7*t)>>>0,this.buf[this.pos++]<128)return e;if(e.lo=(e.lo|(127&this.buf[this.pos])<<28)>>>0,e.hi=(e.hi|(127&this.buf[this.pos])>>4)>>>0,this.buf[this.pos++]<128)return e;if(t=0,this.len-this.pos>4){for(;t<5;++t)if(e.hi=(e.hi|(127&this.buf[this.pos])<<7*t+3)>>>0,this.buf[this.pos++]<128)return e;}else for(;t<5;++t){if(this.pos>=this.len)throw a(this);if(e.hi=(e.hi|(127&this.buf[this.pos])<<7*t+3)>>>0,this.buf[this.pos++]<128)return e;}throw Error("invalid varint encoding");}function d(e,t){return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0;}function f(){if(this.pos+8>this.len)throw a(this,8);return new o(d(this.buf,this.pos+=4),d(this.buf,this.pos+=4));}s.create=u(),s.prototype._slice=n.Array.prototype.subarray||n.Array.prototype.slice,s.prototype.uint32=(l=4294967295,function(){if(l=(127&this.buf[this.pos])>>>0,this.buf[this.pos++]<128)return l;if(l=(l|(127&this.buf[this.pos])<<7)>>>0,this.buf[this.pos++]<128)return l;if(l=(l|(127&this.buf[this.pos])<<14)>>>0,this.buf[this.pos++]<128)return l;if(l=(l|(127&this.buf[this.pos])<<21)>>>0,this.buf[this.pos++]<128)return l;if(l=(l|(15&this.buf[this.pos])<<28)>>>0,this.buf[this.pos++]<128)return l;if((this.pos+=5)>this.len)throw this.pos=this.len,a(this,10);return l;}),s.prototype.int32=function(){return 0|this.uint32();},s.prototype.sint32=function(){var e=this.uint32();return e>>>1^-(1&e)|0;},s.prototype.bool=function(){return 0!==this.uint32();},s.prototype.fixed32=function(){if(this.pos+4>this.len)throw a(this,4);return d(this.buf,this.pos+=4);},s.prototype.sfixed32=function(){if(this.pos+4>this.len)throw a(this,4);return 0|d(this.buf,this.pos+=4);},s.prototype.float=function(){if(this.pos+4>this.len)throw a(this,4);var e=n.float.readFloatLE(this.buf,this.pos);return this.pos+=4,e;},s.prototype.double=function(){if(this.pos+8>this.len)throw a(this,4);var e=n.float.readDoubleLE(this.buf,this.pos);return this.pos+=8,e;},s.prototype.bytes=function(){var e=this.uint32(),t=this.pos,r=this.pos+e;if(r>this.len)throw a(this,e);if(this.pos+=e,Array.isArray(this.buf))return this.buf.slice(t,r);if(t===r){var o=n.Buffer;return o?o.alloc(0):new this.buf.constructor(0);}return this._slice.call(this.buf,t,r);},s.prototype.string=function(){var e=this.bytes();return i.read(e,0,e.length);},s.prototype.skip=function(e){if("number"==typeof e){if(this.pos+e>this.len)throw a(this,e);this.pos+=e;}else do{if(this.pos>=this.len)throw a(this);}while(128&this.buf[this.pos++]);return this;},s.prototype.skipType=function(e){switch(e){case 0:this.skip();break;case 1:this.skip(8);break;case 2:this.skip(this.uint32());break;case 3:for(;4!=(e=7&this.uint32());)this.skipType(e);break;case 5:this.skip(4);break;default:throw Error("invalid wire type "+e+" at offset "+this.pos);}return this;},s._configure=function(e){r=e,s.create=u(),r._configure();var t=n.Long?"toLong":"toNumber";n.merge(s.prototype,{int64:function int64(){return p.call(this)[t](!1);},uint64:function uint64(){return p.call(this)[t](!0);},sint64:function sint64(){return p.call(this).zzDecode()[t](!1);},fixed64:function fixed64(){return f.call(this)[t](!0);},sfixed64:function sfixed64(){return f.call(this)[t](!1);}});};},{"./util/minimal":17}],12:[function(e,t){"use strict";t.exports=o;var r=e("./reader");(o.prototype=Object.create(r.prototype)).constructor=o;var n=e("./util/minimal");function o(e){r.call(this,e);}o._configure=function(){n.Buffer&&(o.prototype._slice=n.Buffer.prototype.slice);},o.prototype.string=function(){var e=this.uint32();return this.buf.utf8Slice?this.buf.utf8Slice(this.pos,this.pos=Math.min(this.pos+e,this.len)):this.buf.toString("utf-8",this.pos,this.pos=Math.min(this.pos+e,this.len));},o._configure();},{"./reader":11,"./util/minimal":17}],13:[function(e,t){"use strict";t.exports={};},{}],14:[function(e,t,r){"use strict";r.Service=e("./rpc/service");},{"./rpc/service":15}],15:[function(e,t){"use strict";t.exports=n;var r=e("../util/minimal");function n(e,t,n){if("function"!=typeof e)throw TypeError("rpcImpl must be a function");r.EventEmitter.call(this),this.rpcImpl=e,this.requestDelimited=Boolean(t),this.responseDelimited=Boolean(n);}(n.prototype=Object.create(r.EventEmitter.prototype)).constructor=n,n.prototype.rpcCall=function e(t,n,o,i,a){if(!i)throw TypeError("request must be specified");var s=this;if(!a)return r.asPromise(e,s,t,n,o,i);if(s.rpcImpl)try{return s.rpcImpl(t,n[s.requestDelimited?"encodeDelimited":"encode"](i).finish(),function(e,r){if(e)return s.emit("error",e,t),a(e);if(null!==r){if(!(r instanceof o))try{r=o[s.responseDelimited?"decodeDelimited":"decode"](r);}catch(e){return s.emit("error",e,t),a(e);}return s.emit("data",r,t),a(null,r);}s.end(!0);});}catch(l){return s.emit("error",l,t),void setTimeout(function(){a(l);},0);}else setTimeout(function(){a(Error("already ended"));},0);},n.prototype.end=function(e){return this.rpcImpl&&(e||this.rpcImpl(null,null,null),this.rpcImpl=null,this.emit("end").off()),this;};},{"../util/minimal":17}],16:[function(e,t){"use strict";t.exports=n;var r=e("../util/minimal");function n(e,t){this.lo=e>>>0,this.hi=t>>>0;}var o=n.zero=new n(0,0);o.toNumber=function(){return 0;},o.zzEncode=o.zzDecode=function(){return this;},o.length=function(){return 1;};var i=n.zeroHash="\0\0\0\0\0\0\0\0";n.fromNumber=function(e){if(0===e)return o;var t=e<0;t&&(e=-e);var r=e>>>0,i=(e-r)/4294967296>>>0;return t&&(i=~i>>>0,r=~r>>>0,++r>4294967295&&(r=0,++i>4294967295&&(i=0))),new n(r,i);},n.from=function(e){if("number"==typeof e)return n.fromNumber(e);if(r.isString(e)){if(!r.Long)return n.fromNumber(parseInt(e,10));e=r.Long.fromString(e);}return e.low||e.high?new n(e.low>>>0,e.high>>>0):o;},n.prototype.toNumber=function(e){if(!e&&this.hi>>>31){var t=1+~this.lo>>>0,r=~this.hi>>>0;return t||(r=r+1>>>0),-(t+4294967296*r);}return this.lo+4294967296*this.hi;},n.prototype.toLong=function(e){return r.Long?new r.Long(0|this.lo,0|this.hi,Boolean(e)):{low:0|this.lo,high:0|this.hi,unsigned:Boolean(e)};};var a=String.prototype.charCodeAt;n.fromHash=function(e){return e===i?o:new n((a.call(e,0)|a.call(e,1)<<8|a.call(e,2)<<16|a.call(e,3)<<24)>>>0,(a.call(e,4)|a.call(e,5)<<8|a.call(e,6)<<16|a.call(e,7)<<24)>>>0);},n.prototype.toHash=function(){return String.fromCharCode(255&this.lo,this.lo>>>8&255,this.lo>>>16&255,this.lo>>>24,255&this.hi,this.hi>>>8&255,this.hi>>>16&255,this.hi>>>24);},n.prototype.zzEncode=function(){var e=this.hi>>31;return this.hi=((this.hi<<1|this.lo>>>31)^e)>>>0,this.lo=(this.lo<<1^e)>>>0,this;},n.prototype.zzDecode=function(){var e=-(1&this.lo);return this.lo=((this.lo>>>1|this.hi<<31)^e)>>>0,this.hi=(this.hi>>>1^e)>>>0,this;},n.prototype.length=function(){var e=this.lo,t=(this.lo>>>28|this.hi<<4)>>>0,r=this.hi>>>24;return 0===r?0===t?e<16384?e<128?1:2:e<2097152?3:4:t<16384?t<128?5:6:t<2097152?7:8:r<128?9:10;};},{"../util/minimal":17}],17:[function(e,t,r){(function(t){"use strict";var n=r;function o(e,t,r){for(var n=Object.keys(t),o=0;o<n.length;++o)void 0!==e[n[o]]&&r||(e[n[o]]=t[n[o]]);return e;}function i(e){function t(e,r){if(!(this instanceof t))return new t(e,r);Object.defineProperty(this,"message",{get:function get(){return e;}}),Error.captureStackTrace?Error.captureStackTrace(this,t):Object.defineProperty(this,"stack",{value:new Error().stack||""}),r&&o(this,r);}return t.prototype=Object.create(Error.prototype,{constructor:{value:t,writable:!0,enumerable:!1,configurable:!0},name:{get:function get(){return e;},set:void 0,enumerable:!1,configurable:!0},toString:{value:function value(){return this.name+": "+this.message;},writable:!0,enumerable:!1,configurable:!0}}),t;}n.asPromise=e("@protobufjs/aspromise"),n.base64=e("@protobufjs/base64"),n.EventEmitter=e("@protobufjs/eventemitter"),n.float=e("@protobufjs/float"),n.inquire=e("@protobufjs/inquire"),n.utf8=e("@protobufjs/utf8"),n.pool=e("@protobufjs/pool"),n.LongBits=e("./longbits"),n.isNode=Boolean(void 0!==t&&t&&t.process&&t.process.versions&&t.process.versions.node),n.global=n.isNode&&t||"undefined"!=typeof window&&window||"undefined"!=typeof self&&self||this,n.emptyArray=Object.freeze?Object.freeze([]):[],n.emptyObject=Object.freeze?Object.freeze({}):{},n.isInteger=Number.isInteger||function(e){return"number"==typeof e&&isFinite(e)&&Math.floor(e)===e;},n.isString=function(e){return"string"==typeof e||e instanceof String;},n.isObject=function(e){return e&&"object"==_typeof2(e);},n.isset=n.isSet=function(e,t){var r=e[t];return!(null==r||!e.hasOwnProperty(t))&&("object"!=_typeof2(r)||(Array.isArray(r)?r.length:Object.keys(r).length)>0);},n.Buffer=function(){try{var e=n.inquire("buffer").Buffer;return e.prototype.utf8Write?e:null;}catch(t){return null;}}(),n._Buffer_from=null,n._Buffer_allocUnsafe=null,n.newBuffer=function(e){return"number"==typeof e?n.Buffer?n._Buffer_allocUnsafe(e):new n.Array(e):n.Buffer?n._Buffer_from(e):"undefined"==typeof Uint8Array?e:new Uint8Array(e);},n.Array="undefined"!=typeof Uint8Array?Uint8Array:Array,n.Long=n.global.dcodeIO&&n.global.dcodeIO.Long||n.global.Long||n.inquire("long"),n.key2Re=/^true|false|0|1$/,n.key32Re=/^-?(?:0|[1-9][0-9]*)$/,n.key64Re=/^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/,n.longToHash=function(e){return e?n.LongBits.from(e).toHash():n.LongBits.zeroHash;},n.longFromHash=function(e,t){var r=n.LongBits.fromHash(e);return n.Long?n.Long.fromBits(r.lo,r.hi,t):r.toNumber(Boolean(t));},n.merge=o,n.lcFirst=function(e){return e.charAt(0).toLowerCase()+e.substring(1);},n.newError=i,n.ProtocolError=i("ProtocolError"),n.oneOfGetter=function(e){for(var t={},r=0;r<e.length;++r)t[e[r]]=1;return function(){for(var e=Object.keys(this),r=e.length-1;r>-1;--r)if(1===t[e[r]]&&void 0!==this[e[r]]&&null!==this[e[r]])return e[r];};},n.oneOfSetter=function(e){return function(t){for(var r=0;r<e.length;++r)e[r]!==t&&delete this[e[r]];};},n.toJSONOptions={longs:String,enums:String,bytes:String,json:!0},n._configure=function(){var e=n.Buffer;e?(n._Buffer_from=e.from!==Uint8Array.from&&e.from||function(t,r){return new e(t,r);},n._Buffer_allocUnsafe=e.allocUnsafe||function(t){return new e(t);}):n._Buffer_from=n._Buffer_allocUnsafe=null;};}).call(this,"undefined"!=typeof global?global:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{});},{"./longbits":16,"@protobufjs/aspromise":1,"@protobufjs/base64":2,"@protobufjs/eventemitter":3,"@protobufjs/float":4,"@protobufjs/inquire":5,"@protobufjs/pool":6,"@protobufjs/utf8":7}],18:[function(e,t){"use strict";t.exports=u;var r,n=e("./util/minimal"),o=n.LongBits,i=n.base64,a=n.utf8;function s(e,t,r){this.fn=e,this.len=t,this.next=void 0,this.val=r;}function l(){}function c(e){this.head=e.head,this.tail=e.tail,this.len=e.len,this.next=e.states;}function u(){this.len=0,this.head=new s(l,0,0),this.tail=this.head,this.states=null;}var p=function p(){return n.Buffer?function(){return(u.create=function(){return new r();})();}:function(){return new u();};};function d(e,t,r){t[r]=255&e;}function f(e,t){this.len=e,this.next=void 0,this.val=t;}function h(e,t,r){for(;e.hi;)t[r++]=127&e.lo|128,e.lo=(e.lo>>>7|e.hi<<25)>>>0,e.hi>>>=7;for(;e.lo>127;)t[r++]=127&e.lo|128,e.lo=e.lo>>>7;t[r++]=e.lo;}function y(e,t,r){t[r]=255&e,t[r+1]=e>>>8&255,t[r+2]=e>>>16&255,t[r+3]=e>>>24;}u.create=p(),u.alloc=function(e){return new n.Array(e);},n.Array!==Array&&(u.alloc=n.pool(u.alloc,n.Array.prototype.subarray)),u.prototype._push=function(e,t,r){return this.tail=this.tail.next=new s(e,t,r),this.len+=t,this;},f.prototype=Object.create(s.prototype),f.prototype.fn=function(e,t,r){for(;e>127;)t[r++]=127&e|128,e>>>=7;t[r]=e;},u.prototype.uint32=function(e){return this.len+=(this.tail=this.tail.next=new f((e>>>=0)<128?1:e<16384?2:e<2097152?3:e<268435456?4:5,e)).len,this;},u.prototype.int32=function(e){return e<0?this._push(h,10,o.fromNumber(e)):this.uint32(e);},u.prototype.sint32=function(e){return this.uint32((e<<1^e>>31)>>>0);},u.prototype.uint64=function(e){var t=o.from(e);return this._push(h,t.length(),t);},u.prototype.int64=u.prototype.uint64,u.prototype.sint64=function(e){var t=o.from(e).zzEncode();return this._push(h,t.length(),t);},u.prototype.bool=function(e){return this._push(d,1,e?1:0);},u.prototype.fixed32=function(e){return this._push(y,4,e>>>0);},u.prototype.sfixed32=u.prototype.fixed32,u.prototype.fixed64=function(e){var t=o.from(e);return this._push(y,4,t.lo)._push(y,4,t.hi);},u.prototype.sfixed64=u.prototype.fixed64,u.prototype.float=function(e){return this._push(n.float.writeFloatLE,4,e);},u.prototype.double=function(e){return this._push(n.float.writeDoubleLE,8,e);};var g=n.Array.prototype.set?function(e,t,r){t.set(e,r);}:function(e,t,r){for(var n=0;n<e.length;++n)t[r+n]=e[n];};u.prototype.bytes=function(e){var t=e.length>>>0;if(!t)return this._push(d,1,0);if(n.isString(e)){var r=u.alloc(t=i.length(e));i.decode(e,r,0),e=r;}return this.uint32(t)._push(g,t,e);},u.prototype.string=function(e){var t=a.length(e);return t?this.uint32(t)._push(a.write,t,e):this._push(d,1,0);},u.prototype.fork=function(){return this.states=new c(this),this.head=this.tail=new s(l,0,0),this.len=0,this;},u.prototype.reset=function(){return this.states?(this.head=this.states.head,this.tail=this.states.tail,this.len=this.states.len,this.states=this.states.next):(this.head=this.tail=new s(l,0,0),this.len=0),this;},u.prototype.ldelim=function(){var e=this.head,t=this.tail,r=this.len;return this.reset().uint32(r),r&&(this.tail.next=e.next,this.tail=t,this.len+=r),this;},u.prototype.finish=function(){for(var e=this.head.next,t=this.constructor.alloc(this.len),r=0;e;)e.fn(e.val,t,r),r+=e.len,e=e.next;return t;},u._configure=function(e){r=e,u.create=p(),r._configure();};},{"./util/minimal":17}],19:[function(e,t){"use strict";t.exports=o;var r=e("./writer");(o.prototype=Object.create(r.prototype)).constructor=o;var n=e("./util/minimal");function o(){r.call(this);}function i(e,t,r){e.length<40?n.utf8.write(e,t,r):t.utf8Write?t.utf8Write(e,r):t.write(e,r);}o._configure=function(){o.alloc=n._Buffer_allocUnsafe,o.writeBytesBuffer=n.Buffer&&n.Buffer.prototype instanceof Uint8Array&&"set"===n.Buffer.prototype.set.name?function(e,t,r){t.set(e,r);}:function(e,t,r){if(e.copy)e.copy(t,r,0,e.length);else for(var n=0;n<e.length;)t[r++]=e[n++];};},o.prototype.bytes=function(e){n.isString(e)&&(e=n._Buffer_from(e,"base64"));var t=e.length>>>0;return this.uint32(t),t&&this._push(o.writeBytesBuffer,t,e),this;},o.prototype.string=function(e){var t=n.Buffer.byteLength(e);return this.uint32(t),t&&this._push(i,t,e),this;},o._configure();},{"./util/minimal":17,"./writer":18}],DateUtil:[function(e,t,r){"use strict";cc._RF.push(t,"9e5a0oJebdESKihwGbQRect","DateUtil"),Object.defineProperty(r,"__esModule",{value:!0});var n=function(){function e(){}return e.formatDuraton=function(e){var t=0,r=0,n=0;return e>0&&(e=Math.floor(e/1e3),t=Math.floor(e/3600),r=Math.floor(e/60)%60,n=e%60),t+":"+r+":"+n;},e;}();r.default=n,cc._RF.pop();},{}],EventCenter:[function(e,t,r){"use strict";cc._RF.push(t,"961fb/hR35OoJhh3t+rFWTQ","EventCenter");var n=this&&this.__spreadArrays||function(){for(var e=0,t=0,r=arguments.length;t<r;t++)e+=arguments[t].length;var n=Array(e),o=0;for(t=0;t<r;t++)for(var i=arguments[t],a=0,s=i.length;a<s;a++,o++)n[o]=i[a];return n;};Object.defineProperty(r,"__esModule",{value:!0}),r.EventCenter=void 0;var o=e("../common/Utils/Pool"),i=function(){function e(){}return e.prototype.use=function(e,t,r,n,o){this.eventName=e,this.eventId=t,this.callback=r,this.target=n,this.once=o;},e.prototype.free=function(){this.eventName=null,this.eventId=0,this.callback=null,this.target=null,this.once=!1;},e;}(),a=function(){function e(){}return e.on=function(e,t,r){return void 0===r&&(r=void 0),this._on(e,++this.idSeed,r,t,!1);},e.one=function(e,t,r){return void 0===r&&(r=void 0),this._on(e,++this.idSeed,r,t,!0);},e._on=function(e,t,r,n,o){console.info("EventCenter._on",e,t,o);var i=this._listeners[e];i||(i=this._listeners[e]={});var a=this._eventPool.alloc(e,t,n,r,o);return i[t]=a,a;},e.un=function(e,t){void 0===t&&(t=0);var r=this._listeners[e];if(r)if(0==t){for(var n in r){var o=r[n];this._eventPool.free(o);}delete this._listeners[e];}else void 0!==(o=r[t])&&(this._eventPool.free(o),delete r[t]);},e.disSync=function(e){for(var t,r=[],o=1;o<arguments.length;o++)r[o-1]=arguments[o];var i=this._listeners[e];if(!i)return!1;for(var a in i){var s=i[a];(t=s.callback).call.apply(t,n([s.target],r)),s.once&&this.un(s.eventName,s.eventId);}},e.dis=function(e){for(var t=this,r=[],o=1;o<arguments.length;o++)r[o-1]=arguments[o];var i=this._listeners[e];if(!i)return!1;var a=function a(e){var o=i[e];setTimeout(function(){var e;(e=o.callback).call.apply(e,n([o.target],r)),o.once&&t.un(o.eventName,o.eventId);});};for(var s in i)a(s);},e.idSeed=0,e._listeners=cc.js.createMap(),e._eventPool=new o.Pool(function(){return new i();},10),e;}();r.EventCenter=a,cc._RF.pop();},{"../common/Utils/Pool":"Pool"}],EventType:[function(e,t,r){"use strict";cc._RF.push(t,"82046NV9kNLp7vY9XcIbO1I","EventType"),Object.defineProperty(r,"__esModule",{value:!0}),r.LoadProgressType=r.NetEventType=r.ProtocolId=r.EventType=void 0,function(e){e.GameShow="GameShow",e.GameHide="GameHide",e.WindowClosed="WindowClosed",e.FormClosed="FormClosed";}(r.EventType||(r.EventType={})),function(e){e[e.MAIN_ERROR=0]="MAIN_ERROR",e[e.ERROR_ProtocolError=0]="ERROR_ProtocolError",e[e.MAIN_ACCOUNT=2]="MAIN_ACCOUNT",e[e.ACCOUNT_Heartbeat=1]="ACCOUNT_Heartbeat",e[e.ACCOUNT_Login=2]="ACCOUNT_Login",e[e.ACCOUNT_LoginOk=3]="ACCOUNT_LoginOk",e[e.ACCOUNT_RoleLoginOk=5]="ACCOUNT_RoleLoginOk",e[e.MAIN_HERO=4]="MAIN_HERO",e[e.HERO_GetHero=1]="HERO_GetHero",e[e.HERO_addHero=2]="HERO_addHero",e[e.HERO_delHero=3]="HERO_delHero",e[e.HERO_HeroPro=4]="HERO_HeroPro",e[e.HERO_HeroUpLv=5]="HERO_HeroUpLv",e[e.HERO_HeroUpStar=6]="HERO_HeroUpStar",e[e.HERO_HeroUpTalent=7]="HERO_HeroUpTalent",e[e.HERO_HeroEquipWear=8]="HERO_HeroEquipWear",e[e.HERO_HeroEquipUpLv=9]="HERO_HeroEquipUpLv",e[e.HERO_HeroEquipUnload=10]="HERO_HeroEquipUnload",e[e.HERO_HeroEquipReplace=11]="HERO_HeroEquipReplace",e[e.MAIN_SKILL=9]="MAIN_SKILL",e[e.SKILL_AllSkill=1]="SKILL_AllSkill",e[e.SKILL_GetSet=2]="SKILL_GetSet",e[e.SKILL_Add=3]="SKILL_Add",e[e.SKILL_Del=4]="SKILL_Del",e[e.SKILL_Up=5]="SKILL_Up",e[e.MAIN_EQUIP=6]="MAIN_EQUIP",e[e.EQUIP_GetEquip=1]="EQUIP_GetEquip",e[e.EQUIP_AddEquip=2]="EQUIP_AddEquip",e[e.EQUIP_DelEquip=3]="EQUIP_DelEquip",e[e.EQUIP_EquipUpLV=4]="EQUIP_EquipUpLV",e[e.MAIN_POINT=8]="MAIN_POINT",e[e.POINT_PointInfo=1]="POINT_PointInfo",e[e.POINT_PointCheck=2]="POINT_PointCheck",e[e.POINT_OnHookRewards=3]="POINT_OnHookRewards",e[e.POINT_GetPhysicalInfo=4]="POINT_GetPhysicalInfo",e[e.POINT_UsePhysical=5]="POINT_UsePhysical",e[e.POINT_AddPhysical=6]="POINT_AddPhysical",e[e.MAIN_DRAW=10]="MAIN_DRAW",e[e.DRAW_Info=1]="DRAW_Info",e[e.DRAW_Random=2]="DRAW_Random",e[e.MAIN_CHAT=21]="MAIN_CHAT",e[e.CHAT_SendMessage=1]="CHAT_SendMessage",e[e.CHAT_AllMessage=2]="CHAT_AllMessage";}(r.ProtocolId||(r.ProtocolId={})),function(e){e.OPEN="onopen",e.CLOSE="onclose",e.MESSAGE="onmessage",e.ERROR="onerror";}(r.NetEventType||(r.NetEventType={})),function(e){e.START="load_start",e.PROGRESS="load_progress",e.COMPLETED="load_completed";}(r.LoadProgressType||(r.LoadProgressType={})),cc._RF.pop();},{}],FixedMgr:[function(e,t,r){"use strict";cc._RF.push(t,"0a26fK0XiNKsr3Qnnw41GXQ","FixedMgr");var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},o=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var i=e("./UIManager"),a=function(){function e(){}return e.prototype.open=function(e,t,r){return n(this,void 0,void 0,function(){return o(this,function(n){switch(n.label){case 0:return[4,i.default.getInstance().openForm(e,t,r)];case 1:return[2,n.sent()];}});});},e.prototype.close=function(e){return n(this,void 0,void 0,function(){return o(this,function(t){switch(t.label){case 0:return[4,i.default.getInstance().closeForm(e)];case 1:return[2,t.sent()];}});});},e;}();r.default=new a(),cc._RF.pop();},{"./UIManager":"UIManager"}],FormMgr:[function(e,t,r){"use strict";cc._RF.push(t,"a4cfa1LCRhJ4qzBNkdnXZZe","FormMgr");var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},o=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var i=e("../common/module/utils"),a=e("./config/SysDefine"),s=e("./FixedMgr"),l=e("./SceneMgr"),c=e("./TipsMgr"),u=e("./WindowMgr"),p=function(){function e(){}return e.prototype.open=function(e,t,r){return n(this,void 0,void 0,function(){return o(this,function(n){switch(n.label){case 0:switch(e.type){case a.FormType.Screen:return[3,1];case a.FormType.Window:return[3,3];case a.FormType.Fixed:return[3,5];case a.FormType.Tips:return[3,7];}return[3,9];case 1:return[4,l.default.open(e.prefabUrl,t,r)];case 2:return[2,n.sent()];case 3:return[4,u.default.open(e.prefabUrl,t,r)];case 4:return[2,n.sent()];case 5:return[4,s.default.open(e.prefabUrl,t,r)];case 6:return[2,n.sent()];case 7:return[4,c.default.open(e.prefabUrl,t,r)];case 8:return[2,n.sent()];case 9:return i.default.log("\u672A\u77E5\u7C7B\u578B\u7684\u7A97\u4F53: "+e.type),[2,null];}});});},e.prototype.close=function(e){return n(this,void 0,void 0,function(){return o(this,function(t){switch(t.label){case 0:switch(e.type){case a.FormType.Screen:return[3,1];case a.FormType.Window:return[3,3];case a.FormType.Fixed:return[3,5];case a.FormType.Tips:return[3,7];}return[3,9];case 1:return[4,l.default.close(e.prefabUrl)];case 2:return[2,t.sent()];case 3:return[4,u.default.close(e.prefabUrl)];case 4:return[2,t.sent()];case 5:return[4,s.default.close(e.prefabUrl)];case 6:return[2,t.sent()];case 7:return[4,c.default.close(e.prefabUrl)];case 8:return[2,t.sent()];case 9:return cc.error("\u672A\u77E5\u7C7B\u578B\u7684\u7A97\u4F53: "+e.type),[2,null];}});});},e.prototype.backScene=function(e,t){return n(this,void 0,void 0,function(){return o(this,function(){return[2,l.default.back(e,t)];});});},e.prototype.closeAllWindows=function(){return n(this,void 0,void 0,function(){return o(this,function(e){switch(e.label){case 0:return[4,u.default.closeAll()];case 1:return e.sent(),[2];}});});},e;}();r.default=new p(),cc._RF.pop();},{"../common/module/utils":"utils","./FixedMgr":"FixedMgr","./SceneMgr":"SceneMgr","./TipsMgr":"TipsMgr","./WindowMgr":"WindowMgr","./config/SysDefine":"SysDefine"}],Game:[function(e,t,r){"use strict";cc._RF.push(t,"5c2ecuxK3pCQJQ2D+XEINaP","Game");var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},o=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var i=e("../common/module/soundsManager"),a=e("../common/module/storageManager"),s=e("../network/NetworkEvent"),l=e("../network/ServerConnect"),c=e("./Manager/ConfigMgr"),u=function(){function e(){this.configMgr=null;}return e.prototype.init=function(){return n(this,void 0,void 0,function(){return o(this,function(e){switch(e.label){case 0:return a.default.init(),i.default.init(),this.configMgr=new c.default(),[4,this.configMgr.loadConfigs()];case 1:return e.sent(),s.NetworkEvent.init(),l.ServerConnect.getDisConnect(),[2];}});});},e.prototype.onGameShow=function(){},e.prototype.onGameHide=function(){},e.prototype.update=function(){},e;}();r.default=new u(),cc._RF.pop();},{"../common/module/soundsManager":"soundsManager","../common/module/storageManager":"storageManager","../network/NetworkEvent":"NetworkEvent","../network/ServerConnect":"ServerConnect","./Manager/ConfigMgr":"ConfigMgr"}],GlobalConfig:[function(e,t,r){"use strict";cc._RF.push(t,"a3125fNFeRJ0b6v9itG14xv","GlobalConfig");var _n5,o=this&&this.__extends||(_n5=function n(e,t){return(_n5=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n5(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t;}(e("../ClientDataBase").default);r.default=i,cc._RF.pop();},{"../ClientDataBase":"ClientDataBase"}],HeroAi:[function(e,t,r){"use strict";cc._RF.push(t,"e481dyEgKxOeqpXi5YteggW","HeroAi"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../common/module/utils"),o=e("./base/AIState"),i=e("./base/CreatureBaseAI"),a=e("./HeroBehavior/HeroAttack"),s=e("./HeroBehavior/HeroBack"),l=e("./HeroBehavior/HeroChase"),c=e("./HeroBehavior/HeroIdle"),u=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return __extends(t,e),t.prototype.init=function(e){this.behaviors.set(o.AIState.IDLE,new c.default(e)),this.behaviors.set(o.AIState.CHASE,new l.default(e)),this.behaviors.set(o.AIState.ATTACK,new a.default(e)),this.behaviors.set(o.AIState.BACK,new s.default(e));},t.prototype.exec=function(){var e=this.host.state,t=this.behaviors.get(e).next();n.default.log("\u82F1\u96C4\u5F53\u524D\u72B6\u6001:"+e+",nextState:"+t),this.behaviors.get(t[0]).exec(t[1]),this.host.state=t[0];},t;}(i.default);r.default=u,cc._RF.pop();},{"../common/module/utils":"utils","./HeroBehavior/HeroAttack":"HeroAttack","./HeroBehavior/HeroBack":"HeroBack","./HeroBehavior/HeroChase":"HeroChase","./HeroBehavior/HeroIdle":"HeroIdle","./base/AIState":"AIState","./base/CreatureBaseAI":"CreatureBaseAI"}],HeroArrow:[function(e,t,r){"use strict";cc._RF.push(t,"df5a5SpHYpKjL9M3QizxVCt","HeroArrow"),Object.defineProperty(r,"__esModule",{value:!0});var n=cc._decorator,o=n.ccclass,i=n.property,a=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.decalArrow=null,t.completedArrow=null,t.sprite=null,t.hero=null,t.attack=null,t.lastPos=null,t.curPos=null,t.offsetDegree=180,t.isUpdateDir=!0,t.isFallFloor=!1,t;}return __extends(t,e),t.prototype.onLoad=function(){this.sprite=this.node.getComponent(cc.Sprite);},t.prototype.start=function(){},t.prototype.init=function(e,t,r){this.attack=e,this.hero=r,this.sprite.spriteFrame=this.completedArrow,this.lastPos=null,this.curPos=this.node.getPosition(),this.isUpdateDir=!0,this.isFallFloor=!1;},t.prototype.moveTo=function(e,t,r){var n=this.node.parent.convertToNodeSpaceAR(e),o=this.node.parent.convertToNodeSpaceAR(t),i=o.sub(n),a=n.add(cc.v2(i.x/3,i.y/2)),s=Math.pow(Math.pow(i.x,2)+Math.pow(i.y,2),.5)/1.8,l=cc.v2(a.x,a.y+s);e.x===t.x&&(l.x+=30),this.node.setPosition(n);var c=cc.bezierTo(r,[n,l,o]),u=cc.callFunc(function(){this.isUpdateDir=!1,this.isFallFloor=!0,this.sprite.spriteFrame=this.decalArrow;},this),p=cc.fadeOut(2),d=cc.callFunc(function(){this.destroySelf();},this);cc.tween(this.node).sequence(c,u,p,d).start();},t.prototype.onCollisionEnter=function(e){if(!this.isFallFloor){var t=e.node;if("Enemy"===t.group){this.node.stopAllActions();var r=t.getComponent("monster");r.injure(this.attack),0===r.getCurrentHp()&&this.hero.onMonsterKilled(r);var n=this.node.parent.convertToWorldSpaceAR(this.node.getPosition());this.hero.tryTriggerLightningChain(n,this.attack,r.node),this.destroySelf();}}},t.prototype.updateDir=function(){this.lastPos=this.curPos,this.curPos=this.node.getPosition();var e=this.curPos.sub(this.lastPos),t=this.getDegree2(e);null!==t&&(this.node.angle=this.offsetDegree+t);},t.prototype.getAngle=function(e){for(;e<0;)e+=360;return e%360;},t.prototype.getDegree2=function(e){var t=Math.atan2(e.y,e.x);return this.getAngle(180*t/Math.PI);},t.prototype.destroySelf=function(){this.hero.releaseArrowBullt(this.node);},t.prototype.update=function(){this.isUpdateDir&&this.updateDir();},__decorate([i({type:cc.SpriteFrame,tooltip:"\u534A\u622A\u7BAD\u56FE\u7247"})],t.prototype,"decalArrow",void 0),__decorate([i({type:cc.SpriteFrame,tooltip:"\u5B8C\u6574\u7684\u7BAD\u56FE\u7247"})],t.prototype,"completedArrow",void 0),__decorate([o],t);}(cc.Component);r.default=a,cc._RF.pop();},{}],HeroAttack:[function(e,t,r){"use strict";cc._RF.push(t,"f2e02HJtwRBEIIc6dyKvm0Q","HeroAttack");var _n6,o=this&&this.__extends||(_n6=function n(e,t){return(_n6=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n6(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("../../levelScene/monster/monsterFactory"),a=e("../base/AIState"),s=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.exec=function(e){switch(this.host.state){case a.AIState.BACK:this.host.stopBack();break;case a.AIState.CHASE:this.host.stopTrack();}this.host.attack(e);},t.prototype.next=function(){var e=this.getEnemyOfMinDis(this.host,i.default.monstersOfAlive);if(null===e)return[a.AIState.BACK,null];var t=e[0],r=e[1];return r<=this.host.rangeOfAttack?[a.AIState.ATTACK,t]:r<=this.host.rangeOfInvestigate?[a.AIState.CHASE,t]:[a.AIState.BACK,t];},t;}(e("../base/CreatureBaseBehavior").default);r.default=s,cc._RF.pop();},{"../../levelScene/monster/monsterFactory":"monsterFactory","../base/AIState":"AIState","../base/CreatureBaseBehavior":"CreatureBaseBehavior"}],HeroBack:[function(e,t,r){"use strict";cc._RF.push(t,"0252ev2EztDvZP1O9BY5m4i","HeroBack");var _n7,o=this&&this.__extends||(_n7=function n(e,t){return(_n7=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n7(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("../../levelScene/monster/monsterFactory"),a=e("../base/AIState"),s=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.exec=function(){switch(this.host.state){case a.AIState.ATTACK:this.host.stopAttack();break;case a.AIState.CHASE:this.host.stopTrack();}this.host.back();},t.prototype.next=function(){var e=this.getEnemyOfMinDis(this.host,i.default.monstersOfAlive);if(null===e)return[a.AIState.BACK,null];var t=e[0],r=e[1];return r<=this.host.rangeOfAttack?[a.AIState.ATTACK,t]:r<=this.host.rangeOfInvestigate?[a.AIState.CHASE,t]:[a.AIState.BACK,t];},t;}(e("../base/CreatureBaseBehavior").default);r.default=s,cc._RF.pop();},{"../../levelScene/monster/monsterFactory":"monsterFactory","../base/AIState":"AIState","../base/CreatureBaseBehavior":"CreatureBaseBehavior"}],HeroChase:[function(e,t,r){"use strict";cc._RF.push(t,"599beGW/IFAf7AxL/OG/bTB","HeroChase");var _n8,o=this&&this.__extends||(_n8=function n(e,t){return(_n8=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n8(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("../../levelScene/monster/monsterFactory"),a=e("../base/AIState"),s=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.exec=function(e){switch(this.host.state){case a.AIState.BACK:this.host.stopBack();break;case a.AIState.ATTACK:this.host.stopAttack();}var t=this.host.getWPos(),r=e.getWPos().sub(t),n=r.len(),o=Math.max(0,n-10)/n,i=t.add(r.mul(o));this.host.track(i);},t.prototype.next=function(){var e=this.getEnemyOfMinDis(this.host,i.default.monstersOfAlive);if(null===e)return[a.AIState.BACK,null];var t=e[0],r=e[1];return r<=this.host.rangeOfAttack?[a.AIState.ATTACK,t]:r<=this.host.rangeOfInvestigate?[a.AIState.CHASE,t]:[a.AIState.BACK,t];},t;}(e("../base/CreatureBaseBehavior").default);r.default=s,cc._RF.pop();},{"../../levelScene/monster/monsterFactory":"monsterFactory","../base/AIState":"AIState","../base/CreatureBaseBehavior":"CreatureBaseBehavior"}],HeroData:[function(e,t,r){"use strict";cc._RF.push(t,"c0bbeC4MOVHo47kj5nvf9P7","HeroData"),Object.defineProperty(r,"__esModule",{value:!0});var n=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return __extends(t,e),t;}(e("../ClientDataBase").default);r.default=n,cc._RF.pop();},{"../ClientDataBase":"ClientDataBase"}],HeroIdle:[function(e,t,r){"use strict";cc._RF.push(t,"bffb9ELW21KbqVw2Nytdirg","HeroIdle");var _n9,o=this&&this.__extends||(_n9=function n(e,t){return(_n9=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n9(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("../../levelScene/monster/monsterFactory"),a=e("../base/AIState"),s=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.exec=function(){switch(this.host.state){case a.AIState.ATTACK:this.host.stopAttack();break;case a.AIState.CHASE:this.host.stopTrack();break;case a.AIState.BACK:this.host.stopBack();}},t.prototype.next=function(){var e=this.getEnemyOfMinDis(this.host,i.default.monstersOfAlive);if(null===e)return[a.AIState.BACK,null];var t=e[0],r=e[1];return r<=this.host.rangeOfAttack?[a.AIState.ATTACK,t]:r<=this.host.rangeOfInvestigate?[a.AIState.CHASE,t]:[a.AIState.BACK,t];},t;}(e("../base/CreatureBaseBehavior").default);r.default=s,cc._RF.pop();},{"../../levelScene/monster/monsterFactory":"monsterFactory","../base/AIState":"AIState","../base/CreatureBaseBehavior":"CreatureBaseBehavior"}],Hero:[function(e,t,r){"use strict";cc._RF.push(t,"b8cb4a+9HJD0JoqsdaIhMLi","Hero"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../../ai/base/AIState"),o=e("../../ai/HeroAi"),i=e("../../common/joystick/Joystick"),a=e("../../common/move"),s=e("../../levelScene/creature"),l=e("../monster/monsterFactory"),c=e("../../Logic/lightning/LightningChain"),u=e("./HeroArrow"),p=e("../../Logic/Game"),d=cc._decorator,f=d.ccclass,h=d.property,y=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.rigidbody=!1,t.moveDir=cc.v2(0,1),t._speedType=i.SpeedType.STOP,t._moveSpeed=0,t.stopSpeed=0,t.levelBar=null,t.levelLabel=null,t.attackFrame=[],t.deadFrame=[],t.downWalkFrames=[],t.rightWalkFrames=[],t.upWalkFrames=[],t.arrowPrefab=null,t.poolOfArrow=new cc.NodePool(),t.isAttacking=!1,t.normalSpeed=100,t.fastSpeed=200,t.attackVal=12,t.speedOfArrow=100,t.attackInterval=.4,t.attackCooldown=0,t.heroLevel=1,t.heroExp=0,t.heroMaxExp=100,t.heroDefense=0,t.lightningChainChance=.3,t.lightningChainDamageRatio=.4,t.lightningChainMaxChains=2,t.lightningChainRange=120,t;}return __extends(t,e),t.prototype.init=function(){this.loadHeroConfig(),this.rangeOfAttack=200,this.rangeOfInvestigate=300,this._move=new a.default(this.node),this.creatureAi=new o.default(this),this.stateOfFA=null,this.initCreature(),this.frameAnim.setSpriteFrame(this.downWalkFrames[0]),this.refreshBloodBar(),this.refreshHeroUI(),this.lostPos=this.node.parent.convertToWorldSpaceAR(this.node.getPosition()),this.createPoolOfArrow();},t.prototype.walk=function(e,t,r,n){void 0===t&&(t=null),void 0===r&&(r=null),void 0===n&&(n=0);var o=e.sub(this.getWPos());this.playWalk(o),this.move(e,t,r,n);},t.prototype.stopWalk=function(){this.frameAnim.stop(),this.stateOfFA=null,this._move.stopMove();},t.prototype.refreshState=function(){this.refreshBloodBar(),0===this.cHP&&(this.isAlive=!1,this.playDie(this.deadFrame,this.releaseSelf.bind(this)));},t.prototype.injure=function(t){var r=Math.max(0,Math.floor(t-this.heroDefense));e.prototype.injure.call(this,r);},t.prototype.releaseSelf=function(){},t.prototype.track=function(e){this.walk(e,function(){}.bind(this));},t.prototype.stopTrack=function(){this.stopWalk();},t.prototype.attack=function(e){if(!(this.isAttacking||this.attackCooldown>0)){this.isAttacking=!0;var t=e.getWPos().sub(this.getWPos());switch(this.getAttackDirection(t)){case s.WalkState.left:this.node.getChildByName("bg").scaleX=-1;break;case s.WalkState.right:this.node.getChildByName("bg").scaleX=1;}this.shoot(e);}},t.prototype.tryTriggerLightningChain=function(e,t,r){var n=this;if(!(Math.random()>=this.lightningChainChance)){var o=this.selectLightningChainTargets(e,this.lightningChainRange,this.lightningChainMaxChains,r);if(0!==o.length){var i=this.getOrCreateLightningChain();i.targets=o,i.triggerFromWorldPos(e);var a=Math.max(1,Math.floor(t*this.lightningChainDamageRatio));o.forEach(function(e){var t=e.getComponent("monster");t&&(t.injure(a),0===t.getCurrentHp()&&n.onMonsterKilled(t));});}}},t.prototype.loadHeroConfig=function(){var e=p.default.configMgr.hero.get(this.heroLevel);e?this.applyHeroConfig(e):(this.cHP=100,this.maxHp=100,this.attackVal=12,this.attackInterval=1.2,this.speedOfArrow=100,this.heroDefense=0,this.normalSpeed=100,this.fastSpeed=150,this.speedOfMove=100,this.heroMaxExp=100),this.heroExp=0,this.refreshHeroUI();},t.prototype.applyHeroConfig=function(e){this.heroLevel=e.level||this.heroLevel,this.maxHp=e.maxHp||this.maxHp,this.cHP=this.maxHp,this.attackVal=e.attack||this.attackVal,this.attackInterval=e.attackInterval?e.attackInterval/3:this.attackInterval,this.speedOfArrow=e.arrowSpeed||this.speedOfArrow,this.heroDefense=e.defense||this.heroDefense,this.normalSpeed=e.moveSpeed||this.normalSpeed,this.fastSpeed=e.moveSpeed?1.5*e.moveSpeed:this.fastSpeed,this.speedOfMove=e.moveSpeed||this.speedOfMove,this.lightningChainChance=e.lightningChainChance||this.lightningChainChance,this.lightningChainDamageRatio=e.lightningChainDamageRatio||this.lightningChainDamageRatio,this.lightningChainMaxChains=e.lightningChainMaxChains||this.lightningChainMaxChains,this.lightningChainRange=e.lightningChainRange||this.lightningChainRange,this.heroMaxExp=e.expToNext||this.heroMaxExp;},t.prototype.onMonsterKilled=function(e){if(e&&!(e.getCurrentHp()>0)){var t=Math.max(1,Math.floor(e.getMaxHp()/10));this.gainExp(t);}},t.prototype.gainExp=function(e){if(!(e<=0)){for(this.heroExp+=e,cc.log("\u82F1\u96C4\u83B7\u5F97\u7ECF\u9A8C "+e+"\uFF0C\u5F53\u524D\u7ECF\u9A8C "+this.heroExp+"/"+this.heroMaxExp);this.heroMaxExp>0&&this.heroExp>=this.heroMaxExp;)this.heroExp-=this.heroMaxExp,this.levelUp();this.refreshHeroUI();}},t.prototype.levelUp=function(){var e=this.heroLevel+1,t=p.default.configMgr.hero.get(e);if(!t)return this.heroExp=0,this.heroMaxExp=0,void cc.log("\u82F1\u96C4\u5DF2\u8FBE\u5230\u6700\u9AD8\u7B49\u7EA7 "+this.heroLevel);this.heroLevel=e;var r=this.maxHp;this.applyHeroConfig(t);var n=this.maxHp-r;n>0&&(this.cHP+=n,this.cHP>this.maxHp&&(this.cHP=this.maxHp)),cc.log("\u82F1\u96C4\u5347\u7EA7\u5230 Lv."+this.heroLevel+"\uFF0C\u653B\u51FB "+this.attackVal+"\uFF0C\u7BAD\u901F "+this.speedOfArrow+"\uFF0C\u9632\u5FA1 "+this.heroDefense),this.refreshHeroUI();},t.prototype.getOrCreateLightningChain=function(){var e=this.node.getComponent(c.default);return e||(e=this.node.addComponent(c.default)),e;},t.prototype.refreshHeroUI=function(){if(this.levelBar&&this.levelLabel){var e=this.heroMaxExp>0?Math.min(1,Math.max(0,this.heroExp/this.heroMaxExp)):1;this.levelBar.progress=e,this.heroMaxExp>0?this.levelLabel.string=""+this.heroLevel:this.levelLabel.string="MAX";}},t.prototype.selectLightningChainTargets=function(e,t,r,n){for(var o=[],i=new Set(),a=e.clone(),s=function s(){var e=null,r=1/0;if(l.default.monstersOfAlive.forEach(function(o){if(o&&o.node&&o.node!==n&&!i.has(o.node)){var s=o.getWPos(),l=cc.Vec2.distance(a,s);l<=t&&l<r&&(r=l,e=o.node);}}),!e)return"break";o.push(e),i.add(e),a=e.getComponent("monster").getWPos();};o.length<r&&"break"!==s(););return o;},t.prototype.stopAttack=function(){this.isAttacking=!1,this.frameAnim.stop();},t.prototype.back=function(){this.walk(this.lostPos,function(){this.state=n.AIState.IDLE,this.stopWalk();}.bind(this));},t.prototype.stopBack=function(){this.stopWalk();},t.prototype.start=function(){this.init();},t.prototype.onLoad=function(){this.rigidbody&&(cc.director.getPhysicsManager().enabled=!0,this._body=this.getComponent(cc.RigidBody)),i.instance.on(cc.Node.EventType.TOUCH_START,this.onTouchStart,this),i.instance.on(cc.Node.EventType.TOUCH_MOVE,this.onTouchMove,this),i.instance.on(cc.Node.EventType.TOUCH_END,this.onTouchEnd,this);},t.prototype.onTouchStart=function(){switch(this.takeOverControl=!1,this.state){case n.AIState.ATTACK:this.stopAttack();break;case n.AIState.CHASE:this.stopTrack();break;case n.AIState.BACK:this.stopBack();}},t.prototype.onTouchMove=function(e,t){this._speedType=t.speedType,this.moveDir=t.moveDistance;},t.prototype.onTouchEnd=function(e,t){this.takeOverControl=!0,this._speedType=t.speedType;},t.prototype.joystickMove=function(){if(this.playWalk(this.moveDir),this.rigidbody)this._body.applyForceToCenter(cc.v2(200*this.moveDir.x,200*this.moveDir.y),!0);else{var e=cc.v2();this.node.getPosition(e);var t=e.add(this.moveDir.mul(this._moveSpeed/120));this.node.setPosition(t),this.lostPos=this.node.parent.convertToWorldSpaceAR(t);}},t.prototype.playWalk=function(e){var t=this.getWalkDirection(e);if(t!==this.stateOfFA){switch(this.stateOfFA=t,t){case s.WalkState.Down:this.frameAnim.setFrameArray(this.downWalkFrames);break;case s.WalkState.up:this.frameAnim.setFrameArray(this.upWalkFrames);break;case s.WalkState.left:this.frameAnim.setFrameArray(this.rightWalkFrames),this.node.getChildByName("bg").scaleX=-1;break;case s.WalkState.right:this.frameAnim.setFrameArray(this.rightWalkFrames),this.node.getChildByName("bg").scaleX=1;}this.frameAnim.play(!0);}},t.prototype.shoot=function(e){this.frameAnim.setFrameArray(this.attackFrame),this.frameAnim.play(!1,!1,!1,function(){this.isAttacking=!1,this.attackCooldown=this.attackInterval;var t,r,o=this.node.parent.convertToWorldSpaceAR(this.node.getPosition());if(e.state===n.AIState.BACK){var i=this.forecastMovePos(o,e);if(!i)return;t=cc.v2(i[0],i[1]),r=i[2];}else r=o.sub(e.getWPos()).mag()/this.speedOfArrow,t=e.getWPos();var a=this.createArrow();a.init(this.attackVal,this.speedOfArrow,this),a.moveTo(o,t,r);}.bind(this)),this.attack;},t.prototype.forecastMovePos=function(e,t){var r=t.getWPos().sub(e).mag()/100,n=t.getPosInTime(r);return[n.x,n.y,r];},t.prototype.createArrow=function(){var e=this.getArrowBullet();return this.node.parent.addChild(e),e.getComponent(u.default);},t.prototype.createPoolOfArrow=function(){for(var e=0;e<3;e++)this.poolOfArrow.put(cc.instantiate(this.arrowPrefab));},t.prototype.getArrowBullet=function(){var e=null;return(e=this.poolOfArrow.size()>0?this.poolOfArrow.get():cc.instantiate(this.arrowPrefab)).opacity=255,e;},t.prototype.releaseArrowBullt=function(e){this.poolOfArrow.put(e);},t.prototype.clearPoolOfArrow=function(){this.poolOfArrow.clear();},t.prototype.update=function(t){if(this.attackCooldown>0&&(this.attackCooldown-=t,this.attackCooldown<0&&(this.attackCooldown=0)),this.takeOverControl)e.prototype.update.call(this,t);else{switch(this._speedType){case i.SpeedType.STOP:this._moveSpeed=this.stopSpeed;break;case i.SpeedType.NORMAL:this._moveSpeed=this.normalSpeed;break;case i.SpeedType.FAST:this._moveSpeed=this.fastSpeed;}this._speedType!==i.SpeedType.STOP&&this.joystickMove();}},__decorate([h({displayName:"\u521A\u4F53\u6A21\u5F0F",tooltip:"\u4E0D\u4F1A\u7ACB\u5373\u505C\u6B62"})],t.prototype,"rigidbody",void 0),__decorate([h({displayName:"Move Dir",tooltip:"\u79FB\u52A8\u65B9\u5411"})],t.prototype,"moveDir",void 0),__decorate([h({displayName:"Speed Type",tooltip:"\u6447\u6746\u901F\u5EA6\u7EA7\u522B"})],t.prototype,"_speedType",void 0),__decorate([h({type:cc.Integer,displayName:"Move Speed",tooltip:"\u79FB\u52A8\u901F\u5EA6"})],t.prototype,"_moveSpeed",void 0),__decorate([h({type:cc.Integer,displayName:"Stop Speed",tooltip:"\u505C\u6B62\u65F6\u901F\u5EA6"})],t.prototype,"stopSpeed",void 0),__decorate([h({type:cc.ProgressBar,tooltip:"\u7B49\u7EA7\u8FDB\u5EA6"})],t.prototype,"levelBar",void 0),__decorate([h({type:cc.Label,tooltip:"\u82F1\u96C4\u7B49\u7EA7"})],t.prototype,"levelLabel",void 0),__decorate([h({type:[cc.SpriteFrame],tooltip:"\u82F1\u96C4\u666E\u901A\u653B\u51FB\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"attackFrame",void 0),__decorate([h({type:[cc.SpriteFrame],tooltip:"\u602A\u7269\u6B7B\u4EA1\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"deadFrame",void 0),__decorate([h({type:[cc.SpriteFrame]})],t.prototype,"downWalkFrames",void 0),__decorate([h({type:[cc.SpriteFrame]})],t.prototype,"rightWalkFrames",void 0),__decorate([h({type:[cc.SpriteFrame]})],t.prototype,"upWalkFrames",void 0),__decorate([h({type:cc.Prefab,tooltip:"\u7BAD\u9884\u5236"})],t.prototype,"arrowPrefab",void 0),__decorate([f],t);}(s.default);r.default=y,cc._RF.pop();},{"../../Logic/Game":"Game","../../Logic/lightning/LightningChain":"LightningChain","../../ai/HeroAi":"HeroAi","../../ai/base/AIState":"AIState","../../common/joystick/Joystick":"Joystick","../../common/move":"move","../../levelScene/creature":"creature","../monster/monsterFactory":"monsterFactory","./HeroArrow":"HeroArrow"}],HttpUtils:[function(e,t,r){"use strict";cc._RF.push(t,"2fd1dkac6pJCa2XW6tGWL32","HttpUtils"),Object.defineProperty(r,"__esModule",{value:!0});var n=function(){function e(){}return e.get=function(e,t,r){void 0===t&&(t={});var n="";Object.keys(t).forEach(function(e){n+=e+"="+encodeURIComponent(t[e])+"&";}),""!==n&&(e=e+"?"+(n=n.substring(0,n.lastIndexOf("&"))));var o=cc.loader.getXMLHttpRequest();o.open("GET",e,!0),o.setRequestHeader("Content-Type","text/plain;charset=UTF-8"),o.onreadystatechange=function(){try{if(4===o.readyState){var e=o.responseText;o.status>=200&&o.status<300?r(!0,e):r(!1,e);}}catch(t){console.log("error2:",t);}},o.timeout=this.TimeOut,o.send();},e.post=function(e,t,r){void 0===t&&(t={});var n=cc.loader.getXMLHttpRequest(),o="";Object.keys(t).forEach(function(e){o+=e+"="+encodeURIComponent(t[e])+"&";}),o&&(o=o.substring(0,o.lastIndexOf("&"))),n.open("POST",e,!0),n.setRequestHeader("Content-Type","application/x-www-form-urlencoded"),n.onreadystatechange=function(){if(4===n.readyState){var e=n.responseText;n.status>=200&&n.status<300?r(!0,e):r(!1,e);}},n.send(o);},e.TimeOut=5e3,e;}();r.default=n,cc._RF.pop();},{}],Joystick:[function(e,t,r){"use strict";cc._RF.push(t,"0df345FirpBMpRNcKa9i645","Joystick");var _n10,o=this&&this.__extends||(_n10=function n(e,t){return(_n10=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n10(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0}),r.JoystickType=r.SpeedType=r.DirectionType=r.instance=void 0;var a,s,l,c=cc._decorator,u=c.ccclass,p=c.property;r.instance=new cc.EventTarget(),function(e){e[e.FOUR=0]="FOUR",e[e.EIGHT=1]="EIGHT",e[e.ALL=2]="ALL";}(a=r.DirectionType||(r.DirectionType={})),function(e){e[e.STOP=0]="STOP",e[e.NORMAL=1]="NORMAL",e[e.FAST=2]="FAST";}(s=r.SpeedType||(r.SpeedType={})),function(e){e[e.FIXED=0]="FIXED",e[e.FOLLOW=1]="FOLLOW";}(l=r.JoystickType||(r.JoystickType={}));var d=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.dot=null,t.ring=null,t.joystickType=l.FIXED,t.directionType=a.ALL,t._originalPos=null,t._stickPos=null,t._touchLocation=null,t._radius=0,t;}return o(t,e),t.prototype.start=function(){this._originalPos=this.ring.getPosition();},t.prototype.onLoad=function(){this._radius=this.ring.width/2,this._initTouchEvent(),this.joystickType===l.FOLLOW&&(this.node.opacity=255);},t.prototype.onEnable=function(){r.instance.on("set_joystick_type",this._onSetJoystickType,this);},t.prototype.onDisable=function(){r.instance.off("set_joystick_type",this._onSetJoystickType,this);},t.prototype._onSetJoystickType=function(e){this.joystickType=e,this.node.opacity=(l.FIXED,255);},t.prototype._initTouchEvent=function(){this.node.on(cc.Node.EventType.TOUCH_START,this._touchStartEvent,this),this.node.on(cc.Node.EventType.TOUCH_MOVE,this._touchMoveEvent,this),this.node.on(cc.Node.EventType.TOUCH_END,this._touchEndEvent,this),this.node.on(cc.Node.EventType.TOUCH_CANCEL,this._touchEndEvent,this);},t.prototype._touchStartEvent=function(e){r.instance.emit(cc.Node.EventType.TOUCH_START,e);var t=e.getLocation(),n=this.node.convertToNodeSpaceAR(t);if(this.joystickType===l.FIXED){this._stickPos=this.ring.getPosition();var o=n.sub(this.ring.getPosition()).mag();this._radius>o&&this.dot.setPosition(n);}else this.joystickType===l.FOLLOW&&(this._stickPos=n,this.node.opacity=255,this._touchLocation=t,this.ring.setPosition(n),this.dot.setPosition(n));},t.prototype._touchMoveEvent=function(e){if(this.joystickType===l.FOLLOW&&this._touchLocation===e.getLocation())return!1;var t,n=this.ring.convertToNodeSpaceAR(e.getLocation()),o=n.mag(),i=this._stickPos.x+n.x,a=this._stickPos.y+n.y,c=cc.v2(i,a).sub(this.ring.getPosition()).normalize();if(this._radius>o)this.dot.setPosition(cc.v2(i,a)),t=s.NORMAL;else{var u=this._stickPos.x+c.x*this._radius,p=this._stickPos.y+c.y*this._radius;this.dot.setPosition(cc.v2(u,p)),t=s.FAST;}r.instance.emit(cc.Node.EventType.TOUCH_MOVE,e,{speedType:t,moveDistance:c});},t.prototype._touchEndEvent=function(e){this.ring.setPosition(this._originalPos),this.dot.setPosition(this.ring.getPosition()),this.joystickType===l.FOLLOW&&(this.node.opacity=255),r.instance.emit(cc.Node.EventType.TOUCH_END,e,{speedType:s.STOP});},t.prototype.onDestroy=function(){r.instance.clear();},i([p({type:cc.Node,displayName:"Dot",tooltip:"\u6447\u6746\u64CD\u7EB5\u70B9"})],t.prototype,"dot",void 0),i([p({type:cc.Node,displayName:"Ring",tooltip:"\u6447\u6746\u80CC\u666F\u8282\u70B9"})],t.prototype,"ring",void 0),i([p({type:cc.Enum(l),displayName:"Touch Type",tooltip:"\u89E6\u6478\u7C7B\u578B"})],t.prototype,"joystickType",void 0),i([p({type:cc.Enum(a),displayName:"Direction Type",tooltip:"\u65B9\u5411\u7C7B\u578B"})],t.prototype,"directionType",void 0),i([u],t);}(cc.Component);r.default=d,cc._RF.pop();},{}],LRUCache:[function(e,t,r){"use strict";cc._RF.push(t,"d864fvDyjFJLJv7HVGrE9+B","LRUCache"),Object.defineProperty(r,"__esModule",{value:!0}),r.LRUCache=void 0;var n=e("./Pool"),o=function(){function e(e,t){this.value=e,this.next=t;}return e.prototype.use=function(e,t){this.value=e,this.next=t;},e.prototype.free=function(){this.value="",this.next=null;},e;}(),i=function(){function e(e){this.nodePool=new n.Pool(function(){return new o("",null);},3),this.maxSize=e,this.head=new o("head",null),this.size=0;}return e.prototype.remove=function(e){var t=this.has(e);t&&this.removeNode(t);},e.prototype.put=function(e){if(this.size<=0)return this.last=this.nodePool.alloc(e,null),this.last.prev=this.head,this.head.next=this.last,void(this.size=1);var t=this.has(e);if(!t)return t=this.nodePool.alloc(e,null),void this.addHead(t);this.last==t&&(this.last=t.prev),this.removeNode(t),this.addHead(t);},e.prototype.needDelete=function(){return this.size>this.maxSize;},e.prototype.deleteLastNode=function(){var e=this.last.value;return this.removeNode(this.last),this.nodePool.free(this.last),this.last=this.last.prev,e;},e.prototype.removeNode=function(e){e.prev.next=e.next,e.next&&(e.next.prev=e.prev),this.size--;},e.prototype.addHead=function(e){e.next=this.head.next,e.next&&(e.next.prev=e),this.head.next=e,e.prev=this.head,this.size++;},e.prototype.has=function(e){for(var t=this.head.next;t;){if(t.value==e)return t;t=t.next;}return null;},e.prototype.toString=function(){for(var e="",t=this.head.next;t;)e+=t.value+" ",t=t.next;return e;},e;}();r.LRUCache=i,cc._RF.pop();},{"./Pool":"Pool"}],Level:[function(e,t,r){"use strict";cc._RF.push(t,"7bd89Gf35dKnITsjVOVNqHs","Level");var _n11,o=this&&this.__extends||(_n11=function n(e,t){return(_n11=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n11(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t;}(e("../ClientDataBase").default);r.default=i,cc._RF.pop();},{"../ClientDataBase":"ClientDataBase"}],LightningChain:[function(e,t,r){"use strict";cc._RF.push(t,"dd5039kafxLArXI1teXKHbr","LightningChain"),Object.defineProperty(r,"__esModule",{value:!0});var n=cc._decorator,o=n.ccclass,i=n.property,a=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.targets=[],t.maxChains=20,t.range=600,t.duration=.12,t.detail=8,t.jitter=100,t.glowColor=cc.color(120,200,255,150),t.glowSpriteFrame=null,t.glowWidth=30,t.chainInterval=.1,t.particlePrefab=null,t.poolSize=6,t._pool=[],t._activeEffects=[],t;}return __extends(t,e),t.prototype.onLoad=function(){this._initPool();},t.prototype._initPool=function(){for(var e=0;e<this.poolSize;e++){var t=new cc.Node("LightningPool");t.parent=this.node,t.active=!1,t.addComponent(cc.Graphics),new cc.Node("GlowRoot").parent=t,this._pool.push(t);}},t.prototype.triggerFromWorldPos=function(e){for(var t=this,r=e.clone(),n=new Set(),o=r,i=0,a=[];i<this.maxChains;){var s=this.findNearestTarget(o,n);if(!s)break;var l=s.parent.convertToWorldSpaceAR(s.getPosition());a.push({from:o.clone(),to:l.clone()}),n.add(s),o=l.clone(),i++;}0!==a.length&&a.forEach(function(e,r){var n=r*t.chainInterval;n<=0?t.spawnLightningBetween(e.from,e.to):t.scheduleOnce(function(){t.spawnLightningBetween(e.from,e.to);},n);});},t.prototype.findNearestTarget=function(e,t){for(var r=null,n=1/0,o=0,i=this.targets;o<i.length;o++){var a=i[o];if(a&&!t.has(a)){var s=a.parent.convertToWorldSpaceAR(a.getPosition()),l=cc.Vec2.distance(e,s);l<n&&l<=this.range&&(n=l,r=a);}}return r;},t.prototype.spawnLightningBetween=function(e,t){var r=this.node,n=this._pool.pop();n||(n=new cc.Node("Lightning")).addComponent(cc.Graphics),n.parent=r,n.active=!0;var o=n.getComponent(cc.Graphics),i=r.convertToNodeSpaceAR(cc.v2(e.x,e.y)),a=r.convertToNodeSpaceAR(cc.v2(t.x,t.y)),s=this.generateLightningPoints(i,a,this.jitter,this.detail),l=n.getChildByName("GlowRoot");l&&l.removeAllChildren();var c=[];if(this.glowSpriteFrame&&l)for(var u=0;u<s.length-1;u++){var p=s[u],d=s[u+1],f=cc.v2(.5*(p.x+d.x),.5*(p.y+d.y)),h=d.x-p.x,y=d.y-p.y,g=Math.hypot(h,y)||1,m=180*-Math.atan2(y,h)/Math.PI,v=new cc.Node("GlowSegment");v.parent=l,v.setPosition(f.x,f.y,0),v.angle=m;var b=v.addComponent(cc.Sprite);b.spriteFrame=this.glowSpriteFrame,b.type=cc.Sprite.Type.SIMPLE,v.width=g,v.height=this.glowWidth,c.push(v);}var w=null;if(this.particlePrefab)try{(w=cc.instantiate(this.particlePrefab)).parent=r,w.setPosition(a.x,a.y,0);var O=w.getComponent(cc.ParticleSystem);O&&O.resetSystem();}catch(_){console.warn("instantiate particlePrefab failed",_),w=null;}this._activeEffects.push({node:n,gfx:o,points:s,glowNodes:c,particle:w,elapsed:0,total:this.duration,started:!1});},t.prototype.update=function(e){for(var t=this._activeEffects.length-1;t>=0;t--){var r=this._activeEffects[t];if(r.gfx&&r.gfx.isValid){if(!r.started){if(!r.gfx._assembler)continue;r.started=!0;}r.elapsed+=e;var n=1-Math.min(1,r.elapsed/r.total);try{r.gfx.clear();var o=Math.floor(this.glowColor.a/255*255*n),i=cc.color(this.glowColor.r,this.glowColor.g,this.glowColor.b,o);r.gfx.lineWidth=8,r.gfx.strokeColor=i,r.gfx.moveTo(r.points[0].x,r.points[0].y);for(var a=1;a<r.points.length;a++)r.gfx.lineTo(r.points[a].x,r.points[a].y);for(r.gfx.stroke(),r.gfx.lineWidth=2,r.gfx.strokeColor=cc.color(255,255,255,Math.floor(255*n)),r.gfx.moveTo(r.points[0].x,r.points[0].y),a=1;a<r.points.length;a++)r.gfx.lineTo(r.points[a].x,r.points[a].y);if(r.gfx.stroke(),r.glowNodes)for(var s=Math.floor(255*n),l=0,c=r.glowNodes;l<c.length;l++){var u=c[l];u&&u.isValid&&(u.opacity=s);}}catch(p){console.warn("Graphics draw error:",p);}r.elapsed>=r.total&&this._recycleEffect(t);}else this._recycleEffect(t);}},t.prototype._recycleEffect=function(e){var t=this._activeEffects[e];if(t){try{t.gfx&&t.gfx.isValid&&t.gfx.clear();}catch(a){}if(t.node&&t.node.isValid&&(t.node.active=!1,t.node.parent=this.node,this._pool.push(t.node)),t.particle&&t.particle.isValid){try{var r=t.particle.getComponent(cc.ParticleSystem);r&&r.stopSystem();}catch(a){}try{t.particle.destroy();}catch(a){}}if(t.glowNodes)for(var n=0,o=t.glowNodes;n<o.length;n++){var i=o[n];try{i&&i.isValid&&i.destroy();}catch(a){}}this._activeEffects.splice(e,1);}},t.prototype.generateLightningPoints=function(e,t,r,n){var o=[e,t],i=function i(e,t,r){if(!(t<=0)){for(var n=[],o=0;o<e.length-1;o++){var a=e[o],s=e[o+1],l=cc.v2(.5*(a.x+s.x),.5*(a.y+s.y)),c=(Math.random()-.5)*r*2,u=s.x-a.x,p=s.y-a.y,d=Math.hypot(u,p)||1,f=-p/d,h=u/d;l.x+=f*c,l.y+=h*c,n.push(a,l);}n.push(e[e.length-1]),i(n,t-1,.5*r),e.length=0;for(var y=0,g=n;y<g.length;y++){var m=g[y];e.push(m);}}};return i(o,n,r),o;},__decorate([i([cc.Node])],t.prototype,"targets",void 0),__decorate([i({type:cc.Integer,displayName:"\u6700\u5927\u94FE\u6570"})],t.prototype,"maxChains",void 0),__decorate([i({type:cc.Float,displayName:"\u8303\u56F4"})],t.prototype,"range",void 0),__decorate([i({type:cc.Float,displayName:"\u6301\u7EED\u65F6\u95F4"})],t.prototype,"duration",void 0),__decorate([i({type:cc.Integer,displayName:"\u9012\u5F52\u6DF1\u5EA6\uFF08\u63A7\u5236\u6298\u7EBF\u7EC6\u8282\uFF09"})],t.prototype,"detail",void 0),__decorate([i({type:cc.Float,displayName:"\u6296\u52A8\u5E45\u5EA6\uFF08\u63A7\u5236\u95EA\u7535\u8DEF\u5F84\u968F\u673A\u6027\uFF09"})],t.prototype,"jitter",void 0),__decorate([i({displayName:"\u53D1\u5149\u989C\u8272"})],t.prototype,"glowColor",void 0),__decorate([i({type:cc.SpriteFrame,displayName:"\u5149\u6655\u8D34\u56FE"})],t.prototype,"glowSpriteFrame",void 0),__decorate([i({type:cc.Float,displayName:"\u5149\u6655\u5BBD\u5EA6"})],t.prototype,"glowWidth",void 0),__decorate([i({type:cc.Float,displayName:"\u94FE\u6BB5\u95F4\u9694"})],t.prototype,"chainInterval",void 0),__decorate([i({type:cc.Prefab,displayName:"\u547D\u4E2D\u7C92\u5B50\u9884\u5236\u4F53"})],t.prototype,"particlePrefab",void 0),__decorate([i({type:cc.Integer,displayName:"\u5BF9\u8C61\u6C60\u5927\u5C0F"})],t.prototype,"poolSize",void 0),__decorate([o],t);}(cc.Component);r.default=a,cc._RF.pop();},{}],LightningDemo:[function(e,t){"use strict";cc._RF.push(t,"66a92BPGJRLLqKGTM+e1wHc","LightningDemo"),cc._RF.pop();},{}],ListItem:[function(e,t,r){"use strict";cc._RF.push(t,"e7dc6ZAYPVLJKxNcW8aTO1J","ListItem");var _n12,o=this&&this.__extends||(_n12=function n(e,t){return(_n12=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n12(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a,s=cc._decorator,l=s.ccclass,c=s.property,u=s.disallowMultiple,p=s.menu,d=s.executionOrder;(function(e){e[e.NONE=0]="NONE",e[e.TOGGLE=1]="TOGGLE",e[e.SWITCH=2]="SWITCH";})(a||(a={}));var f=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.icon=null,t.title=null,t.selectedMode=a.NONE,t.selectedFlag=null,t.selectedSpriteFrame=null,t._unselectedSpriteFrame=null,t.adaptiveSize=!1,t._selected=!1,t._eventReg=!1,t;}return o(t,e),Object.defineProperty(t.prototype,"selected",{get:function get(){return this._selected;},set:function set(e){if(this._selected=e,this.selectedFlag)switch(this.selectedMode){case a.TOGGLE:this.selectedFlag.active=e;break;case a.SWITCH:var t=this.selectedFlag.getComponent(cc.Sprite);t&&(t.spriteFrame=e?this.selectedSpriteFrame:this._unselectedSpriteFrame);}},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"btnCom",{get:function get(){return this._btnCom||(this._btnCom=this.node.getComponent(cc.Button)),this._btnCom;},enumerable:!1,configurable:!0}),t.prototype.onLoad=function(){if(this.selectedMode==a.SWITCH){var e=this.selectedFlag.getComponent(cc.Sprite);this._unselectedSpriteFrame=e.spriteFrame;}},t.prototype.onDestroy=function(){this.node.off(cc.Node.EventType.SIZE_CHANGED,this._onSizeChange,this);},t.prototype._registerEvent=function(){this._eventReg||(this.btnCom&&this.list.selectedMode>0&&this.btnCom.clickEvents.unshift(this.createEvt(this,"onClickThis")),this.adaptiveSize&&this.node.on(cc.Node.EventType.SIZE_CHANGED,this._onSizeChange,this),this._eventReg=!0);},t.prototype._onSizeChange=function(){this.list._onItemAdaptive(this.node);},t.prototype.createEvt=function(e,t,r){if(void 0===r&&(r=null),e.isValid){e.comName=e.comName||e.name.match(/\<(.*?)\>/g).pop().replace(/\<|>/g,"");var n=new cc.Component.EventHandler();return n.target=r||e.node,n.component=e.comName,n.handler=t,n;}},t.prototype.showAni=function(e,t,r){var n,o=this;switch(e){case 0:n=cc.tween(o.node).to(.2,{scale:.7}).by(.3,{y:2*o.node.height});break;case 1:n=cc.tween(o.node).to(.2,{scale:.7}).by(.3,{x:2*o.node.width});break;case 2:n=cc.tween(o.node).to(.2,{scale:.7}).by(.3,{y:-2*o.node.height});break;case 3:n=cc.tween(o.node).to(.2,{scale:.7}).by(.3,{x:-2*o.node.width});break;default:n=cc.tween(o.node).to(.3,{scale:.1});}(t||r)&&n.call(function(){if(r){o.list._delSingleItem(o.node);for(var e=o.list.displayData.length-1;e>=0;e--)if(o.list.displayData[e].id==o.listId){o.list.displayData.splice(e,1);break;}}t();}),n.start();},t.prototype.onClickThis=function(){this.list.selectedId=this.listId;},i([c({type:cc.Sprite,tooltip:!1})],t.prototype,"icon",void 0),i([c({type:cc.Node,tooltip:!1})],t.prototype,"title",void 0),i([c({type:cc.Enum(a),tooltip:!1})],t.prototype,"selectedMode",void 0),i([c({type:cc.Node,tooltip:!1,visible:function visible(){return this.selectedMode>a.NONE;}})],t.prototype,"selectedFlag",void 0),i([c({type:cc.SpriteFrame,tooltip:!1,visible:function visible(){return this.selectedMode==a.SWITCH;}})],t.prototype,"selectedSpriteFrame",void 0),i([c({tooltip:!1})],t.prototype,"adaptiveSize",void 0),i([l,u(),p("\u81EA\u5B9A\u4E49\u7EC4\u4EF6/List Item"),d(-5001)],t);}(cc.Component);r.default=f,cc._RF.pop();},{}],List:[function(e,t,r){"use strict";cc._RF.push(t,"1465aK3BeFERYvLMRafKnXR","List");var _n13,o=this&&this.__extends||(_n13=function n(e,t){return(_n13=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n13(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a,s,l,c=cc._decorator,u=c.ccclass,p=c.property,d=c.disallowMultiple,f=c.menu,h=c.executionOrder,y=c.requireComponent,g=e("./ListItem");(function(e){e[e.NODE=1]="NODE",e[e.PREFAB=2]="PREFAB";})(a||(a={})),function(e){e[e.NORMAL=1]="NORMAL",e[e.ADHERING=2]="ADHERING",e[e.PAGE=3]="PAGE";}(s||(s={})),function(e){e[e.NONE=0]="NONE",e[e.SINGLE=1]="SINGLE",e[e.MULT=2]="MULT";}(l||(l={}));var m=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.templateType=a.NODE,t.tmpNode=null,t.tmpPrefab=null,t._slideMode=s.NORMAL,t.pageDistance=.3,t.pageChangeEvent=new cc.Component.EventHandler(),t._virtual=!0,t.cyclic=!1,t.lackCenter=!1,t.lackSlide=!1,t._updateRate=0,t.frameByFrameRenderNum=0,t.renderEvent=new cc.Component.EventHandler(),t.selectedMode=l.NONE,t.repeatEventSingle=!1,t.selectedEvent=new cc.Component.EventHandler(),t._selectedId=-1,t._forceUpdate=!1,t._updateDone=!0,t._numItems=0,t._inited=!1,t._needUpdateWidget=!1,t._aniDelRuning=!1,t._doneAfterUpdate=!1,t.adhering=!1,t._adheringBarrier=!1,t.curPageNum=0,t;}return o(t,e),Object.defineProperty(t.prototype,"slideMode",{get:function get(){return this._slideMode;},set:function set(e){this._slideMode=e;},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"virtual",{get:function get(){return this._virtual;},set:function set(e){null!=e&&(this._virtual=e),0!=this._numItems&&this._onScrolling();},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"updateRate",{get:function get(){return this._updateRate;},set:function set(e){e>=0&&e<=6&&(this._updateRate=e);},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"selectedId",{get:function get(){return this._selectedId;},set:function set(e){var t,r=this;switch(r.selectedMode){case l.SINGLE:if(!r.repeatEventSingle&&e==r._selectedId)return;t=r.getItemByListId(e);var n=void 0;if(r._selectedId>=0?r._lastSelectedId=r._selectedId:r._lastSelectedId=null,r._selectedId=e,t&&((n=t.getComponent(g.default)).selected=!0),r._lastSelectedId>=0&&r._lastSelectedId!=r._selectedId){var o=r.getItemByListId(r._lastSelectedId);o&&(o.getComponent(g.default).selected=!1);}r.selectedEvent&&cc.Component.EventHandler.emitEvents([r.selectedEvent],t,e%this._actualNumItems,null==r._lastSelectedId?null:r._lastSelectedId%this._actualNumItems);break;case l.MULT:if(!(t=r.getItemByListId(e)))return;n=t.getComponent(g.default),r._selectedId>=0&&(r._lastSelectedId=r._selectedId),r._selectedId=e;var i=!n.selected;n.selected=i;var a=r.multSelected.indexOf(e);i&&a<0?r.multSelected.push(e):!i&&a>=0&&r.multSelected.splice(a,1),r.selectedEvent&&cc.Component.EventHandler.emitEvents([r.selectedEvent],t,e%this._actualNumItems,null==r._lastSelectedId?null:r._lastSelectedId%this._actualNumItems,i);}},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"numItems",{get:function get(){return this._actualNumItems;},set:function set(e){var t=this;if(t.checkInited(!1))if(null==e||e<0)cc.error("numItems set the wrong::",e);else if(t._actualNumItems=t._numItems=e,t._forceUpdate=!0,t._virtual)t._resizeContent(),t.cyclic&&(t._numItems=t._cyclicNum*t._numItems),t._onScrolling(),t.frameByFrameRenderNum||t.slideMode!=s.PAGE||(t.curPageNum=t.nearestListId);else{t.cyclic&&(t._resizeContent(),t._numItems=t._cyclicNum*t._numItems);var r=t.content.getComponent(cc.Layout);if(r&&(r.enabled=!0),t._delRedundantItem(),t.firstListId=0,t.frameByFrameRenderNum>0){for(var n=t.frameByFrameRenderNum>t._numItems?t._numItems:t.frameByFrameRenderNum,o=0;o<n;o++)t._createOrUpdateItem2(o);t.frameByFrameRenderNum<t._numItems&&(t._updateCounter=t.frameByFrameRenderNum,t._updateDone=!1);}else{for(o=0;o<t._numItems;o++)t._createOrUpdateItem2(o);t.displayItemNum=t._numItems;}}},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"scrollView",{get:function get(){return this._scrollView;},enumerable:!1,configurable:!0}),t.prototype.onLoad=function(){this._init();},t.prototype.onDestroy=function(){var e=this;cc.isValid(e._itemTmp)&&e._itemTmp.destroy(),cc.isValid(e.tmpNode)&&e.tmpNode.destroy(),e._pool&&e._pool.clear();},t.prototype.onEnable=function(){this._registerEvent(),this._init(),this._aniDelRuning&&(this._aniDelRuning=!1,this._aniDelItem&&(this._aniDelBeforePos&&(this._aniDelItem.position=this._aniDelBeforePos,delete this._aniDelBeforePos),this._aniDelBeforeScale&&(this._aniDelItem.scale=this._aniDelBeforeScale,delete this._aniDelBeforeScale),delete this._aniDelItem),this._aniDelCB&&(this._aniDelCB(),delete this._aniDelCB));},t.prototype.onDisable=function(){this._unregisterEvent();},t.prototype._registerEvent=function(){var e=this;e.node.on(cc.Node.EventType.TOUCH_START,e._onTouchStart,e,!0),e.node.on("touch-up",e._onTouchUp,e),e.node.on(cc.Node.EventType.TOUCH_CANCEL,e._onTouchCancelled,e,!0),e.node.on("scroll-began",e._onScrollBegan,e,!0),e.node.on("scroll-ended",e._onScrollEnded,e,!0),e.node.on("scrolling",e._onScrolling,e,!0),e.node.on(cc.Node.EventType.SIZE_CHANGED,e._onSizeChanged,e);},t.prototype._unregisterEvent=function(){var e=this;e.node.off(cc.Node.EventType.TOUCH_START,e._onTouchStart,e,!0),e.node.off("touch-up",e._onTouchUp,e),e.node.off(cc.Node.EventType.TOUCH_CANCEL,e._onTouchCancelled,e,!0),e.node.off("scroll-began",e._onScrollBegan,e,!0),e.node.off("scroll-ended",e._onScrollEnded,e,!0),e.node.off("scrolling",e._onScrolling,e,!0),e.node.off(cc.Node.EventType.SIZE_CHANGED,e._onSizeChanged,e);},t.prototype._init=function(){var e=this;if(!e._inited)if(e._scrollView=e.node.getComponent(cc.ScrollView),e.content=e._scrollView.content,e.content){switch(e._layout=e.content.getComponent(cc.Layout),e._align=e._layout.type,e._resizeMode=e._layout.resizeMode,e._startAxis=e._layout.startAxis,e._topGap=e._layout.paddingTop,e._rightGap=e._layout.paddingRight,e._bottomGap=e._layout.paddingBottom,e._leftGap=e._layout.paddingLeft,e._columnGap=e._layout.spacingX,e._lineGap=e._layout.spacingY,e._colLineNum,e._verticalDir=e._layout.verticalDirection,e._horizontalDir=e._layout.horizontalDirection,e.setTemplateItem(cc.instantiate(e.templateType==a.PREFAB?e.tmpPrefab:e.tmpNode)),e._slideMode!=s.ADHERING&&e._slideMode!=s.PAGE||(e._scrollView.inertia=!1,e._scrollView._onMouseWheel=function(){}),e.virtual||(e.lackCenter=!1),e._lastDisplayData=[],e.displayData=[],e._pool=new cc.NodePool(),e._forceUpdate=!1,e._updateCounter=0,e._updateDone=!0,e.curPageNum=0,e.cyclic&&(e._scrollView._processAutoScrolling=this._processAutoScrolling.bind(e),e._scrollView._startBounceBackIfNeeded=function(){return!1;}),e._align){case cc.Layout.Type.HORIZONTAL:switch(e._horizontalDir){case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:e._alignCalcType=1;break;case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:e._alignCalcType=2;}break;case cc.Layout.Type.VERTICAL:switch(e._verticalDir){case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:e._alignCalcType=3;break;case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:e._alignCalcType=4;}break;case cc.Layout.Type.GRID:switch(e._startAxis){case cc.Layout.AxisDirection.HORIZONTAL:switch(e._verticalDir){case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:e._alignCalcType=3;break;case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:e._alignCalcType=4;}break;case cc.Layout.AxisDirection.VERTICAL:switch(e._horizontalDir){case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:e._alignCalcType=1;break;case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:e._alignCalcType=2;}}}e.content.removeAllChildren(),e._inited=!0;}else cc.error(e.node.name+"'s cc.ScrollView unset content!");},t.prototype._processAutoScrolling=function(e){this._scrollView._autoScrollAccumulatedTime+=1*e;var t=Math.min(1,this._scrollView._autoScrollAccumulatedTime/this._scrollView._autoScrollTotalTime);if(this._scrollView._autoScrollAttenuate){var r=t-1;t=r*r*r*r*r+1;}var n=this._scrollView._autoScrollStartPosition.add(this._scrollView._autoScrollTargetDelta.mul(t)),o=this._scrollView.getScrollEndedEventTiming(),i=Math.abs(t-1)<=o;Math.abs(t-1)<=this._scrollView.getScrollEndedEventTiming()&&!this._scrollView._isScrollEndedWithThresholdEventFired&&(this._scrollView._dispatchEvent("scroll-ended-with-threshold"),this._scrollView._isScrollEndedWithThresholdEventFired=!0),i&&(this._scrollView._autoScrolling=!1);var a=n.sub(this._scrollView.getContentPosition());this._scrollView._moveContent(this._scrollView._clampDelta(a),i),this._scrollView._dispatchEvent("scrolling"),this._scrollView._autoScrolling||(this._scrollView._isBouncing=!1,this._scrollView._scrolling=!1,this._scrollView._dispatchEvent("scroll-ended"));},t.prototype.setTemplateItem=function(e){if(e){var t=this;t._itemTmp=e,t._resizeMode==cc.Layout.ResizeMode.CHILDREN?t._itemSize=t._layout.cellSize:t._itemSize=cc.size(e.width,e.height);var r=e.getComponent(g.default),n=!1;switch(r||(n=!0),n&&(t.selectedMode=l.NONE),(r=e.getComponent(cc.Widget))&&r.enabled&&(t._needUpdateWidget=!0),t.selectedMode==l.MULT&&(t.multSelected=[]),t._align){case cc.Layout.Type.HORIZONTAL:t._colLineNum=1,t._sizeType=!1;break;case cc.Layout.Type.VERTICAL:t._colLineNum=1,t._sizeType=!0;break;case cc.Layout.Type.GRID:switch(t._startAxis){case cc.Layout.AxisDirection.HORIZONTAL:var o=t.content.width-t._leftGap-t._rightGap;t._colLineNum=Math.floor((o+t._columnGap)/(t._itemSize.width+t._columnGap)),t._sizeType=!0;break;case cc.Layout.AxisDirection.VERTICAL:var i=t.content.height-t._topGap-t._bottomGap;t._colLineNum=Math.floor((i+t._lineGap)/(t._itemSize.height+t._lineGap)),t._sizeType=!1;}}}},t.prototype.checkInited=function(e){return void 0===e&&(e=!0),!!this._inited||(e&&cc.error("List initialization not completed!"),!1);},t.prototype._resizeContent=function(){var e,t=this;switch(t._align){case cc.Layout.Type.HORIZONTAL:if(t._customSize){var r=t._getFixedSize(null);e=t._leftGap+r.val+t._itemSize.width*(t._numItems-r.count)+t._columnGap*(t._numItems-1)+t._rightGap;}else e=t._leftGap+t._itemSize.width*t._numItems+t._columnGap*(t._numItems-1)+t._rightGap;break;case cc.Layout.Type.VERTICAL:t._customSize?(r=t._getFixedSize(null),e=t._topGap+r.val+t._itemSize.height*(t._numItems-r.count)+t._lineGap*(t._numItems-1)+t._bottomGap):e=t._topGap+t._itemSize.height*t._numItems+t._lineGap*(t._numItems-1)+t._bottomGap;break;case cc.Layout.Type.GRID:switch(t.lackCenter&&(t.lackCenter=!1),t._startAxis){case cc.Layout.AxisDirection.HORIZONTAL:var n=Math.ceil(t._numItems/t._colLineNum);e=t._topGap+t._itemSize.height*n+t._lineGap*(n-1)+t._bottomGap;break;case cc.Layout.AxisDirection.VERTICAL:var o=Math.ceil(t._numItems/t._colLineNum);e=t._leftGap+t._itemSize.width*o+t._columnGap*(o-1)+t._rightGap;}}var i=t.content.getComponent(cc.Layout);if(i&&(i.enabled=!1),t._allItemSize=e,t._allItemSizeNoEdge=t._allItemSize-(t._sizeType?t._topGap+t._bottomGap:t._leftGap+t._rightGap),t.cyclic){var a=t._sizeType?t.node.height:t.node.width;t._cyclicPos1=0,a-=t._cyclicPos1,t._cyclicNum=Math.ceil(a/t._allItemSizeNoEdge)+1;var s=t._sizeType?t._lineGap:t._columnGap;t._cyclicPos2=t._cyclicPos1+t._allItemSizeNoEdge+s,t._cyclicAllItemSize=t._allItemSize+t._allItemSizeNoEdge*(t._cyclicNum-1)+s*(t._cyclicNum-1),t._cycilcAllItemSizeNoEdge=t._allItemSizeNoEdge*t._cyclicNum,t._cycilcAllItemSizeNoEdge+=s*(t._cyclicNum-1);}t._lack=!t.cyclic&&t._allItemSize<(t._sizeType?t.node.height:t.node.width);var l=t._lack&&t.lackCenter||!t.lackSlide?.1:0,c=t._lack?(t._sizeType?t.node.height:t.node.width)-l:t.cyclic?t._cyclicAllItemSize:t._allItemSize;c<0&&(c=0),t._sizeType?t.content.height=c:t.content.width=c;},t.prototype._onScrolling=function(e){if(void 0===e&&(e=null),null==this.frameCount&&(this.frameCount=this._updateRate),!this._forceUpdate&&e&&"scroll-ended"!=e.type&&this.frameCount>0)this.frameCount--;else if(this.frameCount=this._updateRate,!this._aniDelRuning){if(this.cyclic){var t=this.content.getPosition();t=this._sizeType?t.y:t.x;var r=this._allItemSizeNoEdge+(this._sizeType?this._lineGap:this._columnGap),n=this._sizeType?cc.v2(0,r):cc.v2(r,0);switch(this._alignCalcType){case 1:t>-this._cyclicPos1?(this.content.x=-this._cyclicPos2,this._scrollView.isAutoScrolling()&&(this._scrollView._autoScrollStartPosition=this._scrollView._autoScrollStartPosition.sub(n))):t<-this._cyclicPos2&&(this.content.x=-this._cyclicPos1,this._scrollView.isAutoScrolling()&&(this._scrollView._autoScrollStartPosition=this._scrollView._autoScrollStartPosition.add(n)));break;case 2:t<this._cyclicPos1?(this.content.x=this._cyclicPos2,this._scrollView.isAutoScrolling()&&(this._scrollView._autoScrollStartPosition=this._scrollView._autoScrollStartPosition.add(n))):t>this._cyclicPos2&&(this.content.x=this._cyclicPos1,this._scrollView.isAutoScrolling()&&(this._scrollView._autoScrollStartPosition=this._scrollView._autoScrollStartPosition.sub(n)));break;case 3:t<this._cyclicPos1?(this.content.y=this._cyclicPos2,this._scrollView.isAutoScrolling()&&(this._scrollView._autoScrollStartPosition=this._scrollView._autoScrollStartPosition.add(n))):t>this._cyclicPos2&&(this.content.y=this._cyclicPos1,this._scrollView.isAutoScrolling()&&(this._scrollView._autoScrollStartPosition=this._scrollView._autoScrollStartPosition.sub(n)));break;case 4:t>-this._cyclicPos1?(this.content.y=-this._cyclicPos2,this._scrollView.isAutoScrolling()&&(this._scrollView._autoScrollStartPosition=this._scrollView._autoScrollStartPosition.sub(n))):t<-this._cyclicPos2&&(this.content.y=-this._cyclicPos1,this._scrollView.isAutoScrolling()&&(this._scrollView._autoScrollStartPosition=this._scrollView._autoScrollStartPosition.add(n)));}}var o,i,a,s;if(this._calcViewPos(),this._sizeType?(o=this.viewTop,a=this.viewBottom):(i=this.viewRight,s=this.viewLeft),this._virtual){this.displayData=[];var l=void 0,c=0,u=this._numItems-1;if(this._customSize)for(var p=!1;c<=u&&!p;c++)switch(l=this._calcItemPos(c),this._align){case cc.Layout.Type.HORIZONTAL:l.right>=s&&l.left<=i?this.displayData.push(l):0!=c&&this.displayData.length>0&&(p=!0);break;case cc.Layout.Type.VERTICAL:l.bottom<=o&&l.top>=a?this.displayData.push(l):0!=c&&this.displayData.length>0&&(p=!0);break;case cc.Layout.Type.GRID:switch(this._startAxis){case cc.Layout.AxisDirection.HORIZONTAL:l.bottom<=o&&l.top>=a?this.displayData.push(l):0!=c&&this.displayData.length>0&&(p=!0);break;case cc.Layout.AxisDirection.VERTICAL:l.right>=s&&l.left<=i?this.displayData.push(l):0!=c&&this.displayData.length>0&&(p=!0);}}else{var d=this._itemSize.width+this._columnGap,f=this._itemSize.height+this._lineGap;switch(this._alignCalcType){case 1:c=(s-this._leftGap)/d,u=(i-this._leftGap)/d;break;case 2:c=(-i-this._rightGap)/d,u=(-s-this._rightGap)/d;break;case 3:c=(-o-this._topGap)/f,u=(-a-this._topGap)/f;break;case 4:c=(a-this._bottomGap)/f,u=(o-this._bottomGap)/f;}for(c=Math.floor(c)*this._colLineNum,u=Math.ceil(u)*this._colLineNum,c<0&&(c=0),--u>=this._numItems&&(u=this._numItems-1);c<=u;c++)this.displayData.push(this._calcItemPos(c));}if(this._delRedundantItem(),this.displayData.length<=0||!this._numItems)return void(this._lastDisplayData=[]);this.firstListId=this.displayData[0].id,this.displayItemNum=this.displayData.length;var h=this._lastDisplayData.length,y=this.displayItemNum!=h;if(y&&(this.frameByFrameRenderNum>0&&this._lastDisplayData.sort(function(e,t){return e-t;}),y=this.firstListId!=this._lastDisplayData[0]||this.displayData[this.displayItemNum-1].id!=this._lastDisplayData[h-1]),this._forceUpdate||y)if(this.frameByFrameRenderNum>0)this._numItems>0?(this._updateDone?this._updateCounter=0:this._doneAfterUpdate=!0,this._updateDone=!1):(this._updateCounter=0,this._updateDone=!0);else{this._lastDisplayData=[];for(var g=0;g<this.displayItemNum;g++)this._createOrUpdateItem(this.displayData[g]);this._forceUpdate=!1;}this._calcNearestItem();}}},t.prototype._calcViewPos=function(){var e=this.content.getPosition();switch(this._alignCalcType){case 1:this.elasticLeft=e.x>0?e.x:0,this.viewLeft=(e.x<0?-e.x:0)-this.elasticLeft,this.viewRight=this.viewLeft+this.node.width,this.elasticRight=this.viewRight>this.content.width?Math.abs(this.viewRight-this.content.width):0,this.viewRight+=this.elasticRight;break;case 2:this.elasticRight=e.x<0?-e.x:0,this.viewRight=(e.x>0?-e.x:0)+this.elasticRight,this.viewLeft=this.viewRight-this.node.width,this.elasticLeft=this.viewLeft<-this.content.width?Math.abs(this.viewLeft+this.content.width):0,this.viewLeft-=this.elasticLeft;break;case 3:this.elasticTop=e.y<0?Math.abs(e.y):0,this.viewTop=(e.y>0?-e.y:0)+this.elasticTop,this.viewBottom=this.viewTop-this.node.height,this.elasticBottom=this.viewBottom<-this.content.height?Math.abs(this.viewBottom+this.content.height):0,this.viewBottom+=this.elasticBottom;break;case 4:this.elasticBottom=e.y>0?Math.abs(e.y):0,this.viewBottom=(e.y<0?-e.y:0)-this.elasticBottom,this.viewTop=this.viewBottom+this.node.height,this.elasticTop=this.viewTop>this.content.height?Math.abs(this.viewTop-this.content.height):0,this.viewTop-=this.elasticTop;}},t.prototype._calcItemPos=function(e){var t,r,n,o,i,a,s,l;switch(this._align){case cc.Layout.Type.HORIZONTAL:switch(this._horizontalDir){case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:if(this._customSize){var c=this._getFixedSize(e);i=this._leftGap+(this._itemSize.width+this._columnGap)*(e-c.count)+(c.val+this._columnGap*c.count),t=(u=this._customSize[e])>0?u:this._itemSize.width;}else i=this._leftGap+(this._itemSize.width+this._columnGap)*e,t=this._itemSize.width;return this.lackCenter&&(i-=this._leftGap,i+=this.content.width/2-this._allItemSizeNoEdge/2),{id:e,left:i,right:a=i+t,x:i+this._itemTmp.anchorX*t,y:this._itemTmp.y};case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:return this._customSize?(c=this._getFixedSize(e),a=-this._rightGap-(this._itemSize.width+this._columnGap)*(e-c.count)-(c.val+this._columnGap*c.count),t=(u=this._customSize[e])>0?u:this._itemSize.width):(a=-this._rightGap-(this._itemSize.width+this._columnGap)*e,t=this._itemSize.width),this.lackCenter&&(a+=this._rightGap,a-=this.content.width/2-this._allItemSizeNoEdge/2),{id:e,right:a,left:i=a-t,x:i+this._itemTmp.anchorX*t,y:this._itemTmp.y};}break;case cc.Layout.Type.VERTICAL:switch(this._verticalDir){case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:return this._customSize?(c=this._getFixedSize(e),n=-this._topGap-(this._itemSize.height+this._lineGap)*(e-c.count)-(c.val+this._lineGap*c.count),r=(u=this._customSize[e])>0?u:this._itemSize.height):(n=-this._topGap-(this._itemSize.height+this._lineGap)*e,r=this._itemSize.height),this.lackCenter&&(n+=this._topGap,n-=this.content.height/2-this._allItemSizeNoEdge/2),{id:e,top:n,bottom:o=n-r,x:this._itemTmp.x,y:o+this._itemTmp.anchorY*r};case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:var u;if(this._customSize)c=this._getFixedSize(e),o=this._bottomGap+(this._itemSize.height+this._lineGap)*(e-c.count)+(c.val+this._lineGap*c.count),r=(u=this._customSize[e])>0?u:this._itemSize.height;else o=this._bottomGap+(this._itemSize.height+this._lineGap)*e,r=this._itemSize.height;return this.lackCenter&&(o-=this._bottomGap,o+=this.content.height/2-this._allItemSizeNoEdge/2),{id:e,top:n=o+r,bottom:o,x:this._itemTmp.x,y:o+this._itemTmp.anchorY*r};}case cc.Layout.Type.GRID:var p=Math.floor(e/this._colLineNum);switch(this._startAxis){case cc.Layout.AxisDirection.HORIZONTAL:switch(this._verticalDir){case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:l=(o=(n=-this._topGap-(this._itemSize.height+this._lineGap)*p)-this._itemSize.height)+this._itemTmp.anchorY*this._itemSize.height;break;case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:n=(o=this._bottomGap+(this._itemSize.height+this._lineGap)*p)+this._itemSize.height,l=o+this._itemTmp.anchorY*this._itemSize.height;}switch(s=this._leftGap+e%this._colLineNum*(this._itemSize.width+this._columnGap),this._horizontalDir){case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:s+=this._itemTmp.anchorX*this._itemSize.width,s-=this.content.anchorX*this.content.width;break;case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:s+=(1-this._itemTmp.anchorX)*this._itemSize.width,s-=(1-this.content.anchorX)*this.content.width,s*=-1;}return{id:e,top:n,bottom:o,x:s,y:l};case cc.Layout.AxisDirection.VERTICAL:switch(this._horizontalDir){case cc.Layout.HorizontalDirection.LEFT_TO_RIGHT:a=(i=this._leftGap+(this._itemSize.width+this._columnGap)*p)+this._itemSize.width,s=i+this._itemTmp.anchorX*this._itemSize.width,s-=this.content.anchorX*this.content.width;break;case cc.Layout.HorizontalDirection.RIGHT_TO_LEFT:s=(i=(a=-this._rightGap-(this._itemSize.width+this._columnGap)*p)-this._itemSize.width)+this._itemTmp.anchorX*this._itemSize.width,s+=(1-this.content.anchorX)*this.content.width;}switch(l=-this._topGap-e%this._colLineNum*(this._itemSize.height+this._lineGap),this._verticalDir){case cc.Layout.VerticalDirection.TOP_TO_BOTTOM:l-=(1-this._itemTmp.anchorY)*this._itemSize.height,l+=(1-this.content.anchorY)*this.content.height;break;case cc.Layout.VerticalDirection.BOTTOM_TO_TOP:l-=this._itemTmp.anchorY*this._itemSize.height,l+=this.content.anchorY*this.content.height,l*=-1;}return{id:e,left:i,right:a,x:s,y:l};}}},t.prototype._calcExistItemPos=function(e){var t=this.getItemByListId(e);if(!t)return null;var r={id:e,x:t.x,y:t.y};return this._sizeType?(r.top=t.y+t.height*(1-t.anchorY),r.bottom=t.y-t.height*t.anchorY):(r.left=t.x-t.width*t.anchorX,r.right=t.x+t.width*(1-t.anchorX)),r;},t.prototype.getItemPos=function(e){return this._virtual?this._calcItemPos(e):this.frameByFrameRenderNum?this._calcItemPos(e):this._calcExistItemPos(e);},t.prototype._getFixedSize=function(e){if(!this._customSize)return null;null==e&&(e=this._numItems);var t=0,r=0;for(var n in this._customSize)parseInt(n)<e&&(t+=this._customSize[n],r++);return{val:t,count:r};},t.prototype._onScrollBegan=function(){this._beganPos=this._sizeType?this.viewTop:this.viewLeft;},t.prototype._onScrollEnded=function(){var e=this;if(e.curScrollIsTouch=!1,null!=e.scrollToListId){var t=e.getItemByListId(e.scrollToListId);e.scrollToListId=null,t&&cc.tween(t).to(.1,{scale:1.06}).to(.1,{scale:1}).start();}e._onScrolling(),e._slideMode!=s.ADHERING||e.adhering?e._slideMode==s.PAGE&&(null!=e._beganPos&&e.curScrollIsTouch?this._pageAdhere():e.adhere()):e.adhere();},t.prototype._onTouchStart=function(e,t){if(!this._scrollView.hasNestedViewGroup(e,t)&&(this.curScrollIsTouch=!0,e.eventPhase!==cc.Event.AT_TARGET||e.target!==this.node)){for(var r=e.target;null==r._listId&&r.parent;)r=r.parent;this._scrollItem=null!=r._listId?r:e.target;}},t.prototype._onTouchUp=function(){var e=this;e._scrollPos=null,e._slideMode==s.ADHERING?(this.adhering&&(this._adheringBarrier=!0),e.adhere()):e._slideMode==s.PAGE&&(null!=e._beganPos?this._pageAdhere():e.adhere()),this._scrollItem=null;},t.prototype._onTouchCancelled=function(e,t){var r=this;r._scrollView.hasNestedViewGroup(e,t)||e.simulate||(r._scrollPos=null,r._slideMode==s.ADHERING?(r.adhering&&(r._adheringBarrier=!0),r.adhere()):r._slideMode==s.PAGE&&(null!=r._beganPos?r._pageAdhere():r.adhere()),this._scrollItem=null);},t.prototype._onSizeChanged=function(){this.checkInited(!1)&&this._onScrolling();},t.prototype._onItemAdaptive=function(e){if(!this._sizeType&&e.width!=this._itemSize.width||this._sizeType&&e.height!=this._itemSize.height){this._customSize||(this._customSize={});var t=this._sizeType?e.height:e.width;this._customSize[e._listId]!=t&&(this._customSize[e._listId]=t,this._resizeContent(),this.updateAll(),null!=this._scrollToListId&&(this._scrollPos=null,this.unschedule(this._scrollToSo),this.scrollTo(this._scrollToListId,Math.max(0,this._scrollToEndTime-new Date().getTime()/1e3))));}},t.prototype._pageAdhere=function(){var e=this;if(e.cyclic||!(e.elasticTop>0||e.elasticRight>0||e.elasticBottom>0||e.elasticLeft>0)){var t=e._sizeType?e.viewTop:e.viewLeft,r=(e._sizeType?e.node.height:e.node.width)*e.pageDistance;if(Math.abs(e._beganPos-t)>r)switch(e._alignCalcType){case 1:case 4:e._beganPos>t?e.prePage(.5):e.nextPage(.5);break;case 2:case 3:e._beganPos<t?e.prePage(.5):e.nextPage(.5);}else e.elasticTop<=0&&e.elasticRight<=0&&e.elasticBottom<=0&&e.elasticLeft<=0&&e.adhere();e._beganPos=null;}},t.prototype.adhere=function(){var e=this;if(e.checkInited()&&!(e.elasticTop>0||e.elasticRight>0||e.elasticBottom>0||e.elasticLeft>0)){e.adhering=!0,e._calcNearestItem();var t=(e._sizeType?e._topGap:e._leftGap)/(e._sizeType?e.node.height:e.node.width);e.scrollTo(e.nearestListId,.7,t);}},t.prototype.update=function(){if(!(this.frameByFrameRenderNum<=0||this._updateDone))if(this._virtual){for(var e=this._updateCounter+this.frameByFrameRenderNum>this.displayItemNum?this.displayItemNum:this._updateCounter+this.frameByFrameRenderNum,t=this._updateCounter;t<e;t++){var r=this.displayData[t];r&&this._createOrUpdateItem(r);}this._updateCounter>=this.displayItemNum-1?this._doneAfterUpdate?(this._updateCounter=0,this._updateDone=!1,this._doneAfterUpdate=!1):(this._updateDone=!0,this._delRedundantItem(),this._forceUpdate=!1,this._calcNearestItem(),this.slideMode==s.PAGE&&(this.curPageNum=this.nearestListId)):this._updateCounter+=this.frameByFrameRenderNum;}else if(this._updateCounter<this._numItems){for(e=this._updateCounter+this.frameByFrameRenderNum>this._numItems?this._numItems:this._updateCounter+this.frameByFrameRenderNum,t=this._updateCounter;t<e;t++)this._createOrUpdateItem2(t);this._updateCounter+=this.frameByFrameRenderNum;}else this._updateDone=!0,this._calcNearestItem(),this.slideMode==s.PAGE&&(this.curPageNum=this.nearestListId);},t.prototype._createOrUpdateItem=function(e){var t=this.getItemByListId(e.id);if(t)this._forceUpdate&&this.renderEvent&&(t.setPosition(cc.v2(e.x,e.y)),this._resetItemSize(t),this.renderEvent&&cc.Component.EventHandler.emitEvents([this.renderEvent],t,e.id%this._actualNumItems));else{var r=this._pool.size()>0;if(t=r?this._pool.get():cc.instantiate(this._itemTmp),r&&cc.isValid(t)||(t=cc.instantiate(this._itemTmp),r=!1),t._listId!=e.id&&(t._listId=e.id,t.setContentSize(this._itemSize)),t.setPosition(cc.v2(e.x,e.y)),this._resetItemSize(t),this.content.addChild(t),r&&this._needUpdateWidget){var n=t.getComponent(cc.Widget);n&&n.updateAlignment();}t.setSiblingIndex(this.content.childrenCount-1);var o=t.getComponent(g.default);t.listItem=o,o&&(o.listId=e.id,o.list=this,o._registerEvent()),this.renderEvent&&cc.Component.EventHandler.emitEvents([this.renderEvent],t,e.id%this._actualNumItems);}this._resetItemSize(t),this._updateListItem(t.listItem),this._lastDisplayData.indexOf(e.id)<0&&this._lastDisplayData.push(e.id);},t.prototype._createOrUpdateItem2=function(e){var t,r=this.content.children[e];r?this._forceUpdate&&this.renderEvent&&(r._listId=e,t&&(t.listId=e),this.renderEvent&&cc.Component.EventHandler.emitEvents([this.renderEvent],r,e%this._actualNumItems)):((r=cc.instantiate(this._itemTmp))._listId=e,this.content.addChild(r),t=r.getComponent(g.default),r.listItem=t,t&&(t.listId=e,t.list=this,t._registerEvent()),this.renderEvent&&cc.Component.EventHandler.emitEvents([this.renderEvent],r,e%this._actualNumItems)),this._updateListItem(t),this._lastDisplayData.indexOf(e)<0&&this._lastDisplayData.push(e);},t.prototype._updateListItem=function(e){if(e&&this.selectedMode>l.NONE){var t=e.node;switch(this.selectedMode){case l.SINGLE:e.selected=this.selectedId==t._listId;break;case l.MULT:e.selected=this.multSelected.indexOf(t._listId)>=0;}}},t.prototype._resetItemSize=function(){},t.prototype._updateItemPos=function(e){var t=isNaN(e)?e:this.getItemByListId(e),r=this.getItemPos(t._listId);t.setPosition(r.x,r.y);},t.prototype.setMultSelected=function(e,t){var r=this;if(r.checkInited()){if(Array.isArray(e)||(e=[e]),null==t)r.multSelected=e;else{var n=void 0,o=void 0;if(t)for(var i=e.length-1;i>=0;i--)n=e[i],(o=r.multSelected.indexOf(n))<0&&r.multSelected.push(n);else for(i=e.length-1;i>=0;i--)n=e[i],(o=r.multSelected.indexOf(n))>=0&&r.multSelected.splice(o,1);}r._forceUpdate=!0,r._onScrolling();}},t.prototype.getMultSelected=function(){return this.multSelected;},t.prototype.hasMultSelected=function(e){return this.multSelected&&this.multSelected.indexOf(e)>=0;},t.prototype.updateItem=function(e){if(this.checkInited()){Array.isArray(e)||(e=[e]);for(var t=0,r=e.length;t<r;t++){var n=e[t],o=this.getItemByListId(n);o&&cc.Component.EventHandler.emitEvents([this.renderEvent],o,n%this._actualNumItems);}}},t.prototype.updateAll=function(){this.checkInited()&&(this.numItems=this.numItems);},t.prototype.getItemByListId=function(e){if(this.content)for(var t=this.content.childrenCount-1;t>=0;t--){var r=this.content.children[t];if(r._listId==e)return r;}},t.prototype._getOutsideItem=function(){for(var e,t=[],r=this.content.childrenCount-1;r>=0;r--)e=this.content.children[r],this.displayData.find(function(t){return t.id==e._listId;})||t.push(e);return t;},t.prototype._delRedundantItem=function(){if(this._virtual)for(var e=this._getOutsideItem(),t=e.length-1;t>=0;t--){var r=e[t];if(!this._scrollItem||r._listId!=this._scrollItem._listId){r.isCached=!0,this._pool.put(r);for(var n=this._lastDisplayData.length-1;n>=0;n--)if(this._lastDisplayData[n]==r._listId){this._lastDisplayData.splice(n,1);break;}}}else for(;this.content.childrenCount>this._numItems;)this._delSingleItem(this.content.children[this.content.childrenCount-1]);},t.prototype._delSingleItem=function(e){e.removeFromParent(),e.destroy&&e.destroy(),e=null;},t.prototype.aniDelItem=function(e,t,r){var n=this;if(!n.checkInited()||n.cyclic||!n._virtual)return cc.error("This function is not allowed to be called!");if(!t)return cc.error("CallFunc are not allowed to be NULL, You need to delete the corresponding index in the data array in the CallFunc!");if(n._aniDelRuning)return cc.warn("Please wait for the current deletion to finish!");var o,i=n.getItemByListId(e);if(i){o=i.getComponent(g.default),n._aniDelRuning=!0,n._aniDelCB=t,n._aniDelItem=i,n._aniDelBeforePos=i.position,n._aniDelBeforeScale=i.scale;var a=n.displayData[n.displayData.length-1].id,s=o.selected;o.showAni(r,function(){var r,o,c;if(a<n._numItems-2&&(r=a+1),null!=r){var u=n._calcItemPos(r);n.displayData.push(u),n._virtual?n._createOrUpdateItem(u):n._createOrUpdateItem2(r);}else n._numItems--;if(n.selectedMode==l.SINGLE)s?n._selectedId=-1:n._selectedId-1>=0&&n._selectedId--;else if(n.selectedMode==l.MULT&&n.multSelected.length){var p=n.multSelected.indexOf(e);p>=0&&n.multSelected.splice(p,1);for(var d=n.multSelected.length-1;d>=0;d--)(y=n.multSelected[d])>=e&&n.multSelected[d]--;}if(n._customSize){n._customSize[e]&&delete n._customSize[e];var f={},h=void 0;for(var y in n._customSize){h=n._customSize[y];var g=parseInt(y);f[g-(g>=e?1:0)]=h;}n._customSize=f;}for(d=null!=r?r:a;d>=e+1;d--)if(i=n.getItemByListId(d)){var m=n._calcItemPos(d-1);o=cc.tween(i).to(.2333,{position:cc.v2(m.x,m.y)}),d<=e+1&&(c=!0,o.call(function(){n._aniDelRuning=!1,t(e),delete n._aniDelCB;})),o.start();}c||(n._aniDelRuning=!1,t(e),n._aniDelCB=null);},!0);}else t(e);},t.prototype.scrollTo=function(e,t,r,n){void 0===t&&(t=.5),void 0===r&&(r=null),void 0===n&&(n=!1);var o=this;if(o.checkInited(!1)){null==t?t=.5:t<0&&(t=0),e<0?e=0:e>=o._numItems&&(e=o._numItems-1),!o._virtual&&o._layout&&o._layout.enabled&&o._layout.updateLayout();var i,a,s=o.getItemPos(e);if(!s)return!1;switch(o._alignCalcType){case 1:i=s.left,i-=null!=r?o.node.width*r:o._leftGap,s=cc.v2(i,0);break;case 2:i=s.right-o.node.width,i+=null!=r?o.node.width*r:o._rightGap,s=cc.v2(i+o.content.width,0);break;case 3:a=s.top,a+=null!=r?o.node.height*r:o._topGap,s=cc.v2(0,-a);break;case 4:a=s.bottom+o.node.height,a-=null!=r?o.node.height*r:o._bottomGap,s=cc.v2(0,-a+o.content.height);}var l=o.content.getPosition();l=Math.abs(o._sizeType?l.y:l.x);var c=o._sizeType?s.y:s.x;Math.abs((null!=o._scrollPos?o._scrollPos:l)-c)>.5&&(o._scrollView.scrollToOffset(s,t),o._scrollToListId=e,o._scrollToEndTime=new Date().getTime()/1e3+t,o._scrollToSo=o.scheduleOnce(function(){if(o._adheringBarrier||(o.adhering=o._adheringBarrier=!1),o._scrollPos=o._scrollToListId=o._scrollToEndTime=o._scrollToSo=null,n){var t=o.getItemByListId(e);t&&cc.tween(t).to(.1,{scale:1.05}).to(.1,{scale:1}).start();}},t+.1),t<=0&&o._onScrolling());}},t.prototype._calcNearestItem=function(){var e,t,r,n,o,i,a=this;a.nearestListId=null,a._virtual&&a._calcViewPos(),r=a.viewTop,n=a.viewRight,o=a.viewBottom,i=a.viewLeft;for(var s=!1,l=0;l<a.content.childrenCount&&!s;l+=a._colLineNum)if(e=a._virtual?a.displayData[l]:a._calcExistItemPos(l))switch(t=a._sizeType?(e.top+e.bottom)/2:t=(e.left+e.right)/2,a._alignCalcType){case 1:e.right>=i&&(a.nearestListId=e.id,i>t&&(a.nearestListId+=a._colLineNum),s=!0);break;case 2:e.left<=n&&(a.nearestListId=e.id,n<t&&(a.nearestListId+=a._colLineNum),s=!0);break;case 3:e.bottom<=r&&(a.nearestListId=e.id,r<t&&(a.nearestListId+=a._colLineNum),s=!0);break;case 4:e.top>=o&&(a.nearestListId=e.id,o>t&&(a.nearestListId+=a._colLineNum),s=!0);}if((e=a._virtual?a.displayData[a.displayItemNum-1]:a._calcExistItemPos(a._numItems-1))&&e.id==a._numItems-1)switch(t=a._sizeType?(e.top+e.bottom)/2:t=(e.left+e.right)/2,a._alignCalcType){case 1:n>t&&(a.nearestListId=e.id);break;case 2:i<t&&(a.nearestListId=e.id);break;case 3:o<t&&(a.nearestListId=e.id);break;case 4:r>t&&(a.nearestListId=e.id);}},t.prototype.prePage=function(e){void 0===e&&(e=.5),this.checkInited()&&this.skipPage(this.curPageNum-1,e);},t.prototype.nextPage=function(e){void 0===e&&(e=.5),this.checkInited()&&this.skipPage(this.curPageNum+1,e);},t.prototype.skipPage=function(e,t){var r=this;if(r.checkInited())return r._slideMode!=s.PAGE?cc.error("This function is not allowed to be called, Must SlideMode = PAGE!"):void(e<0||e>=r._numItems||r.curPageNum!=e&&(r.curPageNum=e,r.pageChangeEvent&&cc.Component.EventHandler.emitEvents([r.pageChangeEvent],e),r.scrollTo(e,t)));},t.prototype.calcCustomSize=function(e){var t=this;if(t.checkInited()){if(!t._itemTmp)return cc.error("Unset template item!");if(!t.renderEvent)return cc.error("Unset Render-Event!");t._customSize={};var r=cc.instantiate(t._itemTmp);t.content.addChild(r);for(var n=0;n<e;n++)cc.Component.EventHandler.emitEvents([t.renderEvent],r,n),r.height==t._itemSize.height&&r.width==t._itemSize.width||(t._customSize[n]=t._sizeType?r.height:r.width);return Object.keys(t._customSize).length||(t._customSize=null),r.removeFromParent(),r.destroy&&r.destroy(),t._customSize;}},i([p({type:cc.Enum(a),tooltip:!1})],t.prototype,"templateType",void 0),i([p({type:cc.Node,tooltip:!1,visible:function visible(){return this.templateType==a.NODE;}})],t.prototype,"tmpNode",void 0),i([p({type:cc.Prefab,tooltip:!1,visible:function visible(){return this.templateType==a.PREFAB;}})],t.prototype,"tmpPrefab",void 0),i([p()],t.prototype,"_slideMode",void 0),i([p({type:cc.Enum(s),tooltip:!1})],t.prototype,"slideMode",null),i([p({type:cc.Float,range:[0,1,.1],tooltip:!1,slide:!0,visible:function visible(){return this._slideMode==s.PAGE;}})],t.prototype,"pageDistance",void 0),i([p({type:cc.Component.EventHandler,tooltip:!1,visible:function visible(){return this._slideMode==s.PAGE;}})],t.prototype,"pageChangeEvent",void 0),i([p()],t.prototype,"_virtual",void 0),i([p({type:cc.Boolean,tooltip:!1})],t.prototype,"virtual",null),i([p({tooltip:!1,visible:function visible(){var e=this.slideMode==s.NORMAL;return e||(this.cyclic=!1),e;}})],t.prototype,"cyclic",void 0),i([p({tooltip:!1,visible:function visible(){return this.virtual;}})],t.prototype,"lackCenter",void 0),i([p({tooltip:!1,visible:function visible(){var e=this.virtual&&!this.lackCenter;return e||(this.lackSlide=!1),e;}})],t.prototype,"lackSlide",void 0),i([p({type:cc.Integer})],t.prototype,"_updateRate",void 0),i([p({type:cc.Integer,range:[0,6,1],tooltip:!1,slide:!0})],t.prototype,"updateRate",null),i([p({type:cc.Integer,range:[0,12,1],tooltip:!1,slide:!0})],t.prototype,"frameByFrameRenderNum",void 0),i([p({type:cc.Component.EventHandler,tooltip:!1})],t.prototype,"renderEvent",void 0),i([p({type:cc.Enum(l),tooltip:!1})],t.prototype,"selectedMode",void 0),i([p({tooltip:!1,visible:function visible(){return this.selectedMode==l.SINGLE;}})],t.prototype,"repeatEventSingle",void 0),i([p({type:cc.Component.EventHandler,tooltip:!1,visible:function visible(){return this.selectedMode>l.NONE;}})],t.prototype,"selectedEvent",void 0),i([p({serializable:!1})],t.prototype,"_numItems",void 0),i([u,d(),f("\u81EA\u5B9A\u4E49\u7EC4\u4EF6/List"),y(cc.ScrollView),h(-5e3)],t);}(cc.Component);r.default=m,cc._RF.pop();},{"./ListItem":"ListItem"}],MathUtils:[function(e,t,r){"use strict";cc._RF.push(t,"cc006Q+aixMpI0SAhTut/sM","MathUtils"),Object.defineProperty(r,"__esModule",{value:!0});var n=function(){function e(){}return e.getAngleAbs=function(e){for(;e<0;)e+=360;return e%360;},e.getAngleByRadian=function(e){return 180*e/Math.PI;},e.getRadianByAngle=function(e){return e*Math.PI/180;},e.getRadian=function(e,t){return this.getRadian2(t.sub(e));},e.getRadian2=function(e){return Math.atan2(e.y,e.x);},e;}();r.default=n,cc._RF.pop();},{}],ModalMgr:[function(e,t,r){"use strict";cc._RF.push(t,"47689CIzqlGyJ7MCI/mIRtn","ModalMgr");var _n14,o=this&&this.__extends||(_n14=function n(e,t){return(_n14=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n14(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("./config/SysDefine"),c=e("./UIModalScript"),u=cc._decorator,p=u.ccclass,d=(u.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.uiModal=null,t;}var r;return o(t,e),r=t,Object.defineProperty(t,"inst",{get:function get(){if(null==this._inst){this._inst=new r();var e=new cc.Node("UIModalNode");r.popUpRoot=l.SysDefine.SYS_UIROOT_NAME+"/"+l.SysDefine.SYS_POPUP_NODE,cc.find(r.popUpRoot).addChild(e),this._inst.uiModal=e.addComponent(c.default),this._inst.uiModal.init();}return this._inst;},enumerable:!1,configurable:!0}),t.prototype.showModal=function(e){return a(this,void 0,void 0,function(){return s(this,function(t){switch(t.label){case 0:return[4,this.uiModal.showModal(e.opacity,e.easingTime,e.isEasing,e.dualBlur)];case 1:return t.sent(),[2];}});});},t.prototype.checkModalWindow=function(e){if(e.length<=0)this.uiModal.node.active=!1;else{this.uiModal.node.active=!0,this.uiModal.node.parent&&this.uiModal.node.removeFromParent();for(var t=e.length-1;t>=0;t--)if(e[t].modalType.opacity>0){cc.find(r.popUpRoot).addChild(this.uiModal.node,Math.max(e[t].node.zIndex-1,0)),this.uiModal.fid=e[t].fid,this.showModal(e[t].modalType);break;}}},t.popUpRoot="",t._inst=null,r=i([p],t);}(cc.Component));r.default=d,cc._RF.pop();},{"./UIModalScript":"UIModalScript","./config/SysDefine":"SysDefine"}],MonsterAi:[function(e,t,r){"use strict";cc._RF.push(t,"b6595hDdMRO1If5eYBtJ+TP","MonsterAi");var _n15,o=this&&this.__extends||(_n15=function n(e,t){return(_n15=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n15(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("./base/AIState"),a=e("./base/CreatureBaseAI"),s=e("./monsterBehavior/MonsterAttack"),l=e("./monsterBehavior/MonsterBack"),c=e("./monsterBehavior/MonsterChase"),u=e("./monsterBehavior/MonsterIdle"),p=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.init=function(e){this.behaviors.set(i.AIState.IDLE,new u.default(e)),this.behaviors.set(i.AIState.CHASE,new c.default(e)),this.behaviors.set(i.AIState.ATTACK,new s.default(e)),this.behaviors.set(i.AIState.BACK,new l.default(e));},t.prototype.exec=function(){var e=this.host.state,t=this.behaviors.get(e).next();this.behaviors.get(t[0]).exec(t[1]),this.host.state=t[0];},t;}(a.default);r.default=p,cc._RF.pop();},{"./base/AIState":"AIState","./base/CreatureBaseAI":"CreatureBaseAI","./monsterBehavior/MonsterAttack":"MonsterAttack","./monsterBehavior/MonsterBack":"MonsterBack","./monsterBehavior/MonsterChase":"MonsterChase","./monsterBehavior/MonsterIdle":"MonsterIdle"}],MonsterAttack:[function(e,t,r){"use strict";cc._RF.push(t,"fc6acb78j1K+JmmDMqCCwnx","MonsterAttack");var _n16,o=this&&this.__extends||(_n16=function n(e,t){return(_n16=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n16(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("../../levelScene/tower/barrack/soldier"),a=e("../base/AIState"),s=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.exec=function(e){switch(this.host.state){case a.AIState.BACK:this.host.stopBack();break;case a.AIState.CHASE:this.host.stopTrack();}this.host.attack(e);},t.prototype.next=function(){var e=this.getEnemyOfMinDis(this.host,i.default.soldiersOfAlive);if(null===e)return[a.AIState.BACK,null];var t=e[0],r=e[1];return r<=this.host.rangeOfAttack?[a.AIState.ATTACK,t]:r<=this.host.rangeOfInvestigate?[a.AIState.CHASE,t]:[a.AIState.BACK,t];},t;}(e("../base/CreatureBaseBehavior").default);r.default=s,cc._RF.pop();},{"../../levelScene/tower/barrack/soldier":"soldier","../base/AIState":"AIState","../base/CreatureBaseBehavior":"CreatureBaseBehavior"}],MonsterBack:[function(e,t,r){"use strict";cc._RF.push(t,"2644c0du75M/I7Ry1pxdqWA","MonsterBack");var _n17,o=this&&this.__extends||(_n17=function n(e,t){return(_n17=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n17(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("../../levelScene/tower/barrack/soldier"),a=e("../base/AIState"),s=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.exec=function(){switch(this.host.state){case a.AIState.ATTACK:this.host.stopAttack();break;case a.AIState.CHASE:this.host.stopTrack();}this.host.back();},t.prototype.next=function(){var e=this.getEnemyOfMinDis(this.host,i.default.soldiersOfAlive);if(null===e)return[a.AIState.BACK,null];var t=e[0],r=e[1];return r<=this.host.rangeOfAttack?[a.AIState.ATTACK,t]:r<=this.host.rangeOfInvestigate?[a.AIState.CHASE,t]:[a.AIState.BACK,t];},t;}(e("../base/CreatureBaseBehavior").default);r.default=s,cc._RF.pop();},{"../../levelScene/tower/barrack/soldier":"soldier","../base/AIState":"AIState","../base/CreatureBaseBehavior":"CreatureBaseBehavior"}],MonsterChase:[function(e,t,r){"use strict";cc._RF.push(t,"596fezGGl9LQp/d+LQY2E/a","MonsterChase");var _n18,o=this&&this.__extends||(_n18=function n(e,t){return(_n18=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n18(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("../../levelScene/tower/barrack/soldier"),a=e("../base/AIState"),s=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.exec=function(e){switch(this.host.state){case a.AIState.BACK:this.host.stopBack();break;case a.AIState.ATTACK:this.host.stopAttack();}var t=this.host.getWPos(),r=e.getWPos().sub(t),n=r.len(),o=Math.max(0,n-5)/n,i=t.add(r.mul(o));this.host.track(i);},t.prototype.next=function(){var e=this.getEnemyOfMinDis(this.host,i.default.soldiersOfAlive);if(null===e)return[a.AIState.BACK,null];var t=e[0],r=e[1];return r<=this.host.rangeOfAttack?[a.AIState.ATTACK,t]:r<=this.host.rangeOfInvestigate?[a.AIState.CHASE,t]:[a.AIState.BACK,t];},t;}(e("../base/CreatureBaseBehavior").default);r.default=s,cc._RF.pop();},{"../../levelScene/tower/barrack/soldier":"soldier","../base/AIState":"AIState","../base/CreatureBaseBehavior":"CreatureBaseBehavior"}],MonsterIdle:[function(e,t,r){"use strict";cc._RF.push(t,"def520YOo1J/agqQ7Z+npf3","MonsterIdle");var _n19,o=this&&this.__extends||(_n19=function n(e,t){return(_n19=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n19(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("../../levelScene/tower/barrack/soldier"),a=e("../base/AIState"),s=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.exec=function(){switch(this.host.state){case a.AIState.ATTACK:this.host.stopAttack();break;case a.AIState.CHASE:this.host.stopTrack();break;case a.AIState.BACK:this.host.stopBack();}},t.prototype.next=function(){var e=this.getEnemyOfMinDis(this.host,i.default.soldiersOfAlive);if(null===e)return[a.AIState.BACK,null];var t=e[0],r=e[1];return r<=this.host.rangeOfAttack?[a.AIState.ATTACK,t]:r<=this.host.rangeOfInvestigate?[a.AIState.CHASE,t]:[a.AIState.BACK,t];},t;}(e("../base/CreatureBaseBehavior").default);r.default=s,cc._RF.pop();},{"../../levelScene/tower/barrack/soldier":"soldier","../base/AIState":"AIState","../base/CreatureBaseBehavior":"CreatureBaseBehavior"}],NetworkEvent:[function(e,t,r){"use strict";cc._RF.push(t,"5f14c2jJnhILJORg73KXArh","NetworkEvent"),Object.defineProperty(r,"__esModule",{value:!0}),r.NetworkEvent=void 0;var n=e("../common/module/gameDataManager"),o=e("../common/Utils/Ad"),i=e("../Logic/Manager/ChatMgr"),a=e("../Logic/Manager/PlayerCheckPointMgr"),s=e("../Logic/Manager/PlayerMgr"),l=e("../UIFrame/EventCenter"),c=e("../UIFrame/EventType"),u=e("../UIScript/screen/UISelectLevel"),p=e("../UIScript/tips/UITip"),d=e("./proto/protoMsg.js"),f=e("./RequestHandler"),h=e("./ServerConnect"),y=function(){function e(){}return e.init=function(){i.default.getInstance(),l.EventCenter.on(c.NetEventType.OPEN,function(){console.log("server connected");var e=n.default.getCurrentUser().getUsername();console.log("server connected accountName:"+e);var t=new d.account.AccountLoginMsg();t.accountName=e+"",t.passWord="123456",t.nickname=t.accountName.substring(t.accountName.length-8),t.channel=2,t.clientModel="king",f.RequestHandler.sendRequest(c.ProtocolId.MAIN_ACCOUNT,c.ProtocolId.ACCOUNT_Login,d.account.AccountLoginMsg.encode(t).finish());}),l.EventCenter.on(c.NetEventType.CLOSE,function(){console.error("\u94FE\u63A5\u5173\u95ED\uFF01");}),l.EventCenter.on(c.NetEventType.ERROR,function(){console.error("\u94FE\u63A5\u9519\u8BEF\uFF01");}),l.EventCenter.on(c.NetEventType.MESSAGE,null),l.EventCenter.on(e.getEventKey(c.ProtocolId.MAIN_ERROR,c.ProtocolId.ERROR_ProtocolError),function(e){var t=d.error.ErrorMsg.decode(e),r=t.errorType,n=t.errorSubType,o=t.code;console.log("errorType\uFF1A"+r+",errorSubType:"+n+",code:"+o+",msg:"+t.msg),r==c.ProtocolId.MAIN_ACCOUNT&&n==c.ProtocolId.ACCOUNT_Login&&(h.ServerConnect.isAutoCon=!1),r==c.ProtocolId.MAIN_POINT&&n==c.ProtocolId.POINT_UsePhysical||p.default.open(t.msg);}),l.EventCenter.on(e.getEventKey(c.ProtocolId.MAIN_ACCOUNT,c.ProtocolId.ACCOUNT_RoleLoginOk),function(e){var t=d.account.RoleLoginOkMsg.decode(e);console.log("\u89D2\u8272\u767B\u5F55\u6210\u529F=====",t),s.default.getInstance().init(t),u.default.open(!1),f.RequestHandler.startHeartbeat(),a.default.getInstance(),o.default.getInstance();}),l.EventCenter.on(e.getEventKey(c.ProtocolId.MAIN_POINT,c.ProtocolId.POINT_PointInfo),function(e){var t=d.playerCheckPoint.PointInfoResMsg.decode(e);console.log("\u5173\u5361\u6570\u636E\uFF1A",t);}),l.EventCenter.on(e.getEventKey(c.ProtocolId.MAIN_POINT,c.ProtocolId.POINT_OnHookRewards),function(e){var t=d.playerCheckPoint.OnHookRewardsResMsg.decode(e);console.log("\u6302\u673A\u9886\u53D6\u6570\u636E\uFF1A",t);});},e.getEventKey=function(e,t){return e+"_"+t;},e;}();r.NetworkEvent=y,cc._RF.pop();},{"../Logic/Manager/ChatMgr":"ChatMgr","../Logic/Manager/PlayerCheckPointMgr":"PlayerCheckPointMgr","../Logic/Manager/PlayerMgr":"PlayerMgr","../UIFrame/EventCenter":"EventCenter","../UIFrame/EventType":"EventType","../UIScript/screen/UISelectLevel":"UISelectLevel","../UIScript/tips/UITip":"UITip","../common/Utils/Ad":"Ad","../common/module/gameDataManager":"gameDataManager","./RequestHandler":"RequestHandler","./ServerConnect":"ServerConnect","./proto/protoMsg.js":"protoMsg"}],PlayerCheckPointMgr:[function(e,t,r){"use strict";cc._RF.push(t,"d173cFsVwxBq6MRRjEI8NVr","PlayerCheckPointMgr"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../../network/NetworkEvent"),o=e("../../network/proto/protoMsg.js"),i=e("../../network/RequestHandler"),a=e("../../UIConfig"),s=e("../../UIFrame/EventCenter"),l=e("../../UIFrame/EventType"),c=e("../../UIFrame/UIManager"),u=function(){function e(){this.residueTime=0,this.residueNum=0,this.init();}return e.getInstance=function(){return null==this.instance&&(this.instance=new e()),this.instance;},e.prototype.init=function(){var e=this;s.EventCenter.on(n.NetworkEvent.getEventKey(l.ProtocolId.MAIN_POINT,l.ProtocolId.POINT_GetPhysicalInfo),function(t){var r=o.playerCheckPoint.GetPhysicalInfoResMsg.decode(t);e.residueTime=r.residueTime,e.residueNum=r.residueNum;var n=c.default.getInstance().getForm(a.default.UISelectLevelTop.prefabUrl);n&&(n.refreshResidueTime(e.residueTime),n.refreshResidueNum(e.residueNum));}),this.sendGetPhysicalInfoReq();},e.prototype.sendGetPhysicalInfoReq=function(){i.RequestHandler.sendRequest(l.ProtocolId.MAIN_POINT,l.ProtocolId.POINT_GetPhysicalInfo,[]);},e.prototype.sendUsePhysicalReq=function(){this.residueNum--,i.RequestHandler.sendRequest(l.ProtocolId.MAIN_POINT,l.ProtocolId.POINT_UsePhysical,[]);},e;}();r.default=u,cc._RF.pop();},{"../../UIConfig":"UIConfig","../../UIFrame/EventCenter":"EventCenter","../../UIFrame/EventType":"EventType","../../UIFrame/UIManager":"UIManager","../../network/NetworkEvent":"NetworkEvent","../../network/RequestHandler":"RequestHandler","../../network/proto/protoMsg.js":"protoMsg"}],PlayerMgr:[function(e,t,r){"use strict";cc._RF.push(t,"b677dm+pLxPgpV/A+zZS0Ol","PlayerMgr"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../../network/ServerConfig"),o=function(){function e(){}return e.getInstance=function(){return null==this.instance&&(this.instance=new e()),this.instance;},e.prototype.init=function(e){this.player=e;},e.prototype.getPlayer=function(){return this.player;},e.prototype.isShowAd=function(){return n.NetConfig.version<=this.player.onlineVersion;},e;}();r.default=o,cc._RF.pop();},{"../../network/ServerConfig":"ServerConfig"}],Pool:[function(e,t,r){"use strict";cc._RF.push(t,"b339fMEsbZKwpKm3CcwG4qn","Pool"),Object.defineProperty(r,"__esModule",{value:!0}),r.Pool=void 0;var n=function(){function e(e,t){this.size=10,this._fn=e,this.size=t,this._frees=new Array(t);for(var r=0;r<t;r++)this._frees[r]=e();}return e.prototype.getfreeCount=function(){return this._frees.length;},e.prototype.alloc=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];0==this.getfreeCount()&&this._expand(Math.ceil(.5*this.size));var r=this._frees.pop();return r.use&&r.use.apply(r,e),r;},e.prototype.free=function(e){e.free&&e.free(),this._frees.push(e);},e.prototype.clear=function(e){this._frees.forEach(function(t){e&&e(t);}),this._frees.splice(0);},e.prototype._expand=function(e){for(var t=0;t<e;t++)this._frees.push(this._fn());},e;}();r.Pool=n,cc._RF.pop();},{}],PriorityQueue:[function(e,t,r){"use strict";cc._RF.push(t,"deeafYiLyZJhI3/r1yuQbMk","PriorityQueue"),Object.defineProperty(r,"__esModule",{value:!0}),r.PriorityElement=void 0;var n=function n(e,t){this.data=e,this.priority=t;};r.PriorityElement=n;var o=function(){function e(){this.queue=new Array(32),this._size=0;}return Object.defineProperty(e.prototype,"size",{get:function get(){return this._size;},enumerable:!1,configurable:!0}),e.prototype.hasElement=function(e){for(var t=0,r=this.queue;t<r.length;t++)if(r[t].data===e)return!0;return!1;},e.prototype.enqueue=function(e,t){void 0===t&&(t=0),this._size>this.queue.length&&this._expand(),this.queue[this._size++]=new n(e,t),this.upAdjust();},e.prototype.dequeue=function(){if(this._size<=0)return null;var e=this.queue[0];return this.queue[0]=this.queue[--this._size],this.downAdjust(),e.data;},e.prototype.clear=function(){this.queue=[],this._size=0;},e.prototype.upAdjust=function(){for(var e=this._size-1,t=Math.floor(e/2),r=this.queue[e];e>0&&r.priority>this.queue[t].priority;)this.queue[e]=this.queue[t],e=t,t=Math.floor(t/2);this.queue[e]=r;},e.prototype.downAdjust=function(){for(var e=0,t=this.queue[e],r=1;r<this._size&&(r+1<this._size&&this.queue[r+1].priority>this.queue[r].priority&&r++,!(t.priority>=this.queue[r].priority));)this.queue[e]=this.queue[r],e=r,r=2*r+1;this.queue[e]=t;},e.prototype._expand=function(){var e=Math.round(1.2*this.queue.length)+1,t=this.queue;this.queue=new Array(e);for(var r=0;r<t.length;r++)this.queue[r]=t[r];},e.prototype.toString=function(){for(var e="",t=0;t<this._size;t++){var r=this.queue[t].data;r.toString?e+=r.toString():e+="object"==_typeof2(r)?JSON.stringify(r):r;}return e;},e;}();r.default=o,cc._RF.pop();},{}],PriorityStack:[function(e,t,r){"use strict";cc._RF.push(t,"0e475RQwwNHFrg8WvoTU/hw","PriorityStack"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("./PriorityQueue"),o=function(){function e(){this.stack=new Array(),this._size=0;}return Object.defineProperty(e.prototype,"size",{get:function get(){return this._size;},enumerable:!1,configurable:!0}),e.prototype.clear=function(){return this.stack.length=0,this._size=0,!0;},e.prototype.getTopEPriority=function(){return this.stack.length<=0?-1:this.stack[this.stack.length-1].priority;},e.prototype.getTopElement=function(){return this.stack.length<=0?null:this.stack[this.stack.length-1].data;},e.prototype.getElements=function(){for(var e=[],t=0,r=this.stack;t<r.length;t++){var n=r[t];e.push(n.data);}return e;},e.prototype.push=function(e,t){void 0===t&&(t=0),this.stack.push(new n.PriorityElement(e,t)),this._size++,this._adjust();},e.prototype.pop=function(){return this.stack.length<=0?null:(this._size--,this.stack.pop().data);},e.prototype._adjust=function(){for(var e=this.stack.length-1;e>0;e--)this.stack[e]<this.stack[e-1]&&this._swap(e,e-1);},e.prototype._swap=function(e,t){var r=this.stack[e];this.stack[e]=this.stack[t],this.stack[t]=r;},e.prototype.hasElement=function(e){for(var t=0,r=this.stack;t<r.length;t++)if(r[t].data===e)return!0;return!1;},e.prototype.remove=function(e){for(var t=this.stack.length-1;t>=0;t--)if(this.stack[t].data===e)return this.stack.splice(t,1),this._size--,!0;return!1;},e;}();r.default=o,cc._RF.pop();},{"./PriorityQueue":"PriorityQueue"}],RequestHandler:[function(e,t,r){"use strict";cc._RF.push(t,"4b83fLTR61A/5pPoS0a+MA+","RequestHandler"),Object.defineProperty(r,"__esModule",{value:!0}),r.RequestHandler=void 0;var n=e("../common/module/utils"),o=e("../UIFrame/EventType"),i=e("./ServerConnect"),a=function(){function e(){}return e.sendRequest=function(e,t,r){n.default.log("\u8BF7\u6C42\uFF1A"+e+"_"+t);var o=this.encodeData(e,t,r);i.ServerConnect.send(o);},e.encodeData=function(e,t,r){var n=new ArrayBuffer(r.length+18+5),o=new DataView(n);o.setInt32(0,-1,!0),o.setInt32(4,0,!0),o.setInt32(8,r.length+18+5,!0),o.setInt8(12,1),o.setInt8(13,1),o.setInt16(14,e,!0),o.setInt16(16,t,!0),o.setInt8(18,129),o.setInt32(19,r.length,!0);for(var i=0;i<r.length;i++)o.setUint8(i+18+5,r[i]);return n;},e.startHeartbeat=function(){e._intervalHeartbeat||(clearInterval(e._intervalHeartbeat),e._intervalHeartbeat=setInterval(function(){e.sendRequest(o.ProtocolId.MAIN_ACCOUNT,o.ProtocolId.ACCOUNT_Heartbeat,[]);}.bind(this),3e4));},e;}();r.RequestHandler=a,cc._RF.pop();},{"../UIFrame/EventType":"EventType","../common/module/utils":"utils","./ServerConnect":"ServerConnect"}],ResMgr:[function(e,t,r){"use strict";cc._RF.push(t,"78c13UhxNNI25k/fLDf+OM8","ResMgr");var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},o=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var i=e("./CocosHelper"),a=function(){function e(){this._prefabs=cc.js.createMap();}return Object.defineProperty(e,"inst",{get:function get(){return null===this.instance&&(this.instance=new e()),this.instance;},enumerable:!1,configurable:!0}),e.prototype.loadFormPrefab=function(e){return n(this,void 0,void 0,function(){var t;return o(this,function(r){switch(r.label){case 0:return this._prefabs[e]?[2,this._prefabs[e]]:[4,this._loadResWithReference(e,cc.Prefab)];case 1:return t=r.sent(),this._prefabs[e]=t,[2,t];}});});},e.prototype.destoryFormPrefab=function(e){this._prefabs[e]&&(i.default.releaseAsset(this._prefabs[e]),this._prefabs[e]=null,delete this._prefabs[e]);},e.prototype.loadDynamicRes=function(e,t){return n(this,void 0,void 0,function(){return o(this,function(r){switch(r.label){case 0:return[4,this._loadResWithReference(e,t)];case 1:return[2,r.sent()];}});});},e.prototype._loadResWithReference=function(e,t){return n(this,void 0,void 0,function(){var r;return o(this,function(n){switch(n.label){case 0:return[4,i.default.loadResSync(e,t)];case 1:return(r=n.sent())?[2,r]:[2,null];}});});},e.prototype.computeTextureCache=function(){var e=cc.assetManager.assets,t=0,r=0;return e.forEach(function(e){if("cc.Texture2D"==(e&&e.__classname__?e.__classname__:"")){var n=e,o=n.width*n.height*((".jpg"===n._native?3:4)/1024/1024);t+=o,r++;}}),"\u7F13\u5B58 [\u7EB9\u7406\u603B\u6570:"+r+"][\u7EB9\u7406\u7F13\u5B58:"+t.toFixed(2)+"M]";},e.instance=null,e;}();r.default=a,cc._RF.pop();},{"./CocosHelper":"CocosHelper"}],RoundMonster:[function(e,t,r){"use strict";cc._RF.push(t,"2a88cNiz1BACrc9C66WFAuC","RoundMonster");var _n20,o=this&&this.__extends||(_n20=function n(e,t){return(_n20=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n20(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t;}(e("../ClientDataBase").default);r.default=i,cc._RF.pop();},{"../ClientDataBase":"ClientDataBase"}],Round:[function(e,t,r){"use strict";cc._RF.push(t,"b64517iCMVMmLVvvI8bHDli","Round");var _n21,o=this&&this.__extends||(_n21=function n(e,t){return(_n21=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n21(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t;}(e("../ClientDataBase").default);r.default=i,cc._RF.pop();},{"../ClientDataBase":"ClientDataBase"}],SceneMgr:[function(e,t,r){"use strict";cc._RF.push(t,"53f864M2zxFgK4f3LVmx7mw","SceneMgr");var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},o=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var i=e("./config/SysDefine"),a=e("./TipsMgr"),s=e("./UIManager"),l=function(){function e(){this._scenes=[],this._currScene="";}return e.prototype.getCurrScene=function(){return s.default.getInstance().getForm(this._currScene);},e.prototype.open=function(e,t,r){return n(this,void 0,void 0,function(){var n,i,a;return o(this,function(o){switch(o.label){case 0:return this._currScene==e?(cc.warn("SceneMgr","\u5F53\u524D\u573A\u666F\u548C\u9700\u8981open\u7684\u573A\u666F\u662F\u540C\u4E00\u4E2A"),[2,null]):[4,this.openLoading(null==r?void 0:r.loadingForm,t,r)];case 1:return o.sent(),this._scenes.length>0?(n=this._scenes[this._scenes.length-1],[4,s.default.getInstance().closeForm(n)]):[3,3];case 2:o.sent(),o.label=3;case 3:return-1==(i=this._scenes.indexOf(e))?this._scenes.push(e):this._scenes.length=i+1,this._currScene=e,[4,s.default.getInstance().openForm(e,t,r)];case 4:return a=o.sent(),[4,this.closeLoading(null==r?void 0:r.loadingForm)];case 5:return o.sent(),[2,a];}});});},e.prototype.back=function(e,t){return n(this,void 0,void 0,function(){var r;return o(this,function(n){switch(n.label){case 0:return this._scenes.length<=1?(cc.warn("SceneMgr","\u5DF2\u7ECF\u662F\u6700\u540E\u4E00\u4E2A\u573A\u666F\u4E86, \u65E0\u5904\u53EF\u9000"),[2]):[4,this.openLoading(null==t?void 0:t.loadingForm,e,t)];case 1:return n.sent(),r=this._scenes.pop(),[4,s.default.getInstance().closeForm(r)];case 2:return n.sent(),this._currScene=this._scenes[this._scenes.length-1],[4,s.default.getInstance().openForm(this._currScene,e,t)];case 3:return n.sent(),[4,this.closeLoading(null==t?void 0:t.loadingForm)];case 4:return n.sent(),[2];}});});},e.prototype.close=function(e){return n(this,void 0,void 0,function(){return o(this,function(){return s.default.getInstance().getForm(e)?[2,s.default.getInstance().closeForm(e)]:[2];});});},e.prototype.openLoading=function(e,t,r){return n(this,void 0,void 0,function(){var n;return o(this,function(o){switch(o.label){case 0:return(n=e||i.SysDefine.defaultLoadingForm)?[4,a.default.open(n.prefabUrl,t,r)]:[2];case 1:return o.sent(),[2];}});});},e.prototype.closeLoading=function(e){return n(this,void 0,void 0,function(){var t;return o(this,function(r){switch(r.label){case 0:return(t=e||i.SysDefine.defaultLoadingForm)?[4,a.default.close(t.prefabUrl)]:[2];case 1:return r.sent(),[2];}});});},e;}();r.default=new l(),cc._RF.pop();},{"./TipsMgr":"TipsMgr","./UIManager":"UIManager","./config/SysDefine":"SysDefine"}],Scene:[function(e,t,r){"use strict";cc._RF.push(t,"b13f3yncLhOvJSRs1QLB0sR","Scene"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../common/module/soundsManager"),o=e("../Logic/Game"),i=e("../UIFrame/AdapterMgr"),a=e("../UIFrame/EventCenter"),s=e("../UIFrame/EventType"),l=e("../UIScript/fixed/UISoundSet"),c=e("../UIScript/windows/UIHomeStartAnim"),u=cc._decorator.ccclass,p=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.ndBlock=null,t;}var r;return __extends(t,e),r=t,t.prototype.onLoad=function(){this.initBlockNode();},t.prototype.initBlockNode=function(){this.ndBlock=new cc.Node("block"),this.ndBlock.addComponent(cc.BlockInputEvents),this.node.addChild(this.ndBlock,cc.macro.MAX_ZINDEX);},t.prototype.start=function(){return __awaiter(this,void 0,void 0,function(){return __generator(this,function(e){switch(e.label){case 0:return r.inst=this,i.default.inst.adapteByType(i.AdapterType.StretchHeight|i.AdapterType.StretchWidth,this.node),[4,this.onGameInit()];case 1:return e.sent(),this.registerEvent(),[2];}});});},t.prototype.onGameInit=function(){return __awaiter(this,void 0,void 0,function(){return __generator(this,function(e){switch(e.label){case 0:return c.default.open(),[4,o.default.init(this.node)];case 1:return e.sent(),l.default.open(),n.default.ins.curBGM="home_scene_bg",n.default.ins.playBGM(n.default.ins.curBGM),[2];}});});},t.prototype.registerEvent=function(){cc.sys.platform===cc.sys.WECHAT_GAME||(cc.game.on(cc.game.EVENT_SHOW,this.onGameShow,this),cc.game.on(cc.game.EVENT_HIDE,this.onGameHide,this));},t.prototype.onGameShow=function(e){a.EventCenter.dis(s.EventType.GameShow,e),cc.director.resume();},t.prototype.onGameHide=function(){a.EventCenter.dis(s.EventType.GameHide),cc.director.pause();},t.prototype.update=function(e){o.default.update(e);},t.prototype.lateUpdate=function(){},t.prototype.setInputBlock=function(e){this.ndBlock.active=e;},t.inst=null,r=__decorate([u],t);}(cc.Component);r.default=p,cc._RF.pop();},{"../Logic/Game":"Game","../UIFrame/AdapterMgr":"AdapterMgr","../UIFrame/EventCenter":"EventCenter","../UIFrame/EventType":"EventType","../UIScript/fixed/UISoundSet":"UISoundSet","../UIScript/windows/UIHomeStartAnim":"UIHomeStartAnim","../common/module/soundsManager":"soundsManager"}],ServerConfig:[function(e,t,r){"use strict";cc._RF.push(t,"3824fHTXlpJ6Zk5cSAoPDL9","ServerConfig"),Object.defineProperty(r,"__esModule",{value:!0}),r.NetConfig=void 0;var n=function(){function e(){}return e.version=4,e.httpUrl="https://ipd2.hwei2wei.top/getServerDis",e.filterKeywordsUrl="https://ipd2.hwei2wei.top/filterKeywords",e.getWeiXinTokenUrl="https://ipd2.hwei2wei.top/getWeiXinToken",e.msgSecCheck="https://ipd2.hwei2wei.top/msgSecCheck",e;}();r.NetConfig=n,cc._RF.pop();},{}],ServerConnect:[function(e,t,r){"use strict";cc._RF.push(t,"4a6f2TLJhtG4bLX7YBv+a3L","ServerConnect"),Object.defineProperty(r,"__esModule",{value:!0}),r.ServerConnect=void 0;var n=e("../UIFrame/EventCenter"),o=e("../UIFrame/EventType"),i=e("./NetworkEvent"),a=e("./ServerConfig"),s=function(){function e(){}return e.getWsUrl=function(){return this.wsUrl;},e.getDisConnect=function(){try{if(this.isAutoCon=!0,e.wsUrl)return;var t=new XMLHttpRequest(),r=a.NetConfig.httpUrl;t.onreadystatechange=function(){if(t.readyState==XMLHttpRequest.DONE&&200==t.status){var r=t.responseText;console.log("getDisConnect:"+r);var n=JSON.parse(r);if(0!==n.code)return;e.wsUrl="wss://"+n.address;}},t.open("GET",r,!1),t.send(),setTimeout(function(){e.wsUrl||(console.log("1\u518D\u6B21\u83B7\u53D6:",r),e.getDisConnect());},3e3);}catch(n){console.error("error2:",n),console.log("2\u518D\u6B21\u83B7\u53D6:",r),setTimeout(function(){e.getDisConnect();},2e3);}},e.connect=function(t){var r=this;return void 0===t&&(t=""),!!t&&(console.log("1 opening server connection...",t),this._sock=new WebSocket(t,[]),this._sock.binaryType="arraybuffer",this._sock.onopen=function(){n.EventCenter.dis(o.NetEventType.OPEN),e.wsUrl=t;}.bind(this),this._sock.onclose=function(t){n.EventCenter.dis(o.NetEventType.CLOSE),setTimeout(function(){e.isAutoCon&&(console.log("\u91CD\u8FDE",e.wsUrl,t),r.connect(e.wsUrl));},1e3);}.bind(this),this._sock.onerror=function(e){console.log("_sock_onError...",e),n.EventCenter.dis(o.NetEventType.ERROR,e);}.bind(this),this._sock.onmessage=function(e){r.decodeData(e);}.bind(this),!0);},e.close=function(){try{this._sock.close();}catch(e){console.log("websocket close error :",e);}},e.decodeData=function(e){for(var t=new DataView(e.data),r=(t.getInt32(0,!0),t.getInt32(4,!0),t.getInt32(8,!0),t.getInt8(12),t.getInt8(13),t.getInt16(14,!0)),o=t.getInt16(16,!0),a=(t.getInt8(18),t.getInt32(19,!0)),s=[],l=0;l<a;l++)s[l]=t.getUint8(23+l);var c=i.NetworkEvent.getEventKey(r,o);console.log("\u6536\u5230\u6570\u636E receiveResponse:",c,"\u957F\u5EA6\uFF1A"+a,"\u603B\u957F\u5EA6\uFF1A",t.byteLength),n.EventCenter.dis(c,s);},e.isConnected=function(){return null!=this._sock&&1==this._sock.readyState;},e.send=function(e){this._sock.send(e);},e.isAutoCon=!0,e;}();r.ServerConnect=s,cc._RF.pop();},{"../UIFrame/EventCenter":"EventCenter","../UIFrame/EventType":"EventType","./NetworkEvent":"NetworkEvent","./ServerConfig":"ServerConfig"}],SoldierAi:[function(e,t,r){"use strict";cc._RF.push(t,"410aatq1FxFDqIwbPlMmb+F","SoldierAi");var _n22,o=this&&this.__extends||(_n22=function n(e,t){return(_n22=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n22(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("./base/AIState"),a=e("./base/CreatureBaseAI"),s=e("./soldierBehavior/SoldierAttack"),l=e("./soldierBehavior/SoldierBack"),c=e("./soldierBehavior/SoldierChase"),u=e("./soldierBehavior/SoldierIdle"),p=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.init=function(e){this.behaviors.set(i.AIState.IDLE,new u.default(e)),this.behaviors.set(i.AIState.CHASE,new c.default(e)),this.behaviors.set(i.AIState.ATTACK,new s.default(e)),this.behaviors.set(i.AIState.BACK,new l.default(e));},t.prototype.exec=function(){var e=this.host.state,t=this.behaviors.get(e).next();this.behaviors.get(t[0]).exec(t[1]),this.host.state=t[0];},t;}(a.default);r.default=p,cc._RF.pop();},{"./base/AIState":"AIState","./base/CreatureBaseAI":"CreatureBaseAI","./soldierBehavior/SoldierAttack":"SoldierAttack","./soldierBehavior/SoldierBack":"SoldierBack","./soldierBehavior/SoldierChase":"SoldierChase","./soldierBehavior/SoldierIdle":"SoldierIdle"}],SoldierAttack:[function(e,t,r){"use strict";cc._RF.push(t,"287c78llftJSa/BYAwkkt+0","SoldierAttack");var _n23,o=this&&this.__extends||(_n23=function n(e,t){return(_n23=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n23(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("../../levelScene/monster/monsterFactory"),a=e("../base/AIState"),s=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.exec=function(e){switch(this.host.state){case a.AIState.BACK:this.host.stopBack();break;case a.AIState.CHASE:this.host.stopTrack();}this.host.attack(e);},t.prototype.next=function(){var e=this.getEnemyOfMinDis(this.host,i.default.monstersOfAlive);if(null===e)return[a.AIState.BACK,null];var t=e[0],r=e[1];return r<=this.host.rangeOfAttack?[a.AIState.ATTACK,t]:r<=this.host.rangeOfInvestigate?[a.AIState.CHASE,t]:[a.AIState.BACK,t];},t;}(e("../base/CreatureBaseBehavior").default);r.default=s,cc._RF.pop();},{"../../levelScene/monster/monsterFactory":"monsterFactory","../base/AIState":"AIState","../base/CreatureBaseBehavior":"CreatureBaseBehavior"}],SoldierBack:[function(e,t,r){"use strict";cc._RF.push(t,"85250bpWNJEubqLtcff4DIl","SoldierBack");var _n24,o=this&&this.__extends||(_n24=function n(e,t){return(_n24=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n24(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("../../levelScene/monster/monsterFactory"),a=e("../base/AIState"),s=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.exec=function(){switch(this.host.state){case a.AIState.ATTACK:this.host.stopAttack();break;case a.AIState.CHASE:this.host.stopTrack();}this.host.back();},t.prototype.next=function(){var e=this.getEnemyOfMinDis(this.host,i.default.monstersOfAlive);if(null===e)return[a.AIState.BACK,null];var t=e[0],r=e[1];return r<=this.host.rangeOfAttack?[a.AIState.ATTACK,t]:r<=this.host.rangeOfInvestigate?[a.AIState.CHASE,t]:[a.AIState.BACK,t];},t;}(e("../base/CreatureBaseBehavior").default);r.default=s,cc._RF.pop();},{"../../levelScene/monster/monsterFactory":"monsterFactory","../base/AIState":"AIState","../base/CreatureBaseBehavior":"CreatureBaseBehavior"}],SoldierChase:[function(e,t,r){"use strict";cc._RF.push(t,"985763iI21NZ6UWYTqrHFgy","SoldierChase");var _n25,o=this&&this.__extends||(_n25=function n(e,t){return(_n25=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n25(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("../../levelScene/monster/monsterFactory"),a=e("../base/AIState"),s=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.exec=function(e){switch(this.host.state){case a.AIState.BACK:this.host.stopBack();break;case a.AIState.ATTACK:this.host.stopAttack();}var t=this.host.getWPos(),r=e.getWPos().sub(t),n=r.len(),o=Math.max(0,n-10)/n,i=t.add(r.mul(o));this.host.track(i);},t.prototype.next=function(){var e=this.getEnemyOfMinDis(this.host,i.default.monstersOfAlive);if(null===e)return[a.AIState.BACK,null];var t=e[0],r=e[1];return r<=this.host.rangeOfAttack?[a.AIState.ATTACK,t]:r<=this.host.rangeOfInvestigate?[a.AIState.CHASE,t]:[a.AIState.BACK,t];},t;}(e("../base/CreatureBaseBehavior").default);r.default=s,cc._RF.pop();},{"../../levelScene/monster/monsterFactory":"monsterFactory","../base/AIState":"AIState","../base/CreatureBaseBehavior":"CreatureBaseBehavior"}],SoldierIdle:[function(e,t,r){"use strict";cc._RF.push(t,"b83e4a4+8dLcJPlcpvC+7vF","SoldierIdle");var _n26,o=this&&this.__extends||(_n26=function n(e,t){return(_n26=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n26(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());});Object.defineProperty(r,"__esModule",{value:!0});var i=e("../../levelScene/monster/monsterFactory"),a=e("../base/AIState"),s=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.exec=function(){switch(this.host.state){case a.AIState.ATTACK:this.host.stopAttack();break;case a.AIState.CHASE:this.host.stopTrack();break;case a.AIState.BACK:this.host.stopBack();}},t.prototype.next=function(){var e=this.getEnemyOfMinDis(this.host,i.default.monstersOfAlive);if(null===e)return[a.AIState.BACK,null];var t=e[0],r=e[1];return r<=this.host.rangeOfAttack?[a.AIState.ATTACK,t]:r<=this.host.rangeOfInvestigate?[a.AIState.CHASE,t]:[a.AIState.BACK,t];},t;}(e("../base/CreatureBaseBehavior").default);r.default=s,cc._RF.pop();},{"../../levelScene/monster/monsterFactory":"monsterFactory","../base/AIState":"AIState","../base/CreatureBaseBehavior":"CreatureBaseBehavior"}],SoundMgr:[function(e,t,r){"use strict";cc._RF.push(t,"a9992EXi6NIIIiRaP2oXiwI","SoundMgr");var _n27,o=this&&this.__extends||(_n27=function n(e,t){return(_n27=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n27(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("./CocosHelper"),c=e("./config/SysDefine"),u=cc._decorator,p=u.ccclass,d=(u.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.audioCache=cc.js.createMap(),t.currEffectId=-1,t.currMusicId=-1,t.volume=new f(),t;}return o(t,e),Object.defineProperty(t,"inst",{get:function get(){return null==this._inst&&(this._inst=cc.find(c.SysDefine.SYS_UIROOT_NAME).addComponent(this)),this._inst;},enumerable:!1,configurable:!0}),t.prototype.onLoad=function(){var e=this.getVolumeToLocal();e?this.volume=e:(this.volume.musicVolume=1,this.volume.effectVolume=1),this.setVolumeToLocal(),cc.game.on(cc.game.EVENT_HIDE,function(){cc.audioEngine.pauseAll();},this),cc.game.on(cc.game.EVENT_SHOW,function(){cc.audioEngine.resumeAll();},this);},t.prototype.getVolume=function(){return this.volume;},t.prototype.start=function(){},t.prototype.setMusicVolume=function(e){this.volume.musicVolume=e,this.setVolumeToLocal();},t.prototype.setEffectVolume=function(e){this.volume.effectVolume=e,this.setVolumeToLocal();},t.prototype.playMusic=function(e,t){return void 0===t&&(t=!0),a(this,void 0,void 0,function(){var r;return s(this,function(n){switch(n.label){case 0:return e&&""!==e?this.audioCache[e]?(cc.audioEngine.playMusic(this.audioCache[e],t),[2]):[4,l.default.loadResSync(e,cc.AudioClip)]:[2];case 1:return r=n.sent(),this.audioCache[e]=r,this.currMusicId=cc.audioEngine.playMusic(r,t),[2];}});});},t.prototype.playEffect=function(e,t){return void 0===t&&(t=!1),a(this,void 0,void 0,function(){var r;return s(this,function(n){switch(n.label){case 0:return e&&""!==e?this.audioCache[e]?(cc.audioEngine.playEffect(this.audioCache[e],t),[2]):[4,l.default.loadResSync(e,cc.AudioClip)]:[2];case 1:return r=n.sent(),this.audioCache[e]=r,this.currEffectId=cc.audioEngine.playEffect(r,t),[2];}});});},t.prototype.getVolumeToLocal=function(){var e=cc.sys.localStorage.getItem("Volume_For_Creator");return e?JSON.parse(e):null;},t.prototype.setVolumeToLocal=function(){cc.audioEngine.setMusicVolume(this.volume.musicVolume),cc.audioEngine.setEffectsVolume(this.volume.effectVolume),cc.sys.localStorage.setItem("Volume_For_Creator",JSON.stringify(this.volume));},t.prototype.setEffectActive=function(e,t){void 0===t&&(t=-1),e?cc.audioEngine.stop(t<0?this.currEffectId:t):cc.audioEngine.resume(t<0?this.currEffectId:t);},t._inst=null,i([p],t);}(cc.Component));r.default=d;var f=function f(){};cc._RF.pop();},{"./CocosHelper":"CocosHelper","./config/SysDefine":"SysDefine"}],Struct:[function(e,t,r){"use strict";cc._RF.push(t,"0f455Se915PQ4EU5WllacIR","Struct"),Object.defineProperty(r,"__esModule",{value:!0}),r.ECloseType=r.EPriority=r.ModalType=void 0;var n=e("./config/SysDefine"),o=function(){function e(e,t,r,o){void 0===e&&(e=n.ModalOpacity.OpacityHalf),void 0===t&&(t=!0),void 0===r&&(r=!0),void 0===o&&(o=.2),this.opacity=n.ModalOpacity.OpacityHalf,this.clickMaskClose=!0,this.isEasing=!0,this.easingTime=.2,this.dualBlur=!1,this.opacity=e,this.clickMaskClose=t,this.isEasing=r,this.easingTime=o;}return e.prototype.useBlur=function(){return this.dualBlur=!0,this;},e;}();r.ModalType=o,function(e){e[e.ZERO=0]="ZERO",e[e.ONE=1]="ONE",e[e.TWO=2]="TWO",e[e.THREE=3]="THREE",e[e.FOUR=4]="FOUR",e[e.FIVE=5]="FIVE",e[e.SIX=6]="SIX",e[e.SEVEN=7]="SEVEN",e[e.EIGHT=8]="EIGHT",e[e.NINE=9]="NINE";}(r.EPriority||(r.EPriority={})),function(e){e[e.CloseAndHide=0]="CloseAndHide",e[e.CloseAndDestory=1]="CloseAndDestory",e[e.LRU=2]="LRU";}(r.ECloseType||(r.ECloseType={})),cc._RF.pop();},{"./config/SysDefine":"SysDefine"}],SysConfig:[function(e,t,r){"use strict";cc._RF.push(t,"cd7abzcMiFFK6yPRHR5xSsZ","SysConfig"),Object.defineProperty(r,"__esModule",{value:!0}),r.SysConfig=void 0;var n=function(){function e(){}return e.useLRUCache=!1,e;}();r.SysConfig=n,cc._RF.pop();},{}],SysDefine:[function(e,t,r){"use strict";cc._RF.push(t,"4d610ne/u9H5ZgU83LDYpju","SysDefine"),Object.defineProperty(r,"__esModule",{value:!0}),r.SysDefine=r.UIState=r.ModalOpacity=r.FormType=void 0;var n=e("../../UIConfig");(function(e){e.Screen="UIScreen",e.Fixed="UIFixed",e.Window="UIWindow",e.Toast="Toast",e.Tips="UITips";})(r.FormType||(r.FormType={})),function(e){e[e.None=0]="None",e[e.OpacityZero=1]="OpacityZero",e[e.OpacityLow=2]="OpacityLow",e[e.OpacityHalf=3]="OpacityHalf",e[e.OpacityHigh=4]="OpacityHigh",e[e.OpacityFull=5]="OpacityFull";}(r.ModalOpacity||(r.ModalOpacity={})),function(e){e[e.None=0]="None",e[e.Loading=1]="Loading",e[e.Showing=2]="Showing",e[e.Hiding=3]="Hiding";}(r.UIState||(r.UIState={}));var o=function(){function e(){}return e.defaultLoadingForm=n.default.UILoading,e.SYS_PATH_CANVAS="Canvas",e.SYS_PATH_UIFORMS_CONFIG_INFO="UIFormsConfigInfo",e.SYS_PATH_CONFIG_INFO="SysConfigInfo",e.SYS_UIROOT_NAME="Canvas/Scene/UIROOT",e.SYS_UIMODAL_NAME="Canvas/Scene/UIROOT/UIModalManager",e.SYS_UIAdapter_NAME="Canvas/Scene/UIROOT/UIAdapterManager",e.SYS_SCENE_NODE="Scene",e.SYS_UIROOT_NODE="UIROOT",e.SYS_SCREEN_NODE="Screen",e.SYS_FIXED_NODE="FixedUI",e.SYS_POPUP_NODE="PopUp",e.SYS_TOPTIPS_NODE="TopTips",e.SYS_MODAL_NODE="UIModalNode",e.SYS_STANDARD_Prefix="_",e.SYS_STANDARD_Separator="$",e.SYS_STANDARD_End="#",e.UI_PATH_ROOT="UIForms/",e.SeparatorMap={_Node:"cc.Node",_Label:"cc.Label",_Button:"cc.Button",_Sprite:"cc.Sprite",_RichText:"cc.RichText",_Mask:"cc.Mask",_MotionStreak:"cc.MotionStreak",_TiledMap:"cc.TiledMap",_TiledTile:"cc.TiledTile",_Spine:"sp.Skeleton",_Graphics:"cc.Graphics",_Animation:"cc.Animation",_WebView:"cc.WebView",_EditBox:"cc.EditBox",_ScrollView:"cc.ScrollView",_VideoPlayer:"cc.VideoPlayer",_ProgressBar:"cc.ProgressBar",_PageView:"cc.PageView",_Slider:"cc.Slider",_Toggle:"cc.Toggle",_ButtonPlus:"ButtonPlus"},e;}();r.SysDefine=o,cc._RF.pop();},{"../../UIConfig":"UIConfig"}],ThroughInputEvents:[function(e,t,r){"use strict";cc._RF.push(t,"c8361vKzmFK2oyQBc0IIfIe","ThroughInputEvents");var _n28,o=this&&this.__extends||(_n28=function n(e,t){return(_n28=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n28(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0}),r.ThroughInputEvents=void 0;var a=cc._decorator,s=a.ccclass,l=(a.property,function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.onLoad=function(){this.node._touchListener.setSwallowTouches(!1);},i([s],t);}(cc.Component));r.ThroughInputEvents=l,cc._RF.pop();},{}],TipsMgr:[function(e,t,r){"use strict";cc._RF.push(t,"269b7IBv7JBEYhbfMKejho6","TipsMgr");var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},o=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var i=e("./UIManager"),a=function(){function e(){}return e.prototype.open=function(e,t,r){return n(this,void 0,void 0,function(){return o(this,function(n){switch(n.label){case 0:return[4,i.default.getInstance().openForm(e,t,r)];case 1:return[2,n.sent()];}});});},e.prototype.close=function(e){return n(this,void 0,void 0,function(){return o(this,function(t){switch(t.label){case 0:return[4,i.default.getInstance().closeForm(e)];case 1:return[2,t.sent()];}});});},e;}();r.default=new a(),cc._RF.pop();},{"./UIManager":"UIManager"}],ToastMgr:[function(e,t,r){"use strict";cc._RF.push(t,"a3015lVsrFOj7vVyvBSxlR5","ToastMgr");var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},o=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var i=e("./UIManager"),a=function(){function e(){this._pools=cc.js.createMap();}return e.prototype.open=function(){return n(this,void 0,void 0,function(){return o(this,function(){return[2];});});},e.prototype.close=function(e){return n(this,void 0,void 0,function(){return o(this,function(t){switch(t.label){case 0:return[4,i.default.getInstance().closeForm(e)];case 1:return t.sent(),[2];}});});},e;}();r.default=new a(),cc._RF.pop();},{"./UIManager":"UIManager"}],Tower:[function(e,t,r){"use strict";cc._RF.push(t,"a814cQ8kctK4LCXQGVK6G/G","Tower"),Object.defineProperty(r,"__esModule",{value:!0});var n=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return __extends(t,e),t;}(e("../ClientDataBase").default);r.default=n,cc._RF.pop();},{"../ClientDataBase":"ClientDataBase"}],UIBase:[function(e,t,r){"use strict";cc._RF.push(t,"728cbR6c1dJW6ufdKBbOgFO","UIBase");var _n29,o=this&&this.__extends||(_n29=function n(e,t){return(_n29=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n29(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},a=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var s=e("./UIManager"),l=e("./AdapterMgr"),c=e("./ResMgr"),u=e("./FormMgr"),p=e("../common/module/utils"),d=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.fid="",t.formData=null,t.formType=null,t.closeType=null,t._inited=!1,t.view=null,t.model=null,t._blocker=null,t;}return o(t,e),t.open=function(e,t){var r=this.UIConfig;r?u.default.open(r,e,t):p.default.log("sorry UIConfig is null, please check UIConfig");},t.close=function(){u.default.close(this.UIConfig);},t.prototype._preInit=function(e){return i(this,void 0,void 0,function(){var t;return a(this,function(r){switch(r.label){case 0:return this._inited?[2]:(this._inited=!0,this.view=this.getComponent(this.node.name+"_Auto"),[4,this.load(e)]);case 1:return(t=r.sent())?(cc.error(t),this.closeSelf(),[2]):(this.onInit(e),[2]);}});});},t.prototype.load=function(){return i(this,void 0,Promise,function(){return a(this,function(){return[2,null];});});},t.prototype.onInit=function(){},t.prototype.onShow=function(){},t.prototype.onAfterShow=function(){},t.prototype.onHide=function(){},t.prototype.onAfterHide=function(){},t.prototype.closeSelf=function(){return i(this,void 0,Promise,function(){return a(this,function(e){switch(e.label){case 0:return[4,s.default.getInstance().closeForm(this.fid)];case 1:return[2,e.sent()];}});});},t.prototype.showEffect=function(){return i(this,void 0,void 0,function(){return a(this,function(){return[2];});});},t.prototype.hideEffect=function(){return i(this,void 0,void 0,function(){return a(this,function(){return[2];});});},t.prototype.setBlockInput=function(e){if(!this._blocker){var t=new cc.Node("block_input_events");this._blocker=t.addComponent(cc.BlockInputEvents),this._blocker.node.setContentSize(l.default.inst.visibleSize),this.node.addChild(this._blocker.node,cc.macro.MAX_ZINDEX);}this._blocker.node.active=e;},t.prototype.loadRes=function(e,t){return i(this,void 0,void 0,function(){return a(this,function(r){switch(r.label){case 0:return[4,c.default.inst.loadDynamicRes(e,t,this.fid)];case 1:return[2,r.sent()];}});});},t;}(cc.Component);r.default=d,cc.UIBase=d,cc._RF.pop();},{"../common/module/utils":"utils","./AdapterMgr":"AdapterMgr","./FormMgr":"FormMgr","./ResMgr":"ResMgr","./UIManager":"UIManager"}],UIChat:[function(e,t,r){"use strict";cc._RF.push(t,"c241elQBHNOvZVXj15V1rBZ","UIChat");var _n30,o=this&&this.__extends||(_n30=function n(e,t){return(_n30=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n30(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("../../common/List/List"),c=e("../../Logic/Manager/ChatMgr"),u=e("../../Logic/Manager/PlayerMgr"),p=e("../../network/proto/protoMsg.js"),d=e("../../network/RequestHandler"),f=e("../../UIFrame/AdapterMgr"),h=e("../../UIFrame/config/SysDefine"),y=e("../../UIFrame/EventType"),g=e("../../UIFrame/Struct"),m=e("../../UIFrame/UIForm"),v=e("../tips/UITip"),b=cc._decorator,w=b.ccclass,O=b.property,_=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.modalType=new g.ModalType(h.ModalOpacity.OpacityHalf,!0),t.list=null,t.avatar1SF=null,t.avatar2SF=null,t.bubble1SF=null,t.bubble2SF=null,t.msgBox=null,t;}return o(t,e),t.prototype.start=function(){f.default.inst.adapteByType(f.AdapterType.Top,this.node),this.refresh();},t.prototype.load=function(){return a(this,void 0,void 0,function(){return s(this,function(){return[2,null];});});},t.prototype.onLoad=function(){},t.prototype.onShow=function(){},t.prototype.showEffect=function(){return a(this,void 0,void 0,function(){return s(this,function(){return this.refresh(),[2];});});},t.prototype.close=function(){this.closeSelf();},t.prototype.onListRender=function(e,t){var r,n=e.getChildByName("avatarNode"),o=n.getComponentInChildren(cc.Sprite),i=e.getChildByName("timeNode"),a=i.getComponentInChildren(cc.Label),s=e.getChildByName("chatBg").getComponent(cc.Sprite),l=s.node.getComponent(cc.Layout),c=s.node.getComponentInChildren(cc.RichText),p=e.getChildByName("nickneme").getComponent(cc.Label),d=this.data[t];switch(d.type=d.fromPlayerId!=u.default.getInstance().getPlayer().playerId?1:2,n.active=s.node.active=3!=d.type,i.active=3==d.type,d.type){case 1:n.x=-170,o.spriteFrame=this.avatar1SF,s.spriteFrame=this.bubble1SF,c.node.x=-108,c.string=d.content,l.updateLayout(),r=s.node.y+s.node.height+33,e.height=r<60?60:r,p.string=d.fromNickname;break;case 2:n.x=170,o.spriteFrame=this.avatar2SF,s.spriteFrame=this.bubble2SF,c.node.x=-122,c.string=d.content,l.updateLayout(),r=s.node.y+s.node.height+33,e.height=r<60?60:r,p.node.x=120,p.string=d.fromNickname;break;case 3:a.string=d.content,e.height=50;}},t.prototype.btnPlusEv=function(e,t){for(var r=+t||1,n=0;n<r;n++)this.data.push(this.data[Math.round(Math.random()*(this.data.length-1))]),this.list.numItems=this.data.length;this.list.scrollTo(this.data.length-1);},t.prototype.sendMsg=function(){var e=this.msgBox.string;if(console.log(e),e){var t=new p.SendMsg();t.channelId=2,t.content=e,d.RequestHandler.sendRequest(y.ProtocolId.MAIN_CHAT,y.ProtocolId.CHAT_SendMessage,p.SendMsg.encode(t).finish());}else v.default.open("\u8BF7\u8F93\u5165\u5185\u5BB9");},t.prototype.refresh=function(){this.data=c.default.getInstance().listMsg,this.list.numItems=this.data.length,this.list.scrollTo(this.data.length-1,0),cc.log("this.data.length"+this.data.length);},t.prototype.clearMsgBox=function(){this.msgBox.string="";},i([O(l.default)],t.prototype,"list",void 0),i([O(cc.SpriteFrame)],t.prototype,"avatar1SF",void 0),i([O(cc.SpriteFrame)],t.prototype,"avatar2SF",void 0),i([O(cc.SpriteFrame)],t.prototype,"bubble1SF",void 0),i([O(cc.SpriteFrame)],t.prototype,"bubble2SF",void 0),i([O({type:cc.EditBox,tooltip:"\u8F93\u5165\u6846"})],t.prototype,"msgBox",void 0),i([w],t);}(m.UIWindow);r.default=_,cc._RF.pop();},{"../../Logic/Manager/ChatMgr":"ChatMgr","../../Logic/Manager/PlayerMgr":"PlayerMgr","../../UIFrame/AdapterMgr":"AdapterMgr","../../UIFrame/EventType":"EventType","../../UIFrame/Struct":"Struct","../../UIFrame/UIForm":"UIForm","../../UIFrame/config/SysDefine":"SysDefine","../../common/List/List":"List","../../network/RequestHandler":"RequestHandler","../../network/proto/protoMsg.js":"protoMsg","../tips/UITip":"UITip"}],UIChe:[function(e,t,r){"use strict";cc._RF.push(t,"f6738xU+LRJKb3pzTcdn713","UIChe");var _n31,o=this&&this.__extends||(_n31=function n(e,t){return(_n31=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n31(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("../../common/module/gameDataManager"),c=e("../../UIFrame/config/SysDefine"),u=e("../../UIFrame/Struct"),p=e("../../UIFrame/UIForm"),d=e("../tips/UITip"),f=cc._decorator,h=f.ccclass,y=f.property,g=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.modalType=new u.ModalType(c.ModalOpacity.OpacityZero),t.label=null,t.canReward=!1,t;}return o(t,e),t.prototype.onInit=function(){var e=this;tt.onShow(function(t){console.log("\u6296\u97F3 \u542F\u52A8\u53C2\u6570\uFF1A",t.query),console.log("\u6296\u97F3 \u6765\u6E90\u4FE1\u606F\uFF1A",t.refererInfo),console.log("\u6296\u97F3 \u573A\u666F\u503C\uFF1A",t.scene),console.log("\u6296\u97F3 \u542F\u52A8\u573A\u666F\u5B57\u6BB5\uFF1A",t.launch_from,", ",t.location),"homepage"===t.launch_from&&"sidebar_card"===t.location?l.default.getCurrentUser().getReward()?(e.label.string="\u5DF2\u9886\u53D6",e.canReward=!1):(e.canReward=!0,e.label.string="\u9886\u53D6\u5956\u52B1"):(e.label.string="\u8FDB\u5165\u4FA7\u8FB9\u680F",e.canReward=!1);});},t.prototype.onLoad=function(){},t.prototype.start=function(){},t.prototype.onShow=function(){l.default.getCurrentUser().getReward()&&(this.label.string="\u5DF2\u9886\u53D6",this.canReward=!1);},t.prototype.showEffect=function(){return a(this,void 0,void 0,function(){return s(this,function(){return[2];});});},t.prototype.butonEvent=function(){if(this.canReward)d.default.open("\u5956\u52B1\u9886\u53D6\u6210\u529F"),(e=l.default.getCurrentUser()).setReward(!0),e.preseverData(),this.closeSelf();else{var e;if((e=l.default.getCurrentUser()).getReward())return void d.default.open("\u5DF2\u9886\u53D6");this.byteDanceNavigateToScene();}},t.prototype.byteDanceNavigateToScene=function(){tt.navigateToScene({scene:"sidebar",success:function success(){console.log("\u6296\u97F3 navigate to scene success");},fail:function fail(e){console.log("\u6296\u97F3 navigate to scene fail: ",e);}});},i([y({type:cc.Label})],t.prototype,"label",void 0),i([h],t);}(p.UIWindow);r.default=g,cc._RF.pop();},{"../../UIFrame/Struct":"Struct","../../UIFrame/UIForm":"UIForm","../../UIFrame/config/SysDefine":"SysDefine","../../common/module/gameDataManager":"gameDataManager","../tips/UITip":"UITip"}],UIConfig:[function(e,t,r){"use strict";cc._RF.push(t,"d9757QI1y5FgYsFAMcJ1tqz","UIConfig"),Object.defineProperty(r,"__esModule",{value:!0});var n=function(){function e(){}return e.UILoading={prefabUrl:"forms/tips/UILoading",type:"UITips"},e.UITip={prefabUrl:"forms/tips/UITip",type:"UITips"},e.UISoundSet={prefabUrl:"forms/fixed/UISoundSet",type:"UIFixed"},e.UISelectLevel={prefabUrl:"forms/screen/UISelectLevel",type:"UIScreen"},e.UISelectLevelBottom={prefabUrl:"forms/fixed/UISelectLevelBottom",type:"UIFixed"},e.UISelectLevelTop={prefabUrl:"forms/fixed/UISelectLevelTop",type:"UIFixed"},e.UIGameState={prefabUrl:"forms/fixed/UIGameState",type:"UIFixed"},e.UILevelScreenRightUp={prefabUrl:"forms/fixed/UILevelScreenRightUp",type:"UIFixed"},e.UIJoystick={prefabUrl:"forms/fixed/UIJoystick",type:"UIFixed"},e.UIProgress={prefabUrl:"forms/fixed/UIProgress",type:"UIFixed"},e.UISkills={prefabUrl:"Forms/Windows/UISkills",type:"UIWindow"},e.UIHomeStartAnim={prefabUrl:"forms/windows/UIHomeStartAnim",type:"UIWindow"},e.UIShowPause={prefabUrl:"forms/windows/UIShowPause",type:"UIWindow"},e.UIResultWin={prefabUrl:"forms/windows/UIResultWin",type:"UIWindow"},e.UIResultFail={prefabUrl:"forms/windows/UIResultFail",type:"UIWindow"},e.UICredits={prefabUrl:"forms/windows/UICredits",type:"UIWindow"},e.UIChe={prefabUrl:"forms/windows/UIChe",type:"UIWindow"},e.UIChat={prefabUrl:"forms/windows/UIChat",type:"UIWindow"},e.UILevel={prefabUrl:"forms/screen/UILevel",type:"UIScreen"},e.UIdKFight={prefabUrl:"forms/screen/UIdKFight",type:"UIScreen"},e;}();r.default=n,cc.game.on(cc.game.EVENT_GAME_INITED,function(){for(var e in n){var t=cc.js.getClassByName(e);t&&(t.UIConfig=n[e]);}}),cc._RF.pop();},{}],UICredits:[function(e,t,r){"use strict";cc._RF.push(t,"55dd0UOWdpNmZtuJ9YMCcpX","UICredits");var _n32,o=this&&this.__extends||(_n32=function n(e,t){return(_n32=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n32(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("../../UIFrame/config/SysDefine"),c=e("../../UIFrame/Struct"),u=e("../../UIFrame/UIForm"),p=cc._decorator,d=p.ccclass,f=(p.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.modalType=new c.ModalType(l.ModalOpacity.OpacityZero),t;}return o(t,e),t.prototype.onLoad=function(){},t.prototype.start=function(){},t.prototype.onShow=function(){},t.prototype.showEffect=function(){return a(this,void 0,void 0,function(){return s(this,function(){return[2];});});},t.prototype.close=function(){this.closeSelf();},i([d],t);}(u.UIWindow));r.default=f,cc._RF.pop();},{"../../UIFrame/Struct":"Struct","../../UIFrame/UIForm":"UIForm","../../UIFrame/config/SysDefine":"SysDefine"}],UIForm:[function(e,t,r){"use strict";cc._RF.push(t,"02183rUiW1MtqBuLZd/SkUX","UIForm");var _n33,o=this&&this.__extends||(_n33=function n(e,t){return(_n33=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n33(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},a=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0}),r.UITips=r.UIFixed=r.UIWindow=r.UIScreen=void 0;var s=e("./CocosHelper"),l=e("./config/SysDefine"),c=e("./FormMgr"),u=e("./Struct"),p=e("./UIBase"),d=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.formType=l.FormType.Screen,t.closeType=u.ECloseType.CloseAndDestory,t;}return o(t,e),t.prototype.closeSelf=function(){return i(this,void 0,Promise,function(){return a(this,function(e){switch(e.label){case 0:return[4,c.default.close({prefabUrl:this.fid,type:this.formType})];case 1:return[2,e.sent()];}});});},t;}(p.default);r.UIScreen=d;var f=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.formType=l.FormType.Window,t.modalType=new u.ModalType(l.ModalOpacity.OpacityFull),t.closeType=u.ECloseType.LRU,t;}return o(t,e),t.prototype.showEffect=function(){return i(this,void 0,void 0,function(){return a(this,function(e){switch(e.label){case 0:return this.node.scale=0,[4,s.default.runTweenSync(this.node,cc.tween().to(.3,{scale:1},cc.easeBackOut()))];case 1:return e.sent(),[2];}});});},t.prototype.closeSelf=function(){return i(this,void 0,Promise,function(){return a(this,function(e){switch(e.label){case 0:return[4,c.default.close({prefabUrl:this.fid,type:this.formType})];case 1:return[2,e.sent()];}});});},t;}(p.default);r.UIWindow=f;var h=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.formType=l.FormType.Fixed,t.closeType=u.ECloseType.LRU,t;}return o(t,e),t.prototype.closeSelf=function(){return i(this,void 0,Promise,function(){return a(this,function(e){switch(e.label){case 0:return[4,c.default.close({prefabUrl:this.fid,type:this.formType})];case 1:return[2,e.sent()];}});});},t;}(p.default);r.UIFixed=h;var y=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.formType=l.FormType.Tips,t.closeType=u.ECloseType.CloseAndHide,t;}return o(t,e),t.prototype.closeSelf=function(){return i(this,void 0,Promise,function(){return a(this,function(e){switch(e.label){case 0:return[4,c.default.close({prefabUrl:this.fid,type:this.formType})];case 1:return[2,e.sent()];}});});},t;}(p.default);r.UITips=y,cc.UIScreen=d,cc.UIWindow=f,cc.UIFixed=h,cc.UITips=y,cc._RF.pop();},{"./CocosHelper":"CocosHelper","./FormMgr":"FormMgr","./Struct":"Struct","./UIBase":"UIBase","./config/SysDefine":"SysDefine"}],UIGameState:[function(e,t,r){"use strict";cc._RF.push(t,"ed6b4gjWE1Dy4BZAn0919Cx","UIGameState");var _n34,o=this&&this.__extends||(_n34=function n(e,t){return(_n34=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n34(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../../common/module/utils"),s=e("../../UIFrame/AdapterMgr"),l=e("../../UIFrame/UIForm"),c=cc._decorator,u=c.ccclass,p=c.property,d=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.hp=null,t.gold=null,t.round=null,t;}return o(t,e),t.prototype.setHP=function(e){this.hp.string=e.toString();},t.prototype.setGold=function(e){this.gold.string=e.toString();},t.prototype.setRound=function(e,t){this.round.string=e+"/"+t;},t.prototype.onLoad=function(){a.default.log("UIGameState onLoad");},t.prototype.start=function(){a.default.log("UIGameState start"),s.default.inst.adapteByType(s.AdapterType.Left,this.node,150),s.default.inst.adapteByType(s.AdapterType.Top,this.node,40);},t.prototype.onDestroy=function(){console.log("UIGameState  onDestroy \u9500\u6BC1");},i([p({type:cc.Label})],t.prototype,"hp",void 0),i([p({type:cc.Label})],t.prototype,"gold",void 0),i([p({type:cc.Label})],t.prototype,"round",void 0),i([u],t);}(l.UIFixed);r.default=d,cc._RF.pop();},{"../../UIFrame/AdapterMgr":"AdapterMgr","../../UIFrame/UIForm":"UIForm","../../common/module/utils":"utils"}],UIHomeStartAnim_Auto:[function(e,t,r){"use strict";cc._RF.push(t,"d123dTZtZZHU57qotAXQCjI","UIHomeStartAnim_Auto");var _n35,o=this&&this.__extends||(_n35=function n(e,t){return(_n35=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n35(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=cc._decorator,s=a.ccclass,l=(a.property,function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),i([s],t);}(cc.Component));r.default=l,cc._RF.pop();},{}],UIHomeStartAnim:[function(e,t,r){"use strict";cc._RF.push(t,"2c5edEmDUREL7SVBChAfTAk","UIHomeStartAnim");var _n36,o=this&&this.__extends||(_n36=function n(e,t){return(_n36=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n36(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("../../common/module/soundsManager"),c=e("../../common/module/utils"),u=e("../../common/Utils/HttpUtils"),p=e("../../network/ServerConfig"),d=e("../../network/ServerConnect"),f=e("../../UIFrame/config/SysDefine"),h=e("../../UIFrame/Struct"),y=e("../../UIFrame/UIForm"),g=e("./UIChe"),m=e("./UICredits"),v=cc._decorator,b=v.ccclass,w=(v.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.animation=null,t.isStartGame=!1,t.modalType=new h.ModalType(f.ModalOpacity.None),t;}return o(t,e),t.prototype.load=function(){return a(this,void 0,void 0,function(){return s(this,function(){return c.default.log("\u5E73\u53F0platform\uFF1A"+cc.sys.platform),cc.sys.platform===cc.sys.WECHAT_GAME?(c.default.log("\u5FAE\u4FE1\u5E73\u53F0"),wx.requirePrivacyAuthorize&&wx.requirePrivacyAuthorize({success:function success(){},fail:function fail(){},complete:function complete(){}}),this.weiXinStartGame()):cc.sys.platform===cc.sys.BYTEDANCE_GAME&&(c.default.log("\u5B57\u8282\u5E73\u53F0"),this.byteDanceAddShortcut(),this.byteDanceOnShow(),this.byteDanceLogin()),[2,null];});});},t.prototype.onLoad=function(){this.animation=this.node.getComponent(cc.Animation);},t.prototype.start=function(){},t.prototype.showEffect=function(){return a(this,void 0,void 0,function(){return s(this,function(){return this.animation.play("homeSceneStart"),[2];});});},t.prototype.weiXinStartGame=function(){this.weiXinLogin();},t.prototype.startGame=function(){c.default.log("startGame1"),this.isStartGame||(this.isStartGame=!0,l.default.ins.playEffect("click"),this.intoGame(),cc.tween(this.node).delay(.5).call(function(){this.isStartGame=!1;}.bind(this)));},t.prototype.creditsOpen=function(){m.default.open();},t.prototype.intoByteDanceNavigateToScene=function(){cc.sys.platform===cc.sys.BYTEDANCE_GAME&&g.default.open();},t.prototype.intoGame=function(){this.animation.play("buttonUp"),d.ServerConnect.connect(d.ServerConnect.getWsUrl())||console.log("\u670D\u52A1\u5668\u5FD9\uFF0C\u7A0D\u540E\u518D\u8BD5");},t.prototype.weiXinLogin=function(){wx.login({success:function success(e){console.log("\u5FAE\u4FE1\u767B\u5F55\u8FD4\u56DE\uFF1A"+JSON.stringify(e)),e.code?(c.default.log("code:"+e.code),u.default.get(p.NetConfig.getWeiXinTokenUrl,{code:e.code},function(e,t){c.default.log("response1:"+t);var r=JSON.parse(t);if(0!==r.status){var n=r.data.openid;r.data.unionid,u.default.get(p.NetConfig.msgSecCheck,{openId:n,msg:"\u591C\u591C\u52A0\u5230"},function(e,t){c.default.log("msgSecCheck res:"+t);});}})):c.default.log("\u767B\u5F55\u5931\u8D25\uFF01"+e.errMsg);}}),wx.showShareMenu({withShareTicket:!0,menus:["shareAppMessage","shareTimeline"]}),wx.onShareAppMessage(function(){return{title:"\u5B88\u536B\u6218",imageUrl:"https://res.hwei2wei.top/king/icon.jpg"};}),wx.onShareTimeline(function(){return{imageUrl:"https://res.hwei2wei.top/king/icon.jpg"};});},t.prototype.byteDanceLogin=function(){tt.login({force:!0,success:function success(e){console.log("\u6296\u97F3 login \u8C03\u7528\u6210\u529F"+e.code+" "+e.anonymousCode);},fail:function fail(e){console.log("\u6296\u97F3 login \u8C03\u7528\u5931\u8D25"),console.log(e.anonymousCode);}});},t.prototype.byteDanceOnShow=function(){var e=this;tt.checkScene({scene:"sidebar",success:function success(t){console.log("\u6296\u97F3 check scene success: ",t.isExist),t.isExist&&(e.node.getChildByName("inaps").active=!0);},fail:function fail(e){console.log("\u6296\u97F3 check scene fail:",e);}});},t.prototype.byteDanceAddShortcut=function(){tt.checkShortcut({success:function success(e){console.log("\u6296\u97F3 \u68C0\u67E5\u5FEB\u6377\u65B9\u5F0F",e.status),e.status.exist&&!e.status.needUpdate||tt.addShortcut({success:function success(){console.log("\u6DFB\u52A0\u684C\u9762\u6210\u529F");},fail:function fail(e){console.log("\u6DFB\u52A0\u684C\u9762\u5931\u8D25",e.errMsg);}});},fail:function fail(e){console.log("\u6296\u97F3 \u68C0\u67E5\u5FEB\u6377\u65B9\u5F0F\u5931\u8D25",e.errMsg);}});},t.prototype.byteDanceRequestSubscribeMessage=function(){tt.requestSubscribeMessage({tmplIds:["MSGxx","MSGxx"],complete:function complete(e){tt.showModal({title:"\u8BA2\u9605\u5B8C\u6210",content:JSON.stringify(e)});}});},i([b],t);}(y.UIWindow));r.default=w,cc._RF.pop();},{"../../UIFrame/Struct":"Struct","../../UIFrame/UIForm":"UIForm","../../UIFrame/config/SysDefine":"SysDefine","../../common/Utils/HttpUtils":"HttpUtils","../../common/module/soundsManager":"soundsManager","../../common/module/utils":"utils","../../network/ServerConfig":"ServerConfig","../../network/ServerConnect":"ServerConnect","./UIChe":"UIChe","./UICredits":"UICredits"}],UIJoystick:[function(e,t,r){"use strict";cc._RF.push(t,"37087yyJg5GTKz0ZlWPl7bO","UIJoystick");var _n37,o=this&&this.__extends||(_n37=function n(e,t){return(_n37=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n37(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../../UIFrame/AdapterMgr"),s=e("../../UIFrame/UIForm"),l=cc._decorator,c=l.ccclass,u=(l.property,function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.onLoad=function(){},t.prototype.start=function(){a.default.inst.adapteByType(a.AdapterType.StretchHeight|a.AdapterType.StretchWidth,this.node);},i([c],t);}(s.UIFixed));r.default=u,cc._RF.pop();},{"../../UIFrame/AdapterMgr":"AdapterMgr","../../UIFrame/UIForm":"UIForm"}],UILevelScreenrightUp:[function(e,t,r){"use strict";cc._RF.push(t,"c2021PsOKJEwI3gvhk4NDoJ","UILevelScreenrightUp");var _n38,o=this&&this.__extends||(_n38=function n(e,t){return(_n38=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n38(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../../UIFrame/AdapterMgr"),s=e("../../UIFrame/UIForm"),l=e("../windows/UIShowPause"),c=cc._decorator,u=c.ccclass,p=c.property,d=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.musicOff=null,t.musicOn=null,t.effectOff=null,t.effectOn=null,t.musicSwitch=null,t.effectSwitch=null,t;}return o(t,e),t.prototype.onLoad=function(){},t.prototype.start=function(){a.default.inst.adapteByType(a.AdapterType.Right,this.node,120),a.default.inst.adapteByType(a.AdapterType.Top,this.node,10);},t.prototype.pauseButton=function(){l.default.open(),cc.director.pause();},i([p({type:cc.SpriteFrame})],t.prototype,"musicOff",void 0),i([p({type:cc.SpriteFrame})],t.prototype,"musicOn",void 0),i([p({type:cc.SpriteFrame})],t.prototype,"effectOff",void 0),i([p({type:cc.SpriteFrame})],t.prototype,"effectOn",void 0),i([p({type:cc.Sprite})],t.prototype,"musicSwitch",void 0),i([p({type:cc.Sprite})],t.prototype,"effectSwitch",void 0),i([u],t);}(s.UIFixed);r.default=d,cc._RF.pop();},{"../../UIFrame/AdapterMgr":"AdapterMgr","../../UIFrame/UIForm":"UIForm","../windows/UIShowPause":"UIShowPause"}],UILevel:[function(e,t,r){"use strict";cc._RF.push(t,"3bad9z9iOBG+YKvNyLHpURX","UILevel");var _n39,o=this&&this.__extends||(_n39=function n(e,t){return(_n39=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n39(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("../../common/module/gameDataManager"),c=e("../../common/module/soundsManager"),u=e("../../common/module/utils"),p=e("../../levelScene/builder"),d=e("../../levelScene/hero/Hero"),f=e("../../levelScene/monster/monsterFactory"),h=e("../../levelScene/tower/barrack/soldier"),y=e("../../Logic/Game"),g=e("../../UIConfig"),m=e("../../UIFrame/CocosHelper"),v=e("../../UIFrame/FormMgr"),b=e("../../UIFrame/UIForm"),w=e("../../UIFrame/UIManager"),O=e("../fixed/UIJoystick"),_=e("../windows/UIResultFail"),I=e("../windows/UIResultWin"),S=cc._decorator,k=S.ccclass,P=S.property,M=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.monsterFactory=null,t.builderPrefab=null,t.vpMap=null,t.builderMap=null,t.isDebug=!1,t.uIGameState=null,t.user=null,t.isBackButton=!1,t.startGame=!1,t.cT=0,t.animOfVPMap=null,t.builders=null,t.needClearRes=[],t.hero=null,t;}return o(t,e),t.prototype.load=function(){return a(this,void 0,void 0,function(){return s(this,function(e){switch(e.label){case 0:return u.default.log("UILevel load....UILevelScreenRightUp \u3001UIGameState open."),[4,v.default.open(g.default.UIGameState)];case 1:return e.sent(),[4,v.default.open(g.default.UILevelScreenRightUp)];case 2:return e.sent(),O.default.open(),[2,null];}});});},t.prototype.onShow=function(e){this.levelNum=e;},t.prototype.onLoad=function(){u.default.log("UILevel onLoad"),this.uIGameState=w.default.getInstance().getForm(g.default.UIGameState.prefabUrl).getComponent("UIGameState"),this.animOfVPMap=this.vpMap.getComponent(cc.Animation),this.user=l.default.getCurrentUser(),h.default.soldiersOfAlive=new Map(),console.log("\u58EB\u5175\u6570\u7EC4",h.default.soldiersOfAlive),this.levelData=y.default.configMgr.level.get(this.levelNum),this.round=y.default.configMgr.round.get(this.levelNum),this.roundMonster=y.default.configMgr.roundMonster.get(this.levelNum),this.builders=y.default.configMgr.builders.get(this.levelNum),this.buildScene(),this.loadTowerPrefab(),this.loadHeroPrefab();},t.prototype.start=function(){u.default.log("UILevel start"),this.init(),console.log("#\u8FDB\u5165\u5173\u5361"+this.levelNum),c.default.ins.curBGM="gameBGM/game_bg"+u.default.getRandomInterger(1,5),c.default.ins.playBGM(c.default.ins.curBGM);var e=cc.director.getCollisionManager();e.enabled=!0,this.isDebug&&(e.enabledDebugDraw=!0,e.enabledDrawBoundingBox=!0);},t.prototype.loadTowerPrefab=function(){[p.default.arrowTower,p.default.barrackTower,p.default.magiclanTower,p.default.artilleryTower].forEach(function(e){var t="towers/"+e+"/"+e;m.default.loadAssetFromBundleSync("prefabs",t,cc.Prefab).then(function(t){p.default.prefabMap.set(e,t),cc.log("\u5854\u52A0\u8F7D\u5B8C\u6210\uFF1A"+t.name);});});},t.prototype.loadHeroPrefab=function(){var e=this;m.default.loadAssetFromBundleSync("prefabs","hero/hero",cc.Prefab).then(function(t){cc.log("\u82F1\u96C4\u8F7D\u5B8C\u6210\uFF1A"+t.name),e.needClearRes.push(t),e.hero=cc.instantiate(t).getComponent(d.default),e.node.addChild(e.hero.node),e.hero.node.setPosition(0,0);}.bind(this));},t.prototype.buildScene=function(){var e=this;m.default.loadAssetFromBundleSync("levelData","level"+this.levelNum+"/map"+this.levelNum,cc.SpriteFrame).then(function(t){e.needClearRes.push(t),e.vpMap.getComponent(cc.Sprite).spriteFrame=t,e.builders.forEach(function(t,r){var n=cc.instantiate(e.builderPrefab),o=n.getComponent("builder");e.builderMap.addChild(n),n.setPosition(new cc.Vec2(t.x,t.y)),o.init(r);}.bind(e));}.bind(this)),m.default.loadAssetFromBundleSync("levelData","level"+this.levelNum+"/roadData",cc.AnimationClip).then(function(e){this.needClearRes.push(e),this.animOfVPMap.addClip(e),this.monsterFactory.initPath(this.levelData.roadNum),this.startGame=!0;}.bind(this));},t.prototype.init=function(){this.HP=this.maxHP=this.levelData.initBlood,this.cash=Number(this.levelData.initChip),this.maxRound=this.round.size,this.gameReview=0,this.uIGameState.setHP(this.HP),this.uIGameState.setGold(this.cash),this.uIGameState.setRound(1,this.maxRound),this.roundIndex=1,this.cT=0,this.monsterFactory.initDate();},t.prototype.subHP=function(){this.HP--,this.uIGameState.setHP(this.HP),this.HP<=0&&(this.startGame=!1,this.monsterFactory.clearMonsters(),cc.log("\u7ED3\u675F\uFF1A\u5931\u8D25\uFF01"),_.default.open(),this.resetLand());},t.prototype.subCash=function(e){return!(this.cash<e||(this.cash-=e,this.uIGameState.setGold(this.cash),0));},t.prototype.addCash=function(e){this.cash+=e,this.uIGameState.setGold(this.cash);},t.prototype.backButton=function(){this.isBackButton||(this.isBackButton=!0,c.default.ins.playEffect("click"),l.default.preserveGameData());},t.prototype.pauseButton=function(){cc.director.pause();},t.prototype.resumeButton=function(){cc.director.resume();},t.prototype.setButton=function(){cc.director.pause();},t.prototype.closeButton=function(){cc.director.resume();},t.prototype.resetButton=function(){this.monsterFactory.clearMonsters(),this.resetLand(),this.init(),this.startGame=!0;},t.prototype.resetLand=function(){this.builderMap.children.forEach(function(e){var t=e.getComponent("builder");t.deleteTower(),t.hiddenBuildFaceImmediately();});},t.prototype.refreshRound=function(e){var t=this;this.roundIndex<=this.maxRound?(this.cT+=e,this.cT>=this.round.get(this.roundIndex).roundTime&&0===f.default.monstersOfAlive.size&&(this.uIGameState.setRound(this.roundIndex,this.maxRound),this.roundMonster.get(this.roundIndex).forEach(function(e){for(var r=e.monserId,n=e.num,o=0;o<n;o++)t.monsterFactory.createMonster(r);}),this.cT=0,this.roundIndex++)):0===f.default.monstersOfAlive.size&&0===this.monsterFactory.creMonList.length&&this.HP>0&&(this.HP===this.maxHP?this.gameReview=3:this.HP>=this.maxHP/2?this.gameReview=2:this.gameReview=1,this.startGame=!1,this.user.setLevelReview(this.levelNum-1,this.gameReview),I.default.open(this.gameReview));},t.prototype.update=function(e){this.startGame&&this.refreshRound(e);},t.prototype.onDestroy=function(){p.default.prefabMap.forEach(function(e,t){m.default.releaseAsset(e),cc.log("\u91CA\u653E\u5854\u8D44\u6E90: "+t);}),p.default.prefabMap.clear(),this.needClearRes.forEach(function(e){m.default.releaseAsset(e),cc.log("\u91CA\u653E\u8D44\u6E90: "+e.name);}),this.needClearRes=[];},i([P({type:f.default})],t.prototype,"monsterFactory",void 0),i([P({type:cc.Prefab,displayName:"\u7A7A\u5730"})],t.prototype,"builderPrefab",void 0),i([P({type:cc.Node,displayName:"\u5730\u56FE"})],t.prototype,"vpMap",void 0),i([P({type:cc.Node,displayName:"\u653E\u7F6E\u7A7A\u5730\u7684\u6839\u8282\u70B9"})],t.prototype,"builderMap",void 0),i([P({})],t.prototype,"isDebug",void 0),i([k],t);}(b.UIScreen);r.default=M,cc._RF.pop();},{"../../Logic/Game":"Game","../../UIConfig":"UIConfig","../../UIFrame/CocosHelper":"CocosHelper","../../UIFrame/FormMgr":"FormMgr","../../UIFrame/UIForm":"UIForm","../../UIFrame/UIManager":"UIManager","../../common/module/gameDataManager":"gameDataManager","../../common/module/soundsManager":"soundsManager","../../common/module/utils":"utils","../../levelScene/builder":"builder","../../levelScene/hero/Hero":"Hero","../../levelScene/monster/monsterFactory":"monsterFactory","../../levelScene/tower/barrack/soldier":"soldier","../fixed/UIJoystick":"UIJoystick","../windows/UIResultFail":"UIResultFail","../windows/UIResultWin":"UIResultWin"}],UILoading_Auto:[function(e,t,r){"use strict";cc._RF.push(t,"d55fbCzPV9KxItmQmSguQ1o","UILoading_Auto");var _n40,o=this&&this.__extends||(_n40=function n(e,t){return(_n40=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n40(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=cc._decorator,s=a.ccclass,l=a.property,c=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.Right=null,t.Left=null,t;}return o(t,e),i([l(cc.Node)],t.prototype,"Right",void 0),i([l(cc.Node)],t.prototype,"Left",void 0),i([s],t);}(cc.Component);r.default=c,cc._RF.pop();},{}],UILoading:[function(e,t,r){"use strict";cc._RF.push(t,"95d32Pk5T1LhoA1jATaDJBi","UILoading");var _n41,o=this&&this.__extends||(_n41=function n(e,t){return(_n41=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n41(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("../../common/module/soundsManager"),c=e("../../UIFrame/AdapterMgr"),u=e("../../UIFrame/CocosHelper"),p=e("../../UIFrame/Struct"),d=e("../../UIFrame/UIForm"),f=cc._decorator,h=f.ccclass,y=(f.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.closeType=p.ECloseType.CloseAndDestory,t.time=.9,t.lDoor=null,t.rDoor=null,t.viewSize=null,t;}return o(t,e),t.prototype.onLoad=function(){this.lDoor=this.node.getChildByName("lDoor"),this.rDoor=this.node.getChildByName("rDoor"),this.viewSize=c.default.inst.visibleSize;var e=this.viewSize.width/960;this.lDoor.scaleX=Math.max(1,e),this.rDoor.scaleX=Math.min(-1,-e),this.setState(!0);},t.prototype.start=function(){this.node.getComponent(cc.BlockInputEvents)||this.node.addComponent(cc.BlockInputEvents);},t.prototype.showEffect=function(){return a(this,void 0,void 0,function(){return s(this,function(e){switch(e.label){case 0:return this.node.active=!0,[4,Promise.all([u.default.runTweenSync(this.lDoor,cc.tween().to(this.time,{position:cc.v3(0,0,0)},{easing:"quadIn"})),u.default.runTweenSync(this.rDoor,cc.tween().to(this.time,{position:cc.v3(0,0,0)},{easing:"quadIn"}).call(function(){l.default.ins.playEffect("close_door");}))])];case 1:return e.sent(),[2];}});});},t.prototype.hideEffect=function(){return a(this,void 0,void 0,function(){var e,t=this;return s(this,function(r){switch(r.label){case 0:return e=this.viewSize.width/2,[4,Promise.all([u.default.runTweenSync(this.lDoor,cc.tween().to(this.time,{position:cc.v3(-e,0,0)},{easing:"quintIn"})),u.default.runTweenSync(this.rDoor,cc.tween().to(this.time,{position:cc.v3(e,0,0)},{easing:"quintIn"}).call(function(){t.node.active=!1;}))])];case 1:return r.sent(),[2];}});});},t.prototype.setState=function(e){e?(c.default.inst.visibleSize.width,this.lDoor.setPosition(cc.v2(-this.viewSize.width/2,0)),this.rDoor.setPosition(cc.v2(this.viewSize.width/2,0))):(this.lDoor.setPosition(cc.v2(2,0)),this.rDoor.setPosition(cc.v2(-2,0)));},i([h],t);}(d.UITips));r.default=y,cc._RF.pop();},{"../../UIFrame/AdapterMgr":"AdapterMgr","../../UIFrame/CocosHelper":"CocosHelper","../../UIFrame/Struct":"Struct","../../UIFrame/UIForm":"UIForm","../../common/module/soundsManager":"soundsManager"}],UIManager:[function(e,t,r){"use strict";cc._RF.push(t,"b167fkyimtA3KCP1MXWR33K","UIManager");var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},o=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var i=e("../common/Utils/LRUCache"),a=e("../Scene/Scene"),s=e("./AdapterMgr"),l=e("./config/SysDefine"),c=e("./EventCenter"),u=e("./EventType"),p=e("./ModalMgr"),d=e("./ResMgr"),f=e("./Struct"),h=e("./UIBase"),y=function(){function e(){this._UIROOT=null,this._ndScreen=null,this._ndFixed=null,this._ndPopUp=null,this._ndTips=null,this._windows=[],this._allForms=cc.js.createMap(),this._showingForms=cc.js.createMap(),this._tipsForms=cc.js.createMap(),this._loadingForm=cc.js.createMap(),this._LRUCache=new i.LRUCache(5);}return e.getInstance=function(){var t=this;if(null==this.instance){this.instance=new e();var r=cc.director.getScene().getChildByName("Canvas"),n=r.getChildByName(l.SysDefine.SYS_SCENE_NODE);n||((n=new cc.Node(l.SysDefine.SYS_SCENE_NODE)).addComponent(a.default),n.parent=r);var o=this.instance._UIROOT=new cc.Node(l.SysDefine.SYS_UIROOT_NODE);n.addChild(o),o.addChild(this.instance._ndScreen=new cc.Node(l.SysDefine.SYS_SCREEN_NODE)),o.addChild(this.instance._ndFixed=new cc.Node(l.SysDefine.SYS_FIXED_NODE)),o.addChild(this.instance._ndPopUp=new cc.Node(l.SysDefine.SYS_POPUP_NODE)),o.addChild(this.instance._ndTips=new cc.Node(l.SysDefine.SYS_TOPTIPS_NODE)),cc.director.once(cc.Director.EVENT_BEFORE_SCENE_LAUNCH,function(){t.instance=null;});}return this.instance;},e.prototype.loadUIForm=function(e){return n(this,void 0,void 0,function(){var t;return o(this,function(r){switch(r.label){case 0:return[4,this._loadForm(e)];case 1:return(t=r.sent())?[2,t]:(console.warn(t+"\u6CA1\u6709\u88AB\u6210\u529F\u52A0\u8F7D"),[2,null]);}});});},e.prototype.openForm=function(e,t,r){return n(this,void 0,void 0,function(){var n;return o(this,function(o){switch(o.label){case 0:return!e||e.length<=0?(cc.warn(e+", \u53C2\u6570\u9519\u8BEF"),[2]):this.checkFormShowing(e)?(cc.warn(e+", \u7A97\u4F53\u6B63\u5728\u663E\u793A\u4E2D"),[2,null]):[4,this._loadForm(e)];case 1:if(!(n=o.sent()))return cc.warn(e+" \u52A0\u8F7D\u5931\u8D25\u4E86!"),[2,null];switch(n.fid=e,n.formData=r,n.formType){case l.FormType.Screen:return[3,2];case l.FormType.Fixed:return[3,4];case l.FormType.Window:return[3,6];case l.FormType.Tips:return[3,8];}return[3,10];case 2:return[4,this.enterToScreen(n.fid,t)];case 3:return o.sent(),[3,10];case 4:return[4,this.enterToFixed(n.fid,t)];case 5:return o.sent(),[3,10];case 6:return[4,this.enterToPopup(n.fid,t)];case 7:return o.sent(),[3,10];case 8:return[4,this.enterToTips(n.fid,t)];case 9:return o.sent(),[3,10];case 10:return n.closeType===f.ECloseType.LRU&&this._LRUCache.remove(n.fid),[2,n];}});});},e.prototype.closeForm=function(e){return n(this,void 0,void 0,function(){var t;return o(this,function(r){switch(r.label){case 0:if(!e||e.length<=0)return cc.warn(e+", \u53C2\u6570\u9519\u8BEF"),[2];if(!(t=this._allForms[e]))return[2,!1];switch(t.formType){case l.FormType.Screen:return[3,1];case l.FormType.Fixed:return[3,3];case l.FormType.Window:return[3,5];case l.FormType.Tips:return[3,7];}return[3,9];case 1:return[4,this.exitToScreen(e)];case 2:return r.sent(),[3,9];case 3:return[4,this.exitToFixed(e)];case 4:return r.sent(),[3,9];case 5:return[4,this.exitToPopup(e)];case 6:return r.sent(),c.EventCenter.dis(u.EventType.WindowClosed,e),[3,9];case 7:return[4,this.exitToTips(e)];case 8:return r.sent(),[3,9];case 9:switch(c.EventCenter.dis(u.EventType.FormClosed,e),t.formData&&t.formData.onClose&&t.formData.onClose(),t.closeType){case f.ECloseType.CloseAndDestory:this.destoryForm(t);break;case f.ECloseType.LRU:this.putLRUCache(t);}return[2,!0];}});});},e.prototype._loadForm=function(e){return n(this,void 0,Promise,function(){var t,r=this;return o(this,function(){return(t=this._allForms[e])?[2,t]:[2,new Promise(function(t){r._loadingForm[e]?r._loadingForm[e].push(t):(r._loadingForm[e]=[t],r._doLoadUIForm(e).then(function(t){for(var n=0,o=r._loadingForm[e];n<o.length;n++)(0,o[n])(t);r._loadingForm[e]=null,delete r._loadingForm[e];}));})];});});},e.prototype._doLoadUIForm=function(e){return n(this,void 0,void 0,function(){var t,r,n;return o(this,function(o){switch(o.label){case 0:return[4,d.default.inst.loadFormPrefab(e)];case 1:if(t=o.sent(),r=cc.instantiate(t),!(n=r.getComponent(h.default)))return cc.warn(e+" \u7ED3\u70B9\u6CA1\u6709\u7ED1\u5B9AUIBase"),[2,null];switch(r.active=!1,n.formType){case l.FormType.Screen:this._ndScreen.addChild(r);break;case l.FormType.Fixed:this._ndFixed.addChild(r);break;case l.FormType.Window:this._ndPopUp.addChild(r);break;case l.FormType.Tips:this._ndTips.addChild(r);}return this._allForms[e]=n,[2,n];}});});},e.prototype.enterToScreen=function(e,t){return n(this,void 0,void 0,function(){var r,n,i;return o(this,function(o){switch(o.label){case 0:for(n in r=[],this._showingForms)r.push(this._showingForms[n].closeSelf());return[4,Promise.all(r)];case 1:return o.sent(),(i=this._allForms[e])?(this._showingForms[e]=i,s.default.inst.adapteByType(s.AdapterType.StretchHeight|s.AdapterType.StretchWidth,i.node),[4,i._preInit(t)]):(cc.warn("_allForms is null fid:"+e),[2]);case 2:return o.sent(),i.onShow(t),[4,this.showEffect(i)];case 3:return o.sent(),i.onAfterShow(t),[2];}});});},e.prototype.enterToFixed=function(e,t){return n(this,void 0,void 0,function(){var r;return o(this,function(n){switch(n.label){case 0:return(r=this._allForms[e])?[4,r._preInit(t)]:[2];case 1:return n.sent(),r.onShow(t),this._showingForms[e]=r,[4,this.showEffect(r)];case 2:return n.sent(),r.onAfterShow(t),[2];}});});},e.prototype.enterToPopup=function(e,t){return n(this,void 0,void 0,function(){var r,n;return o(this,function(o){switch(o.label){case 0:return(r=this._allForms[e])?[4,r._preInit(t)]:[2];case 1:for(o.sent(),this._windows.push(r),n=0;n<this._windows.length;n++)this._windows[n].node.zIndex=n+1;return r.onShow(t),this._showingForms[e]=r,p.default.inst.checkModalWindow(this._windows),[4,this.showEffect(r)];case 2:return o.sent(),r.onAfterShow(t),[2];}});});},e.prototype.enterToTips=function(e,t){return n(this,void 0,void 0,function(){var r;return o(this,function(n){switch(n.label){case 0:return(r=this._allForms[e])?[4,r._preInit(t)]:[2];case 1:return n.sent(),this._tipsForms[e]=r,r.onShow(t),[4,this.showEffect(r)];case 2:return n.sent(),r.onAfterShow(t),[2];}});});},e.prototype.exitToScreen=function(e){return n(this,void 0,void 0,function(){var t;return o(this,function(r){switch(r.label){case 0:return(t=this._showingForms[e])?(t.onHide(),[4,this.hideEffect(t)]):[2];case 1:return r.sent(),t.onAfterHide(),this._showingForms[e]=null,delete this._showingForms[e],[2];}});});},e.prototype.exitToFixed=function(e){return n(this,void 0,void 0,function(){var t;return o(this,function(r){switch(r.label){case 0:return(t=this._allForms[e])?(t.onHide(),[4,this.hideEffect(t)]):[2];case 1:return r.sent(),t.onAfterHide(),this._showingForms[e]=null,delete this._showingForms[e],[2];}});});},e.prototype.exitToPopup=function(e){return n(this,void 0,void 0,function(){var t,r;return o(this,function(n){switch(n.label){case 0:if(this._windows.length<=0)return[2];for(t=null,r=this._windows.length-1;r>=0;r--)this._windows[r].fid===e&&(t=this._windows[r],this._windows.splice(r,1));return t?(t.onHide(),p.default.inst.checkModalWindow(this._windows),[4,this.hideEffect(t)]):[2];case 1:return n.sent(),t.onAfterHide(),this._showingForms[e]=null,delete this._showingForms[e],[2];}});});},e.prototype.exitToTips=function(e){return n(this,void 0,void 0,function(){var t;return o(this,function(r){switch(r.label){case 0:return(t=this._allForms[e])?(t.onHide(),[4,this.hideEffect(t)]):[2];case 1:return r.sent(),t.onAfterHide(),this._tipsForms[e]=null,delete this._tipsForms[e],[2];}});});},e.prototype.showEffect=function(e){return n(this,void 0,void 0,function(){return o(this,function(t){switch(t.label){case 0:return e.node.active=!0,[4,e.showEffect()];case 1:return t.sent(),[2];}});});},e.prototype.hideEffect=function(e){return n(this,void 0,void 0,function(){return o(this,function(t){switch(t.label){case 0:return[4,e.hideEffect()];case 1:return t.sent(),e.node.active=!1,[2];}});});},e.prototype.destoryForm=function(e){switch(e.formType){case l.FormType.Screen:this._ndScreen.removeChild(e.node);break;case l.FormType.Fixed:this._ndFixed.removeChild(e.node);break;case l.FormType.Window:this._ndPopUp.removeChild(e.node);break;case l.FormType.Tips:this._ndTips.removeChild(e.node);}e.node.destroy(),d.default.inst.destoryFormPrefab(e.fid),this._allForms[e.fid]=null,delete this._allForms[e.fid];},e.prototype.putLRUCache=function(e){if(this._LRUCache.put(e.fid),this._LRUCache.needDelete()){var t=this._LRUCache.deleteLastNode();if(t){if(!(e=this.getForm(t))||!e.node)return;e&&this.destoryForm(e);}}},e.prototype.checkFormShowing=function(e){var t=this._allForms[e];return!!t&&t.node.active;},e.prototype.checkFormLoading=function(e){return!!this._loadingForm[e];},e.prototype.getForm=function(e){return this._allForms[e];},e.prototype.getUIROOT=function(){return this._UIROOT;},e.instance=null,e;}();r.default=y,cc._RF.pop();},{"../Scene/Scene":"Scene","../common/Utils/LRUCache":"LRUCache","./AdapterMgr":"AdapterMgr","./EventCenter":"EventCenter","./EventType":"EventType","./ModalMgr":"ModalMgr","./ResMgr":"ResMgr","./Struct":"Struct","./UIBase":"UIBase","./config/SysDefine":"SysDefine"}],UIModalScript:[function(e,t,r){"use strict";cc._RF.push(t,"88660LdnlFHKZXMrzx8hGWn","UIModalScript");var _n42,o=this&&this.__extends||(_n42=function n(e,t){return(_n42=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n42(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("./UIManager"),c=e("./config/SysDefine"),u=e("./CocosHelper"),p=e("./WindowMgr"),d=(cc.RenderFlow.FLAG_RENDER,cc.RenderFlow.FLAG_POST_RENDER,cc._decorator),f=d.ccclass,h=(d.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.sprite=null,t.camera=null,t._texture=null,t._renderTexture=null,t._renderTextures=[],t;}return o(t,e),t.prototype.init=function(){var e=cc.view.getVisibleSize();this.node.height=e.height,this.node.width=e.width,this.node.addComponent(cc.Button),this.node.on("click",this.clickMaskWindow,this),this.sprite=this.node.addComponent(cc.Sprite),this.useNormalSprite(this.sprite),this.node.color=new cc.Color(255,255,255),this.node.opacity=0,this.node.active=!1,this.camera=cc.Camera.findCamera(this.node);},t.prototype.showModal=function(e,t,r,n){return void 0===t&&(t=.6),void 0===r&&(r=!0),void 0===n&&(n=!1),a(this,void 0,void 0,function(){var o;return s(this,function(i){switch(i.label){case 0:switch(n?(this.useDualBlurSprite(this.camera),this.node.color=cc.Color.WHITE):(this.useNormalSprite(this.sprite),this.node.color=cc.Color.BLACK),o=0,e){case c.ModalOpacity.None:this.node.active=!1;break;case c.ModalOpacity.OpacityZero:o=0;break;case c.ModalOpacity.OpacityLow:o=63;break;case c.ModalOpacity.OpacityHalf:o=126;break;case c.ModalOpacity.OpacityHigh:o=189;break;case c.ModalOpacity.OpacityFull:o=255;}return this.node.active?r?[4,u.default.runTweenSync(this.node,cc.tween().to(t,{opacity:o}))]:[3,2]:[2];case 1:return i.sent(),[3,3];case 2:this.node.opacity=o,i.label=3;case 3:return[2];}});});},t.prototype.clickMaskWindow=function(){return a(this,void 0,void 0,function(){var e;return s(this,function(t){switch(t.label){case 0:return(e=l.default.getInstance().getForm(this.fid))&&e.modalType.clickMaskClose?[4,p.default.close(this.fid)]:[3,2];case 1:t.sent(),t.label=2;case 2:return[2];}});});},t.prototype.getSingleTexture=function(){if(this._texture)return this._texture;for(var e=new Uint8Array(16),t=0;t<2;t++)for(var r=0;r<2;r++)e[8*t+4*r+0]=255,e[8*t+4*r+1]=255,e[8*t+4*r+2]=255,e[8*t+4*r+3]=255;var n=new cc.Texture2D();return n.name="single color",n.initWithData(e,cc.Texture2D.PixelFormat.RGBA8888,2,2),n.handleLoadedTexture(),this._texture=n,n.addRef(),this._texture;},t.prototype.useNormalSprite=function(e){e.sizeMode=cc.Sprite.SizeMode.CUSTOM,e.type=cc.Sprite.Type.SIMPLE,e.spriteFrame=new cc.SpriteFrame(this.getSingleTexture());},t.prototype.useDualBlurSprite=function(e){var t=this,r=[];this._renderTexture||(this._renderTexture=new cc.RenderTexture()).initWithSize(cc.visibleRect.width,cc.visibleRect.height,cc.game._renderContext.STENCIL_INDEX8),e.enabled=!0,e.targetTexture=this._renderTexture,function(){for(var e=0,n=l.default.getInstance().getUIROOT().getChildByName(c.SysDefine.SYS_TOPTIPS_NODE).children;e<n.length;e++)(a=n[e])._activeInHierarchy&&0!=a.opacity&&(a._dirtyRenderFlag=a._renderFlag,a._renderFlag&=~(cc.RenderFlow.FLAG_CHILDREN|cc.RenderFlow.FLAG_RENDER),r.push(a));t.node._renderFlag&=~cc.RenderFlow.FLAG_RENDER;for(var o=l.default.getInstance().getUIROOT().getChildByName(c.SysDefine.SYS_POPUP_NODE).children,i=o.length-1;i>=0;i--)if(o[i].zIndex>t.node.zIndex){var a;if(!(a=o[i])._activeInHierarchy||0==a.opacity)continue;a._dirtyRenderFlag=a._renderFlag,a._renderFlag&=~(cc.RenderFlow.FLAG_CHILDREN|cc.RenderFlow.FLAG_RENDER),r.push(a);}}(),e.render(),function(){for(var e=0,t=r;e<t.length;e++){var n=t[e];n._renderFlag=n._dirtyRenderFlag;}}(),this.sprite.spriteFrame.setTexture(e.targetTexture),this.sprite.markForRender(!0),this.renderDualBlur(e,3),e.enabled=!1;},t.prototype.renderDualBlur=function(e,t){var r=cc.view.getVisibleSize();if(this._renderTextures.length<=0)for(var n=0;n<t;n++){var o=Math.pow(2,n),i=new cc.RenderTexture();i.initWithSize(cc.visibleRect.width/o|0,cc.visibleRect.height/o|0),this._renderTextures.push(i);}for(y||((y=this.genMaterial(v)).setProperty("v_halfpixel",[.5/r.width,.5/r.height]),y.setProperty("v_offset",[4,4])),this.sprite.setMaterial(0,y),n=0;n<t;n++)e.targetTexture=this._renderTextures[n],e.render(this.sprite.node),this.sprite.spriteFrame.setTexture(e.targetTexture),this.sprite.markForRender(!0);for(g||((g=this.genMaterial(m)).setProperty("v_halfpixel",[.5/r.width,.5/r.height]),g.setProperty("v_offset",[4,4])),this.sprite.setMaterial(0,g),n=t-1;n>0;n--)e.targetTexture=this._renderTextures[n-1],e.render(this.sprite.node),this.sprite.spriteFrame.setTexture(e.targetTexture),this.sprite.markForRender(!0);this.sprite.setMaterial(0,cc.Material.getBuiltinMaterial("2d-sprite"));},t.prototype.genMaterial=function(e){var t=cc.deserialize(e,{priority:0,responseType:"json"});return t.onLoad&&t.onLoad(),t.__onLoadInvoked__=!0,cc.Material.create(t,0);},i([f],t);}(cc.Component));r.default=h;var y=null,g=null,m={__type__:"cc.EffectAsset",_name:"BlurUp",_objFlags:0,_native:"",properties:null,techniques:[{passes:[{blendState:{targets:[{blend:!0}]},rasterizerState:{cullMode:0},properties:{texture:{value:"white",type:29},alphaThreshold:{value:[.5],type:13}},program:"BlurUp|vs|fs"}]}],shaders:[{hash:104409166,glsl3:{vert:"\nprecision highp float;\nuniform CCGlobal {\n  mat4 cc_matView;\n  mat4 cc_matViewInv;\n  mat4 cc_matProj;\n  mat4 cc_matProjInv;\n  mat4 cc_matViewProj;\n  mat4 cc_matViewProjInv;\n  vec4 cc_cameraPos;\n  vec4 cc_time;\n  mediump vec4 cc_screenSize;\n  mediump vec4 cc_screenScale;\n};\nuniform CCLocal {\n  mat4 cc_matWorld;\n  mat4 cc_matWorldIT;\n};\nin vec3 a_position;\nin vec4 a_color;\nout vec4 v_color;\n#if USE_TEXTURE\nin vec2 a_uv0;\nout vec2 v_uv0;\n#endif\nvoid main () {\n  vec4 pos = vec4(a_position, 1);\n  #if CC_USE_MODEL\n  pos = cc_matViewProj * cc_matWorld * pos;\n  #else\n  pos = cc_matViewProj * pos;\n  #endif\n  #if USE_TEXTURE\n  v_uv0 = a_uv0;\n  #endif\n  v_color = a_color;\n  gl_Position = pos;\n}",frag:"\nprecision highp float;\n#if USE_ALPHA_TEST\n  uniform ALPHA_TEST {\n    float alphaThreshold;\n  };\n#endif\nvoid ALPHA_TEST (in vec4 color) {\n  #if USE_ALPHA_TEST\n      if (color.a < alphaThreshold) discard;\n  #endif\n}\nvoid ALPHA_TEST (in float alpha) {\n  #if USE_ALPHA_TEST\n      if (alpha < alphaThreshold) discard;\n  #endif\n}\nin vec4 v_color;\n#if USE_TEXTURE\nin vec2 v_uv0;\nuniform sampler2D texture;\n#endif\nuniform CustomUniform {\n  vec2 v_halfpixel;\n  vec2 v_offset;\n};\nvoid main () {\n  vec4 o = vec4(1, 1, 1, 1);\n vec2 uv = v_uv0;\n vec4 sum = texture2D(texture, clamp(uv + vec2(-v_halfpixel.x * 2.0, 0.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(-v_halfpixel.x, v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  sum += texture2D(texture, clamp(uv + vec2(0.0, v_halfpixel.y * 2.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(v_halfpixel.x, v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  sum += texture2D(texture, clamp(uv + vec2(v_halfpixel.x * 2.0, 0.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(v_halfpixel.x, -v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  sum += texture2D(texture, clamp(uv + vec2(0.0, -v_halfpixel.y * 2.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(-v_halfpixel.x, -v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  o = sum / 12.0;\n  o *= v_color;\n  ALPHA_TEST(o);\n  #if USE_BGRA\n    gl_FragColor = o.bgra;\n  #else\n    gl_FragColor = o.rgba;\n  #endif\n}"},glsl1:{vert:"\nprecision highp float;\nuniform mat4 cc_matViewProj;\nuniform mat4 cc_matWorld;\nattribute vec3 a_position;\nattribute vec4 a_color;\nvarying vec4 v_color;\n#if USE_TEXTURE\nattribute vec2 a_uv0;\nvarying vec2 v_uv0;\n#endif\nvoid main () {\n  vec4 pos = vec4(a_position, 1);\n  #if CC_USE_MODEL\n  pos = cc_matViewProj * cc_matWorld * pos;\n  #else\n  pos = cc_matViewProj * pos;\n  #endif\n  #if USE_TEXTURE\n  v_uv0 = a_uv0;\n  #endif\n  v_color = a_color;\n  gl_Position = pos;\n}",frag:"\nprecision highp float;\n#if USE_ALPHA_TEST\n  uniform float alphaThreshold;\n#endif\nvoid ALPHA_TEST (in vec4 color) {\n  #if USE_ALPHA_TEST\n      if (color.a < alphaThreshold) discard;\n  #endif\n}\nvoid ALPHA_TEST (in float alpha) {\n  #if USE_ALPHA_TEST\n      if (alpha < alphaThreshold) discard;\n  #endif\n}\nvarying vec4 v_color;\n#if USE_TEXTURE\nvarying vec2 v_uv0;\nuniform sampler2D texture;\n#endif\nuniform vec2 v_halfpixel;\nuniform vec2 v_offset;\nvoid main () {\n  vec4 o = vec4(1, 1, 1, 1);\n vec2 uv = v_uv0;\n  vec4 sum = texture2D(texture, clamp(uv + vec2(-v_halfpixel.x * 2.0, 0.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(-v_halfpixel.x, v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  sum += texture2D(texture, clamp(uv + vec2(0.0, v_halfpixel.y * 2.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(v_halfpixel.x, v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  sum += texture2D(texture, clamp(uv + vec2(v_halfpixel.x * 2.0, 0.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(v_halfpixel.x, -v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  sum += texture2D(texture, clamp(uv + vec2(0.0, -v_halfpixel.y * 2.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(-v_halfpixel.x, -v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  o = sum / 12.0;\n  o *= v_color;\n  ALPHA_TEST(o);\n  #if USE_BGRA\n    gl_FragColor = o.bgra;\n  #else\n    gl_FragColor = o.rgba;\n  #endif\n}"},builtins:{globals:{blocks:[{name:"CCGlobal",defines:[]}],samplers:[]},locals:{blocks:[{name:"CCLocal",defines:[]}],samplers:[]}},defines:[{name:"USE_TEXTURE",type:"boolean",defines:[]},{name:"CC_USE_MODEL",type:"boolean",defines:[]},{name:"USE_ALPHA_TEST",type:"boolean",defines:[]},{name:"USE_BGRA",type:"boolean",defines:[]}],blocks:[{name:"ALPHA_TEST",members:[{name:"alphaThreshold",type:13,count:1}],defines:["USE_ALPHA_TEST"],binding:0},{name:"CustomUniform",members:[{name:"v_halfpixel",type:14,count:1},{name:"v_offset",type:14,count:1}],defines:[],binding:1}],samplers:[{name:"texture",type:29,count:1,defines:["USE_TEXTURE"],binding:30}],record:null,name:"BlurUp|vs|fs"}]},v={__type__:"cc.EffectAsset",_name:"BlurDown",_objFlags:0,_native:"",properties:null,techniques:[{passes:[{blendState:{targets:[{blend:!0}]},rasterizerState:{cullMode:0},properties:{texture:{value:"white",type:29},alphaThreshold:{value:[.5],type:13}},program:"BlurDown|vs|fs"}]}],shaders:[{hash:104409166,glsl3:{vert:"\nprecision highp float;\nuniform CCGlobal {\n  mat4 cc_matView;\n  mat4 cc_matViewInv;\n  mat4 cc_matProj;\n  mat4 cc_matProjInv;\n  mat4 cc_matViewProj;\n  mat4 cc_matViewProjInv;\n  vec4 cc_cameraPos;\n  vec4 cc_time;\n  mediump vec4 cc_screenSize;\n  mediump vec4 cc_screenScale;\n};\nuniform CCLocal {\n  mat4 cc_matWorld;\n  mat4 cc_matWorldIT;\n};\nin vec3 a_position;\nin vec4 a_color;\nout vec4 v_color;\n#if USE_TEXTURE\nin vec2 a_uv0;\nout vec2 v_uv0;\n#endif\nvoid main () {\n  vec4 pos = vec4(a_position, 1);\n  #if CC_USE_MODEL\n  pos = cc_matViewProj * cc_matWorld * pos;\n  #else\n  pos = cc_matViewProj * pos;\n  #endif\n  #if USE_TEXTURE\n  v_uv0 = a_uv0;\n  #endif\n  v_color = a_color;\n  gl_Position = pos;\n}",frag:"\nprecision highp float;\n#if USE_ALPHA_TEST\n  uniform ALPHA_TEST {\n    float alphaThreshold;\n  };\n#endif\nvoid ALPHA_TEST (in vec4 color) {\n  #if USE_ALPHA_TEST\n      if (color.a < alphaThreshold) discard;\n  #endif\n}\nvoid ALPHA_TEST (in float alpha) {\n  #if USE_ALPHA_TEST\n      if (alpha < alphaThreshold) discard;\n  #endif\n}\nin vec4 v_color;\n#if USE_TEXTURE\nin vec2 v_uv0;\nuniform sampler2D texture;\n#endif\nuniform CustomUniform {\n  vec2 v_halfpixel;\n  vec2 v_offset;\n};\nvoid main () {\n vec2 uv = v_uv0;\n  vec4 o = vec4(1, 1, 1, 1);\n  vec4 sum = texture2D(texture, clamp(uv + vec2(-v_halfpixel.x * 2.0, 0.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(-v_halfpixel.x, v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  sum += texture2D(texture, clamp(uv + vec2(0.0, v_halfpixel.y * 2.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(v_halfpixel.x, v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  sum += texture2D(texture, clamp(uv + vec2(v_halfpixel.x * 2.0, 0.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(v_halfpixel.x, -v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  sum += texture2D(texture, clamp(uv + vec2(0.0, -v_halfpixel.y * 2.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(-v_halfpixel.x, -v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  o = sum / 12.0;\n  o *= v_color;\n  ALPHA_TEST(o);\n  #if USE_BGRA\n    gl_FragColor = o.bgra;\n  #else\n    gl_FragColor = o.rgba;\n  #endif\n}"},glsl1:{vert:"\nprecision highp float;\nuniform mat4 cc_matViewProj;\nuniform mat4 cc_matWorld;\nattribute vec3 a_position;\nattribute vec4 a_color;\nvarying vec4 v_color;\n#if USE_TEXTURE\nattribute vec2 a_uv0;\nvarying vec2 v_uv0;\n#endif\nvoid main () {\n  vec4 pos = vec4(a_position, 1);\n  #if CC_USE_MODEL\n  pos = cc_matViewProj * cc_matWorld * pos;\n  #else\n  pos = cc_matViewProj * pos;\n  #endif\n  #if USE_TEXTURE\n  v_uv0 = a_uv0;\n  #endif\n  v_color = a_color;\n  gl_Position = pos;\n}",frag:"\nprecision highp float;\n#if USE_ALPHA_TEST\n  uniform float alphaThreshold;\n#endif\nvoid ALPHA_TEST (in vec4 color) {\n  #if USE_ALPHA_TEST\n      if (color.a < alphaThreshold) discard;\n  #endif\n}\nvoid ALPHA_TEST (in float alpha) {\n  #if USE_ALPHA_TEST\n      if (alpha < alphaThreshold) discard;\n  #endif\n}\nvarying vec4 v_color;\n#if USE_TEXTURE\nvarying vec2 v_uv0;\nuniform sampler2D texture;\n#endif\nuniform vec2 v_halfpixel;\nuniform vec2 v_offset;\nvoid main () {\n  vec4 o = vec4(1, 1, 1, 1);\n vec2 uv = v_uv0;\n  vec4 sum = texture2D(texture, clamp(uv + vec2(-v_halfpixel.x * 2.0, 0.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(-v_halfpixel.x, v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  sum += texture2D(texture, clamp(uv + vec2(0.0, v_halfpixel.y * 2.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(v_halfpixel.x, v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  sum += texture2D(texture, clamp(uv + vec2(v_halfpixel.x * 2.0, 0.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(v_halfpixel.x, -v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  sum += texture2D(texture, clamp(uv + vec2(0.0, -v_halfpixel.y * 2.0) * v_offset, 0., 1.));\n  sum += texture2D(texture, clamp(uv + vec2(-v_halfpixel.x, -v_halfpixel.y) * v_offset, 0., 1.)) * 2.0;\n  o = sum / 12.0;\n  o *= v_color;\n  ALPHA_TEST(o);\n  #if USE_BGRA\n    gl_FragColor = o.bgra;\n  #else\n    gl_FragColor = o.rgba;\n  #endif\n}"},builtins:{globals:{blocks:[{name:"CCGlobal",defines:[]}],samplers:[]},locals:{blocks:[{name:"CCLocal",defines:[]}],samplers:[]}},defines:[{name:"USE_TEXTURE",type:"boolean",defines:[]},{name:"CC_USE_MODEL",type:"boolean",defines:[]},{name:"USE_ALPHA_TEST",type:"boolean",defines:[]},{name:"USE_BGRA",type:"boolean",defines:[]}],blocks:[{name:"ALPHA_TEST",members:[{name:"alphaThreshold",type:13,count:1}],defines:["USE_ALPHA_TEST"],binding:0},{name:"CustomUniform",members:[{name:"v_halfpixel",type:14,count:1},{name:"v_offset",type:14,count:1}],defines:[],binding:1}],samplers:[{name:"texture",type:29,count:1,defines:["USE_TEXTURE"],binding:30}],record:null,name:"BlurDown|vs|fs"}]};cc._RF.pop();},{"./CocosHelper":"CocosHelper","./UIManager":"UIManager","./WindowMgr":"WindowMgr","./config/SysDefine":"SysDefine"}],UIProgress:[function(e,t,r){"use strict";cc._RF.push(t,"3bd5bQnPKpEMa6oU/rk4kaz","UIProgress"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../../UIFrame/AdapterMgr"),o=e("../../UIFrame/UIForm"),i=cc._decorator,a=i.ccclass,s=i.property,l=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.progressStr=null,t;}return __extends(t,e),t.prototype.onLoad=function(){},t.prototype.start=function(){n.default.inst.adapteByType(n.AdapterType.Bottom,this.node,12),n.default.inst.adapteByType(n.AdapterType.Left,this.node,100);},t.prototype.setProgress=function(e){this.progressStr&&(this.progressStr.string=""+Math.floor(100*e));},__decorate([s({type:cc.Label,displayName:"\u8FDB\u5EA6\u6587\u672C"})],t.prototype,"progressStr",void 0),__decorate([a],t);}(o.UIFixed);r.default=l,cc._RF.pop();},{"../../UIFrame/AdapterMgr":"AdapterMgr","../../UIFrame/UIForm":"UIForm"}],UIResultFail:[function(e,t,r){"use strict";cc._RF.push(t,"b99b0RBf51EgoLmxiG0Bqha","UIResultFail");var _n43,o=this&&this.__extends||(_n43=function n(e,t){return(_n43=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n43(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("../../common/Utils/Ad"),c=e("../../UIFrame/config/SysDefine"),u=e("../../UIFrame/Struct"),p=e("../../UIFrame/UIForm"),d=e("../screen/UISelectLevel"),f=cc._decorator,h=f.ccclass,y=(f.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.modalType=new u.ModalType(c.ModalOpacity.None),t;}return o(t,e),t.prototype.onLoad=function(){},t.prototype.start=function(){},t.prototype.onShow=function(){l.default.getInstance().showInterstitialAd(l.default.getInstance().interstitialAd1);},t.prototype.showEffect=function(){return a(this,void 0,void 0,function(){return s(this,function(){return[2];});});},t.prototype.exitLevel=function(){this.closeSelf(),d.default.open(!0);},t.prototype.reStart=function(){this.closeSelf(),cc.find("Canvas/Scene/UIROOT/Screen/UILevel").getComponent("UILevel").resetButton();},i([h],t);}(p.UIWindow));r.default=y,cc._RF.pop();},{"../../UIFrame/Struct":"Struct","../../UIFrame/UIForm":"UIForm","../../UIFrame/config/SysDefine":"SysDefine","../../common/Utils/Ad":"Ad","../screen/UISelectLevel":"UISelectLevel"}],UIResultWin:[function(e,t,r){"use strict";cc._RF.push(t,"05f9enkqtlIHYqRljmkulw8","UIResultWin");var _n44,o=this&&this.__extends||(_n44=function n(e,t){return(_n44=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n44(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("../../common/Utils/Ad"),c=e("../../UIFrame/config/SysDefine"),u=e("../../UIFrame/Struct"),p=e("../../UIFrame/UIForm"),d=e("../screen/UISelectLevel"),f=cc._decorator,h=f.ccclass,y=f.property,g=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.starAnimation=null,t.buttonAnimation=null,t.modalType=new u.ModalType(c.ModalOpacity.None),t.starNum=0,t;}return o(t,e),t.prototype.onLoad=function(){},t.prototype.start=function(){},t.prototype.onShow=function(e){this.starNum=e,l.default.getInstance().showInterstitialAd(l.default.getInstance().interstitialAd1);},t.prototype.showEffect=function(){return a(this,void 0,void 0,function(){var e=this;return s(this,function(){return this.starAnimation.on("stop",function(){e.buttonAnimation.play("result_4");}),this.starAnimation.play("result_"+this.starNum),[2];});});},t.prototype.exitLevel=function(){this.closeSelf(),d.default.open(!0);},t.prototype.reStart=function(){this.closeSelf(),cc.find("Canvas/Scene/UIROOT/Screen/UILevel").getComponent("UILevel").resetButton();},i([y({type:cc.Animation})],t.prototype,"starAnimation",void 0),i([y({type:cc.Animation})],t.prototype,"buttonAnimation",void 0),i([h],t);}(p.UIWindow);r.default=g,cc._RF.pop();},{"../../UIFrame/Struct":"Struct","../../UIFrame/UIForm":"UIForm","../../UIFrame/config/SysDefine":"SysDefine","../../common/Utils/Ad":"Ad","../screen/UISelectLevel":"UISelectLevel"}],UISelectLevelBottom:[function(e,t,r){"use strict";cc._RF.push(t,"d837bMZW6tBnJOuYh8GBrYN","UISelectLevelBottom");var _n45,o=this&&this.__extends||(_n45=function n(e,t){return(_n45=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n45(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../../UIFrame/AdapterMgr"),s=e("../../UIFrame/FormMgr"),l=e("../../UIFrame/UIForm"),c=e("../screen/UIdKFight"),u=e("../windows/UIChat"),p=cc._decorator,d=p.ccclass,f=p.property,h=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.back=null,t;}return o(t,e),t.prototype.onLoad=function(){},t.prototype.start=function(){a.default.inst.adapteByType(a.AdapterType.Bottom,this.node),this.back.on("click",s.default.backScene);},t.prototype.backScene=function(){s.default.backScene();},t.prototype.openUIdKFight=function(){c.default.open();},t.prototype.opUIChat=function(){u.default.open();},i([f(cc.Node)],t.prototype,"back",void 0),i([d],t);}(l.UIFixed);r.default=h,cc._RF.pop();},{"../../UIFrame/AdapterMgr":"AdapterMgr","../../UIFrame/FormMgr":"FormMgr","../../UIFrame/UIForm":"UIForm","../screen/UIdKFight":"UIdKFight","../windows/UIChat":"UIChat"}],UISelectLevelTop:[function(e,t,r){"use strict";cc._RF.push(t,"91964y18w9FrIXO3437NJo5","UISelectLevelTop");var _n46,o=this&&this.__extends||(_n46=function n(e,t){return(_n46=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n46(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../../common/DateUtil"),s=e("../../Logic/Manager/PlayerCheckPointMgr"),l=e("../../UIFrame/AdapterMgr"),c=e("../../UIFrame/UIForm"),u=cc._decorator,p=u.ccclass,d=u.property,f=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.physicalBoard=null,t.starBoard=null,t.residueTime=0,t.addTime=0,t.isUpdate=!0,t;}return o(t,e),t.prototype.onInit=function(){this.physicalTimeLebel=this.physicalBoard.getChildByName("bg").getChildByName("residueTimeLabel").getComponent(cc.Label),this.residueNumLabel=this.physicalBoard.getChildByName("bg").getChildByName("residueNumLabel").getComponent(cc.Label),this.starBoardLebel=this.starBoard.getChildByName("bg").getChildByName("Label").getComponent(cc.Label);},t.prototype.onShow=function(e){s.default.getInstance().sendGetPhysicalInfoReq(),this.refreshResidueTime(s.default.getInstance().residueTime),this.refreshResidueNum(s.default.getInstance().residueNum),this.starBoardLebel.string=e;},t.prototype.refreshResidueTime=function(e){this.isUpdate=!0,this.residueTime=e,this.physicalTimeLebel.string=a.default.formatDuraton(e);},t.prototype.refreshResidueNum=function(e){this.residueNumLabel.string=e+"";},t.prototype.start=function(){l.default.inst.adapteByType(l.AdapterType.Top,this.node,40),l.default.inst.adapteByType(l.AdapterType.Right,this.node,400);},t.prototype.update=function(e){this.addTime+=e,this.isUpdate&&-1!==this.residueTime&&(this.addTime>=1&&(this.residueTime-=1e3*this.addTime,this.refreshResidueTime(this.residueTime),this.addTime-=1),this.residueTime<=0&&(this.isUpdate=!1,s.default.getInstance().sendGetPhysicalInfoReq()));},i([d(cc.Node)],t.prototype,"physicalBoard",void 0),i([d(cc.Node)],t.prototype,"starBoard",void 0),i([p],t);}(c.UIFixed);r.default=f,cc._RF.pop();},{"../../Logic/Manager/PlayerCheckPointMgr":"PlayerCheckPointMgr","../../UIFrame/AdapterMgr":"AdapterMgr","../../UIFrame/UIForm":"UIForm","../../common/DateUtil":"DateUtil"}],UISelectLevel_Auto:[function(e,t,r){"use strict";cc._RF.push(t,"3af50sKwKZNf5Hw+GAEyhlT","UISelectLevel_Auto");var _n47,o=this&&this.__extends||(_n47=function n(e,t){return(_n47=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n47(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=cc._decorator,s=a.ccclass,l=(a.property,function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),i([s],t);}(cc.Component));r.default=l,cc._RF.pop();},{}],UISelectLevel:[function(e,t,r){"use strict";cc._RF.push(t,"9b36aklhqVIULDqT7MDlnIm","UISelectLevel"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../../common/animationPath"),o=e("../../common/module/gameDataManager"),i=e("../../common/module/soundsManager"),a=e("../../common/module/utils"),s=e("../../common/Utils/Ad"),l=e("../../levelScene/monster/monsterFactory"),c=e("../../Logic/Game"),u=e("../../Logic/Manager/PlayerCheckPointMgr"),p=e("../../Logic/Manager/PlayerMgr"),d=e("../../UIFrame/UIForm"),f=e("../fixed/UISelectLevelBottom"),h=e("../fixed/UISelectLevelTop"),y=e("../fixed/UISoundSet"),g=e("../tips/UITip"),m=e("./UILevel"),v=cc._decorator,b=v.ccclass,w=v.property,O=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.levelManager=null,t.scoreLabel=null,t.point=null,t.visitedLevel=null,t.levelEntry=null,t.user=null,t.gameConfig=null,t.path=null,t.startPath=null,t.isClick=!1,t;}return __extends(t,e),t.prototype.onInit=function(){a.default.log("UISelectLevel onLoad"),this.user=o.default.getCurrentUser(),this.gameConfig=c.default.configMgr;},t.prototype.onShow=function(e){y.default.open(),f.default.open();var t=this.gameConfig.getStarSum(),r=this.user.getCurrentHaveStarNum().toString()+"/"+t.toString();return h.default.open(r),e&&s.default.getInstance().showInterstitialAd(s.default.getInstance().interstitialAd1),"";},t.prototype.start=function(){a.default.log("UISelectLevel start"),i.default.ins.curBGM="selectLevelsceneBGM",i.default.ins.playBGM(i.default.ins.curBGM);var e=this.node.getChildByName("bg"),t=e.getChildByName("road");this.startPath=e.getComponent(n.default).getStartPointPath("road"),this.path=e.getComponent(n.default).getWorldPath("road",100);for(var r=this.user.getRushLevelsSum(),o=this.user.getLevelsReview(),s=0,c=0;c<this.path.length&&!(s>=this.gameConfig.getLevelsSum());c++)if(0===c){if(s++,r<=0){var u=this.levelEntry.getComponent(cc.Button);(d=new cc.Component.EventHandler()).target=this.node,d.component="UISelectLevel",d.handler="toLevelScene",d.customEventData=s+"",u.clickEvents.push(d),this.levelEntry.setPosition(this.levelEntry.parent.convertToNodeSpaceAR(this.startPath[c])),this.levelEntry.active=!0;break;}var p=this.getVisitedLevel(s,o[s-1]);this.levelManager.addChild(p),p.setPosition(p.parent.convertToNodeSpaceAR(this.startPath[c]));}else if(this.inPoint(this.path[c],this.startPath)){if(!(++s<=r)){var d;u=this.levelEntry.getComponent(cc.Button),(d=new cc.Component.EventHandler()).target=this.node,d.component="UISelectLevel",d.handler="toLevelScene",d.customEventData=s+"",u.clickEvents.push(d),this.levelEntry.setPosition(this.levelEntry.parent.convertToNodeSpaceAR(this.path[c])),this.levelEntry.active=!0;break;}p=this.getVisitedLevel(s,o[s-1]),this.levelManager.addChild(p),p.setPosition(p.parent.convertToNodeSpaceAR(this.path[c]));}else{var f=cc.instantiate(this.point);t.addChild(f),f.setPosition(f.parent.convertToNodeSpaceAR(this.path[c]));}this.scheduleOnce(function(){l.default.initPrefab();},.1);},t.prototype.refresh=function(){},t.prototype.getVisitedLevel=function(e,t){for(var r=cc.instantiate(this.visitedLevel),n=1;n<=t;n++){var o=r.getChildByName("star"+n);o&&(o.getChildByName("fullStar").active=!0,o.getChildByName("emptyStar").active=!1);}var i=r.getComponent(cc.Button),a=new cc.Component.EventHandler();return a.target=this.node,a.component="UISelectLevel",a.handler="toLevelScene",a.customEventData=e+"",i.clickEvents.push(a),r;},t.prototype.inPoint=function(e,t){for(var r=0;r<t.length;r++)if(t[r].x===e.x&&t[r].y===e.y)return!0;return!1;},t.prototype.toLevelScene=function(e,t){var r=this;i.default.ins.playEffect("click"),this.isClick||(this.isClick=!0,setTimeout(function(){r.isClick=!1;},500),p.default.getInstance().isShowAd()?u.default.getInstance().residueNum<=0?(console.log("level:"+t),cc.sys.platform===cc.sys.WECHAT_GAME?(s.default.getInstance().videoAd.offClose(),s.default.getInstance().videoAd.offError(),s.default.getInstance().videoAd.onError(function(e){console.error("\u6FC0\u52B1\u89C6\u9891\u9519\u8BEF",e),m.default.open(Number(t));}),s.default.getInstance().videoAd.onClose(function(e){e&&e.isEnded||void 0===e?(console.info("\u6B63\u5E38\u64AD\u653E\u7ED3\u675F\uFF0C\u53EF\u4EE5\u4E0B\u53D1\u6E38\u620F\u5956\u52B1"),m.default.open(Number(t))):(g.default.open("\u4F53\u529B\u83B7\u53D6\u5931\u8D25"),console.info("\u64AD\u653E\u4E2D\u9014\u9000\u51FA\uFF0C\u4E0D\u4E0B\u53D1\u6E38\u620F\u5956\u52B1"));}),s.default.getInstance().showRewardedVideoAd(s.default.getInstance().videoAd)):cc.sys.platform===cc.sys.BYTEDANCE_GAME?s.default.getInstance().showRewardedVideoAd(s.default.getInstance().videoAd):(u.default.getInstance().sendUsePhysicalReq(),m.default.open(Number(t)))):(u.default.getInstance().sendUsePhysicalReq(),m.default.open(Number(t))):m.default.open(Number(t)));},t.prototype.onDestroy=function(){console.log("UISelectLevel onDestroy \u9500\u6BC1");},__decorate([w({type:cc.Node})],t.prototype,"levelManager",void 0),__decorate([w({type:cc.Label})],t.prototype,"scoreLabel",void 0),__decorate([w({type:cc.Prefab})],t.prototype,"point",void 0),__decorate([w({type:cc.Prefab})],t.prototype,"visitedLevel",void 0),__decorate([w({type:cc.Node})],t.prototype,"levelEntry",void 0),__decorate([b],t);}(d.UIScreen);r.default=O,cc._RF.pop();},{"../../Logic/Game":"Game","../../Logic/Manager/PlayerCheckPointMgr":"PlayerCheckPointMgr","../../Logic/Manager/PlayerMgr":"PlayerMgr","../../UIFrame/UIForm":"UIForm","../../common/Utils/Ad":"Ad","../../common/animationPath":"animationPath","../../common/module/gameDataManager":"gameDataManager","../../common/module/soundsManager":"soundsManager","../../common/module/utils":"utils","../../levelScene/monster/monsterFactory":"monsterFactory","../fixed/UISelectLevelBottom":"UISelectLevelBottom","../fixed/UISelectLevelTop":"UISelectLevelTop","../fixed/UISoundSet":"UISoundSet","../tips/UITip":"UITip","./UILevel":"UILevel"}],UIShowPause:[function(e,t,r){"use strict";cc._RF.push(t,"2a3a2dWZQJPLJOItGaoV6Jx","UIShowPause");var _n48,o=this&&this.__extends||(_n48=function n(e,t){return(_n48=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n48(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("../../UIFrame/config/SysDefine"),c=e("../../UIFrame/FormMgr"),u=e("../../UIFrame/Struct"),p=e("../../UIFrame/UIForm"),d=cc._decorator,f=d.ccclass,h=(d.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.animation=null,t.isStartGame=!1,t.modalType=new u.ModalType(l.ModalOpacity.None),t;}var r;return o(t,e),r=t,t.prototype.onLoad=function(){this.animation=this.node.getComponent(cc.Animation);},t.prototype.start=function(){},t.prototype.showEffect=function(){return a(this,void 0,void 0,function(){return s(this,function(){return[2];});});},t.prototype.resumeButton=function(){cc.director.resume(),r.close();},t.prototype.exitLevel=function(){cc.director.resume(),r.close(),c.default.backScene(),cc.find("Canvas/Scene/UIROOT/Screen/UILevel").getComponent("UILevel").resetButton();},t.prototype.reStart=function(){cc.find("Canvas/Scene/UIROOT/Screen/UILevel").getComponent("UILevel").resetButton(),cc.director.resume(),r.close();},r=i([f],t);}(p.UIWindow));r.default=h,cc._RF.pop();},{"../../UIFrame/FormMgr":"FormMgr","../../UIFrame/Struct":"Struct","../../UIFrame/UIForm":"UIForm","../../UIFrame/config/SysDefine":"SysDefine"}],UISoundSet:[function(e,t,r){"use strict";cc._RF.push(t,"e5f2fVG/FNEt7FGA6xkpO6K","UISoundSet");var _n49,o=this&&this.__extends||(_n49=function n(e,t){return(_n49=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n49(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../../UIFrame/AdapterMgr"),s=e("../../UIFrame/UIForm"),l=e("../../common/module/soundsManager"),c=cc._decorator,u=c.ccclass,p=c.property,d=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.musicOff=null,t.musicOn=null,t.effectOff=null,t.effectOn=null,t.musicSwitch=null,t.effectSwitch=null,t;}return o(t,e),t.prototype.onLoad=function(){this.initSwitch();},t.prototype.start=function(){a.default.inst.adapteByType(a.AdapterType.Right|a.AdapterType.Top,this.node,15);},t.prototype.initSwitch=function(){var e=l.default.ins.IsBGMMute,t=l.default.ins.IsEffectMute;this.musicSwitch.spriteFrame=e?this.musicOff:this.musicOn,this.effectSwitch.spriteFrame=t?this.effectOff:this.effectOn;},t.prototype.musicSwitchButton=function(){l.default.ins.IsBGMMute?(l.default.ins.openBGM(),this.musicSwitch.spriteFrame=this.musicOn):(l.default.ins.closeBGM(),this.musicSwitch.spriteFrame=this.musicOff);},t.prototype.effecttSwitchButton=function(){l.default.ins.IsEffectMute?(l.default.ins.openEffect(),this.effectSwitch.spriteFrame=this.effectOn):(l.default.ins.closeEffect(),this.effectSwitch.spriteFrame=this.effectOff);},i([p({type:cc.SpriteFrame})],t.prototype,"musicOff",void 0),i([p({type:cc.SpriteFrame})],t.prototype,"musicOn",void 0),i([p({type:cc.SpriteFrame})],t.prototype,"effectOff",void 0),i([p({type:cc.SpriteFrame})],t.prototype,"effectOn",void 0),i([p({type:cc.Sprite})],t.prototype,"musicSwitch",void 0),i([p({type:cc.Sprite})],t.prototype,"effectSwitch",void 0),i([u],t);}(s.UIFixed);r.default=d,cc._RF.pop();},{"../../UIFrame/AdapterMgr":"AdapterMgr","../../UIFrame/UIForm":"UIForm","../../common/module/soundsManager":"soundsManager"}],UIStoreBoard_Auto:[function(e,t,r){"use strict";cc._RF.push(t,"5126fgYD/lB669obV0NoxC8","UIStoreBoard_Auto");var _n50,o=this&&this.__extends||(_n50=function n(e,t){return(_n50=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n50(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=cc._decorator,s=a.ccclass,l=(a.property,function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),i([s],t);}(cc.Component));r.default=l,cc._RF.pop();},{}],UITip:[function(e,t,r){"use strict";cc._RF.push(t,"7b09enaXx1B6LjnCZFNqQp7","UITip");var _n51,o=this&&this.__extends||(_n51=function n(e,t){return(_n51=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n51(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("../../UIFrame/UIForm"),c=cc._decorator,u=c.ccclass,p=c.property,d=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.tipNode=null,t.animation=null,t;}return o(t,e),t.prototype.onLoad=function(){},t.prototype.start=function(){},t.prototype.onShow=function(e){this.tipNode.string=e;},t.prototype.load=function(){return this.animation=this.node.getComponent(cc.Animation),null;},t.prototype.showEffect=function(){return a(this,void 0,void 0,function(){return s(this,function(){return this.animation.play("networkError"),[2];});});},t.prototype.hideEffect=function(){return a(this,void 0,void 0,function(){return s(this,function(){return[2];});});},t.prototype.onAfterShow=function(){cc.tween(this.node).delay(1.5).call(function(){this.closeSelf();}.bind(this)).start();},i([p({type:cc.Label})],t.prototype,"tipNode",void 0),i([u],t);}(l.UITips);r.default=d,cc._RF.pop();},{"../../UIFrame/UIForm":"UIForm"}],UIToast:[function(e,t,r){"use strict";cc._RF.push(t,"a588ePRJ7hBPpXnWVxgT+Py","UIToast");var _n52,o=this&&this.__extends||(_n52=function n(e,t){return(_n52=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n52(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},a=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0}),r.ToastMgr=r.UIToast=void 0;var s=e("../common/Utils/Pool"),l=e("./CocosHelper"),c=function(e){function t(){return null!==e&&e.apply(this,arguments)||this;}return o(t,e),t.prototype.use=function(){},t.prototype.free=function(){},t;}(e("./UIBase").default);r.UIToast=c;var u=function(){function e(){}return e.load=function(e){return i(this,void 0,void 0,function(){var t;return a(this,function(r){switch(r.label){case 0:return this._pools[e]?[3,2]:[4,l.default.loadResSync(e,cc.Prefab)];case 1:t=r.sent(),this._pools[e]=new s.Pool(function(){return cc.instantiate(t).getComponent(c);},10),r.label=2;case 2:return[2,this._pools[e].alloc()];}});});},e.free=function(e,t){return i(this,void 0,void 0,function(){return a(this,function(){return this._pools[e].free(t),[2];});});},e.open=function(){return i(this,void 0,void 0,function(){return a(this,function(){return[2];});});},e.close=function(){return i(this,void 0,void 0,function(){return a(this,function(){return[2];});});},e._pools={},e;}();r.ToastMgr=u,cc._RF.pop();},{"../common/Utils/Pool":"Pool","./CocosHelper":"CocosHelper","./UIBase":"UIBase"}],UIdKFight:[function(e,t,r){"use strict";cc._RF.push(t,"bb47bclCPtFTY19oy6KynFk","UIdKFight");var _n53,o=this&&this.__extends||(_n53=function n(e,t){return(_n53=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n53(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;},a=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},s=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var l=e("../../UIFrame/UIForm"),c=e("../../levelScene/monster/monsterFactory"),u=cc._decorator,p=u.ccclass,d=u.property,f=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.monsterFactory=null,t;}return o(t,e),t.prototype.start=function(){},t.prototype.load=function(){return a(this,void 0,void 0,function(){return s(this,function(){return[2,""];});});},t.prototype.onLoad=function(){this.monsterFactory.initPath(0);},t.prototype.update=function(){for(var e=0;e<10;e++)this.monsterFactory.createMonster(5);},i([d({type:c.default})],t.prototype,"monsterFactory",void 0),i([p],t);}(l.UIScreen);r.default=f,cc._RF.pop();},{"../../UIFrame/UIForm":"UIForm","../../levelScene/monster/monsterFactory":"monsterFactory"}],WindowMgr:[function(e,t,r){"use strict";cc._RF.push(t,"1b094q6gCRL7oH3vd+879Cq","WindowMgr");var n=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))(function(o,i){function a(e){try{l(n.next(e));}catch(t){i(t);}}function s(e){try{l(n.throw(e));}catch(t){i(t);}}function l(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r(function(e){e(t);})).then(a,s);}l((n=n.apply(e,t||[])).next());});},o=this&&this.__generator||function(e,t){var r,n,o,i,a={label:0,sent:function sent(){if(1&o[0])throw o[1];return o[1];},trys:[],ops:[]};return i={next:s(0),throw:s(1),return:s(2)},"function"==typeof Symbol&&(i[Symbol.iterator]=function(){return this;}),i;function s(e){return function(t){return l([e,t]);};}function l(i){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&i[0]?n.return:i[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,i[1])).done)return o;switch(n=0,o&&(i=[2&i[0],o.value]),i[0]){case 0:case 1:o=i;break;case 4:return a.label++,{value:i[1],done:!1};case 5:a.label++,n=i[1],i=[0];continue;case 7:i=a.ops.pop(),a.trys.pop();continue;default:if(!(o=(o=a.trys).length>0&&o[o.length-1])&&(6===i[0]||2===i[0])){a=0;continue;}if(3===i[0]&&(!o||i[1]>o[0]&&i[1]<o[3])){a.label=i[1];break;}if(6===i[0]&&a.label<o[1]){a.label=o[1],o=i;break;}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(i);break;}o[2]&&a.ops.pop(),a.trys.pop();continue;}i=t.call(e,a);}catch(s){i=[6,s],n=0;}finally{r=o=0;}if(5&i[0])throw i[1];return{value:i[0]?i[1]:void 0,done:!0};}};Object.defineProperty(r,"__esModule",{value:!0});var i=e("../common/Utils/PriorityQueue"),a=e("../common/Utils/PriorityStack"),s=e("./Struct"),l=e("./UIManager"),c=function(){function e(){this._showingList=new a.default(),this._waitingList=new i.default(),this._currWindow="";}return Object.defineProperty(e.prototype,"currWindow",{get:function get(){return this._currWindow;},enumerable:!1,configurable:!0}),e.prototype.getWindows=function(){return this._showingList.getElements();},e.prototype.open=function(e,t,r){return n(this,void 0,void 0,function(){return o(this,function(n){switch(n.label){case 0:return r=this._formatFormData(r),this._showingList.size<=0||!r.showWait&&r.priority>=this._showingList.getTopEPriority()?(this._showingList.push(e,r.priority),this._currWindow=this._showingList.getTopElement(),[4,l.default.getInstance().openForm(e,t,r)]):[3,2];case 1:return[2,n.sent()];case 2:return this._waitingList.enqueue({prefabPath:e,params:t,formData:r}),[4,l.default.getInstance().loadUIForm(e)];case 3:return[2,n.sent()];}});});},e.prototype.close=function(e){return n(this,void 0,void 0,function(){var t;return o(this,function(r){switch(r.label){case 0:return this._showingList.remove(e)?[4,l.default.getInstance().closeForm(e)]:[2,!1];case 1:return r.sent(),this._showingList.size<=0&&this._waitingList.size>0&&(t=this._waitingList.dequeue(),this.open(t.prefabPath,t.params,t.formData)),[2,!0];}});});},e.prototype.closeAll=function(){return n(this,void 0,void 0,function(){var e,t,r;return o(this,function(n){switch(n.label){case 0:this._waitingList.clear(),e=0,t=this._showingList.getElements(),n.label=1;case 1:return e<t.length?(r=t[e],[4,l.default.getInstance().closeForm(r)]):[3,4];case 2:n.sent(),n.label=3;case 3:return e++,[3,1];case 4:return this._showingList.clear(),[2,!0];}});});},e.prototype._formatFormData=function(e){return Object.assign({showWait:!1,priority:s.EPriority.FIVE},e);},e;}();r.default=new c(),cc._RF.pop();},{"../common/Utils/PriorityQueue":"PriorityQueue","../common/Utils/PriorityStack":"PriorityStack","./Struct":"Struct","./UIManager":"UIManager"}],animationPath:[function(e,t,r){"use strict";cc._RF.push(t,"06f6d0vxPFBFYgusIPYpJNx","animationPath");var _n54,o=this&&this.__extends||(_n54=function n(e,t){return(_n54=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n54(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0}),r.BezierPart=void 0;var a=cc._decorator,s=a.ccclass,l=(a.property,function(){function e(e,t,r,n){this.posArray=[],this.lenght=null,this.startPos=e,this.cPos1=t,this.cPos2=r,this.endPos=n,this.lenght=this.getBezierLen(10);}return e.prototype.createPosArray=function(e){for(var t=Math.floor(this.lenght/e),r=1/t,n=r;n<=1;n+=r){var o=this.bezier(this.startPos.x,this.cPos1.x,this.cPos2.x,this.endPos.x,n),i=this.bezier(this.startPos.y,this.cPos1.y,this.cPos2.y,this.endPos.y,n);this.posArray.push(cc.v2(o,i));}this.posArray.length<t&&this.posArray.push(this.endPos);},e.prototype.getBezierLen=function(e){void 0===e&&(e=20);var t,r,n=1/e,o=0,i=cc.v2(0,0);for(t=0;t<=1;t+=n){var a=this.bezier(this.startPos.x,this.cPos1.x,this.cPos2.x,this.endPos.x,t),s=this.bezier(this.startPos.y,this.cPos1.y,this.cPos2.y,this.endPos.y,t);o+=(r=cc.v2(a,s)).sub(i).mag(),i=r;}return o;},e.prototype.bezier=function(e,t,r,n,o){return e*Math.pow(1-o,3)+3*t*o*Math.pow(1-o,2)+3*r*o*o*(1-o)+n*Math.pow(o,3);},e;}());r.BezierPart=l;var c=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.animation=null,t.griphics=null,t;}return o(t,e),t.prototype.onLoad=function(){this.animation=this.node.getComponent(cc.Animation);},t.prototype.start=function(){},t.prototype.getWorldPath=function(e,t){for(var r=this.getNodePath(e,t),n=0;n<r.length;n++)r[n]=this.node.convertToWorldSpaceAR(r[n]);return r;},t.prototype.getStartPointPath=function(e){for(var t=this.animation.getClips()[0].curveData.paths[e].props.position,r=[],n=0;n<t.length;n++)r[n]=this.node.convertToWorldSpaceAR(cc.v2(t[n].value[0],t[n].value[1]));return r;},t.prototype.getNodePath=function(e,t){var r=this.animation.getClips()[0].curveData.paths[e].props.position,n=this.getBezierPartArray(r);return this._getPath(n,t);},t.prototype._getPath=function(e,t){for(var r,n=[],o=0;o<e.length;o++)(r=e[o]).createPosArray(t),n=n.concat(r.posArray);return n;},t.prototype.getBezierPartArray=function(e){for(var t=[],r=0;r<e.length-1;r++){var n=this.createBezierPartArray(e[r],e[r+1]);t=t.concat(n);}return t;},t.prototype.createBezierPartArray=function(e,t){var r,n,o,i,a,s,c=[],u=e.motionPath;r=cc.v2(e.value[0],e.value[1]),s=u[0],n=o=cc.v2(s[2],s[3]),i=cc.v2(s[0],s[1]),c.push(new l(r,n,o,i));for(var p=0;p<u.length-1;p++)a=u[p],s=u[p+1],r=cc.v2(a[0],a[1]),n=cc.v2(a[4],a[5]),o=cc.v2(s[2],s[3]),i=cc.v2(s[0],s[1]),c.push(new l(r,n,o,i));return a=u[u.length-1],r=cc.v2(a[0],a[1]),n=o=cc.v2(a[4],a[5]),i=cc.v2(t.value[0],t.value[1]),c.push(new l(r,n,o,i)),c;},t.prototype.drawPath=function(e){this.griphics.moveTo(e[0].x,e[0].y);for(var t=1;t<e.length;t++)this.griphics.lineTo(e[t].x,e[t].y);this.griphics.stroke();},t.prototype.drawContrlPoint=function(e){for(var t=0;t<e.length;t++)this.drawPoint(e[t].startPos),this.drawPoint(e[t].cPos1,cc.Color.BLUE),this.drawPoint(e[t].cPos2,cc.Color.BLUE),this.drawPoint(e[t].endPos);},t.prototype.drawPoint=function(e,t){if(void 0===t&&(t=null),this.griphics.strokeColor=null===t?cc.Color.RED:t,e.length)for(var r=0;r<e.length;r++)this.griphics.circle(e[r].x,e[r].y,2),this.griphics.stroke();else this.griphics.circle(e.x,e.y,2),this.griphics.stroke();},i([s],t);}(cc.Component);r.default=c,cc._RF.pop();},{}],arrowBullet:[function(e,t,r){"use strict";cc._RF.push(t,"2e66asI3tZL6KhScP56kA4Y","arrowBullet");var _n55,o=this&&this.__extends||(_n55=function n(e,t){return(_n55=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n55(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=cc._decorator,s=a.ccclass,l=a.property,c=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.decalArrow=null,t.completedArrow=null,t.sprite=null,t.arrowTower=null,t.attack=null,t.lastPos=null,t.curPos=null,t.offsetDegree=180,t.isUpdateDir=!0,t.isFallFloor=!1,t;}return o(t,e),t.prototype.onLoad=function(){this.sprite=this.node.getComponent(cc.Sprite),this.arrowTower=this.node.parent.parent.getComponent("arrowTower");},t.prototype.start=function(){},t.prototype.init=function(e){this.attack=e,this.sprite.spriteFrame=this.completedArrow,this.lastPos=null,this.curPos=this.node.getPosition(),this.isUpdateDir=!0,this.isFallFloor=!1;},t.prototype.moveTo=function(e,t,r){var n=this.node.parent.convertToNodeSpaceAR(e),o=this.node.parent.convertToNodeSpaceAR(t),i=o.sub(n),a=n.add(cc.v2(i.x/3,i.y/2)),s=Math.pow(Math.pow(i.x,2)+Math.pow(i.y,2),.5)/1.8,l=cc.v2(a.x,a.y+s);e.x===t.x&&(l.x+=30),this.node.setPosition(n);var c=cc.bezierTo(r,[n,l,o]),u=cc.callFunc(function(){this.isUpdateDir=!1,this.isFallFloor=!0,this.sprite.spriteFrame=this.decalArrow;},this),p=cc.fadeOut(2),d=cc.callFunc(function(){this.destroySelf();},this);cc.tween(this.node).sequence(c,u,p,d).start();},t.prototype.onCollisionEnter=function(e){if(!this.isFallFloor){var t=e.node;"Enemy"===t.group&&(this.node.stopAllActions(),t.getComponent("monster").injure(this.attack),this.destroySelf());}},t.prototype.updateDir=function(){this.lastPos=this.curPos,this.curPos=this.node.getPosition();var e=this.curPos.sub(this.lastPos),t=this.getDegree2(e);null!==t&&(this.node.angle=this.offsetDegree+t);},t.prototype.getAngle=function(e){for(;e<0;)e+=360;return e%360;},t.prototype.getDegree2=function(e){var t=Math.atan2(e.y,e.x);return this.getAngle(180*t/Math.PI);},t.prototype.getDegree=function(e){var t;return 0===e.x&&0===e.y?null:0===e.x&&e.y>0?90:0===e.x&&e.y<0?270:(0==(t=180*Math.atan(e.y/e.x)/Math.PI)?t=e.x>0?0:180:e.x<0&&e.y>0||e.x<0&&e.y<0?t+=180:e.x>0&&e.y<0&&(t+=360),t);},t.prototype.destroySelf=function(){this.arrowTower.releaseArrowBullt(this.node);},t.prototype.update=function(){this.isUpdateDir&&this.updateDir();},i([l({type:cc.SpriteFrame,tooltip:"\u534A\u622A\u7BAD\u56FE\u7247"})],t.prototype,"decalArrow",void 0),i([l({type:cc.SpriteFrame,tooltip:"\u5B8C\u6574\u7684\u7BAD\u56FE\u7247"})],t.prototype,"completedArrow",void 0),i([s],t);}(cc.Component);r.default=c,cc._RF.pop();},{}],arrowTower:[function(e,t,r){"use strict";cc._RF.push(t,"403e3F1r7dJD4/WJwLaVuIm","arrowTower");var _n56,o=this&&this.__extends||(_n56=function n(e,t){return(_n56=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n56(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../../../Logic/Game"),s=cc._decorator,l=s.ccclass,c=s.property,u=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.offsetY=[],t.arrowPrefab=null,t.atlas=[],t.level=1,t.maxLevel=4,t.leftArrower=null,t.rightArrower=null,t.towerBG=null,t.frameAnimations=[],t.toward=!1,t.dataOfTower=null,t.poolOfArrow=null,t;}return o(t,e),t.prototype.onLoad=function(){var e=this.node.getChildByName("leftPerson"),t=this.node.getChildByName("rightPerson");this.frameAnimations[0]=e.getComponent("frameAnimation"),this.frameAnimations[1]=t.getComponent("frameAnimation"),this.leftArrower=e.getComponent("arrower"),this.rightArrower=t.getComponent("arrower"),this.towerBG=this.node.getChildByName("bg").getComponent(cc.Sprite),this.dataOfTower=a.default.configMgr.getDataOfArrowTower(),this.createPoolOfArrow(),cc.log("\u7BAD\u5854 ArrowTower  onload.");},t.prototype.start=function(){this.wPos=this.node.parent.convertToWorldSpaceAR(this.node.getPosition()),this.init();},t.prototype.init=function(){this.attack=this.dataOfTower.get(this.level).attack,this.speedOfArrow=this.dataOfTower.get(this.level).speedOfBullet,this.shootRange=this.dataOfTower.get(this.level).shootRange,this.speedOfShoot=this.dataOfTower.get(this.level).intervalOfShoot,this.price=this.dataOfTower.get(this.level).price,this.initArrower();},t.prototype.createPoolOfArrow=function(){if(null===this.poolOfArrow){this.poolOfArrow=new cc.NodePool();for(var e=0;e<2;e++)this.poolOfArrow.put(cc.instantiate(this.arrowPrefab));}},t.prototype.getArrowBullet=function(){var e=null;return(e=this.poolOfArrow.size()>0?this.poolOfArrow.get():cc.instantiate(this.arrowPrefab)).opacity=255,e;},t.prototype.releaseArrowBullt=function(e){this.poolOfArrow.put(e);},t.prototype.clearPoolOfArrow=function(){this.poolOfArrow.clear();},t.prototype.initArrower=function(){this.frameAnimations[0].node.y=this.offsetY[this.level-1].y,this.frameAnimations[1].node.y=this.offsetY[this.level-1].y;var e=this.atlas[this.level-1].getSpriteFrames();this.towerBG.spriteFrame=e[0],this.setSkin(this.frameAnimations[0],e),this.setSkin(this.frameAnimations[1],e),this.leftArrower.init(this.wPos,this.speedOfArrow,this.shootRange,this.speedOfShoot,this.attack),this.rightArrower.init(this.wPos,this.speedOfArrow,this.shootRange,this.speedOfShoot,this.attack);},t.prototype.setSkin=function(e,t){var r=5;this.toward&&(r=6),e.setSpriteFrame(t[r]),e.setIdle(t[r]);var n=[];r=1,this.toward&&(r=7);for(var o=0;o<4;o++)n.push(t[r+o]);e.setFrameArray(n);},t.prototype.destroySelf=function(){this.clearPoolOfArrow(),this.node.destroy();},t.prototype.onDestroy=function(){},t.prototype.upgrade=function(){4!==this.level&&(this.level++,this.init());},t.prototype.getPriceOfUpgrade=function(){return this.dataOfTower.get(this.level).upPrice;},t.prototype.getDataOfTower=function(){return this.dataOfTower;},t.prototype.getSalePrice=function(){var e=this,t=this.getDataOfTower().get(1).createPrice;return this.getDataOfTower().forEach(function(r){r.lv<e.level&&(t+=r.upPrice);}),t*this.getDataOfTower().get(this.level).rateOfSale;},t.prototype.update=function(){},i([c({type:[cc.Vec2],tooltip:"\u5404\u7B49\u7EA7\u7684\u4EBA\u7684Y\u5750\u6807"})],t.prototype,"offsetY",void 0),i([c({type:cc.Prefab,tooltip:"\u7BAD\u9884\u5236"})],t.prototype,"arrowPrefab",void 0),i([c([cc.SpriteAtlas])],t.prototype,"atlas",void 0),i([l],t);}(cc.Component);r.default=u,cc._RF.pop();},{"../../../Logic/Game":"Game"}],arrower:[function(e,t,r){"use strict";cc._RF.push(t,"85d98f92bBLz5Y1cmMhd2lH","arrower");var _n57,o=this&&this.__extends||(_n57=function n(e,t){return(_n57=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n57(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../../../ai/base/AIState"),s=e("../../monster/monsterFactory"),l=cc._decorator,c=l.ccclass,u=(l.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.frameAnimation=null,t.shooting=!1,t.arrowTower=null,t;}return o(t,e),t.prototype.onLoad=function(){this.frameAnimation=this.node.getComponent("frameAnimation"),this.arrowTower=this.node.parent.getComponent("arrowTower"),this.monsterArray=s.default.monstersOfAlive;},t.prototype.start=function(){this.wPosOfArrower=this.node.parent.convertToWorldSpaceAR(this.node.getPosition()),this.playTimeOfshootArrow=this.frameAnimation.getDuration();},t.prototype.init=function(e,t,r,n,o){this.wPosOfTower=e,this.speedOfArrow=t,this.shootRange=r,this.speedOfShoot=n,this.attack=o;},t.prototype.shoot=function(e){this.shooting||(this.shooting=!0,this.frameAnimation.play(!1,!1,!1,function(){var t,r;if(e.state===a.AIState.BACK){var n=this.forecastMovePos(e);if(!n)return;t=cc.v2(n[0],n[1]),r=n[2];}else r=this.wPosOfArrower.sub(e.getWPos()).mag()/this.speedOfArrow,t=e.getWPos();var o=this.createArrow();o.init(this.attack,this.speedOfArrow),o.moveTo(this.wPosOfArrower,t,r),this.coolingShoot();}.bind(this)));},t.prototype.coolingShoot=function(){this.scheduleOnce(function(){this.shooting=!1;}.bind(this),this.speedOfShoot);},t.prototype.createArrow=function(){var e=this.arrowTower.getArrowBullet();return this.node.addChild(e),e.getComponent("arrowBullet");},t.prototype.forecastMovePos=function(e){var t=e.getWPos().sub(this.wPosOfArrower).mag()/this.speedOfArrow,r=e.getPosInTime(t);return r?[r.x,r.y,t]:null;},t.prototype.inShootRange=function(e){try{return this.wPosOfArrower.sub(e).mag()<=this.shootRange;}catch(t){return console.error("error:"+t),!1;}},t.prototype.update=function(){var e=this;this.shooting||s.default.monstersOfAlive.forEach(function(t){e.inShootRange(t.getWPos())&&e.shoot(t);});},i([c],t);}(cc.Component));r.default=u,cc._RF.pop();},{"../../../ai/base/AIState":"AIState","../../monster/monsterFactory":"monsterFactory"}],artilleryBullet:[function(e,t,r){"use strict";cc._RF.push(t,"4643fd5zIZPX7fZ/abAT8Qr","artilleryBullet");var _n58,o=this&&this.__extends||(_n58=function n(e,t){return(_n58=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n58(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../../../common/Utils/MathUtils"),s=e("../../monster/monsterFactory"),l=cc._decorator,c=l.ccclass,u=(l.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.level=null,t.attack=0,t.frameAnim=null,t.artilleryTower=null,t.isUpdateDir=!0,t.lastPos=null,t.curPos=null,t.offsetDegree=270,t;}return o(t,e),t.prototype.onLoad=function(){this.frameAnim=this.node.getComponent("frameAnimation"),this.artilleryTower=this.node.parent.getComponent("artilleryTower");},t.prototype.start=function(){},t.prototype.init=function(e,t,r){this.level=e,this.attack=t,this.harmRadian=r,this.isUpdateDir=!0,this.lastPos=null,this.curPos=this.node.getPosition();},t.prototype.moveTo=function(e,t,r){var n=this.node.parent.convertToNodeSpaceAR(e),o=this.node.parent.convertToNodeSpaceAR(t),i=o.sub(n),a=n.add(cc.v2(i.x/2,i.y/2)),s=Math.pow(Math.pow(i.x,2)+Math.pow(i.y,2),.5)/2.5,l=cc.v2(a.x,a.y+s);e.x===t.x&&(l.x+=30),this.node.setPosition(n);var c=cc.bezierTo(r,[n,l,o]),u=cc.callFunc(function(){this.frameAnim.play(!1,!0,!1,function(){this.destroySelf();}.bind(this)),this.isUpdateDir=!1,this.causeHarm(t);},this);cc.tween(this.node).sequence(c,u).start();},t.prototype.causeHarm=function(e){var t=this;s.default.monstersOfAlive.forEach(function(r){t.isInjuredInScope(e,r.getWPos())&&r.injure(t.attack);});},t.prototype.isInjuredInScope=function(e,t){return t.sub(e).mag()<=this.harmRadian;},t.prototype.destroySelf=function(){this.artilleryTower.releaseBullt(this.level,this.node);},t.prototype.updateDir=function(){this.lastPos=this.curPos,this.curPos=this.node.getPosition();var e=a.default.getAngleByRadian(a.default.getRadian(this.lastPos,this.curPos));this.node.angle=this.offsetDegree+e;},t.prototype.update=function(){this.isUpdateDir&&this.updateDir();},i([c],t);}(cc.Component));r.default=u,cc._RF.pop();},{"../../../common/Utils/MathUtils":"MathUtils","../../monster/monsterFactory":"monsterFactory"}],artilleryTower:[function(e,t,r){"use strict";cc._RF.push(t,"fc15buo1VJP94ELmP767FOP","artilleryTower");var _n59,o=this&&this.__extends||(_n59=function n(e,t){return(_n59=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n59(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../../../ai/base/AIState"),s=e("../../../Logic/Game"),l=e("../../monster/monsterFactory"),c=cc._decorator,u=c.ccclass,p=c.property,d=function(){function e(){this.frames=[],this.bullet=[];}return i([p({type:[cc.SpriteFrame]})],e.prototype,"frames",void 0),i([p({type:[cc.SpriteFrame],tooltip:"\u70AE\u5F39\u7684\u56FE\u7247"})],e.prototype,"bullet",void 0),i([u("ArtilleryFrames")],e);}(),f=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.towers=[],t.addBulletNodes=[],t.bulletPrefab=[],t.frameAnimation=null,t.bg=null,t.addBulletData=[{startPos:cc.v2(-20,10),ctrlPos:cc.v2(-11,55),endPos:cc.v2(3,20)},{startPos:cc.v2(-22,16),ctrlPos:cc.v2(-12,55),endPos:cc.v2(3,25)},{startPos:cc.v2(-22,16),ctrlPos:cc.v2(-13,55),endPos:cc.v2(4,25)}],t.wPos=null,t.poolsOfBullet=[],t.level=1,t.maxLevel=3,t.shootable=!1,t;}return o(t,e),t.prototype.onLoad=function(){this.bg=this.node.getChildByName("bg"),this.frameAnimation=this.bg.getComponent("frameAnimation"),this.dataOfTower=s.default.configMgr.getDataOfArtillery(),this.createPoolsOfBullet(),cc.log("\u70AE\u5854 Artillery onload");},t.prototype.start=function(){this.init();},t.prototype.init=function(){this.attack=this.dataOfTower.get(this.level).attack,this.speedOfBullet=this.dataOfTower.get(this.level).speedOfBullet,this.bombRange=this.dataOfTower.get(this.level).bombRange,this.shootRange=this.dataOfTower.get(this.level).shootRange,this.intervalOfShoot=this.dataOfTower.get(this.level).intervalOfShoot,this.price=this.dataOfTower.get(this.level).price,this.frameAnimation.setFrameArray(this.towers[this.level-1].frames),this.frameAnimation.setSpriteFrame(this.towers[this.level-1].frames[0]),this.wPos=this.node.parent.convertToWorldSpaceAR(this.node.getPosition()),this.addBulletNodes[0].getComponent(cc.Sprite).spriteFrame=this.towers[this.level-1].bullet[0],this.addBulletAnim(),this.shootable=!0;},t.prototype.createPoolsOfBullet=function(){for(var e=0;e<this.bulletPrefab.length;e++){this.poolsOfBullet.push(new cc.NodePool());var t=this.bulletPrefab[e];this.poolsOfBullet[e].put(cc.instantiate(t));}},t.prototype.getBullet=function(e){var t=null;return(t=this.poolsOfBullet[e-1].size()>0?this.poolsOfBullet[e-1].get():cc.instantiate(this.bulletPrefab[e-1])).opacity=255,t;},t.prototype.releaseBullt=function(e,t){this.poolsOfBullet[e-1].put(t);},t.prototype.clearPoolsOfBullet=function(){for(var e=0;e<this.poolsOfBullet.length;e++)this.poolsOfBullet[e].clear();},t.prototype.shoot=function(e){if(this.shootable){var t,r;if(this.shootable=!1,e.state===a.AIState.BACK){var n=this.forecastMovePos(e);if(!n)return;t=cc.v2(n[0],n[1]),r=n[2];}else t=e.getWPos(),r=this.forecastMovePosTime(e);this.shootBullet(t,r),this.frameAnimation.play(!1,!1,!1,function(){var e=this;this.addBulletAnim(),this.scheduleOnce(function(){e.shootable=!0;}.bind(this),this.intervalOfShoot);}.bind(this));}},t.prototype.shootBullet=function(e,t){var r=this.createBullet(),n=this.bg.convertToWorldSpaceAR(this.addBulletData[this.level-1].endPos);r.moveTo(n,e,t);},t.prototype.createBullet=function(){var e=cc.instantiate(this.bulletPrefab[this.level-1]).getComponent("artilleryBullet");return this.node.addChild(e.node),e.init(this.level,this.attack,this.bombRange),this.node.getChildByName("bg"),e;},t.prototype.forecastMovePos=function(e){var t=this.forecastMovePosTime(e),r=e.getPosInTime(t);return r?[r.x,r.y,t]:null;},t.prototype.forecastMovePosTime=function(e){return this.bg.convertToWorldSpaceAR(this.addBulletData[this.level-1].endPos).sub(e.getWPos()).mag()/this.speedOfBullet;},t.prototype.addBulletAnim=function(){this.addBulletNodes[0].scale=1,this.addBulletNodes[0].setPosition(this.addBulletData[this.level-1].startPos);var e=cc.bezierTo(.5,[this.addBulletData[this.level-1].startPos,this.addBulletData[this.level-1].ctrlPos,this.addBulletData[this.level-1].endPos]),t=cc.callFunc(function(){this.addBulletNodes[0].scale=0;},this);cc.tween(this.addBulletNodes[0]).sequence(e,t).start();},t.prototype.destroySelf=function(){this.clearPoolsOfBullet(),this.node.destroy();},t.prototype.onDestroy=function(){},t.prototype.upgrade=function(){this.level!==this.dataOfTower.size&&(this.level++,this.init());},t.prototype.getPriceOfUpgrade=function(){return this.dataOfTower.get(this.level).upPrice;},t.prototype.getDataOfTower=function(){return this.dataOfTower;},t.prototype.getSalePrice=function(){var e=this,t=this.getDataOfTower().get(1).createPrice;return this.getDataOfTower().forEach(function(r){r.lv<e.level&&(t+=r.upPrice);}),t*this.getDataOfTower().get(this.level).rateOfSale;},t.prototype.inShootRange=function(e){return this.wPos.sub(e).mag()<=this.shootRange;},t.prototype.update=function(){var e=this;this.shootable&&l.default.monstersOfAlive.forEach(function(t){e.inShootRange(t.getWPos())&&e.shoot(t);});},i([p({type:d,tooltip:"\u5854\u7684\u56FE\u7247\u8D44\u6E90"})],t.prototype,"towers",void 0),i([p({type:[cc.Node],tooltip:"\u586B\u5F39\u52A8\u753B\u7684\u5B50\u5F39\u7684\u8282\u70B9",displayName:"\u586B\u5F39\u52A8\u753B\u7684\u5B50\u5F39\u7684\u8282\u70B9"})],t.prototype,"addBulletNodes",void 0),i([p({type:[cc.Prefab]})],t.prototype,"bulletPrefab",void 0),i([u],t);}(cc.Component);r.default=f,cc._RF.pop();},{"../../../Logic/Game":"Game","../../../ai/base/AIState":"AIState","../../monster/monsterFactory":"monsterFactory"}],barrack:[function(e,t,r){"use strict";cc._RF.push(t,"d9089VY9YNLELObh8F5yn0M","barrack");var _n60,o=this&&this.__extends||(_n60=function n(e,t){return(_n60=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n60(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../../../Logic/Game"),s=e("../../monster/monsterFactory"),l=e("./soldier"),c=cc._decorator,u=c.ccclass,p=c.property,d=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.soldierPrefab=null,t.outSoldierPos=cc.v2(0,0),t.tower1=[],t.tower2=[],t.tower3=[],t.tower4=[],t.BGFrameAnim=null,t.personMap=null,t.level=1,t.maxLevel=4,t.maxNumOfSoldier=3,t.availableStationNo=[1,2,3],t.availableStation=new Map(),t.stationOfSoldier=null,t.towerFrames=[],t.creSoldEnable=!0,t.soldiers=null,t.shootRange=0,t;}return o(t,e),t.prototype.onLoad=function(){this.towerFrames.push(this.tower1),this.towerFrames.push(this.tower2),this.towerFrames.push(this.tower3),this.towerFrames.push(this.tower4),this.BGFrameAnim=this.node.getChildByName("bg").getComponent("frameAnimation"),this.personMap=cc.find("Canvas/Scene/UIROOT/Screen/UILevel/personMap"),this.createSoldierPool(),this.soldiers=new Map(),this.dataOfTower=a.default.configMgr.getDataOfBarrack(),cc.log("\u5175\u8425 barrack onLoad.");},t.prototype.start=function(){this.init();},t.prototype.init=function(){this.tOfCreateSoldier=this.dataOfTower.get(this.level).intervalOfShoot,this.price=this.dataOfTower.get(this.level).upPrice,this.shootRange=this.dataOfTower.get(this.level).shootRange,this.refreshFrameAnim(),this.availableStation.set(1,cc.v2(0,-8)),this.availableStation.set(2,cc.v2(9,8)),this.availableStation.set(3,cc.v2(-9,8)),this.stationOfSoldier=this.getStationOfSoldier();},t.prototype.refreshFrameAnim=function(){this.BGFrameAnim.setFrameArray(this.towerFrames[this.level-1]),this.BGFrameAnim.setSpriteFrame(this.towerFrames[this.level-1][0]);},t.prototype.createSoldierPool=function(){this.soldierPool=new cc.NodePool();for(var e=0;e<this.maxNumOfSoldier;e++){var t=cc.instantiate(this.soldierPrefab);this.soldierPool.put(t);}},t.prototype.releaseSoldier=function(e){this.availableStationNo.push(e.stationNo),this.soldiers.delete(e.getUniqueId()),this.soldierPool.put(e.node);},t.prototype.destroySelf=function(){var e=this;this.soldiers.forEach(function(t){t.die(l.default.soldiersOfAlive,t),e.releaseSoldier(t);}),this.soldierPool.clear(),this.node.destroy();},t.prototype.onDestroy=function(){},t.prototype.upgrade=function(){4!==this.level&&(this.level++,this.tOfCreateSoldier=this.dataOfTower.get(this.level).intervalOfShoot,this.price=this.dataOfTower.get(this.level).upPrice,this.shootRange=this.dataOfTower.get(this.level).shootRange,this.refreshFrameAnim());},t.prototype.getPriceOfUpgrade=function(){return this.dataOfTower.get(this.level).upPrice;},t.prototype.getDataOfTower=function(){return this.dataOfTower;},t.prototype.getSalePrice=function(){var e=this,t=this.getDataOfTower().get(1).createPrice;return this.getDataOfTower().forEach(function(r){r.lv<e.level&&(t+=r.upPrice);}),t*this.getDataOfTower().get(this.level).rateOfSale;},t.prototype.autoOutSoldier=function(){this.creSoldEnable&&this.soldiers.size<this.maxNumOfSoldier&&(this.creSoldEnable=!1,this.scheduleOnce(this.outSoldier.bind(this),this.tOfCreateSoldier));},t.prototype.outSoldier=function(){this.BGFrameAnim.play(!1,!1,!1,function(){this.createSoldier(),this.BGFrameAnim.play(!1,!1,!0,function(){this.creSoldEnable=!0;}.bind(this));}.bind(this));},t.prototype.createSoldier=function(){var e=this.getSoldierInPool(),t=e.getComponent("soldier");this.personMap.addChild(e);var r=this.node.convertToWorldSpaceAR(this.outSoldierPos);r=this.personMap.convertToNodeSpaceAR(r),e.setPosition(r);var n=this.availableStationNo.pop(),o=this.availableStation.get(n),i=this.stationOfSoldier.add(o);return t.init(n,i,this.level,this),this.soldiers.set(t.getUniqueId(),t),l.default.soldiersOfAlive.set(t.getUniqueId(),t),t;},t.prototype.getSoldierInPool=function(){var e;return this.soldierPool.size()>0?(e=this.soldierPool.get()).opacity=255:e=cc.instantiate(this.soldierPrefab),e;},t.prototype.getStationOfSoldier=function(){var e=null,t=Number.MAX_VALUE,r=this.node.parent.convertToWorldSpaceAR(this.node.getPosition());return this.personMap.getComponent(s.default).pathMap.forEach(function(n,o){o%3==2&&n.forEach(function(n){var o=r.sub(n).mag();o<t&&(t=o,e=n);});}),e;},t.prototype.setStationOfSoldier=function(e){var t=this;this.stationOfSoldier=e,this.soldiers.forEach(function(e){e.stationNo;var r=t.availableStation.get(e.stationNo),n=t.stationOfSoldier.add(r);e.station=n,e.back();}.bind(this));},t.prototype.update=function(){this.autoOutSoldier();},i([p({type:cc.Prefab})],t.prototype,"soldierPrefab",void 0),i([p({tooltip:"\u51FA\u5175\u70B9, \u8282\u70B9\u5750\u6807"})],t.prototype,"outSoldierPos",void 0),i([p({type:[cc.SpriteFrame]})],t.prototype,"tower1",void 0),i([p({type:[cc.SpriteFrame]})],t.prototype,"tower2",void 0),i([p({type:[cc.SpriteFrame]})],t.prototype,"tower3",void 0),i([p({type:[cc.SpriteFrame]})],t.prototype,"tower4",void 0),i([u],t);}(cc.Component);r.default=d,cc._RF.pop();},{"../../../Logic/Game":"Game","../../monster/monsterFactory":"monsterFactory","./soldier":"soldier"}],builder:[function(e,t,r){"use strict";cc._RF.push(t,"a41detyOBVLHZsU59cvFaU2","builder");var _n61,o=this&&this.__extends||(_n61=function n(e,t){return(_n61=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n61(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../Logic/Game"),s=cc._decorator,l=s.ccclass,c=s.property,u=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.graphics=null,t.graphics2=null,t.canBuildFrame=[],t.canNotBuildFrame=[],t.verifyFrame=[],t.priceFrame=[],t.towerBgFrame=[],t.buildArrowTowerId=1,t.buildBarrackTowerId=2,t.buildMagiclanTowerId=3,t.buildArtilleryTowerId=4,t.upId=5,t.seletcEd=0,t.buildFace=null,t.tower=null,t.g1=null,t.g2=null,t.land=null,t.towerMap=null,t.levelScene=null,t.priceOfArrow=null,t.priceOfBarrack=null,t.priceOfMagiclan=null,t.priceOfArtillery=null,t.priceOfUpgrade=null,t.priceOfSale=null,t.timeOfFaceAction=.1,t.dataOfTower=null,t.playingOutBuildFace=!1,t.playingHiddenBuildFace=!1,t.graphicsCom=null,t.graphicsCom2=null,t.isBuildIng=!1,t.gatherNode=null,t.gatherNode2=null,t;}var r;return o(t,e),r=t,t.prototype.onLoad=function(){this.buildFace=this.node.getChildByName("buildFace"),this.gatherNode=this.node.getChildByName("gather"),this.g1=this.buildFace.getChildByName("g1"),this.g2=this.buildFace.getChildByName("g2"),this.upIconNode=this.g2.getChildByName("upgrade").getChildByName("mask").getChildByName("up"),this.upPriceIconNode=this.g2.getChildByName("upgrade").getChildByName("priceBg"),this.priceOfUpgrade=this.g2.getChildByName("upgrade").getChildByName("priceBg").getChildByName("price").getComponent(cc.Label),this.priceOfSale=this.g2.getChildByName("sale").getChildByName("priceBg").getChildByName("price").getComponent(cc.Label),this.gatherNode2=this.g2.getChildByName("gather"),this.land=this.node.getChildByName("land"),this.towerMap=cc.find("Canvas/Scene/UIROOT/Screen/UILevel/towerMap"),this.levelScene=cc.find("Canvas/Scene/UIROOT/Screen/UILevel").getComponent("UILevel"),this.dataOfTower=a.default.configMgr.tower,this.arrowTowerNode=this.g1.getChildByName("arrow").getChildByName("mask").getChildByName("buildIcon"),this.barrackTowerNode=this.g1.getChildByName("barrack").getChildByName("mask").getChildByName("buildIcon"),this.magiclanTowerNode=this.g1.getChildByName("magiclan").getChildByName("mask").getChildByName("buildIcon"),this.artilleryTowerNode=this.g1.getChildByName("artillery").getChildByName("mask").getChildByName("buildIcon"),this.arrowPriceNode=this.g1.getChildByName("arrow").getChildByName("priceBg"),this.barrackPriceNode=this.g1.getChildByName("barrack").getChildByName("priceBg"),this.magiclanPriceNode=this.g1.getChildByName("magiclan").getChildByName("priceBg"),this.artilleryPriceNode=this.g1.getChildByName("artillery").getChildByName("priceBg"),this.priceOfArrow=this.arrowPriceNode.getChildByName("price").getComponent(cc.Label),this.priceOfBarrack=this.barrackPriceNode.getChildByName("price").getComponent(cc.Label),this.priceOfMagiclan=this.magiclanPriceNode.getChildByName("price").getComponent(cc.Label),this.priceOfArtillery=this.artilleryPriceNode.getChildByName("price").getComponent(cc.Label);},t.prototype.start=function(){},t.prototype.init=function(e){this.graphicsCom=this.graphics.addComponent(cc.Graphics),this.graphicsCom.strokeColor=this.graphicsCom.fillColor=new cc.Color(0,100,0,50),this.graphicsCom2=this.graphics2.addComponent(cc.Graphics),this.graphicsCom2.strokeColor=this.graphicsCom2.fillColor=new cc.Color(0,100,0,50),this.num=e;},t.prototype.showBuildFace=function(){var e=this;this.playingOutBuildFace||(this.playingOutBuildFace=!0,this.node.zIndex=100,this.buildFace.active=!0,null===this.tower?(this.refreshBuildFace(),this.g1.active=!0):(this.refreshPriceOfUpOrSele(),this.tower.level,this.tower.maxLevel,this.g2.active=!0,this.drawShootRange(this.tower.shootRange),2===this.tower.getDataOfTower().get(this.tower.level).type?this.gatherNode2.active=!0:this.gatherNode2.active=!1),cc.tween(this.buildFace).to(this.timeOfFaceAction,{scale:1},{easing:"backOut"}).call(function(){e.playingOutBuildFace=!1;}).start());},t.prototype.refreshBuildFace=function(){var e=this.tower?this.tower.level:1,t=this.dataOfTower.get(1).get(e).upPrice,r=this.dataOfTower.get(2).get(e).upPrice,n=this.dataOfTower.get(3).get(e).upPrice,o=this.dataOfTower.get(4).get(e).upPrice;this.setLabelInCase(this.arrowTowerNode,this.arrowPriceNode,this.priceOfArrow,t<=this.levelScene.cash,t,0),this.setLabelInCase(this.barrackTowerNode,this.barrackPriceNode,this.priceOfBarrack,r<=this.levelScene.cash,r,1),this.setLabelInCase(this.artilleryTowerNode,this.artilleryPriceNode,this.priceOfArtillery,n<=this.levelScene.cash,n,2),this.setLabelInCase(this.magiclanTowerNode,this.magiclanPriceNode,this.priceOfMagiclan,o<=this.levelScene.cash,o,3);},t.prototype.refreshPriceOfUpOrSele=function(){if(null!==this.tower){var e=this.tower.getDataOfTower(),t=e.get(this.tower.level).upPrice;if(this.tower.level>=e.length)this.setLabelInCase(this.upIconNode,this.upPriceIconNode,this.priceOfUpgrade,!1,t,4);else{var r=!!e.has(this.tower.level+1)&&e.get(this.tower.level+1).upPrice<=this.levelScene.cash;this.setLabelInCase(this.upIconNode,this.upPriceIconNode,this.priceOfUpgrade,r,t,4);}this.priceOfSale.string=Math.floor(this.tower.getSalePrice()).toString();}else cc.error("[ERROR] \u5347\u7EA7\u6216\u5356\u5854\u65F6\uFF0C\u53D1\u73B0\u5854\u4E3Anull\u3002\u8BF7\u5904\u7406\uFF01");},t.prototype.setLabelInCase=function(e,t,r,n,o,i){r.string=o.toString(),n?(e.getComponent(cc.Sprite).spriteFrame=this.canBuildFrame[i],t.getComponent(cc.Sprite).spriteFrame=this.priceFrame[0]):(e.getComponent(cc.Sprite).spriteFrame=this.canNotBuildFrame[i],t.getComponent(cc.Sprite).spriteFrame=this.priceFrame[1]);},t.prototype.hiddenBuildFace=function(){var e=this;this.playingHiddenBuildFace||(this.playingHiddenBuildFace=!0,cc.tween(this.buildFace).to(this.timeOfFaceAction,{scale:0},{easing:"backIn"}).call(function(){e.node.zIndex=0,e.buildFace.active=!1,e.g1.active=!1,e.g2.active=!1,e.playingHiddenBuildFace=!1,e.seletcEd=0,e.graphicsCom.clear(),e.graphicsCom2.clear(),e.land.getComponent(cc.Sprite).spriteFrame=e.towerBgFrame[4];}.bind(this)).start());},t.prototype.buildArrowTower=function(){var e=this.dataOfTower.get(1).get(1),t=e.createPrice;if(this.seletcEd===this.buildArrowTowerId)this.levelScene.cash<t||this.buildTower(r.arrowTower,"arrowTower",t);else{this.seletcEd=this.buildArrowTowerId,this.refreshBuildFace(),this.land.getComponent(cc.Sprite).spriteFrame=this.towerBgFrame[0],this.arrowTowerNode.getComponent(cc.Sprite).spriteFrame=this.levelScene.cash<t?this.verifyFrame[1]:this.verifyFrame[0];var n=Number(e.shootRange);this.drawShootRange(n);}},t.prototype.buildBarrackTower=function(){var e=this.dataOfTower.get(2).get(1),t=e.createPrice;if(this.seletcEd===this.buildBarrackTowerId)this.levelScene.cash<t||this.buildTower(r.barrackTower,"barrack",t);else{this.seletcEd=this.buildBarrackTowerId,this.refreshBuildFace(),this.land.getComponent(cc.Sprite).spriteFrame=this.towerBgFrame[1],this.barrackTowerNode.getComponent(cc.Sprite).spriteFrame=this.levelScene.cash<t?this.verifyFrame[1]:this.verifyFrame[0];var n=Number(e.shootRange);this.drawShootRange(n);}},t.prototype.buildArtilleryTower=function(){var e=this.dataOfTower.get(3).get(1),t=e.createPrice;if(this.seletcEd===this.buildArtilleryTowerId)this.levelScene.cash<t||this.buildTower(r.artilleryTower,"artilleryTower",t);else{this.seletcEd=this.buildArtilleryTowerId,this.refreshBuildFace(),this.land.getComponent(cc.Sprite).spriteFrame=this.towerBgFrame[3],this.artilleryTowerNode.getComponent(cc.Sprite).spriteFrame=this.levelScene.cash<t?this.verifyFrame[1]:this.verifyFrame[0];var n=Number(e.shootRange);this.drawShootRange(n);}},t.prototype.buildMagiclanTower=function(){var e=this.dataOfTower.get(4).get(1),t=e.createPrice;if(this.seletcEd===this.buildMagiclanTowerId)this.levelScene.cash<t||this.buildTower(r.magiclanTower,"magiclanTower",t);else{this.seletcEd=this.buildMagiclanTowerId,this.refreshBuildFace(),this.land.getComponent(cc.Sprite).spriteFrame=this.towerBgFrame[2],this.magiclanTowerNode.getComponent(cc.Sprite).spriteFrame=this.levelScene.cash<t?this.verifyFrame[1]:this.verifyFrame[0];var n=Number(e.shootRange);this.drawShootRange(n);}},t.prototype.buildTower=function(e,t,n){return!this.isBuildIng&&(this.isBuildIng=!0,r.prefabMap.has(e)?this.buildTower2(r.prefabMap.get(e),t,n):(cc.log("\u5854 Prefab \u6CA1\u6709\u52A0\u8F7D "+e+"\uFF0C\u8BF7\u5148\u52A0\u8F7D\uFF01"),void(this.isBuildIng=!1)));},t.prototype.buildTower2=function(e,t,n){try{return!!this.levelScene.subCash(n)&&(this.tower=cc.instantiate(e).getComponent(t),this.tower.node.setPosition(this.node.getPosition()),this.towerMap.addChild(this.tower.node,1),this.land.active=!1,this.hiddenBuildFaceImmediately(),e.name,r.barrackTower,!0);}catch(o){return cc.error("\u5EFA\u5854\uFF1A"+o),!1;}finally{this.isBuildIng=!1;}},t.prototype.saleTower=function(){this.levelScene.addCash(this.tower.getSalePrice()),this.deleteTower(),this.hiddenBuildFaceImmediately(),this.graphicsCom.clear();},t.prototype.upTower=function(){var e=this.tower.getDataOfTower();if(this.tower.level!==e.size){var t=this.tower.getPriceOfUpgrade();if(this.upId==this.seletcEd)this.levelScene.subCash(t)&&(this.tower.upgrade(),this.seletcEd=0,this.hiddenBuildFace());else{this.seletcEd=this.upId;var r=this.levelScene.cash;this.upIconNode.getComponent(cc.Sprite).spriteFrame=r<t?this.verifyFrame[1]:this.verifyFrame[0];var n=e.get(this.tower.level+1).shootRange;this.drawShootRange2(n);}}else cc.log("\u5DF2\u5230\u6700\u9AD8\u7EA7\uFF01");},t.prototype.hiddenBuildFaceImmediately=function(){this.node.zIndex=0,this.seletcEd=0,this.buildFace.scale=0,this.buildFace.active=!1,this.g1.active=!1,this.g2.active=!1,this.graphicsCom.clear(),this.graphicsCom2.clear();},t.prototype.deleteTower=function(){null!==this.tower&&(this.tower.destroySelf(),this.graphicsCom.clear(),this.graphicsCom2.clear(),this.tower=null,this.land.active=!0,this.land.getComponent(cc.Sprite).spriteFrame=this.towerBgFrame[4]);},t.prototype.drawShootRange=function(e){this.graphicsCom.clear(),this.graphicsCom.circle(0,0,e),this.graphicsCom.stroke(),this.graphicsCom.fill();},t.prototype.drawShootRange2=function(e){this.graphicsCom2.clear(),this.graphicsCom2.circle(0,0,e),this.graphicsCom2.stroke(),this.graphicsCom2.fill();},t.prototype.gather=function(){this.hiddenBuildFaceImmediately();var e=this.tower.shootRange;this.drawShootRange(e),this.levelScene.node.on(cc.Node.EventType.TOUCH_START,function(t){var r=t.getLocation(),n=this.node.convertToNodeSpaceAR(r);this.gatherNode.setPosition(n),this.gatherNode.active=!0,this.gatherNode.opacity=255,this.gatherNode.scale=1;var o=this.node.parent.getPosition().sub(n).mag();cc.log("this.node.parent.getPosition():"+this.node.parent.getPosition()+",len:"+o+",shootRange\uFF1A"+e),o>e?this.gatherNode.getComponent(cc.Animation).play("gather_2"):(this.hiddenBuildFaceImmediately(),this.levelScene.node.off(cc.Node.EventType.TOUCH_START),this.tower.setStationOfSoldier(r),this.gatherNode.getComponent(cc.Animation).play("gather_1"));}.bind(this));},t.prototype.onDestroy=function(){console.log("\u9500\u6BC1 Builder");},t.prefabMap=new Map(),t.arrowTower="arrowTower",t.barrackTower="barrack",t.magiclanTower="magiclanTower",t.artilleryTower="artilleryTower",i([c({type:cc.Node,tooltip:"\u753B\u56FE"})],t.prototype,"graphics",void 0),i([c({type:cc.Node,tooltip:"\u753B\u56FE2"})],t.prototype,"graphics2",void 0),i([c({type:[cc.SpriteFrame],tooltip:"\u53EF\u4EE5\u5EFA\u9020\u65F6\u7684"})],t.prototype,"canBuildFrame",void 0),i([c({type:[cc.SpriteFrame],tooltip:"\u4E0D\u80FD\u5EFA\u9020\u65F6\u7684"})],t.prototype,"canNotBuildFrame",void 0),i([c({type:[cc.SpriteFrame],tooltip:"\u786E\u8BA4"})],t.prototype,"verifyFrame",void 0),i([c({type:[cc.SpriteFrame],tooltip:"\u4EF7\u683C\u80CC\u666F"})],t.prototype,"priceFrame",void 0),i([c({type:[cc.SpriteFrame],tooltip:"\u5854\u80CC\u666F"})],t.prototype,"towerBgFrame",void 0),r=i([l],t);}(cc.Component);r.default=u,cc._RF.pop();},{"../Logic/Game":"Game"}],creature:[function(e,t,r){"use strict";cc._RF.push(t,"eff2dfpDpVJZIVXft5Z35uY","creature"),Object.defineProperty(r,"__esModule",{value:!0}),r.WalkState=r.CreatureState=void 0;var n,o=e("../ai/base/AIState"),i=e("../common/frameAnimation"),a=e("../common/module/utils"),s=cc._decorator,l=s.ccclass,c=s.property;(function(e){e[e.idle=0]="idle",e[e.tracking=1]="tracking",e[e.attacking=2]="attacking",e[e.back=3]="back";})(r.CreatureState||(r.CreatureState={})),function(e){e[e.Down=0]="Down",e[e.left=1]="left",e[e.up=2]="up",e[e.right=3]="right";}(n=r.WalkState||(r.WalkState={}));var u=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.takeOverControl=!0,t.cHP=null,t.maxHp=null,t.speedOfMove=null,t.intervalOfAttack=null,t.aggressivity=null,t.rangeOfAttack=null,t.rangeOfInvestigate=null,t.intervalOfThink=1,t.bloodBar=null,t.frameAnim=null,t.creatureAi=null,t._move=null,t.stateOfFA=null,t.isAlive=!1,t.state=o.AIState.IDLE,t.dTime=t.intervalOfThink,t;}return __extends(t,e),t.prototype.getUniqueId=function(){return this.uniqueId;},t.prototype.initCreature=function(){this.state=o.AIState.IDLE,this.isAlive=!0,this.uniqueId=a.default.getUniqueId();},t.prototype.move=function(e,t,r,n){void 0===t&&(t=null),void 0===r&&(r=null),void 0===n&&(n=0);var o=this.node.parent.convertToNodeSpaceAR(e),i=this.node.getPosition(),a=o.sub(i);null===r&&(r=a.mag()/this.speedOfMove),this._move.moveTo(a,r,t,n);},t.prototype.playDie=function(e,t){switch(void 0===t&&(t=null),this.state){case o.AIState.CHASE:this.stopTrack();case o.AIState.ATTACK:this.stopAttack();break;case o.AIState.BACK:this.stopBack();}this.frameAnim.setFrameArray(e),this.frameAnim.play(!1,!1,!1,function(){cc.tween(this.node).to(1,{opacity:0}).call(function(){t();}.bind(this)).start();}.bind(this));},t.prototype.die=function(e,t){this.isAlive=!1,e.delete(t.uniqueId);},t.prototype.updateDir=function(e){var t=this.getWPos();e.x>t.x?this.node.scaleX=1:this.node.scaleX=-1;},t.prototype.getWPos=function(){return this.node.parent.convertToWorldSpaceAR(this.node.getPosition());},t.prototype.injure=function(e){0!==this.cHP&&(this.cHP-=e,this.cHP<0&&(this.cHP=0));},t.prototype.refreshBloodBar=function(){var e=this.cHP/this.maxHp;this.bloodBar.progress=e;},t.prototype.getWalkDirection=function(e){var t=this.getDegree(e);return t>30&&t<=120?n.up:t>120&&t<=210?n.left:t>210&&t<=300?n.Down:n.right;},t.prototype.getAttackDirection=function(e){var t=this.getDegree(e);return t>90&&t<=270?n.left:n.right;},t.prototype.getAngle=function(e){for(;e<0;)e+=360;return e%360;},t.prototype.getDegree=function(e){var t=Math.atan2(e.y,e.x);return this.getAngle(180*t/Math.PI);},t.prototype.getCurrentHp=function(){return this.cHP;},t.prototype.getMaxHp=function(){return this.maxHp;},t.prototype.update=function(e){try{if(!this.isAlive)return;if(!this.takeOverControl)return;this.dTime+=e,this.dTime>=this.intervalOfThink&&(this.dTime-=this.intervalOfThink,this.creatureAi&&this.creatureAi.exec()),this._move.refreshMove(e),this.refreshState();}catch(t){cc.error("creature error:",t);}},__decorate([c({type:cc.ProgressBar})],t.prototype,"bloodBar",void 0),__decorate([c({type:i.default})],t.prototype,"frameAnim",void 0),__decorate([l],t);}(cc.Component);r.default=u,cc._RF.pop();},{"../ai/base/AIState":"AIState","../common/frameAnimation":"frameAnimation","../common/module/utils":"utils"}],frameAnimation:[function(e,t,r){"use strict";cc._RF.push(t,"fd612rCcO5GqopQOUeviCbD","frameAnimation");var _n62,o=this&&this.__extends||(_n62=function n(e,t){return(_n62=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n62(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=cc._decorator,s=a.ccclass,l=a.property,c=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.playSpeed=.1,t.spriteFrames=[],t.idle=null,t.playOnLoad=!1,t.sprite=null,t.isPlay=!1,t.nextIndex=0,t.timeSum=0,t.backFunc=null,t.isLoop=!1,t.isInvertedPlay=!1,t.isFirstFrameInEnd=!0,t;}return o(t,e),t.prototype.onLoad=function(){this.sprite=this.node.getComponent(cc.Sprite);},t.prototype.start=function(){this.playOnLoad&&this.play(!0);},t.prototype.play=function(e,t,r,n){void 0===t&&(t=!0),void 0===r&&(r=!1),void 0===n&&(n=null),this.isLoop=e,this.backFunc=n,this.isFirstFrameInEnd=t,this.nextIndex=0,this.timeSum=0,this.isInvertedPlay=r,this.isInvertedPlay&&this.spriteFrames.reverse(),this.setSpriteFrame(this.spriteFrames[this.nextIndex++]),this.isPlay=!0;},t.prototype.stop=function(){this.isPlay=!1,null===this.idle?this.sprite.spriteFrame=this.spriteFrames[0]:this.sprite.spriteFrame=this.idle;},t.prototype.pause=function(){this.isPlay=!1;},t.prototype.continue=function(){this.isPlay=!0;},t.prototype.setIdle=function(e){this.idle=e;},t.prototype.setSpriteFrame=function(e){this.sprite.spriteFrame=e;},t.prototype.setFrameArray=function(e){this.spriteFrames=[];for(var t=0;t<e.length;t++)this.spriteFrames.push(e[t]);},t.prototype.getSpriteFrame=function(){return this.sprite.spriteFrame;},t.prototype.getDuration=function(){return this.playSpeed*this.spriteFrames.length;},t.prototype.update=function(e){if(this.isPlay&&(this.timeSum+=e,this.timeSum>=this.playSpeed&&(this.sprite.spriteFrame=this.spriteFrames[this.nextIndex++],this.timeSum=0,this.nextIndex>=this.spriteFrames.length))){if(!this.isLoop)return this.isPlay=!1,this.idle?this.sprite.spriteFrame=this.idle:this.isFirstFrameInEnd&&(this.sprite.spriteFrame=this.spriteFrames[0]),this.isInvertedPlay&&(this.spriteFrames.reverse(),this.isInvertedPlay=!1),void(null!==this.backFunc&&this.backFunc());this.nextIndex=0;}},i([l({displayName:"\u64AD\u653E\u901F\u5EA6",tooltip:"\u591A\u5C11\u79D2\u64AD\u653E\u4E00\u5E27"})],t.prototype,"playSpeed",void 0),i([l({type:[cc.SpriteFrame],tooltip:"\u5E27\u56FE\u7247"})],t.prototype,"spriteFrames",void 0),i([l({type:cc.SpriteFrame,tooltip:"\u52A8\u753B\u64AD\u653E\u5B8C\u540E\u7684\u7981\u6B62\u72B6\u6001\u7684\u56FE\u7247\uFF0C\u5982\u679C\u6CA1\u6709\u5C31\u4F1A\u663E\u793A\u7B2C\u4E00\u5E27"})],t.prototype,"idle",void 0),i([l({})],t.prototype,"playOnLoad",void 0),i([s],t);}(cc.Component);r.default=c,cc._RF.pop();},{}],gameDataManager:[function(e,t,r){"use strict";cc._RF.push(t,"6ae87mdjG1K8KqpOrD6pjkT","gameDataManager"),Object.defineProperty(r,"__esModule",{value:!0}),r.User=void 0;var n=e("./utils"),o=e("./storageManager"),i=function(){function e(e){this.initUserData={username:"\u65E0",levelsReview:[],currentHaveStarNum:0,skillsLevel:[0,0,0,0,0,0],reward:!1},this.userData=null,this.userData=o.default.ins.getData("userData:"+e),n.default.log(this.userData),this.userData?this.userData=JSON.parse(this.userData):(this.userData=this.initUserData,this.userData.username=e);}return e.prototype.getUsername=function(){return this.userData.username;},e.prototype.resetSkill=function(){this.userData.skillsLevel.fill(0),this.userData.currentHaveStarNum=this.getStarSum();},e.prototype.getCurrentHaveStarNum=function(){return this.userData.currentHaveStarNum;},e.prototype.subHavedStar=function(e){this.userData.currentHaveStarNum-=e;},e.prototype.addHavedStar=function(e){this.userData.currentHaveStarNum+=e;},e.prototype.getStarSum=function(){if(null!==this.userData){for(var e=0,t=0;t<this.userData.levelsReview.length;t++)e+=this.userData.levelsReview[t];return e;}},e.prototype.getRushLevelsSum=function(){if(null!==this.userData)return this.userData.levelsReview.length;},e.prototype.getLevelsReview=function(){if(null!==this.userData)return this.userData.levelsReview;},e.prototype.setLevelReview=function(e,t){if(e>this.userData.rushLevelsSum)this.userData.rushLevelsSum=e;else{if(void 0===this.userData.levelsReview[e])this.userData.levelsReview[e]=t,this.addHavedStar(t);else if(this.userData.levelsReview[e]<t){var r=t-this.userData.levelsReview[e];this.userData.levelsReview[e]=t,this.addHavedStar(r);}this.preseverData();}},e.prototype.getSkillsLevel=function(){if(null!==this.userData)return this.userData.skillsLevel;},e.prototype.preseverData=function(){o.default.ins.storageData("userData:"+this.userData.username,JSON.stringify(this.userData)),console.log("\u4FDD\u5B58\u7528\u6237\u6570\u636E:",this.userData);},e.prototype.getReward=function(){return this.userData.reward;},e.prototype.setReward=function(e){this.userData.reward=e;},e;}();r.User=i;var a=function(){function e(){}return e.init=function(){var t=e.getAccountName();this.currentUser=new i(t);},e.getAccountName=function(){var e=o.default.ins.getData("accountName");return e?e=e:(e=new Date().getTime()+"_"+Math.floor(100*Math.random()),o.default.ins.storageData("accountName",e)),e;},e.getCurrentUser=function(){return this.currentUser;},e.setCurrentUser=function(e){this.currentUser=e;},e.delUser=function(e){o.default.ins.removeData("userData:"+e);},e.preserveGameData=function(){this.getCurrentUser().preseverData();},e.currentUser=null,e.ls=cc.sys.localStorage,e;}();r.default=a,cc._RF.pop();},{"./storageManager":"storageManager","./utils":"utils"}],levelDataManager:[function(e,t,r){"use strict";cc._RF.push(t,"048a38YZ0JHh7ULHzbwxqf+","levelDataManager"),Object.defineProperty(r,"__esModule",{value:!0}),r.Level=void 0;var n=function(){function e(){}return e.initLevelData=function(e){for(var t,r=0,n=e;r<n.length;r++){t=n[r];var o=this.initLevel(t);this.levelDatas.push(o);}console.log("\u5173\u5361\u4FE1\u606F:",this.levelDatas);},e.initLevel=function(e){var t=new o();return t.roadNum=e.roadNum,t.posOfBuilders=e.posOfBuilders,t.noOfRound=e.noOfRound,t.timeOfRound=e.timeOfRound,t.stationOfSoldier=e.stationOfSoldier,t;},e.getLevelData=function(e){return this.levelDatas[e-1];},e.levelDatas=[],e;}();r.default=n;var o=function o(){};r.Level=o,cc._RF.pop();},{}],magiclanBullet:[function(e,t,r){"use strict";cc._RF.push(t,"4b9a4I8TTtBsL72juFLMOm2","magiclanBullet"),Object.defineProperty(r,"__esModule",{value:!0});var n=cc._decorator,o=n.ccclass,i=(n.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.isFallFloor=!1,t.tower=null,t;}return __extends(t,e),t.prototype.onLoad=function(){this.tower=this.node.parent.getComponent("magiclanTower");},t.prototype.start=function(){},t.prototype.init=function(e){this.attack=e;},t.prototype.moveTo=function(e,t,r){var n=this.node.parent.convertToNodeSpaceAR(e),o=this.node.parent.convertToNodeSpaceAR(t),i=o.sub(n),a=n.add(cc.v2(i.x/3,i.y/2)),s=Math.pow(Math.pow(i.x,2)+Math.pow(i.y,2),.5)/3,l=cc.v2(a.x,a.y+s);e.x===t.x&&(l.x+=30),this.node.setPosition(n);var c=cc.bezierTo(r,[n,l,o]),u=cc.fadeOut(2),p=cc.callFunc(function(){this.destroySelf();},this);cc.tween(this.node).sequence(c,u,p).start();},t.prototype.destroySelf=function(){this.tower.releaseBullt(this.node);},t.prototype.onCollisionEnter=function(e){if(!this.isFallFloor){var t=e.node;if("Enemy"===t.group){this.node.stopAllActions();var r=t.getComponent("monster");r.injure(this.attack);try{this.tower&&this.tower.tryTriggerLightningChain&&this.tower.tryTriggerLightningChain(r.getWPos(),this.attack,t);}catch(n){console.warn("tryTriggerLightningChain error",n);}this.destroySelf();}}},__decorate([o],t);}(cc.Component));r.default=i,cc._RF.pop();},{}],magiclanTower:[function(e,t,r){"use strict";cc._RF.push(t,"faf39emRepGoLTsKitSfC/j","magiclanTower"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../../../ai/base/AIState"),o=e("../../../Logic/Game"),i=e("../../monster/monsterFactory"),a=e("../../../Logic/lightning/LightningChain"),s=cc._decorator,l=s.ccclass,c=s.property,u=function(){function e(){this.frames=[];}return __decorate([c({type:[cc.SpriteFrame]})],e.prototype,"frames",void 0),__decorate([l("MagiclanFrames")],e);}(),p=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.offsetY=[],t.framesArray=[],t.magiclanFrames=[],t.bulletPrefab=null,t.PosOfShoot=null,t.magiclanAF=null,t.towerAF=null,t.bg=null,t.level=1,t.maxLevel=4,t.lightningChainChance=0,t.lightningChainDamageRatio=.4,t.lightningChainMaxChains=0,t.lightningChainRange=0,t.toward=!1,t.isShoot=!1,t.wPos=null,t.poolOfBullet=null,t;}return __extends(t,e),t.prototype.onLoad=function(){this.magiclanAF=this.node.getChildByName("magiclan").getComponent("frameAnimation"),this.towerAF=this.node.getChildByName("bg").getComponent("frameAnimation"),this.bg=this.node.getChildByName("bg"),this.dataOfTower=o.default.configMgr.getDataOfMagiclan(),this.createPoolOfBullet(),cc.log("\u9B54\u6CD5\u5854onload  magiclanTower.");},t.prototype.start=function(){this.wPos=this.node.parent.convertToWorldSpaceAR(this.node.getPosition()),this.wPOfShoot=this.PosOfShoot.parent.convertToWorldSpaceAR(this.PosOfShoot.getPosition()),this.init();},t.prototype.init=function(){this.attack=this.dataOfTower.get(this.level).attack,this.speedOfShoot=this.dataOfTower.get(this.level).intervalOfShoot,this.speedOfBullet=this.dataOfTower.get(this.level).speedOfBullet,this.shootRange=this.dataOfTower.get(this.level).shootRange,this.price=this.dataOfTower.get(this.level).upPrice;var e=this.dataOfTower.get(this.level)||{};this.lightningChainChance="number"==typeof e.lightningChainChance?e.lightningChainChance:0,this.lightningChainDamageRatio="number"==typeof e.lightningChainDamageRatio?e.lightningChainDamageRatio:.4,this.lightningChainMaxChains="number"==typeof e.lightningChainMaxChains?e.lightningChainMaxChains:0,this.lightningChainRange="number"==typeof e.lightningChainRange?e.lightningChainRange:0,this.initMagiclanAF(),this.initTowerAF();},t.prototype.createPoolOfBullet=function(){if(null===this.poolOfBullet){this.poolOfBullet=new cc.NodePool();for(var e=0;e<1;e++)this.poolOfBullet.put(cc.instantiate(this.bulletPrefab));}},t.prototype.getBullet=function(){var e=null;return(e=this.poolOfBullet.size()>0?this.poolOfBullet.get():cc.instantiate(this.bulletPrefab)).opacity=255,e;},t.prototype.releaseBullt=function(e){this.poolOfBullet.put(e);},t.prototype.clearPoolOfBullet=function(){this.poolOfBullet.clear();},t.prototype.initMagiclanAF=function(){var e;e=4===this.level?2:0,this.toward&&e++,this.magiclanAF.setFrameArray(this.magiclanFrames[e].frames),this.magiclanAF.setSpriteFrame(this.magiclanFrames[e].frames[0]),this.playTOfShoot=this.magiclanAF.getDuration(),this.magiclanAF.node.setPosition(this.offsetY[this.level-1]);},t.prototype.changeToward=function(e){e!==this.toward&&(this.toward=e,this.initMagiclanAF());},t.prototype.initTowerAF=function(){this.towerAF.setFrameArray(this.framesArray[this.level-1].frames),this.towerAF.setSpriteFrame(this.framesArray[this.level-1].frames[0]);},t.prototype.shoot=function(e){if(!this.isShoot){this.isShoot=!0;var t=this.node.convertToWorldSpaceAR(this.magiclanAF.node.getPosition()),r=e.getWPos().sub(t),o=this.getDegree2(r);this.toward=o>=0&&o<=180,this.initMagiclanAF(),this.towerAF.play(!1),this.magiclanAF.play(!1,!0,!1,function(){var t,r;if(e.state===n.AIState.BACK){var o=this.forecastMovePos(e);if(!o)return;t=cc.v2(o[0],o[1]),r=o[2];}else r=this.wPOfShoot.sub(e.getWPos()).mag()/this.speedOfBullet,t=e.getWPos();this.createBullet().moveTo(this.wPOfShoot,t,r),this.coolingShoot();}.bind(this));}},t.prototype.getAngle=function(e){for(;e<0;)e+=360;return e%360;},t.prototype.getDegree2=function(e){var t=Math.atan2(e.y,e.x);return this.getAngle(180*t/Math.PI);},t.prototype.coolingShoot=function(){this.scheduleOnce(function(){this.isShoot=!1;}.bind(this),this.speedOfShoot);},t.prototype.createBullet=function(){var e=this.getBullet(),t=e.getComponent("magiclanBullet");return this.node.addChild(e),t.init(this.attack),t;},t.prototype.destroySelf=function(){this.clearPoolOfBullet(),this.node.destroy();},t.prototype.onDestroy=function(){},t.prototype.upgrade=function(){4!==this.level&&(this.level++,this.init());},t.prototype.getPriceOfUpgrade=function(){return this.dataOfTower.get(this.level).upPrice;},t.prototype.getDataOfTower=function(){return this.dataOfTower;},t.prototype.getOrCreateLightningChain=function(){var e=this.node.getComponent(a.default);return e||(e=this.node.addComponent(a.default)),e;},t.prototype.selectLightningChainTargets=function(e,t,r,n){for(var o=[],a=new Set(),s=e.clone(),l=function l(){var e=null,r=1/0;if(i.default.monstersOfAlive.forEach(function(o){if(o&&o.node&&o.node!==n&&!a.has(o.node)){var i=o.getWPos(),l=cc.Vec2.distance(s,i);l<=t&&l<r&&(r=l,e=o.node);}}),!e)return"break";o.push(e),a.add(e);var l=e.getComponent("monster");s=l?l.getWPos():e.parent.convertToWorldSpaceAR(e.getPosition());};o.length<r&&"break"!==l(););return o;},t.prototype.tryTriggerLightningChain=function(e,t,r){if(!(Math.random()>=this.lightningChainChance||this.lightningChainMaxChains<=0)){var n=this.selectLightningChainTargets(e,this.lightningChainRange||this.shootRange,this.lightningChainMaxChains,r);if(0!==n.length){var o=this.getOrCreateLightningChain();o.targets=n,o.triggerFromWorldPos(e);var i=Math.max(1,Math.floor(t*this.lightningChainDamageRatio));n.forEach(function(e){var t=e.getComponent("monster");t&&t.injure(i);});}}},t.prototype.getSalePrice=function(){var e=this,t=this.getDataOfTower().get(1).createPrice;return this.getDataOfTower().forEach(function(r){r.lv<e.level&&(t+=r.upPrice);}),t*this.getDataOfTower().get(this.level).rateOfSale;},t.prototype.inShootRange=function(e){return this.wPos.sub(e).mag()<=this.shootRange;},t.prototype.forecastMovePos=function(e){var t=e.getWPos().sub(this.wPOfShoot).mag()/this.speedOfBullet,r=e.getPosInTime(t);return r?[r.x,r.y,t]:null;},t.prototype.selectBestTarget=function(){var e=this,t=null,r=-1;return i.default.monstersOfAlive.forEach(function(n){if(n&&n.node&&e.inShootRange(n.getWPos())){var o=n.getPathProgress();o>r&&(r=o,t=n);}}),t;},t.prototype.update=function(){if(!this.isShoot){var e=this.selectBestTarget();e&&this.shoot(e);}},__decorate([c({type:[cc.Vec2],tooltip:"\u5404\u7B49\u7EA7\u7684\u6CD5\u5E08\u7684Y\u5750\u6807",displayName:"\u5404\u7B49\u7EA7\u7684\u6CD5\u5E08\u7684Y\u5750\u6807"})],t.prototype,"offsetY",void 0),__decorate([c({type:[u],tooltip:"\u5854\u7684\u5E27\u56FE\u7247",displayName:"\u5854\u7684\u5E27\u56FE\u7247"})],t.prototype,"framesArray",void 0),__decorate([c({type:[u],tooltip:"\u6CD5\u5E08\u7684\u5E27\u56FE\u7247",displayName:"\u6CD5\u5E08\u7684\u5E27\u56FE\u7247"})],t.prototype,"magiclanFrames",void 0),__decorate([c({type:cc.Prefab,tooltip:"\u5B50\u5F39",displayName:"\u5B50\u5F39"})],t.prototype,"bulletPrefab",void 0),__decorate([c({type:cc.Node,tooltip:"\u5B50\u5F39\u51FA\u53D1\u8282\u70B9",displayName:"\u5B50\u5F39\u51FA\u53D1\u8282\u70B9"})],t.prototype,"PosOfShoot",void 0),__decorate([l],t);}(cc.Component);r.default=p,cc._RF.pop();},{"../../../Logic/Game":"Game","../../../Logic/lightning/LightningChain":"LightningChain","../../../ai/base/AIState":"AIState","../../monster/monsterFactory":"monsterFactory"}],monsterFactory:[function(e,t,r){"use strict";cc._RF.push(t,"fe408t71SRIeYSayhsudyzg","monsterFactory"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../../common/animationPath"),o=e("../../Logic/Game"),i=e("../../UIFrame/CocosHelper"),a=cc._decorator,s=a.ccclass,l=a.property,c=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.animationPath=null,t.creMonList=[],t.cT=0,t.poolOfMonster=new Map(),t.roadNum=null,t.pathMap=new Map(),t;}var r;return __extends(t,e),r=t,t.initPrefab=function(){for(var e=["monster0","monster1","monster2","monster3","monster4"],t=function t(_t){var n=e[_t],o="common/"+n;i.default.loadAssetFromBundleSync("prefabs",o,cc.Prefab).then(function(e){r.monsterPrefab.set(n,e);});},n=0;n<e.length;n++)t(n);},t.prototype.onLoad=function(){},t.prototype.initDate=function(){this.poolOfMonster.clear(),r.monstersOfAlive.clear(),this.creMonList=[],this.cT=0;},t.prototype.initPath=function(e){this.roadNum=e;for(var t=1;t<=e;t++)this.pathMap.set(t,this.animationPath.getWorldPath("road"+t,16));},t.prototype.createMonster=function(e){this.creMonList.push(e);},t.prototype.clearMonsters=function(){r.monstersOfAlive.forEach(function(e){e.die(r.monstersOfAlive,e),e.releaseSelf();});},t.prototype.destroyMonster=function(e){this.poolOfMonster.has(e.monsterNo)&&this.poolOfMonster.get(e.monsterNo).put(e.node),this.node.removeChild(e.node);},t.prototype._createMonster=function(e){this.poolOfMonster.has(e)||this.poolOfMonster.set(e,new cc.NodePool());var t,n=this.poolOfMonster.get(e);if(n.size()>0)(t=n.get()).opacity=255;else{var i=o.default.configMgr.getMonster(e);t=cc.instantiate(r.monsterPrefab.get(i.res));}var a=t.getComponent("monster");this.node.addChild(t),a.init(e,this.pathMap.get(this.getRandomNumber(1,this.roadNum)),this),r.monstersOfAlive.set(a.getUniqueId(),a);},t.prototype.getRandomNumber=function(e,t){return e+Math.floor(Math.random()*(t-e+1));},t.prototype.update=function(e){this.creMonList.length>0&&(this.cT+=e,this.cT>1&&(this.cT=0,this._createMonster(this.creMonList.shift())));},t.monstersOfAlive=new Map(),t.monsterPrefab=new Map(),__decorate([l({type:n.default})],t.prototype,"animationPath",void 0),r=__decorate([s],t);}(cc.Component);r.default=c,cc._RF.pop();},{"../../Logic/Game":"Game","../../UIFrame/CocosHelper":"CocosHelper","../../common/animationPath":"animationPath"}],monster:[function(e,t,r){"use strict";cc._RF.push(t,"88ea4NumMZGd5gFC7814wew","monster"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../../ai/base/AIState"),o=e("../../ai/MonsterAi"),i=e("../../common/module/utils"),a=e("../../common/move"),s=e("../../Logic/Game"),l=e("../../UIConfig"),c=e("../../UIFrame/UIManager"),u=e("../creature"),p=e("./monsterFactory"),d=cc._decorator,f=d.ccclass,h=d.property,y=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.attackFrame=[],t.deadFrame=[],t.downWalkFrames=[],t.rightWalkFrames=[],t.upWalkFrames=[],t.monsterFactory=null,t.levelScene=null,t.monsterNo=null,t.monsterData=null,t.path=null,t.pathTime=[],t.pathIndex=0,t.moveInPath=!0,t.isAttacking=!1,t;}return __extends(t,e),t.prototype.onLoad=function(){},t.prototype.start=function(){console.log("\u51FA\u602Aid:"+this.monsterNo);},t.prototype.init=function(e,t,r){this._move=new a.default(this.node),this.creatureAi=new o.default(this),this.levelScene=c.default.getInstance().getForm(l.default.UILevel.prefabUrl),this.monsterFactory=r,this.monsterNo=e,this.monsterData=s.default.configMgr.getMonster(e),this.maxHp=this.cHP=this.monsterData.hp,this.speedOfMove=this.monsterData.speedOfMove,this.intervalOfAttack=this.monsterData.intervalOfAttack,this.aggressivity=this.monsterData.aggressivity,this.rangeOfAttack=this.monsterData.rangeOfAttack,this.rangeOfInvestigate=this.monsterData.rangeOfInvestigate,this.intervalOfThink=this.monsterData.intervalOfThink,this.path=t,this.initPathTime(),this.frameAnim.setSpriteFrame(this.downWalkFrames[0]),this.refreshBloodBar(),this.node.setPosition(this.node.parent.convertToNodeSpaceAR(this.path[0])),this.pathIndex=1,this.state=n.AIState.IDLE,this.moveInPath=!0,this.stateOfFA=null,this.initCreature();},t.prototype.getPosInTime=function(e){var t=this.pathIndex,r=this.getWPos(),n=this.path[t].sub(r),o=n.mag()/this.speedOfMove;if(e<o){var i=e/this.pathTime[t];return n=this.path[t].sub(this.path[t-1]),r.add(n.multiplyScalar(i));}for(e-=o;!(t>this.path.length-2);){if(e<(o=this.pathTime[t+1]))return i=e/o,n=this.path[t+1].sub(this.path[t]),this.path[t].add(n.multiplyScalar(i));e-=o,t++;}return this.path[t];},t.prototype.initPathTime=function(){if(this.path)for(var e=0;e<this.path.length-1;e++){var t=this.path[e+1].sub(this.path[e]).mag();this.pathTime[e]=t/this.speedOfMove;}else console.log("\u8DEF\u5F84\u7A7A");},t.prototype.walk=function(e,t,r,n){void 0===t&&(t=null),void 0===r&&(r=null),void 0===n&&(n=0);var o=e.sub(this.getWPos());this.playWalk(o),this.move(e,t,r,n);},t.prototype.stopWalk=function(){this.frameAnim.stop(),this.stateOfFA=null,this._move.stopMove();},t.prototype.playWalk=function(e){var t=this.getWalkDirection(e);if(t!==this.stateOfFA){switch(this.stateOfFA=t,t){case u.WalkState.Down:this.frameAnim.setFrameArray(this.downWalkFrames);break;case u.WalkState.up:this.frameAnim.setFrameArray(this.upWalkFrames);break;case u.WalkState.left:this.frameAnim.setFrameArray(this.rightWalkFrames),this.node.scaleX=-1;break;case u.WalkState.right:this.frameAnim.setFrameArray(this.rightWalkFrames),this.node.scaleX=1;}this.frameAnim.play(!0);}},t.prototype.refreshState=function(){this.refreshBloodBar(),0===this.cHP&&(this.die(p.default.monstersOfAlive,this),this.playDie(this.deadFrame,this.releaseSelf.bind(this)),this.levelScene.addCash(this.monsterData.price));},t.prototype.releaseSelf=function(){this.monsterFactory.destroyMonster(this);},t.prototype.walkInPath=function(e){this.moveInPath?this.walk(this.path[this.pathIndex],this.walkCallBack.bind(this),this.pathTime[this.pathIndex-1],e):(this.pathIndex=this.getPosOfMinDisWithPath(),this.walk(this.path[this.pathIndex],this.walkCallBack.bind(this),null,e),this.moveInPath=!0);},t.prototype.walkCallBack=function(e){if(this.pathIndex===this.path.length-1)return console.log("\u602A\u7269\u8DF3\u8131"),this.levelScene.subHP(),this.stopWalk(),this.die(p.default.monstersOfAlive,this),void this.releaseSelf();this.pathIndex++,this.walkInPath(e);},t.prototype.getPathProgress=function(){return!this.path||this.path.length<=1?0:this.pathIndex/(this.path.length-1);},t.prototype.getPosOfMinDisWithPath=function(){for(var e=this.getWPos(),t=i.default.getDisOfTwoPos(e,this.path[this.pathIndex]),r=this.pathIndex,n=this.pathIndex+1;n<this.path.length;n++){var o=i.default.getDisOfTwoPos(e,this.path[n]);if(!(o<t))break;t=o,r=n;}return r;},t.prototype.track=function(e){this.walk(e,function(){}.bind(this));},t.prototype.stopTrack=function(){this.stopWalk();},t.prototype.attack=function(e){if(!this.isAttacking){this.isAttacking=!0;var t=e.getWPos().sub(this.getWPos());switch(this.getAttackDirection(t)){case u.WalkState.left:this.node.scaleX=-1;break;case u.WalkState.right:this.node.scaleX=1;}this.frameAnim.setFrameArray(this.attackFrame),this.frameAnim.play(!1,!1,!1,function(){this.isAttacking=!1,e.injure(this.aggressivity);}.bind(this));}},t.prototype.stopAttack=function(){this.isAttacking=!1,this.frameAnim.stop();},t.prototype.back=function(){this.state!==n.AIState.BACK&&this.walkInPath(0);},t.prototype.stopBack=function(){this.moveInPath=!1,this.stopWalk();},__decorate([h({type:[cc.SpriteFrame],tooltip:"\u602A\u7269\u653B\u51FB\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"attackFrame",void 0),__decorate([h({type:[cc.SpriteFrame],tooltip:"\u602A\u7269\u6B7B\u4EA1\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"deadFrame",void 0),__decorate([h({type:[cc.SpriteFrame]})],t.prototype,"downWalkFrames",void 0),__decorate([h({type:[cc.SpriteFrame]})],t.prototype,"rightWalkFrames",void 0),__decorate([h({type:[cc.SpriteFrame]})],t.prototype,"upWalkFrames",void 0),__decorate([f],t);}(u.default);r.default=y,cc._RF.pop();},{"../../Logic/Game":"Game","../../UIConfig":"UIConfig","../../UIFrame/UIManager":"UIManager","../../ai/MonsterAi":"MonsterAi","../../ai/base/AIState":"AIState","../../common/module/utils":"utils","../../common/move":"move","../creature":"creature","./monsterFactory":"monsterFactory"}],move:[function(e,t,r){"use strict";cc._RF.push(t,"cf0d9uX6CRLtInmWoub+LXl","move"),Object.defineProperty(r,"__esModule",{value:!0});var n=function(){function e(e){this.host=null,this.distance=null,this.duration=null,this.callBack=null,this.residueTime=0,this.ct=0,this.startMove=!1,this.host=e;}return e.prototype.moveTo=function(e,t,r,n){void 0===r&&(r=null),this.distance=e,this.duration=t,this.callBack=r,this.ct=0,this.startMove=!0,this.residueTime=n;},e.prototype.stopMove=function(){this.startMove=!1,this.residueTime=0;},e.prototype.refreshMove2=function(e){if(this.startMove){if(this.ct>=this.duration)return this.stopMove(),void(null!==this.callBack&&this.callBack());var t=e/this.duration,r=cc.v2(this.distance.x*t,this.distance.y*t),n=this.host.getPosition().add(r);this.host.setPosition(n),this.ct+=e;}},e.prototype.refreshMove=function(e){if(this.startMove){e+=this.residueTime,this.residueTime=0,this.ct+=e;var t=Math.min(e/this.duration,1),r=cc.v2(this.distance.x*t,this.distance.y*t),n=this.host.getPosition().add(r);return this.host.setPosition(n),this.ct>=this.duration?(this.stopMove(),void(null!==this.callBack&&this.callBack(this.ct-this.duration))):void 0;}},e;}();r.default=n,cc._RF.pop();},{}],nodeSort:[function(e,t,r){"use strict";cc._RF.push(t,"6138fxs+4VFYrG5yshoOB2G","nodeSort");var _n63,o=this&&this.__extends||(_n63=function n(e,t){return(_n63=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n63(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=cc._decorator,s=a.ccclass,l=(a.property,function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.cT=0,t.cL=1,t;}return o(t,e),t.prototype.onLoad=function(){this.children=this.node.children;},t.prototype.start=function(){},t.prototype.update=function(e){if(void 0!==this.children&&(this.cT+=e,this.cT>=this.cL)){this.cT=0,this.children.sort(function(e,t){return e.y>t.y?-1:1;});for(var t=0;t<this.children.length;t++)this.children[t].zIndex=1e3+t;}},i([s],t);}(cc.Component));r.default=l,cc._RF.pop();},{}],protoMsg:[function(e,t){"use strict";cc._RF.push(t,"c2831bLm6hPe7YJabu6uMsp","protoMsg");var r,n,o,i,a,s,l,c,u,p=e("protobufjs/minimal.js"),d=p.Reader,f=p.Writer,h=p.util,y=p.roots.default||(p.roots.default={});y.account=((r={}).AccountLoginMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.accountName="",e.prototype.passWord="",e.prototype.channel=0,e.prototype.clientModel="",e.prototype.systemName="",e.prototype.systemVersion="",e.prototype.nickname="",e.prototype.headUrl="",e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.accountName&&Object.hasOwnProperty.call(e,"accountName")&&t.uint32(10).string(e.accountName),null!=e.passWord&&Object.hasOwnProperty.call(e,"passWord")&&t.uint32(18).string(e.passWord),null!=e.channel&&Object.hasOwnProperty.call(e,"channel")&&t.uint32(24).int32(e.channel),null!=e.clientModel&&Object.hasOwnProperty.call(e,"clientModel")&&t.uint32(34).string(e.clientModel),null!=e.systemName&&Object.hasOwnProperty.call(e,"systemName")&&t.uint32(42).string(e.systemName),null!=e.systemVersion&&Object.hasOwnProperty.call(e,"systemVersion")&&t.uint32(50).string(e.systemVersion),null!=e.nickname&&Object.hasOwnProperty.call(e,"nickname")&&t.uint32(58).string(e.nickname),null!=e.headUrl&&Object.hasOwnProperty.call(e,"headUrl")&&t.uint32(66).string(e.headUrl),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.account.AccountLoginMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.accountName=e.string();break;case 2:n.passWord=e.string();break;case 3:n.channel=e.int32();break;case 4:n.clientModel=e.string();break;case 5:n.systemName=e.string();break;case 6:n.systemVersion=e.string();break;case 7:n.nickname=e.string();break;case 8:n.headUrl=e.string();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.accountName&&e.hasOwnProperty("accountName")&&!h.isString(e.accountName)?"accountName: string expected":null!=e.passWord&&e.hasOwnProperty("passWord")&&!h.isString(e.passWord)?"passWord: string expected":null!=e.channel&&e.hasOwnProperty("channel")&&!h.isInteger(e.channel)?"channel: integer expected":null!=e.clientModel&&e.hasOwnProperty("clientModel")&&!h.isString(e.clientModel)?"clientModel: string expected":null!=e.systemName&&e.hasOwnProperty("systemName")&&!h.isString(e.systemName)?"systemName: string expected":null!=e.systemVersion&&e.hasOwnProperty("systemVersion")&&!h.isString(e.systemVersion)?"systemVersion: string expected":null!=e.nickname&&e.hasOwnProperty("nickname")&&!h.isString(e.nickname)?"nickname: string expected":null!=e.headUrl&&e.hasOwnProperty("headUrl")&&!h.isString(e.headUrl)?"headUrl: string expected":null;},e.fromObject=function(e){if(e instanceof y.account.AccountLoginMsg)return e;var t=new y.account.AccountLoginMsg();return null!=e.accountName&&(t.accountName=String(e.accountName)),null!=e.passWord&&(t.passWord=String(e.passWord)),null!=e.channel&&(t.channel=0|e.channel),null!=e.clientModel&&(t.clientModel=String(e.clientModel)),null!=e.systemName&&(t.systemName=String(e.systemName)),null!=e.systemVersion&&(t.systemVersion=String(e.systemVersion)),null!=e.nickname&&(t.nickname=String(e.nickname)),null!=e.headUrl&&(t.headUrl=String(e.headUrl)),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.accountName="",r.passWord="",r.channel=0,r.clientModel="",r.systemName="",r.systemVersion="",r.nickname="",r.headUrl=""),null!=e.accountName&&e.hasOwnProperty("accountName")&&(r.accountName=e.accountName),null!=e.passWord&&e.hasOwnProperty("passWord")&&(r.passWord=e.passWord),null!=e.channel&&e.hasOwnProperty("channel")&&(r.channel=e.channel),null!=e.clientModel&&e.hasOwnProperty("clientModel")&&(r.clientModel=e.clientModel),null!=e.systemName&&e.hasOwnProperty("systemName")&&(r.systemName=e.systemName),null!=e.systemVersion&&e.hasOwnProperty("systemVersion")&&(r.systemVersion=e.systemVersion),null!=e.nickname&&e.hasOwnProperty("nickname")&&(r.nickname=e.nickname),null!=e.headUrl&&e.hasOwnProperty("headUrl")&&(r.headUrl=e.headUrl),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/account.AccountLoginMsg";},e;}(),r.RoleLoginOkMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.playerId=0,e.prototype.nickname="",e.prototype.lv=0,e.prototype.lvExp=0,e.prototype.vipLv=0,e.prototype.vipExp=0,e.prototype.gold=0,e.prototype.diamond=0,e.prototype.roomCard=0,e.prototype.createTime=h.Long?h.Long.fromBits(0,0,!1):0,e.prototype.headimgurl="",e.prototype.hasAd=!1,e.prototype.onlineVersion=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.playerId&&Object.hasOwnProperty.call(e,"playerId")&&t.uint32(8).int32(e.playerId),null!=e.nickname&&Object.hasOwnProperty.call(e,"nickname")&&t.uint32(18).string(e.nickname),null!=e.lv&&Object.hasOwnProperty.call(e,"lv")&&t.uint32(24).int32(e.lv),null!=e.lvExp&&Object.hasOwnProperty.call(e,"lvExp")&&t.uint32(32).int32(e.lvExp),null!=e.vipLv&&Object.hasOwnProperty.call(e,"vipLv")&&t.uint32(40).int32(e.vipLv),null!=e.vipExp&&Object.hasOwnProperty.call(e,"vipExp")&&t.uint32(48).int32(e.vipExp),null!=e.gold&&Object.hasOwnProperty.call(e,"gold")&&t.uint32(56).int32(e.gold),null!=e.diamond&&Object.hasOwnProperty.call(e,"diamond")&&t.uint32(64).int32(e.diamond),null!=e.roomCard&&Object.hasOwnProperty.call(e,"roomCard")&&t.uint32(72).int32(e.roomCard),null!=e.createTime&&Object.hasOwnProperty.call(e,"createTime")&&t.uint32(80).int64(e.createTime),null!=e.headimgurl&&Object.hasOwnProperty.call(e,"headimgurl")&&t.uint32(90).string(e.headimgurl),null!=e.hasAd&&Object.hasOwnProperty.call(e,"hasAd")&&t.uint32(96).bool(e.hasAd),null!=e.onlineVersion&&Object.hasOwnProperty.call(e,"onlineVersion")&&t.uint32(104).int32(e.onlineVersion),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.account.RoleLoginOkMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.playerId=e.int32();break;case 2:n.nickname=e.string();break;case 3:n.lv=e.int32();break;case 4:n.lvExp=e.int32();break;case 5:n.vipLv=e.int32();break;case 6:n.vipExp=e.int32();break;case 7:n.gold=e.int32();break;case 8:n.diamond=e.int32();break;case 9:n.roomCard=e.int32();break;case 10:n.createTime=e.int64();break;case 11:n.headimgurl=e.string();break;case 12:n.hasAd=e.bool();break;case 13:n.onlineVersion=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.playerId&&e.hasOwnProperty("playerId")&&!h.isInteger(e.playerId)?"playerId: integer expected":null!=e.nickname&&e.hasOwnProperty("nickname")&&!h.isString(e.nickname)?"nickname: string expected":null!=e.lv&&e.hasOwnProperty("lv")&&!h.isInteger(e.lv)?"lv: integer expected":null!=e.lvExp&&e.hasOwnProperty("lvExp")&&!h.isInteger(e.lvExp)?"lvExp: integer expected":null!=e.vipLv&&e.hasOwnProperty("vipLv")&&!h.isInteger(e.vipLv)?"vipLv: integer expected":null!=e.vipExp&&e.hasOwnProperty("vipExp")&&!h.isInteger(e.vipExp)?"vipExp: integer expected":null!=e.gold&&e.hasOwnProperty("gold")&&!h.isInteger(e.gold)?"gold: integer expected":null!=e.diamond&&e.hasOwnProperty("diamond")&&!h.isInteger(e.diamond)?"diamond: integer expected":null!=e.roomCard&&e.hasOwnProperty("roomCard")&&!h.isInteger(e.roomCard)?"roomCard: integer expected":null!=e.createTime&&e.hasOwnProperty("createTime")&&!(h.isInteger(e.createTime)||e.createTime&&h.isInteger(e.createTime.low)&&h.isInteger(e.createTime.high))?"createTime: integer|Long expected":null!=e.headimgurl&&e.hasOwnProperty("headimgurl")&&!h.isString(e.headimgurl)?"headimgurl: string expected":null!=e.hasAd&&e.hasOwnProperty("hasAd")&&"boolean"!=typeof e.hasAd?"hasAd: boolean expected":null!=e.onlineVersion&&e.hasOwnProperty("onlineVersion")&&!h.isInteger(e.onlineVersion)?"onlineVersion: integer expected":null;},e.fromObject=function(e){if(e instanceof y.account.RoleLoginOkMsg)return e;var t=new y.account.RoleLoginOkMsg();return null!=e.playerId&&(t.playerId=0|e.playerId),null!=e.nickname&&(t.nickname=String(e.nickname)),null!=e.lv&&(t.lv=0|e.lv),null!=e.lvExp&&(t.lvExp=0|e.lvExp),null!=e.vipLv&&(t.vipLv=0|e.vipLv),null!=e.vipExp&&(t.vipExp=0|e.vipExp),null!=e.gold&&(t.gold=0|e.gold),null!=e.diamond&&(t.diamond=0|e.diamond),null!=e.roomCard&&(t.roomCard=0|e.roomCard),null!=e.createTime&&(h.Long?(t.createTime=h.Long.fromValue(e.createTime)).unsigned=!1:"string"==typeof e.createTime?t.createTime=parseInt(e.createTime,10):"number"==typeof e.createTime?t.createTime=e.createTime:"object"==_typeof2(e.createTime)&&(t.createTime=new h.LongBits(e.createTime.low>>>0,e.createTime.high>>>0).toNumber())),null!=e.headimgurl&&(t.headimgurl=String(e.headimgurl)),null!=e.hasAd&&(t.hasAd=Boolean(e.hasAd)),null!=e.onlineVersion&&(t.onlineVersion=0|e.onlineVersion),t;},e.toObject=function(e,t){t||(t={});var r={};if(t.defaults){if(r.playerId=0,r.nickname="",r.lv=0,r.lvExp=0,r.vipLv=0,r.vipExp=0,r.gold=0,r.diamond=0,r.roomCard=0,h.Long){var n=new h.Long(0,0,!1);r.createTime=t.longs===String?n.toString():t.longs===Number?n.toNumber():n;}else r.createTime=t.longs===String?"0":0;r.headimgurl="",r.hasAd=!1,r.onlineVersion=0;}return null!=e.playerId&&e.hasOwnProperty("playerId")&&(r.playerId=e.playerId),null!=e.nickname&&e.hasOwnProperty("nickname")&&(r.nickname=e.nickname),null!=e.lv&&e.hasOwnProperty("lv")&&(r.lv=e.lv),null!=e.lvExp&&e.hasOwnProperty("lvExp")&&(r.lvExp=e.lvExp),null!=e.vipLv&&e.hasOwnProperty("vipLv")&&(r.vipLv=e.vipLv),null!=e.vipExp&&e.hasOwnProperty("vipExp")&&(r.vipExp=e.vipExp),null!=e.gold&&e.hasOwnProperty("gold")&&(r.gold=e.gold),null!=e.diamond&&e.hasOwnProperty("diamond")&&(r.diamond=e.diamond),null!=e.roomCard&&e.hasOwnProperty("roomCard")&&(r.roomCard=e.roomCard),null!=e.createTime&&e.hasOwnProperty("createTime")&&("number"==typeof e.createTime?r.createTime=t.longs===String?String(e.createTime):e.createTime:r.createTime=t.longs===String?h.Long.prototype.toString.call(e.createTime):t.longs===Number?new h.LongBits(e.createTime.low>>>0,e.createTime.high>>>0).toNumber():e.createTime),null!=e.headimgurl&&e.hasOwnProperty("headimgurl")&&(r.headimgurl=e.headimgurl),null!=e.hasAd&&e.hasOwnProperty("hasAd")&&(r.hasAd=e.hasAd),null!=e.onlineVersion&&e.hasOwnProperty("onlineVersion")&&(r.onlineVersion=e.onlineVersion),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/account.RoleLoginOkMsg";},e;}(),r),y.SendMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.channelId=0,e.prototype.fromPlayerId=0,e.prototype.fromNickname="",e.prototype.toPlayerId=0,e.prototype.toNickname="",e.prototype.content="",e.prototype.sendTime=h.Long?h.Long.fromBits(0,0,!1):0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.channelId&&Object.hasOwnProperty.call(e,"channelId")&&t.uint32(8).int32(e.channelId),null!=e.fromPlayerId&&Object.hasOwnProperty.call(e,"fromPlayerId")&&t.uint32(16).int32(e.fromPlayerId),null!=e.fromNickname&&Object.hasOwnProperty.call(e,"fromNickname")&&t.uint32(26).string(e.fromNickname),null!=e.toPlayerId&&Object.hasOwnProperty.call(e,"toPlayerId")&&t.uint32(32).int32(e.toPlayerId),null!=e.toNickname&&Object.hasOwnProperty.call(e,"toNickname")&&t.uint32(42).string(e.toNickname),null!=e.content&&Object.hasOwnProperty.call(e,"content")&&t.uint32(50).string(e.content),null!=e.sendTime&&Object.hasOwnProperty.call(e,"sendTime")&&t.uint32(56).int64(e.sendTime),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.SendMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.channelId=e.int32();break;case 2:n.fromPlayerId=e.int32();break;case 3:n.fromNickname=e.string();break;case 4:n.toPlayerId=e.int32();break;case 5:n.toNickname=e.string();break;case 6:n.content=e.string();break;case 7:n.sendTime=e.int64();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.channelId&&e.hasOwnProperty("channelId")&&!h.isInteger(e.channelId)?"channelId: integer expected":null!=e.fromPlayerId&&e.hasOwnProperty("fromPlayerId")&&!h.isInteger(e.fromPlayerId)?"fromPlayerId: integer expected":null!=e.fromNickname&&e.hasOwnProperty("fromNickname")&&!h.isString(e.fromNickname)?"fromNickname: string expected":null!=e.toPlayerId&&e.hasOwnProperty("toPlayerId")&&!h.isInteger(e.toPlayerId)?"toPlayerId: integer expected":null!=e.toNickname&&e.hasOwnProperty("toNickname")&&!h.isString(e.toNickname)?"toNickname: string expected":null!=e.content&&e.hasOwnProperty("content")&&!h.isString(e.content)?"content: string expected":null!=e.sendTime&&e.hasOwnProperty("sendTime")&&!(h.isInteger(e.sendTime)||e.sendTime&&h.isInteger(e.sendTime.low)&&h.isInteger(e.sendTime.high))?"sendTime: integer|Long expected":null;},e.fromObject=function(e){if(e instanceof y.SendMsg)return e;var t=new y.SendMsg();return null!=e.channelId&&(t.channelId=0|e.channelId),null!=e.fromPlayerId&&(t.fromPlayerId=0|e.fromPlayerId),null!=e.fromNickname&&(t.fromNickname=String(e.fromNickname)),null!=e.toPlayerId&&(t.toPlayerId=0|e.toPlayerId),null!=e.toNickname&&(t.toNickname=String(e.toNickname)),null!=e.content&&(t.content=String(e.content)),null!=e.sendTime&&(h.Long?(t.sendTime=h.Long.fromValue(e.sendTime)).unsigned=!1:"string"==typeof e.sendTime?t.sendTime=parseInt(e.sendTime,10):"number"==typeof e.sendTime?t.sendTime=e.sendTime:"object"==_typeof2(e.sendTime)&&(t.sendTime=new h.LongBits(e.sendTime.low>>>0,e.sendTime.high>>>0).toNumber())),t;},e.toObject=function(e,t){t||(t={});var r={};if(t.defaults)if(r.channelId=0,r.fromPlayerId=0,r.fromNickname="",r.toPlayerId=0,r.toNickname="",r.content="",h.Long){var n=new h.Long(0,0,!1);r.sendTime=t.longs===String?n.toString():t.longs===Number?n.toNumber():n;}else r.sendTime=t.longs===String?"0":0;return null!=e.channelId&&e.hasOwnProperty("channelId")&&(r.channelId=e.channelId),null!=e.fromPlayerId&&e.hasOwnProperty("fromPlayerId")&&(r.fromPlayerId=e.fromPlayerId),null!=e.fromNickname&&e.hasOwnProperty("fromNickname")&&(r.fromNickname=e.fromNickname),null!=e.toPlayerId&&e.hasOwnProperty("toPlayerId")&&(r.toPlayerId=e.toPlayerId),null!=e.toNickname&&e.hasOwnProperty("toNickname")&&(r.toNickname=e.toNickname),null!=e.content&&e.hasOwnProperty("content")&&(r.content=e.content),null!=e.sendTime&&e.hasOwnProperty("sendTime")&&("number"==typeof e.sendTime?r.sendTime=t.longs===String?String(e.sendTime):e.sendTime:r.sendTime=t.longs===String?h.Long.prototype.toString.call(e.sendTime):t.longs===Number?new h.LongBits(e.sendTime.low>>>0,e.sendTime.high>>>0).toNumber():e.sendTime),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/SendMsg";},e;}(),y.ChatListMsg=function(){function e(e){if(this.worldListMsg=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.worldListMsg=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.worldListMsg&&e.worldListMsg.length)for(var r=0;r<e.worldListMsg.length;++r)y.SendMsg.encode(e.worldListMsg[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.ChatListMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.worldListMsg&&n.worldListMsg.length||(n.worldListMsg=[]),n.worldListMsg.push(y.SendMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.worldListMsg&&e.hasOwnProperty("worldListMsg")){if(!Array.isArray(e.worldListMsg))return"worldListMsg: array expected";for(var t=0;t<e.worldListMsg.length;++t){var r=y.SendMsg.verify(e.worldListMsg[t]);if(r)return"worldListMsg."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.ChatListMsg)return e;var t=new y.ChatListMsg();if(e.worldListMsg){if(!Array.isArray(e.worldListMsg))throw TypeError(".ChatListMsg.worldListMsg: array expected");t.worldListMsg=[];for(var r=0;r<e.worldListMsg.length;++r){if("object"!=_typeof2(e.worldListMsg[r]))throw TypeError(".ChatListMsg.worldListMsg: object expected");t.worldListMsg[r]=y.SendMsg.fromObject(e.worldListMsg[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.worldListMsg=[]),e.worldListMsg&&e.worldListMsg.length){r.worldListMsg=[];for(var n=0;n<e.worldListMsg.length;++n)r.worldListMsg[n]=y.SendMsg.toObject(e.worldListMsg[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/ChatListMsg";},e;}(),y.BulletinMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.content="",e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.content&&Object.hasOwnProperty.call(e,"content")&&t.uint32(10).string(e.content),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.BulletinMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.content=e.string();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.content&&e.hasOwnProperty("content")&&!h.isString(e.content)?"content: string expected":null;},e.fromObject=function(e){if(e instanceof y.BulletinMsg)return e;var t=new y.BulletinMsg();return null!=e.content&&(t.content=String(e.content)),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.content=""),null!=e.content&&e.hasOwnProperty("content")&&(r.content=e.content),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/BulletinMsg";},e;}(),y.playerCheckPoint=((n={}).PointInfoReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerCheckPoint.PointInfoReqMsg();e.pos<r;){var o=e.uint32();e.skipType(7&o);}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null;},e.fromObject=function(e){return e instanceof y.playerCheckPoint.PointInfoReqMsg?e:new y.playerCheckPoint.PointInfoReqMsg();},e.toObject=function(){return{};},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerCheckPoint.PointInfoReqMsg";},e;}(),n.PointInfoResMsg=function(){function e(e){if(this.reward=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.checkPoint=0,e.prototype.onHookTime=0,e.prototype.reward=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.checkPoint&&Object.hasOwnProperty.call(e,"checkPoint")&&t.uint32(8).int32(e.checkPoint),null!=e.onHookTime&&Object.hasOwnProperty.call(e,"onHookTime")&&t.uint32(16).int32(e.onHookTime),null!=e.reward&&e.reward.length)for(var r=0;r<e.reward.length;++r)y.playerTask.RewardInfoMsg.encode(e.reward[r],t.uint32(26).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerCheckPoint.PointInfoResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.checkPoint=e.int32();break;case 2:n.onHookTime=e.int32();break;case 3:n.reward&&n.reward.length||(n.reward=[]),n.reward.push(y.playerTask.RewardInfoMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.checkPoint&&e.hasOwnProperty("checkPoint")&&!h.isInteger(e.checkPoint))return"checkPoint: integer expected";if(null!=e.onHookTime&&e.hasOwnProperty("onHookTime")&&!h.isInteger(e.onHookTime))return"onHookTime: integer expected";if(null!=e.reward&&e.hasOwnProperty("reward")){if(!Array.isArray(e.reward))return"reward: array expected";for(var t=0;t<e.reward.length;++t){var r=y.playerTask.RewardInfoMsg.verify(e.reward[t]);if(r)return"reward."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerCheckPoint.PointInfoResMsg)return e;var t=new y.playerCheckPoint.PointInfoResMsg();if(null!=e.checkPoint&&(t.checkPoint=0|e.checkPoint),null!=e.onHookTime&&(t.onHookTime=0|e.onHookTime),e.reward){if(!Array.isArray(e.reward))throw TypeError(".playerCheckPoint.PointInfoResMsg.reward: array expected");t.reward=[];for(var r=0;r<e.reward.length;++r){if("object"!=_typeof2(e.reward[r]))throw TypeError(".playerCheckPoint.PointInfoResMsg.reward: object expected");t.reward[r]=y.playerTask.RewardInfoMsg.fromObject(e.reward[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.reward=[]),t.defaults&&(r.checkPoint=0,r.onHookTime=0),null!=e.checkPoint&&e.hasOwnProperty("checkPoint")&&(r.checkPoint=e.checkPoint),null!=e.onHookTime&&e.hasOwnProperty("onHookTime")&&(r.onHookTime=e.onHookTime),e.reward&&e.reward.length){r.reward=[];for(var n=0;n<e.reward.length;++n)r.reward[n]=y.playerTask.RewardInfoMsg.toObject(e.reward[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerCheckPoint.PointInfoResMsg";},e;}(),n.PointReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.prototype.win=!1,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),null!=e.win&&Object.hasOwnProperty.call(e,"win")&&t.uint32(16).bool(e.win),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerCheckPoint.PointReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;case 2:n.win=e.bool();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id)?"id: integer expected":null!=e.win&&e.hasOwnProperty("win")&&"boolean"!=typeof e.win?"win: boolean expected":null;},e.fromObject=function(e){if(e instanceof y.playerCheckPoint.PointReqMsg)return e;var t=new y.playerCheckPoint.PointReqMsg();return null!=e.id&&(t.id=0|e.id),null!=e.win&&(t.win=Boolean(e.win)),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.id=0,r.win=!1),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),null!=e.win&&e.hasOwnProperty("win")&&(r.win=e.win),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerCheckPoint.PointReqMsg";},e;}(),n.PointResMsg=function(){function e(e){if(this.reward=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.checkPoint=0,e.prototype.reward=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.checkPoint&&Object.hasOwnProperty.call(e,"checkPoint")&&t.uint32(8).int32(e.checkPoint),null!=e.reward&&e.reward.length)for(var r=0;r<e.reward.length;++r)y.playerTask.RewardInfoMsg.encode(e.reward[r],t.uint32(18).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerCheckPoint.PointResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.checkPoint=e.int32();break;case 2:n.reward&&n.reward.length||(n.reward=[]),n.reward.push(y.playerTask.RewardInfoMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.checkPoint&&e.hasOwnProperty("checkPoint")&&!h.isInteger(e.checkPoint))return"checkPoint: integer expected";if(null!=e.reward&&e.hasOwnProperty("reward")){if(!Array.isArray(e.reward))return"reward: array expected";for(var t=0;t<e.reward.length;++t){var r=y.playerTask.RewardInfoMsg.verify(e.reward[t]);if(r)return"reward."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerCheckPoint.PointResMsg)return e;var t=new y.playerCheckPoint.PointResMsg();if(null!=e.checkPoint&&(t.checkPoint=0|e.checkPoint),e.reward){if(!Array.isArray(e.reward))throw TypeError(".playerCheckPoint.PointResMsg.reward: array expected");t.reward=[];for(var r=0;r<e.reward.length;++r){if("object"!=_typeof2(e.reward[r]))throw TypeError(".playerCheckPoint.PointResMsg.reward: object expected");t.reward[r]=y.playerTask.RewardInfoMsg.fromObject(e.reward[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.reward=[]),t.defaults&&(r.checkPoint=0),null!=e.checkPoint&&e.hasOwnProperty("checkPoint")&&(r.checkPoint=e.checkPoint),e.reward&&e.reward.length){r.reward=[];for(var n=0;n<e.reward.length;++n)r.reward[n]=y.playerTask.RewardInfoMsg.toObject(e.reward[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerCheckPoint.PointResMsg";},e;}(),n.OnHookRewardsReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerCheckPoint.OnHookRewardsReqMsg();e.pos<r;){var o=e.uint32();e.skipType(7&o);}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null;},e.fromObject=function(e){return e instanceof y.playerCheckPoint.OnHookRewardsReqMsg?e:new y.playerCheckPoint.OnHookRewardsReqMsg();},e.toObject=function(){return{};},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerCheckPoint.OnHookRewardsReqMsg";},e;}(),n.OnHookRewardsResMsg=function(){function e(e){if(this.reward=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.onHookTime=0,e.prototype.reward=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.onHookTime&&Object.hasOwnProperty.call(e,"onHookTime")&&t.uint32(8).int32(e.onHookTime),null!=e.reward&&e.reward.length)for(var r=0;r<e.reward.length;++r)y.playerTask.RewardInfoMsg.encode(e.reward[r],t.uint32(18).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerCheckPoint.OnHookRewardsResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.onHookTime=e.int32();break;case 2:n.reward&&n.reward.length||(n.reward=[]),n.reward.push(y.playerTask.RewardInfoMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.onHookTime&&e.hasOwnProperty("onHookTime")&&!h.isInteger(e.onHookTime))return"onHookTime: integer expected";if(null!=e.reward&&e.hasOwnProperty("reward")){if(!Array.isArray(e.reward))return"reward: array expected";for(var t=0;t<e.reward.length;++t){var r=y.playerTask.RewardInfoMsg.verify(e.reward[t]);if(r)return"reward."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerCheckPoint.OnHookRewardsResMsg)return e;var t=new y.playerCheckPoint.OnHookRewardsResMsg();if(null!=e.onHookTime&&(t.onHookTime=0|e.onHookTime),e.reward){if(!Array.isArray(e.reward))throw TypeError(".playerCheckPoint.OnHookRewardsResMsg.reward: array expected");t.reward=[];for(var r=0;r<e.reward.length;++r){if("object"!=_typeof2(e.reward[r]))throw TypeError(".playerCheckPoint.OnHookRewardsResMsg.reward: object expected");t.reward[r]=y.playerTask.RewardInfoMsg.fromObject(e.reward[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.reward=[]),t.defaults&&(r.onHookTime=0),null!=e.onHookTime&&e.hasOwnProperty("onHookTime")&&(r.onHookTime=e.onHookTime),e.reward&&e.reward.length){r.reward=[];for(var n=0;n<e.reward.length;++n)r.reward[n]=y.playerTask.RewardInfoMsg.toObject(e.reward[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerCheckPoint.OnHookRewardsResMsg";},e;}(),n.GetPhysicalInfoReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerCheckPoint.GetPhysicalInfoReqMsg();e.pos<r;){var o=e.uint32();e.skipType(7&o);}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null;},e.fromObject=function(e){return e instanceof y.playerCheckPoint.GetPhysicalInfoReqMsg?e:new y.playerCheckPoint.GetPhysicalInfoReqMsg();},e.toObject=function(){return{};},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerCheckPoint.GetPhysicalInfoReqMsg";},e;}(),n.GetPhysicalInfoResMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.residueNum=0,e.prototype.residueTime=h.Long?h.Long.fromBits(0,0,!1):0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.residueNum&&Object.hasOwnProperty.call(e,"residueNum")&&t.uint32(8).int32(e.residueNum),null!=e.residueTime&&Object.hasOwnProperty.call(e,"residueTime")&&t.uint32(16).int64(e.residueTime),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerCheckPoint.GetPhysicalInfoResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.residueNum=e.int32();break;case 2:n.residueTime=e.int64();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.residueNum&&e.hasOwnProperty("residueNum")&&!h.isInteger(e.residueNum)?"residueNum: integer expected":null!=e.residueTime&&e.hasOwnProperty("residueTime")&&!(h.isInteger(e.residueTime)||e.residueTime&&h.isInteger(e.residueTime.low)&&h.isInteger(e.residueTime.high))?"residueTime: integer|Long expected":null;},e.fromObject=function(e){if(e instanceof y.playerCheckPoint.GetPhysicalInfoResMsg)return e;var t=new y.playerCheckPoint.GetPhysicalInfoResMsg();return null!=e.residueNum&&(t.residueNum=0|e.residueNum),null!=e.residueTime&&(h.Long?(t.residueTime=h.Long.fromValue(e.residueTime)).unsigned=!1:"string"==typeof e.residueTime?t.residueTime=parseInt(e.residueTime,10):"number"==typeof e.residueTime?t.residueTime=e.residueTime:"object"==_typeof2(e.residueTime)&&(t.residueTime=new h.LongBits(e.residueTime.low>>>0,e.residueTime.high>>>0).toNumber())),t;},e.toObject=function(e,t){t||(t={});var r={};if(t.defaults)if(r.residueNum=0,h.Long){var n=new h.Long(0,0,!1);r.residueTime=t.longs===String?n.toString():t.longs===Number?n.toNumber():n;}else r.residueTime=t.longs===String?"0":0;return null!=e.residueNum&&e.hasOwnProperty("residueNum")&&(r.residueNum=e.residueNum),null!=e.residueTime&&e.hasOwnProperty("residueTime")&&("number"==typeof e.residueTime?r.residueTime=t.longs===String?String(e.residueTime):e.residueTime:r.residueTime=t.longs===String?h.Long.prototype.toString.call(e.residueTime):t.longs===Number?new h.LongBits(e.residueTime.low>>>0,e.residueTime.high>>>0).toNumber():e.residueTime),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerCheckPoint.GetPhysicalInfoResMsg";},e;}(),n.usePhysicalReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerCheckPoint.usePhysicalReqMsg();e.pos<r;){var o=e.uint32();e.skipType(7&o);}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null;},e.fromObject=function(e){return e instanceof y.playerCheckPoint.usePhysicalReqMsg?e:new y.playerCheckPoint.usePhysicalReqMsg();},e.toObject=function(){return{};},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerCheckPoint.usePhysicalReqMsg";},e;}(),n),y.playerTask=((o={}).PlayerTaskListMsgReq=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerTask.PlayerTaskListMsgReq();e.pos<r;){var o=e.uint32();e.skipType(7&o);}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null;},e.fromObject=function(e){return e instanceof y.playerTask.PlayerTaskListMsgReq?e:new y.playerTask.PlayerTaskListMsgReq();},e.toObject=function(){return{};},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerTask.PlayerTaskListMsgReq";},e;}(),o.PlayerTaskListMsgRes=function(){function e(e){if(this.tasks=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.tasks=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.tasks&&e.tasks.length)for(var r=0;r<e.tasks.length;++r)y.playerTask.TaskInfoMsg.encode(e.tasks[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerTask.PlayerTaskListMsgRes();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.tasks&&n.tasks.length||(n.tasks=[]),n.tasks.push(y.playerTask.TaskInfoMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.tasks&&e.hasOwnProperty("tasks")){if(!Array.isArray(e.tasks))return"tasks: array expected";for(var t=0;t<e.tasks.length;++t){var r=y.playerTask.TaskInfoMsg.verify(e.tasks[t]);if(r)return"tasks."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerTask.PlayerTaskListMsgRes)return e;var t=new y.playerTask.PlayerTaskListMsgRes();if(e.tasks){if(!Array.isArray(e.tasks))throw TypeError(".playerTask.PlayerTaskListMsgRes.tasks: array expected");t.tasks=[];for(var r=0;r<e.tasks.length;++r){if("object"!=_typeof2(e.tasks[r]))throw TypeError(".playerTask.PlayerTaskListMsgRes.tasks: object expected");t.tasks[r]=y.playerTask.TaskInfoMsg.fromObject(e.tasks[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.tasks=[]),e.tasks&&e.tasks.length){r.tasks=[];for(var n=0;n<e.tasks.length;++n)r.tasks[n]=y.playerTask.TaskInfoMsg.toObject(e.tasks[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerTask.PlayerTaskListMsgRes";},e;}(),o.upTaskMsgRes=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.playerTask=null,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.playerTask&&Object.hasOwnProperty.call(e,"playerTask")&&y.playerTask.TaskInfoMsg.encode(e.playerTask,t.uint32(10).fork()).ldelim(),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerTask.upTaskMsgRes();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.playerTask=y.playerTask.TaskInfoMsg.decode(e,e.uint32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.playerTask&&e.hasOwnProperty("playerTask")){var t=y.playerTask.TaskInfoMsg.verify(e.playerTask);if(t)return"playerTask."+t;}return null;},e.fromObject=function(e){if(e instanceof y.playerTask.upTaskMsgRes)return e;var t=new y.playerTask.upTaskMsgRes();if(null!=e.playerTask){if("object"!=_typeof2(e.playerTask))throw TypeError(".playerTask.upTaskMsgRes.playerTask: object expected");t.playerTask=y.playerTask.TaskInfoMsg.fromObject(e.playerTask);}return t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.playerTask=null),null!=e.playerTask&&e.hasOwnProperty("playerTask")&&(r.playerTask=y.playerTask.TaskInfoMsg.toObject(e.playerTask,t)),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerTask.upTaskMsgRes";},e;}(),o.TaskInfoMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.taskId=0,e.prototype.taskType=0,e.prototype.step=0,e.prototype.taskName="",e.prototype.state=0,e.prototype.process=0,e.prototype.conditionNum=0,e.prototype.rewards=null,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.taskId&&Object.hasOwnProperty.call(e,"taskId")&&t.uint32(8).int32(e.taskId),null!=e.taskType&&Object.hasOwnProperty.call(e,"taskType")&&t.uint32(16).int32(e.taskType),null!=e.step&&Object.hasOwnProperty.call(e,"step")&&t.uint32(24).int32(e.step),null!=e.taskName&&Object.hasOwnProperty.call(e,"taskName")&&t.uint32(34).string(e.taskName),null!=e.state&&Object.hasOwnProperty.call(e,"state")&&t.uint32(40).int32(e.state),null!=e.process&&Object.hasOwnProperty.call(e,"process")&&t.uint32(48).int32(e.process),null!=e.conditionNum&&Object.hasOwnProperty.call(e,"conditionNum")&&t.uint32(56).int32(e.conditionNum),null!=e.rewards&&Object.hasOwnProperty.call(e,"rewards")&&y.playerTask.RewardsMsg.encode(e.rewards,t.uint32(66).fork()).ldelim(),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerTask.TaskInfoMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.taskId=e.int32();break;case 2:n.taskType=e.int32();break;case 3:n.step=e.int32();break;case 4:n.taskName=e.string();break;case 5:n.state=e.int32();break;case 6:n.process=e.int32();break;case 7:n.conditionNum=e.int32();break;case 8:n.rewards=y.playerTask.RewardsMsg.decode(e,e.uint32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.taskId&&e.hasOwnProperty("taskId")&&!h.isInteger(e.taskId))return"taskId: integer expected";if(null!=e.taskType&&e.hasOwnProperty("taskType")&&!h.isInteger(e.taskType))return"taskType: integer expected";if(null!=e.step&&e.hasOwnProperty("step")&&!h.isInteger(e.step))return"step: integer expected";if(null!=e.taskName&&e.hasOwnProperty("taskName")&&!h.isString(e.taskName))return"taskName: string expected";if(null!=e.state&&e.hasOwnProperty("state")&&!h.isInteger(e.state))return"state: integer expected";if(null!=e.process&&e.hasOwnProperty("process")&&!h.isInteger(e.process))return"process: integer expected";if(null!=e.conditionNum&&e.hasOwnProperty("conditionNum")&&!h.isInteger(e.conditionNum))return"conditionNum: integer expected";if(null!=e.rewards&&e.hasOwnProperty("rewards")){var t=y.playerTask.RewardsMsg.verify(e.rewards);if(t)return"rewards."+t;}return null;},e.fromObject=function(e){if(e instanceof y.playerTask.TaskInfoMsg)return e;var t=new y.playerTask.TaskInfoMsg();if(null!=e.taskId&&(t.taskId=0|e.taskId),null!=e.taskType&&(t.taskType=0|e.taskType),null!=e.step&&(t.step=0|e.step),null!=e.taskName&&(t.taskName=String(e.taskName)),null!=e.state&&(t.state=0|e.state),null!=e.process&&(t.process=0|e.process),null!=e.conditionNum&&(t.conditionNum=0|e.conditionNum),null!=e.rewards){if("object"!=_typeof2(e.rewards))throw TypeError(".playerTask.TaskInfoMsg.rewards: object expected");t.rewards=y.playerTask.RewardsMsg.fromObject(e.rewards);}return t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.taskId=0,r.taskType=0,r.step=0,r.taskName="",r.state=0,r.process=0,r.conditionNum=0,r.rewards=null),null!=e.taskId&&e.hasOwnProperty("taskId")&&(r.taskId=e.taskId),null!=e.taskType&&e.hasOwnProperty("taskType")&&(r.taskType=e.taskType),null!=e.step&&e.hasOwnProperty("step")&&(r.step=e.step),null!=e.taskName&&e.hasOwnProperty("taskName")&&(r.taskName=e.taskName),null!=e.state&&e.hasOwnProperty("state")&&(r.state=e.state),null!=e.process&&e.hasOwnProperty("process")&&(r.process=e.process),null!=e.conditionNum&&e.hasOwnProperty("conditionNum")&&(r.conditionNum=e.conditionNum),null!=e.rewards&&e.hasOwnProperty("rewards")&&(r.rewards=y.playerTask.RewardsMsg.toObject(e.rewards,t)),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerTask.TaskInfoMsg";},e;}(),o.CommitTaskMsgReq=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.taskId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.taskId&&Object.hasOwnProperty.call(e,"taskId")&&t.uint32(8).int32(e.taskId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerTask.CommitTaskMsgReq();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.taskId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.taskId&&e.hasOwnProperty("taskId")&&!h.isInteger(e.taskId)?"taskId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerTask.CommitTaskMsgReq)return e;var t=new y.playerTask.CommitTaskMsgReq();return null!=e.taskId&&(t.taskId=0|e.taskId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.taskId=0),null!=e.taskId&&e.hasOwnProperty("taskId")&&(r.taskId=e.taskId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerTask.CommitTaskMsgReq";},e;}(),o.CommitTaskMsgRes=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.reward=null,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.reward&&Object.hasOwnProperty.call(e,"reward")&&y.playerTask.RewardsMsg.encode(e.reward,t.uint32(10).fork()).ldelim(),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerTask.CommitTaskMsgRes();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.reward=y.playerTask.RewardsMsg.decode(e,e.uint32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.reward&&e.hasOwnProperty("reward")){var t=y.playerTask.RewardsMsg.verify(e.reward);if(t)return"reward."+t;}return null;},e.fromObject=function(e){if(e instanceof y.playerTask.CommitTaskMsgRes)return e;var t=new y.playerTask.CommitTaskMsgRes();if(null!=e.reward){if("object"!=_typeof2(e.reward))throw TypeError(".playerTask.CommitTaskMsgRes.reward: object expected");t.reward=y.playerTask.RewardsMsg.fromObject(e.reward);}return t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.reward=null),null!=e.reward&&e.hasOwnProperty("reward")&&(r.reward=y.playerTask.RewardsMsg.toObject(e.reward,t)),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerTask.CommitTaskMsgRes";},e;}(),o.RewardsMsg=function(){function e(e){if(this.reward=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.exp=0,e.prototype.diamond=0,e.prototype.reward=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.exp&&Object.hasOwnProperty.call(e,"exp")&&t.uint32(8).int32(e.exp),null!=e.diamond&&Object.hasOwnProperty.call(e,"diamond")&&t.uint32(16).int32(e.diamond),null!=e.reward&&e.reward.length)for(var r=0;r<e.reward.length;++r)y.playerTask.RewardInfoMsg.encode(e.reward[r],t.uint32(26).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerTask.RewardsMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.exp=e.int32();break;case 2:n.diamond=e.int32();break;case 3:n.reward&&n.reward.length||(n.reward=[]),n.reward.push(y.playerTask.RewardInfoMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.exp&&e.hasOwnProperty("exp")&&!h.isInteger(e.exp))return"exp: integer expected";if(null!=e.diamond&&e.hasOwnProperty("diamond")&&!h.isInteger(e.diamond))return"diamond: integer expected";if(null!=e.reward&&e.hasOwnProperty("reward")){if(!Array.isArray(e.reward))return"reward: array expected";for(var t=0;t<e.reward.length;++t){var r=y.playerTask.RewardInfoMsg.verify(e.reward[t]);if(r)return"reward."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerTask.RewardsMsg)return e;var t=new y.playerTask.RewardsMsg();if(null!=e.exp&&(t.exp=0|e.exp),null!=e.diamond&&(t.diamond=0|e.diamond),e.reward){if(!Array.isArray(e.reward))throw TypeError(".playerTask.RewardsMsg.reward: array expected");t.reward=[];for(var r=0;r<e.reward.length;++r){if("object"!=_typeof2(e.reward[r]))throw TypeError(".playerTask.RewardsMsg.reward: object expected");t.reward[r]=y.playerTask.RewardInfoMsg.fromObject(e.reward[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.reward=[]),t.defaults&&(r.exp=0,r.diamond=0),null!=e.exp&&e.hasOwnProperty("exp")&&(r.exp=e.exp),null!=e.diamond&&e.hasOwnProperty("diamond")&&(r.diamond=e.diamond),e.reward&&e.reward.length){r.reward=[];for(var n=0;n<e.reward.length;++n)r.reward[n]=y.playerTask.RewardInfoMsg.toObject(e.reward[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerTask.RewardsMsg";},e;}(),o.RewardInfoMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.type=0,e.prototype.objId=0,e.prototype.num=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.type&&Object.hasOwnProperty.call(e,"type")&&t.uint32(8).int32(e.type),null!=e.objId&&Object.hasOwnProperty.call(e,"objId")&&t.uint32(16).int32(e.objId),null!=e.num&&Object.hasOwnProperty.call(e,"num")&&t.uint32(24).int32(e.num),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerTask.RewardInfoMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.type=e.int32();break;case 2:n.objId=e.int32();break;case 3:n.num=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.type&&e.hasOwnProperty("type")&&!h.isInteger(e.type)?"type: integer expected":null!=e.objId&&e.hasOwnProperty("objId")&&!h.isInteger(e.objId)?"objId: integer expected":null!=e.num&&e.hasOwnProperty("num")&&!h.isInteger(e.num)?"num: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerTask.RewardInfoMsg)return e;var t=new y.playerTask.RewardInfoMsg();return null!=e.type&&(t.type=0|e.type),null!=e.objId&&(t.objId=0|e.objId),null!=e.num&&(t.num=0|e.num),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.type=0,r.objId=0,r.num=0),null!=e.type&&e.hasOwnProperty("type")&&(r.type=e.type),null!=e.objId&&e.hasOwnProperty("objId")&&(r.objId=e.objId),null!=e.num&&e.hasOwnProperty("num")&&(r.num=e.num),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerTask.RewardInfoMsg";},e;}(),o),y.error=((i={}).ErrorMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.errorType=0,e.prototype.errorSubType=0,e.prototype.code=0,e.prototype.msg="",e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.errorType&&Object.hasOwnProperty.call(e,"errorType")&&t.uint32(8).int32(e.errorType),null!=e.errorSubType&&Object.hasOwnProperty.call(e,"errorSubType")&&t.uint32(16).int32(e.errorSubType),null!=e.code&&Object.hasOwnProperty.call(e,"code")&&t.uint32(24).int32(e.code),null!=e.msg&&Object.hasOwnProperty.call(e,"msg")&&t.uint32(34).string(e.msg),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.error.ErrorMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.errorType=e.int32();break;case 2:n.errorSubType=e.int32();break;case 3:n.code=e.int32();break;case 4:n.msg=e.string();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.errorType&&e.hasOwnProperty("errorType")&&!h.isInteger(e.errorType)?"errorType: integer expected":null!=e.errorSubType&&e.hasOwnProperty("errorSubType")&&!h.isInteger(e.errorSubType)?"errorSubType: integer expected":null!=e.code&&e.hasOwnProperty("code")&&!h.isInteger(e.code)?"code: integer expected":null!=e.msg&&e.hasOwnProperty("msg")&&!h.isString(e.msg)?"msg: string expected":null;},e.fromObject=function(e){if(e instanceof y.error.ErrorMsg)return e;var t=new y.error.ErrorMsg();return null!=e.errorType&&(t.errorType=0|e.errorType),null!=e.errorSubType&&(t.errorSubType=0|e.errorSubType),null!=e.code&&(t.code=0|e.code),null!=e.msg&&(t.msg=String(e.msg)),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.errorType=0,r.errorSubType=0,r.code=0,r.msg=""),null!=e.errorType&&e.hasOwnProperty("errorType")&&(r.errorType=e.errorType),null!=e.errorSubType&&e.hasOwnProperty("errorSubType")&&(r.errorSubType=e.errorSubType),null!=e.code&&e.hasOwnProperty("code")&&(r.code=e.code),null!=e.msg&&e.hasOwnProperty("msg")&&(r.msg=e.msg),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/error.ErrorMsg";},e;}(),i),y.HeartBeatMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.serviceTime=h.Long?h.Long.fromBits(0,0,!1):0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.serviceTime&&Object.hasOwnProperty.call(e,"serviceTime")&&t.uint32(8).int64(e.serviceTime),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.HeartBeatMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.serviceTime=e.int64();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.serviceTime&&e.hasOwnProperty("serviceTime")&&!(h.isInteger(e.serviceTime)||e.serviceTime&&h.isInteger(e.serviceTime.low)&&h.isInteger(e.serviceTime.high))?"serviceTime: integer|Long expected":null;},e.fromObject=function(e){if(e instanceof y.HeartBeatMsg)return e;var t=new y.HeartBeatMsg();return null!=e.serviceTime&&(h.Long?(t.serviceTime=h.Long.fromValue(e.serviceTime)).unsigned=!1:"string"==typeof e.serviceTime?t.serviceTime=parseInt(e.serviceTime,10):"number"==typeof e.serviceTime?t.serviceTime=e.serviceTime:"object"==_typeof2(e.serviceTime)&&(t.serviceTime=new h.LongBits(e.serviceTime.low>>>0,e.serviceTime.high>>>0).toNumber())),t;},e.toObject=function(e,t){t||(t={});var r={};if(t.defaults)if(h.Long){var n=new h.Long(0,0,!1);r.serviceTime=t.longs===String?n.toString():t.longs===Number?n.toNumber():n;}else r.serviceTime=t.longs===String?"0":0;return null!=e.serviceTime&&e.hasOwnProperty("serviceTime")&&("number"==typeof e.serviceTime?r.serviceTime=t.longs===String?String(e.serviceTime):e.serviceTime:r.serviceTime=t.longs===String?h.Long.prototype.toString.call(e.serviceTime):t.longs===Number?new h.LongBits(e.serviceTime.low>>>0,e.serviceTime.high>>>0).toNumber():e.serviceTime),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/HeartBeatMsg";},e;}(),y.playerHero=((a={}).GetHeroMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.GetHeroMsg();e.pos<r;){var o=e.uint32();e.skipType(7&o);}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null;},e.fromObject=function(e){return e instanceof y.playerHero.GetHeroMsg?e:new y.playerHero.GetHeroMsg();},e.toObject=function(){return{};},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.GetHeroMsg";},e;}(),a.HeroListMsg=function(){function e(e){if(this.heroList=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.heroList=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.heroList&&e.heroList.length)for(var r=0;r<e.heroList.length;++r)y.playerHero.HeroMsg.encode(e.heroList[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroListMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.heroList&&n.heroList.length||(n.heroList=[]),n.heroList.push(y.playerHero.HeroMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.heroList&&e.hasOwnProperty("heroList")){if(!Array.isArray(e.heroList))return"heroList: array expected";for(var t=0;t<e.heroList.length;++t){var r=y.playerHero.HeroMsg.verify(e.heroList[t]);if(r)return"heroList."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroListMsg)return e;var t=new y.playerHero.HeroListMsg();if(e.heroList){if(!Array.isArray(e.heroList))throw TypeError(".playerHero.HeroListMsg.heroList: array expected");t.heroList=[];for(var r=0;r<e.heroList.length;++r){if("object"!=_typeof2(e.heroList[r]))throw TypeError(".playerHero.HeroListMsg.heroList: object expected");t.heroList[r]=y.playerHero.HeroMsg.fromObject(e.heroList[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.heroList=[]),e.heroList&&e.heroList.length){r.heroList=[];for(var n=0;n<e.heroList.length;++n)r.heroList[n]=y.playerHero.HeroMsg.toObject(e.heroList[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroListMsg";},e;}(),a.AddHeroMsg=function(){function e(e){if(this.heroMsg=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.heroMsg=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.heroMsg&&e.heroMsg.length)for(var r=0;r<e.heroMsg.length;++r)y.playerHero.HeroMsg.encode(e.heroMsg[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.AddHeroMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.heroMsg&&n.heroMsg.length||(n.heroMsg=[]),n.heroMsg.push(y.playerHero.HeroMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.heroMsg&&e.hasOwnProperty("heroMsg")){if(!Array.isArray(e.heroMsg))return"heroMsg: array expected";for(var t=0;t<e.heroMsg.length;++t){var r=y.playerHero.HeroMsg.verify(e.heroMsg[t]);if(r)return"heroMsg."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.AddHeroMsg)return e;var t=new y.playerHero.AddHeroMsg();if(e.heroMsg){if(!Array.isArray(e.heroMsg))throw TypeError(".playerHero.AddHeroMsg.heroMsg: array expected");t.heroMsg=[];for(var r=0;r<e.heroMsg.length;++r){if("object"!=_typeof2(e.heroMsg[r]))throw TypeError(".playerHero.AddHeroMsg.heroMsg: object expected");t.heroMsg[r]=y.playerHero.HeroMsg.fromObject(e.heroMsg[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.heroMsg=[]),e.heroMsg&&e.heroMsg.length){r.heroMsg=[];for(var n=0;n<e.heroMsg.length;++n)r.heroMsg[n]=y.playerHero.HeroMsg.toObject(e.heroMsg[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.AddHeroMsg";},e;}(),a.DelHeroMsg=function(){function e(e){if(this.id=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.id&&e.id.length){t.uint32(10).fork();for(var r=0;r<e.id.length;++r)t.int32(e.id[r]);t.ldelim();}return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.DelHeroMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:if(n.id&&n.id.length||(n.id=[]),2==(7&o))for(var i=e.uint32()+e.pos;e.pos<i;)n.id.push(e.int32());else n.id.push(e.int32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.id&&e.hasOwnProperty("id")){if(!Array.isArray(e.id))return"id: array expected";for(var t=0;t<e.id.length;++t)if(!h.isInteger(e.id[t]))return"id: integer[] expected";}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.DelHeroMsg)return e;var t=new y.playerHero.DelHeroMsg();if(e.id){if(!Array.isArray(e.id))throw TypeError(".playerHero.DelHeroMsg.id: array expected");t.id=[];for(var r=0;r<e.id.length;++r)t.id[r]=0|e.id[r];}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.id=[]),e.id&&e.id.length){r.id=[];for(var n=0;n<e.id.length;++n)r.id[n]=e.id[n];}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.DelHeroMsg";},e;}(),a.NotifyAttrMsg=function(){function e(e){if(this.attrMsg=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.prototype.attrMsg=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),null!=e.attrMsg&&e.attrMsg.length)for(var r=0;r<e.attrMsg.length;++r)y.playerHero.AttrMsg.encode(e.attrMsg[r],t.uint32(18).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.NotifyAttrMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;case 2:n.attrMsg&&n.attrMsg.length||(n.attrMsg=[]),n.attrMsg.push(y.playerHero.AttrMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id))return"id: integer expected";if(null!=e.attrMsg&&e.hasOwnProperty("attrMsg")){if(!Array.isArray(e.attrMsg))return"attrMsg: array expected";for(var t=0;t<e.attrMsg.length;++t){var r=y.playerHero.AttrMsg.verify(e.attrMsg[t]);if(r)return"attrMsg."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.NotifyAttrMsg)return e;var t=new y.playerHero.NotifyAttrMsg();if(null!=e.id&&(t.id=0|e.id),e.attrMsg){if(!Array.isArray(e.attrMsg))throw TypeError(".playerHero.NotifyAttrMsg.attrMsg: array expected");t.attrMsg=[];for(var r=0;r<e.attrMsg.length;++r){if("object"!=_typeof2(e.attrMsg[r]))throw TypeError(".playerHero.NotifyAttrMsg.attrMsg: object expected");t.attrMsg[r]=y.playerHero.AttrMsg.fromObject(e.attrMsg[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.attrMsg=[]),t.defaults&&(r.id=0),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),e.attrMsg&&e.attrMsg.length){r.attrMsg=[];for(var n=0;n<e.attrMsg.length;++n)r.attrMsg[n]=y.playerHero.AttrMsg.toObject(e.attrMsg[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.NotifyAttrMsg";},e;}(),a.HeroUpLvReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroUpLvReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id)?"id: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroUpLvReqMsg)return e;var t=new y.playerHero.HeroUpLvReqMsg();return null!=e.id&&(t.id=0|e.id),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.id=0),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroUpLvReqMsg";},e;}(),a.HeroUpLvResMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.hero=null,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.hero&&Object.hasOwnProperty.call(e,"hero")&&y.playerHero.HeroMsg.encode(e.hero,t.uint32(10).fork()).ldelim(),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroUpLvResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.hero=y.playerHero.HeroMsg.decode(e,e.uint32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.hero&&e.hasOwnProperty("hero")){var t=y.playerHero.HeroMsg.verify(e.hero);if(t)return"hero."+t;}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroUpLvResMsg)return e;var t=new y.playerHero.HeroUpLvResMsg();if(null!=e.hero){if("object"!=_typeof2(e.hero))throw TypeError(".playerHero.HeroUpLvResMsg.hero: object expected");t.hero=y.playerHero.HeroMsg.fromObject(e.hero);}return t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.hero=null),null!=e.hero&&e.hasOwnProperty("hero")&&(r.hero=y.playerHero.HeroMsg.toObject(e.hero,t)),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroUpLvResMsg";},e;}(),a.HeroUpStarReqMsg=function(){function e(e){if(this.useHeroId=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.prototype.useHeroId=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),null!=e.useHeroId&&e.useHeroId.length){t.uint32(18).fork();for(var r=0;r<e.useHeroId.length;++r)t.int32(e.useHeroId[r]);t.ldelim();}return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroUpStarReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;case 2:if(n.useHeroId&&n.useHeroId.length||(n.useHeroId=[]),2==(7&o))for(var i=e.uint32()+e.pos;e.pos<i;)n.useHeroId.push(e.int32());else n.useHeroId.push(e.int32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id))return"id: integer expected";if(null!=e.useHeroId&&e.hasOwnProperty("useHeroId")){if(!Array.isArray(e.useHeroId))return"useHeroId: array expected";for(var t=0;t<e.useHeroId.length;++t)if(!h.isInteger(e.useHeroId[t]))return"useHeroId: integer[] expected";}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroUpStarReqMsg)return e;var t=new y.playerHero.HeroUpStarReqMsg();if(null!=e.id&&(t.id=0|e.id),e.useHeroId){if(!Array.isArray(e.useHeroId))throw TypeError(".playerHero.HeroUpStarReqMsg.useHeroId: array expected");t.useHeroId=[];for(var r=0;r<e.useHeroId.length;++r)t.useHeroId[r]=0|e.useHeroId[r];}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.useHeroId=[]),t.defaults&&(r.id=0),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),e.useHeroId&&e.useHeroId.length){r.useHeroId=[];for(var n=0;n<e.useHeroId.length;++n)r.useHeroId[n]=e.useHeroId[n];}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroUpStarReqMsg";},e;}(),a.HeroUpStarResMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.hero=null,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.hero&&Object.hasOwnProperty.call(e,"hero")&&y.playerHero.HeroMsg.encode(e.hero,t.uint32(10).fork()).ldelim(),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroUpStarResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.hero=y.playerHero.HeroMsg.decode(e,e.uint32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.hero&&e.hasOwnProperty("hero")){var t=y.playerHero.HeroMsg.verify(e.hero);if(t)return"hero."+t;}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroUpStarResMsg)return e;var t=new y.playerHero.HeroUpStarResMsg();if(null!=e.hero){if("object"!=_typeof2(e.hero))throw TypeError(".playerHero.HeroUpStarResMsg.hero: object expected");t.hero=y.playerHero.HeroMsg.fromObject(e.hero);}return t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.hero=null),null!=e.hero&&e.hasOwnProperty("hero")&&(r.hero=y.playerHero.HeroMsg.toObject(e.hero,t)),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroUpStarResMsg";},e;}(),a.HeroUpTalentReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.heroId=0,e.prototype.talentId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.heroId&&Object.hasOwnProperty.call(e,"heroId")&&t.uint32(8).int32(e.heroId),null!=e.talentId&&Object.hasOwnProperty.call(e,"talentId")&&t.uint32(16).int32(e.talentId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroUpTalentReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.heroId=e.int32();break;case 2:n.talentId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.heroId&&e.hasOwnProperty("heroId")&&!h.isInteger(e.heroId)?"heroId: integer expected":null!=e.talentId&&e.hasOwnProperty("talentId")&&!h.isInteger(e.talentId)?"talentId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroUpTalentReqMsg)return e;var t=new y.playerHero.HeroUpTalentReqMsg();return null!=e.heroId&&(t.heroId=0|e.heroId),null!=e.talentId&&(t.talentId=0|e.talentId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.heroId=0,r.talentId=0),null!=e.heroId&&e.hasOwnProperty("heroId")&&(r.heroId=e.heroId),null!=e.talentId&&e.hasOwnProperty("talentId")&&(r.talentId=e.talentId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroUpTalentReqMsg";},e;}(),a.HeroUpTalentResMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.hero=null,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.hero&&Object.hasOwnProperty.call(e,"hero")&&y.playerHero.HeroMsg.encode(e.hero,t.uint32(10).fork()).ldelim(),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroUpTalentResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.hero=y.playerHero.HeroMsg.decode(e,e.uint32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.hero&&e.hasOwnProperty("hero")){var t=y.playerHero.HeroMsg.verify(e.hero);if(t)return"hero."+t;}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroUpTalentResMsg)return e;var t=new y.playerHero.HeroUpTalentResMsg();if(null!=e.hero){if("object"!=_typeof2(e.hero))throw TypeError(".playerHero.HeroUpTalentResMsg.hero: object expected");t.hero=y.playerHero.HeroMsg.fromObject(e.hero);}return t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.hero=null),null!=e.hero&&e.hasOwnProperty("hero")&&(r.hero=y.playerHero.HeroMsg.toObject(e.hero,t)),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroUpTalentResMsg";},e;}(),a.HeroEquipWearReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.heroId=0,e.prototype.equipId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.heroId&&Object.hasOwnProperty.call(e,"heroId")&&t.uint32(8).int32(e.heroId),null!=e.equipId&&Object.hasOwnProperty.call(e,"equipId")&&t.uint32(16).int32(e.equipId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroEquipWearReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.heroId=e.int32();break;case 2:n.equipId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.heroId&&e.hasOwnProperty("heroId")&&!h.isInteger(e.heroId)?"heroId: integer expected":null!=e.equipId&&e.hasOwnProperty("equipId")&&!h.isInteger(e.equipId)?"equipId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroEquipWearReqMsg)return e;var t=new y.playerHero.HeroEquipWearReqMsg();return null!=e.heroId&&(t.heroId=0|e.heroId),null!=e.equipId&&(t.equipId=0|e.equipId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.heroId=0,r.equipId=0),null!=e.heroId&&e.hasOwnProperty("heroId")&&(r.heroId=e.heroId),null!=e.equipId&&e.hasOwnProperty("equipId")&&(r.equipId=e.equipId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroEquipWearReqMsg";},e;}(),a.HeroEquipWearResMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.HeroMsg=null,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.HeroMsg&&Object.hasOwnProperty.call(e,"HeroMsg")&&y.playerHero.HeroMsg.encode(e.HeroMsg,t.uint32(10).fork()).ldelim(),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroEquipWearResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.HeroMsg=y.playerHero.HeroMsg.decode(e,e.uint32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.HeroMsg&&e.hasOwnProperty("HeroMsg")){var t=y.playerHero.HeroMsg.verify(e.HeroMsg);if(t)return"HeroMsg."+t;}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroEquipWearResMsg)return e;var t=new y.playerHero.HeroEquipWearResMsg();if(null!=e.HeroMsg){if("object"!=_typeof2(e.HeroMsg))throw TypeError(".playerHero.HeroEquipWearResMsg.HeroMsg: object expected");t.HeroMsg=y.playerHero.HeroMsg.fromObject(e.HeroMsg);}return t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.HeroMsg=null),null!=e.HeroMsg&&e.hasOwnProperty("HeroMsg")&&(r.HeroMsg=y.playerHero.HeroMsg.toObject(e.HeroMsg,t)),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroEquipWearResMsg";},e;}(),a.HeroEquipUpLvReqMsg=function(){function e(e){if(this.useEquip={},e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.heroId=0,e.prototype.pos=0,e.prototype.useEquip=h.emptyObject,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.heroId&&Object.hasOwnProperty.call(e,"heroId")&&t.uint32(8).int32(e.heroId),null!=e.pos&&Object.hasOwnProperty.call(e,"pos")&&t.uint32(16).int32(e.pos),null!=e.useEquip&&Object.hasOwnProperty.call(e,"useEquip"))for(var r=Object.keys(e.useEquip),n=0;n<r.length;++n)t.uint32(26).fork().uint32(8).int32(r[n]).uint32(16).int32(e.useEquip[r[n]]).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r,n,o=void 0===t?e.len:e.pos+t,i=new y.playerHero.HeroEquipUpLvReqMsg();e.pos<o;){var a=e.uint32();switch(a>>>3){case 1:i.heroId=e.int32();break;case 2:i.pos=e.int32();break;case 3:i.useEquip===h.emptyObject&&(i.useEquip={});var s=e.uint32()+e.pos;for(r=0,n=0;e.pos<s;){var l=e.uint32();switch(l>>>3){case 1:r=e.int32();break;case 2:n=e.int32();break;default:e.skipType(7&l);}}i.useEquip[r]=n;break;default:e.skipType(7&a);}}return i;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.heroId&&e.hasOwnProperty("heroId")&&!h.isInteger(e.heroId))return"heroId: integer expected";if(null!=e.pos&&e.hasOwnProperty("pos")&&!h.isInteger(e.pos))return"pos: integer expected";if(null!=e.useEquip&&e.hasOwnProperty("useEquip")){if(!h.isObject(e.useEquip))return"useEquip: object expected";for(var t=Object.keys(e.useEquip),r=0;r<t.length;++r){if(!h.key32Re.test(t[r]))return"useEquip: integer key{k:int32} expected";if(!h.isInteger(e.useEquip[t[r]]))return"useEquip: integer{k:int32} expected";}}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroEquipUpLvReqMsg)return e;var t=new y.playerHero.HeroEquipUpLvReqMsg();if(null!=e.heroId&&(t.heroId=0|e.heroId),null!=e.pos&&(t.pos=0|e.pos),e.useEquip){if("object"!=_typeof2(e.useEquip))throw TypeError(".playerHero.HeroEquipUpLvReqMsg.useEquip: object expected");t.useEquip={};for(var r=Object.keys(e.useEquip),n=0;n<r.length;++n)t.useEquip[r[n]]=0|e.useEquip[r[n]];}return t;},e.toObject=function(e,t){t||(t={});var r,n={};if((t.objects||t.defaults)&&(n.useEquip={}),t.defaults&&(n.heroId=0,n.pos=0),null!=e.heroId&&e.hasOwnProperty("heroId")&&(n.heroId=e.heroId),null!=e.pos&&e.hasOwnProperty("pos")&&(n.pos=e.pos),e.useEquip&&(r=Object.keys(e.useEquip)).length){n.useEquip={};for(var o=0;o<r.length;++o)n.useEquip[r[o]]=e.useEquip[r[o]];}return n;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroEquipUpLvReqMsg";},e;}(),a.HeroEquipUpLvResMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.heroMsg=null,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.heroMsg&&Object.hasOwnProperty.call(e,"heroMsg")&&y.playerHero.HeroMsg.encode(e.heroMsg,t.uint32(10).fork()).ldelim(),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroEquipUpLvResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.heroMsg=y.playerHero.HeroMsg.decode(e,e.uint32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.heroMsg&&e.hasOwnProperty("heroMsg")){var t=y.playerHero.HeroMsg.verify(e.heroMsg);if(t)return"heroMsg."+t;}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroEquipUpLvResMsg)return e;var t=new y.playerHero.HeroEquipUpLvResMsg();if(null!=e.heroMsg){if("object"!=_typeof2(e.heroMsg))throw TypeError(".playerHero.HeroEquipUpLvResMsg.heroMsg: object expected");t.heroMsg=y.playerHero.HeroMsg.fromObject(e.heroMsg);}return t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.heroMsg=null),null!=e.heroMsg&&e.hasOwnProperty("heroMsg")&&(r.heroMsg=y.playerHero.HeroMsg.toObject(e.heroMsg,t)),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroEquipUpLvResMsg";},e;}(),a.HeroEquipUnloadReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.heroId=0,e.prototype.pos=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.heroId&&Object.hasOwnProperty.call(e,"heroId")&&t.uint32(8).int32(e.heroId),null!=e.pos&&Object.hasOwnProperty.call(e,"pos")&&t.uint32(16).int32(e.pos),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroEquipUnloadReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.heroId=e.int32();break;case 2:n.pos=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.heroId&&e.hasOwnProperty("heroId")&&!h.isInteger(e.heroId)?"heroId: integer expected":null!=e.pos&&e.hasOwnProperty("pos")&&!h.isInteger(e.pos)?"pos: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroEquipUnloadReqMsg)return e;var t=new y.playerHero.HeroEquipUnloadReqMsg();return null!=e.heroId&&(t.heroId=0|e.heroId),null!=e.pos&&(t.pos=0|e.pos),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.heroId=0,r.pos=0),null!=e.heroId&&e.hasOwnProperty("heroId")&&(r.heroId=e.heroId),null!=e.pos&&e.hasOwnProperty("pos")&&(r.pos=e.pos),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroEquipUnloadReqMsg";},e;}(),a.HeroEquipUnloadResMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.heroMsg=null,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.heroMsg&&Object.hasOwnProperty.call(e,"heroMsg")&&y.playerHero.HeroMsg.encode(e.heroMsg,t.uint32(10).fork()).ldelim(),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroEquipUnloadResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.heroMsg=y.playerHero.HeroMsg.decode(e,e.uint32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.heroMsg&&e.hasOwnProperty("heroMsg")){var t=y.playerHero.HeroMsg.verify(e.heroMsg);if(t)return"heroMsg."+t;}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroEquipUnloadResMsg)return e;var t=new y.playerHero.HeroEquipUnloadResMsg();if(null!=e.heroMsg){if("object"!=_typeof2(e.heroMsg))throw TypeError(".playerHero.HeroEquipUnloadResMsg.heroMsg: object expected");t.heroMsg=y.playerHero.HeroMsg.fromObject(e.heroMsg);}return t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.heroMsg=null),null!=e.heroMsg&&e.hasOwnProperty("heroMsg")&&(r.heroMsg=y.playerHero.HeroMsg.toObject(e.heroMsg,t)),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroEquipUnloadResMsg";},e;}(),a.HeroEquipReplaceReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.targetHeroId=0,e.prototype.sourceHeroId=0,e.prototype.pos=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.targetHeroId&&Object.hasOwnProperty.call(e,"targetHeroId")&&t.uint32(8).int32(e.targetHeroId),null!=e.sourceHeroId&&Object.hasOwnProperty.call(e,"sourceHeroId")&&t.uint32(16).int32(e.sourceHeroId),null!=e.pos&&Object.hasOwnProperty.call(e,"pos")&&t.uint32(24).int32(e.pos),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroEquipReplaceReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.targetHeroId=e.int32();break;case 2:n.sourceHeroId=e.int32();break;case 3:n.pos=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.targetHeroId&&e.hasOwnProperty("targetHeroId")&&!h.isInteger(e.targetHeroId)?"targetHeroId: integer expected":null!=e.sourceHeroId&&e.hasOwnProperty("sourceHeroId")&&!h.isInteger(e.sourceHeroId)?"sourceHeroId: integer expected":null!=e.pos&&e.hasOwnProperty("pos")&&!h.isInteger(e.pos)?"pos: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroEquipReplaceReqMsg)return e;var t=new y.playerHero.HeroEquipReplaceReqMsg();return null!=e.targetHeroId&&(t.targetHeroId=0|e.targetHeroId),null!=e.sourceHeroId&&(t.sourceHeroId=0|e.sourceHeroId),null!=e.pos&&(t.pos=0|e.pos),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.targetHeroId=0,r.sourceHeroId=0,r.pos=0),null!=e.targetHeroId&&e.hasOwnProperty("targetHeroId")&&(r.targetHeroId=e.targetHeroId),null!=e.sourceHeroId&&e.hasOwnProperty("sourceHeroId")&&(r.sourceHeroId=e.sourceHeroId),null!=e.pos&&e.hasOwnProperty("pos")&&(r.pos=e.pos),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroEquipReplaceReqMsg";},e;}(),a.HeroEquipReplaceResMsg=function(){function e(e){if(this.heroMsg=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.heroMsg=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.heroMsg&&e.heroMsg.length)for(var r=0;r<e.heroMsg.length;++r)y.playerHero.HeroMsg.encode(e.heroMsg[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.HeroEquipReplaceResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.heroMsg&&n.heroMsg.length||(n.heroMsg=[]),n.heroMsg.push(y.playerHero.HeroMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.heroMsg&&e.hasOwnProperty("heroMsg")){if(!Array.isArray(e.heroMsg))return"heroMsg: array expected";for(var t=0;t<e.heroMsg.length;++t){var r=y.playerHero.HeroMsg.verify(e.heroMsg[t]);if(r)return"heroMsg."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroEquipReplaceResMsg)return e;var t=new y.playerHero.HeroEquipReplaceResMsg();if(e.heroMsg){if(!Array.isArray(e.heroMsg))throw TypeError(".playerHero.HeroEquipReplaceResMsg.heroMsg: array expected");t.heroMsg=[];for(var r=0;r<e.heroMsg.length;++r){if("object"!=_typeof2(e.heroMsg[r]))throw TypeError(".playerHero.HeroEquipReplaceResMsg.heroMsg: object expected");t.heroMsg[r]=y.playerHero.HeroMsg.fromObject(e.heroMsg[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.heroMsg=[]),e.heroMsg&&e.heroMsg.length){r.heroMsg=[];for(var n=0;n<e.heroMsg.length;++n)r.heroMsg[n]=y.playerHero.HeroMsg.toObject(e.heroMsg[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroEquipReplaceResMsg";},e;}(),a.HeroMsg=function(){function e(e){if(this.attrMsg=[],this.equipMsg=[],this.talent={},e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.prototype.heroId=0,e.prototype.lv=0,e.prototype.star=0,e.prototype.quality=0,e.prototype.attrMsg=h.emptyArray,e.prototype.equipMsg=h.emptyArray,e.prototype.talent=h.emptyObject,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),null!=e.heroId&&Object.hasOwnProperty.call(e,"heroId")&&t.uint32(16).int32(e.heroId),null!=e.lv&&Object.hasOwnProperty.call(e,"lv")&&t.uint32(24).int32(e.lv),null!=e.star&&Object.hasOwnProperty.call(e,"star")&&t.uint32(32).int32(e.star),null!=e.quality&&Object.hasOwnProperty.call(e,"quality")&&t.uint32(40).int32(e.quality),null!=e.attrMsg&&e.attrMsg.length)for(var r=0;r<e.attrMsg.length;++r)y.playerHero.AttrMsg.encode(e.attrMsg[r],t.uint32(50).fork()).ldelim();if(null!=e.equipMsg&&e.equipMsg.length)for(r=0;r<e.equipMsg.length;++r)y.playerEquip.EquipMsg.encode(e.equipMsg[r],t.uint32(58).fork()).ldelim();if(null!=e.talent&&Object.hasOwnProperty.call(e,"talent")){var n=Object.keys(e.talent);for(r=0;r<n.length;++r)t.uint32(66).fork().uint32(8).int32(n[r]).uint32(16).int32(e.talent[n[r]]).ldelim();}return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r,n,o=void 0===t?e.len:e.pos+t,i=new y.playerHero.HeroMsg();e.pos<o;){var a=e.uint32();switch(a>>>3){case 1:i.id=e.int32();break;case 2:i.heroId=e.int32();break;case 3:i.lv=e.int32();break;case 4:i.star=e.int32();break;case 5:i.quality=e.int32();break;case 6:i.attrMsg&&i.attrMsg.length||(i.attrMsg=[]),i.attrMsg.push(y.playerHero.AttrMsg.decode(e,e.uint32()));break;case 7:i.equipMsg&&i.equipMsg.length||(i.equipMsg=[]),i.equipMsg.push(y.playerEquip.EquipMsg.decode(e,e.uint32()));break;case 8:i.talent===h.emptyObject&&(i.talent={});var s=e.uint32()+e.pos;for(r=0,n=0;e.pos<s;){var l=e.uint32();switch(l>>>3){case 1:r=e.int32();break;case 2:n=e.int32();break;default:e.skipType(7&l);}}i.talent[r]=n;break;default:e.skipType(7&a);}}return i;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id))return"id: integer expected";if(null!=e.heroId&&e.hasOwnProperty("heroId")&&!h.isInteger(e.heroId))return"heroId: integer expected";if(null!=e.lv&&e.hasOwnProperty("lv")&&!h.isInteger(e.lv))return"lv: integer expected";if(null!=e.star&&e.hasOwnProperty("star")&&!h.isInteger(e.star))return"star: integer expected";if(null!=e.quality&&e.hasOwnProperty("quality")&&!h.isInteger(e.quality))return"quality: integer expected";if(null!=e.attrMsg&&e.hasOwnProperty("attrMsg")){if(!Array.isArray(e.attrMsg))return"attrMsg: array expected";for(var t=0;t<e.attrMsg.length;++t)if(r=y.playerHero.AttrMsg.verify(e.attrMsg[t]))return"attrMsg."+r;}if(null!=e.equipMsg&&e.hasOwnProperty("equipMsg")){if(!Array.isArray(e.equipMsg))return"equipMsg: array expected";for(t=0;t<e.equipMsg.length;++t){var r;if(r=y.playerEquip.EquipMsg.verify(e.equipMsg[t]))return"equipMsg."+r;}}if(null!=e.talent&&e.hasOwnProperty("talent")){if(!h.isObject(e.talent))return"talent: object expected";var n=Object.keys(e.talent);for(t=0;t<n.length;++t){if(!h.key32Re.test(n[t]))return"talent: integer key{k:int32} expected";if(!h.isInteger(e.talent[n[t]]))return"talent: integer{k:int32} expected";}}return null;},e.fromObject=function(e){if(e instanceof y.playerHero.HeroMsg)return e;var t=new y.playerHero.HeroMsg();if(null!=e.id&&(t.id=0|e.id),null!=e.heroId&&(t.heroId=0|e.heroId),null!=e.lv&&(t.lv=0|e.lv),null!=e.star&&(t.star=0|e.star),null!=e.quality&&(t.quality=0|e.quality),e.attrMsg){if(!Array.isArray(e.attrMsg))throw TypeError(".playerHero.HeroMsg.attrMsg: array expected");t.attrMsg=[];for(var r=0;r<e.attrMsg.length;++r){if("object"!=_typeof2(e.attrMsg[r]))throw TypeError(".playerHero.HeroMsg.attrMsg: object expected");t.attrMsg[r]=y.playerHero.AttrMsg.fromObject(e.attrMsg[r]);}}if(e.equipMsg){if(!Array.isArray(e.equipMsg))throw TypeError(".playerHero.HeroMsg.equipMsg: array expected");for(t.equipMsg=[],r=0;r<e.equipMsg.length;++r){if("object"!=_typeof2(e.equipMsg[r]))throw TypeError(".playerHero.HeroMsg.equipMsg: object expected");t.equipMsg[r]=y.playerEquip.EquipMsg.fromObject(e.equipMsg[r]);}}if(e.talent){if("object"!=_typeof2(e.talent))throw TypeError(".playerHero.HeroMsg.talent: object expected");t.talent={};var n=Object.keys(e.talent);for(r=0;r<n.length;++r)t.talent[n[r]]=0|e.talent[n[r]];}return t;},e.toObject=function(e,t){t||(t={});var r,n={};if((t.arrays||t.defaults)&&(n.attrMsg=[],n.equipMsg=[]),(t.objects||t.defaults)&&(n.talent={}),t.defaults&&(n.id=0,n.heroId=0,n.lv=0,n.star=0,n.quality=0),null!=e.id&&e.hasOwnProperty("id")&&(n.id=e.id),null!=e.heroId&&e.hasOwnProperty("heroId")&&(n.heroId=e.heroId),null!=e.lv&&e.hasOwnProperty("lv")&&(n.lv=e.lv),null!=e.star&&e.hasOwnProperty("star")&&(n.star=e.star),null!=e.quality&&e.hasOwnProperty("quality")&&(n.quality=e.quality),e.attrMsg&&e.attrMsg.length){n.attrMsg=[];for(var o=0;o<e.attrMsg.length;++o)n.attrMsg[o]=y.playerHero.AttrMsg.toObject(e.attrMsg[o],t);}if(e.equipMsg&&e.equipMsg.length)for(n.equipMsg=[],o=0;o<e.equipMsg.length;++o)n.equipMsg[o]=y.playerEquip.EquipMsg.toObject(e.equipMsg[o],t);if(e.talent&&(r=Object.keys(e.talent)).length)for(n.talent={},o=0;o<r.length;++o)n.talent[r[o]]=e.talent[r[o]];return n;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.HeroMsg";},e;}(),a.AttrMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.type=0,e.prototype.totalVal=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.type&&Object.hasOwnProperty.call(e,"type")&&t.uint32(8).int32(e.type),null!=e.totalVal&&Object.hasOwnProperty.call(e,"totalVal")&&t.uint32(16).int32(e.totalVal),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerHero.AttrMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.type=e.int32();break;case 2:n.totalVal=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.type&&e.hasOwnProperty("type")&&!h.isInteger(e.type)?"type: integer expected":null!=e.totalVal&&e.hasOwnProperty("totalVal")&&!h.isInteger(e.totalVal)?"totalVal: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerHero.AttrMsg)return e;var t=new y.playerHero.AttrMsg();return null!=e.type&&(t.type=0|e.type),null!=e.totalVal&&(t.totalVal=0|e.totalVal),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.type=0,r.totalVal=0),null!=e.type&&e.hasOwnProperty("type")&&(r.type=e.type),null!=e.totalVal&&e.hasOwnProperty("totalVal")&&(r.totalVal=e.totalVal),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerHero.AttrMsg";},e;}(),a),y.playerEquip=((s={}).GetEquipMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerEquip.GetEquipMsg();e.pos<r;){var o=e.uint32();e.skipType(7&o);}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null;},e.fromObject=function(e){return e instanceof y.playerEquip.GetEquipMsg?e:new y.playerEquip.GetEquipMsg();},e.toObject=function(){return{};},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerEquip.GetEquipMsg";},e;}(),s.EquipListMsg=function(){function e(e){if(this.equipList=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.equipList=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.equipList&&e.equipList.length)for(var r=0;r<e.equipList.length;++r)y.playerEquip.EquipMsg.encode(e.equipList[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerEquip.EquipListMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.equipList&&n.equipList.length||(n.equipList=[]),n.equipList.push(y.playerEquip.EquipMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.equipList&&e.hasOwnProperty("equipList")){if(!Array.isArray(e.equipList))return"equipList: array expected";for(var t=0;t<e.equipList.length;++t){var r=y.playerEquip.EquipMsg.verify(e.equipList[t]);if(r)return"equipList."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerEquip.EquipListMsg)return e;var t=new y.playerEquip.EquipListMsg();if(e.equipList){if(!Array.isArray(e.equipList))throw TypeError(".playerEquip.EquipListMsg.equipList: array expected");t.equipList=[];for(var r=0;r<e.equipList.length;++r){if("object"!=_typeof2(e.equipList[r]))throw TypeError(".playerEquip.EquipListMsg.equipList: object expected");t.equipList[r]=y.playerEquip.EquipMsg.fromObject(e.equipList[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.equipList=[]),e.equipList&&e.equipList.length){r.equipList=[];for(var n=0;n<e.equipList.length;++n)r.equipList[n]=y.playerEquip.EquipMsg.toObject(e.equipList[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerEquip.EquipListMsg";},e;}(),s.EquipMsg=function(){function e(e){if(this.attrMsg=[],this.baseAttrMsg=[],this.exclusiveAttrMsg=[],this.skillId=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.prototype.equipId=0,e.prototype.num=0,e.prototype.pos=0,e.prototype.lv=0,e.prototype.attrMsg=h.emptyArray,e.prototype.exp=0,e.prototype.currExp=0,e.prototype.heroId=0,e.prototype.baseAttrMsg=h.emptyArray,e.prototype.exclusiveAttrMsg=h.emptyArray,e.prototype.skillId=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),null!=e.equipId&&Object.hasOwnProperty.call(e,"equipId")&&t.uint32(16).int32(e.equipId),null!=e.num&&Object.hasOwnProperty.call(e,"num")&&t.uint32(24).int32(e.num),null!=e.pos&&Object.hasOwnProperty.call(e,"pos")&&t.uint32(32).int32(e.pos),null!=e.lv&&Object.hasOwnProperty.call(e,"lv")&&t.uint32(40).int32(e.lv),null!=e.attrMsg&&e.attrMsg.length)for(var r=0;r<e.attrMsg.length;++r)y.playerEquip.AttrMsg.encode(e.attrMsg[r],t.uint32(50).fork()).ldelim();if(null!=e.exp&&Object.hasOwnProperty.call(e,"exp")&&t.uint32(56).int32(e.exp),null!=e.currExp&&Object.hasOwnProperty.call(e,"currExp")&&t.uint32(64).int32(e.currExp),null!=e.heroId&&Object.hasOwnProperty.call(e,"heroId")&&t.uint32(72).int32(e.heroId),null!=e.baseAttrMsg&&e.baseAttrMsg.length)for(r=0;r<e.baseAttrMsg.length;++r)y.playerEquip.AttrMsg.encode(e.baseAttrMsg[r],t.uint32(82).fork()).ldelim();if(null!=e.exclusiveAttrMsg&&e.exclusiveAttrMsg.length)for(r=0;r<e.exclusiveAttrMsg.length;++r)y.playerEquip.AttrMsg.encode(e.exclusiveAttrMsg[r],t.uint32(90).fork()).ldelim();if(null!=e.skillId&&e.skillId.length){for(t.uint32(98).fork(),r=0;r<e.skillId.length;++r)t.int32(e.skillId[r]);t.ldelim();}return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerEquip.EquipMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;case 2:n.equipId=e.int32();break;case 3:n.num=e.int32();break;case 4:n.pos=e.int32();break;case 5:n.lv=e.int32();break;case 6:n.attrMsg&&n.attrMsg.length||(n.attrMsg=[]),n.attrMsg.push(y.playerEquip.AttrMsg.decode(e,e.uint32()));break;case 7:n.exp=e.int32();break;case 8:n.currExp=e.int32();break;case 9:n.heroId=e.int32();break;case 10:n.baseAttrMsg&&n.baseAttrMsg.length||(n.baseAttrMsg=[]),n.baseAttrMsg.push(y.playerEquip.AttrMsg.decode(e,e.uint32()));break;case 11:n.exclusiveAttrMsg&&n.exclusiveAttrMsg.length||(n.exclusiveAttrMsg=[]),n.exclusiveAttrMsg.push(y.playerEquip.AttrMsg.decode(e,e.uint32()));break;case 12:if(n.skillId&&n.skillId.length||(n.skillId=[]),2==(7&o))for(var i=e.uint32()+e.pos;e.pos<i;)n.skillId.push(e.int32());else n.skillId.push(e.int32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id))return"id: integer expected";if(null!=e.equipId&&e.hasOwnProperty("equipId")&&!h.isInteger(e.equipId))return"equipId: integer expected";if(null!=e.num&&e.hasOwnProperty("num")&&!h.isInteger(e.num))return"num: integer expected";if(null!=e.pos&&e.hasOwnProperty("pos")&&!h.isInteger(e.pos))return"pos: integer expected";if(null!=e.lv&&e.hasOwnProperty("lv")&&!h.isInteger(e.lv))return"lv: integer expected";if(null!=e.attrMsg&&e.hasOwnProperty("attrMsg")){if(!Array.isArray(e.attrMsg))return"attrMsg: array expected";for(var t=0;t<e.attrMsg.length;++t)if(r=y.playerEquip.AttrMsg.verify(e.attrMsg[t]))return"attrMsg."+r;}if(null!=e.exp&&e.hasOwnProperty("exp")&&!h.isInteger(e.exp))return"exp: integer expected";if(null!=e.currExp&&e.hasOwnProperty("currExp")&&!h.isInteger(e.currExp))return"currExp: integer expected";if(null!=e.heroId&&e.hasOwnProperty("heroId")&&!h.isInteger(e.heroId))return"heroId: integer expected";if(null!=e.baseAttrMsg&&e.hasOwnProperty("baseAttrMsg")){if(!Array.isArray(e.baseAttrMsg))return"baseAttrMsg: array expected";for(t=0;t<e.baseAttrMsg.length;++t)if(r=y.playerEquip.AttrMsg.verify(e.baseAttrMsg[t]))return"baseAttrMsg."+r;}if(null!=e.exclusiveAttrMsg&&e.hasOwnProperty("exclusiveAttrMsg")){if(!Array.isArray(e.exclusiveAttrMsg))return"exclusiveAttrMsg: array expected";for(t=0;t<e.exclusiveAttrMsg.length;++t){var r;if(r=y.playerEquip.AttrMsg.verify(e.exclusiveAttrMsg[t]))return"exclusiveAttrMsg."+r;}}if(null!=e.skillId&&e.hasOwnProperty("skillId")){if(!Array.isArray(e.skillId))return"skillId: array expected";for(t=0;t<e.skillId.length;++t)if(!h.isInteger(e.skillId[t]))return"skillId: integer[] expected";}return null;},e.fromObject=function(e){if(e instanceof y.playerEquip.EquipMsg)return e;var t=new y.playerEquip.EquipMsg();if(null!=e.id&&(t.id=0|e.id),null!=e.equipId&&(t.equipId=0|e.equipId),null!=e.num&&(t.num=0|e.num),null!=e.pos&&(t.pos=0|e.pos),null!=e.lv&&(t.lv=0|e.lv),e.attrMsg){if(!Array.isArray(e.attrMsg))throw TypeError(".playerEquip.EquipMsg.attrMsg: array expected");t.attrMsg=[];for(var r=0;r<e.attrMsg.length;++r){if("object"!=_typeof2(e.attrMsg[r]))throw TypeError(".playerEquip.EquipMsg.attrMsg: object expected");t.attrMsg[r]=y.playerEquip.AttrMsg.fromObject(e.attrMsg[r]);}}if(null!=e.exp&&(t.exp=0|e.exp),null!=e.currExp&&(t.currExp=0|e.currExp),null!=e.heroId&&(t.heroId=0|e.heroId),e.baseAttrMsg){if(!Array.isArray(e.baseAttrMsg))throw TypeError(".playerEquip.EquipMsg.baseAttrMsg: array expected");for(t.baseAttrMsg=[],r=0;r<e.baseAttrMsg.length;++r){if("object"!=_typeof2(e.baseAttrMsg[r]))throw TypeError(".playerEquip.EquipMsg.baseAttrMsg: object expected");t.baseAttrMsg[r]=y.playerEquip.AttrMsg.fromObject(e.baseAttrMsg[r]);}}if(e.exclusiveAttrMsg){if(!Array.isArray(e.exclusiveAttrMsg))throw TypeError(".playerEquip.EquipMsg.exclusiveAttrMsg: array expected");for(t.exclusiveAttrMsg=[],r=0;r<e.exclusiveAttrMsg.length;++r){if("object"!=_typeof2(e.exclusiveAttrMsg[r]))throw TypeError(".playerEquip.EquipMsg.exclusiveAttrMsg: object expected");t.exclusiveAttrMsg[r]=y.playerEquip.AttrMsg.fromObject(e.exclusiveAttrMsg[r]);}}if(e.skillId){if(!Array.isArray(e.skillId))throw TypeError(".playerEquip.EquipMsg.skillId: array expected");for(t.skillId=[],r=0;r<e.skillId.length;++r)t.skillId[r]=0|e.skillId[r];}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.attrMsg=[],r.baseAttrMsg=[],r.exclusiveAttrMsg=[],r.skillId=[]),t.defaults&&(r.id=0,r.equipId=0,r.num=0,r.pos=0,r.lv=0,r.exp=0,r.currExp=0,r.heroId=0),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),null!=e.equipId&&e.hasOwnProperty("equipId")&&(r.equipId=e.equipId),null!=e.num&&e.hasOwnProperty("num")&&(r.num=e.num),null!=e.pos&&e.hasOwnProperty("pos")&&(r.pos=e.pos),null!=e.lv&&e.hasOwnProperty("lv")&&(r.lv=e.lv),e.attrMsg&&e.attrMsg.length){r.attrMsg=[];for(var n=0;n<e.attrMsg.length;++n)r.attrMsg[n]=y.playerEquip.AttrMsg.toObject(e.attrMsg[n],t);}if(null!=e.exp&&e.hasOwnProperty("exp")&&(r.exp=e.exp),null!=e.currExp&&e.hasOwnProperty("currExp")&&(r.currExp=e.currExp),null!=e.heroId&&e.hasOwnProperty("heroId")&&(r.heroId=e.heroId),e.baseAttrMsg&&e.baseAttrMsg.length)for(r.baseAttrMsg=[],n=0;n<e.baseAttrMsg.length;++n)r.baseAttrMsg[n]=y.playerEquip.AttrMsg.toObject(e.baseAttrMsg[n],t);if(e.exclusiveAttrMsg&&e.exclusiveAttrMsg.length)for(r.exclusiveAttrMsg=[],n=0;n<e.exclusiveAttrMsg.length;++n)r.exclusiveAttrMsg[n]=y.playerEquip.AttrMsg.toObject(e.exclusiveAttrMsg[n],t);if(e.skillId&&e.skillId.length)for(r.skillId=[],n=0;n<e.skillId.length;++n)r.skillId[n]=e.skillId[n];return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerEquip.EquipMsg";},e;}(),s.EquipAddNotifyMsg=function(){function e(e){if(this.itemList=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.itemList=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.itemList&&e.itemList.length)for(var r=0;r<e.itemList.length;++r)y.playerEquip.EquipMsg.encode(e.itemList[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerEquip.EquipAddNotifyMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.itemList&&n.itemList.length||(n.itemList=[]),n.itemList.push(y.playerEquip.EquipMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.itemList&&e.hasOwnProperty("itemList")){if(!Array.isArray(e.itemList))return"itemList: array expected";for(var t=0;t<e.itemList.length;++t){var r=y.playerEquip.EquipMsg.verify(e.itemList[t]);if(r)return"itemList."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerEquip.EquipAddNotifyMsg)return e;var t=new y.playerEquip.EquipAddNotifyMsg();if(e.itemList){if(!Array.isArray(e.itemList))throw TypeError(".playerEquip.EquipAddNotifyMsg.itemList: array expected");t.itemList=[];for(var r=0;r<e.itemList.length;++r){if("object"!=_typeof2(e.itemList[r]))throw TypeError(".playerEquip.EquipAddNotifyMsg.itemList: object expected");t.itemList[r]=y.playerEquip.EquipMsg.fromObject(e.itemList[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.itemList=[]),e.itemList&&e.itemList.length){r.itemList=[];for(var n=0;n<e.itemList.length;++n)r.itemList[n]=y.playerEquip.EquipMsg.toObject(e.itemList[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerEquip.EquipAddNotifyMsg";},e;}(),s.EquipDelNotifyMsg=function(){function e(e){if(this.delEquip={},e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.delEquip=h.emptyObject,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.delEquip&&Object.hasOwnProperty.call(e,"delEquip"))for(var r=Object.keys(e.delEquip),n=0;n<r.length;++n)t.uint32(10).fork().uint32(8).int32(r[n]).uint32(16).int32(e.delEquip[r[n]]).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r,n,o=void 0===t?e.len:e.pos+t,i=new y.playerEquip.EquipDelNotifyMsg();e.pos<o;){var a=e.uint32();switch(a>>>3){case 1:i.delEquip===h.emptyObject&&(i.delEquip={});var s=e.uint32()+e.pos;for(r=0,n=0;e.pos<s;){var l=e.uint32();switch(l>>>3){case 1:r=e.int32();break;case 2:n=e.int32();break;default:e.skipType(7&l);}}i.delEquip[r]=n;break;default:e.skipType(7&a);}}return i;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.delEquip&&e.hasOwnProperty("delEquip")){if(!h.isObject(e.delEquip))return"delEquip: object expected";for(var t=Object.keys(e.delEquip),r=0;r<t.length;++r){if(!h.key32Re.test(t[r]))return"delEquip: integer key{k:int32} expected";if(!h.isInteger(e.delEquip[t[r]]))return"delEquip: integer{k:int32} expected";}}return null;},e.fromObject=function(e){if(e instanceof y.playerEquip.EquipDelNotifyMsg)return e;var t=new y.playerEquip.EquipDelNotifyMsg();if(e.delEquip){if("object"!=_typeof2(e.delEquip))throw TypeError(".playerEquip.EquipDelNotifyMsg.delEquip: object expected");t.delEquip={};for(var r=Object.keys(e.delEquip),n=0;n<r.length;++n)t.delEquip[r[n]]=0|e.delEquip[r[n]];}return t;},e.toObject=function(e,t){t||(t={});var r,n={};if((t.objects||t.defaults)&&(n.delEquip={}),e.delEquip&&(r=Object.keys(e.delEquip)).length){n.delEquip={};for(var o=0;o<r.length;++o)n.delEquip[r[o]]=e.delEquip[r[o]];}return n;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerEquip.EquipDelNotifyMsg";},e;}(),s.AttrMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.type=0,e.prototype.totalVal=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.type&&Object.hasOwnProperty.call(e,"type")&&t.uint32(8).int32(e.type),null!=e.totalVal&&Object.hasOwnProperty.call(e,"totalVal")&&t.uint32(16).int32(e.totalVal),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerEquip.AttrMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.type=e.int32();break;case 2:n.totalVal=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.type&&e.hasOwnProperty("type")&&!h.isInteger(e.type)?"type: integer expected":null!=e.totalVal&&e.hasOwnProperty("totalVal")&&!h.isInteger(e.totalVal)?"totalVal: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerEquip.AttrMsg)return e;var t=new y.playerEquip.AttrMsg();return null!=e.type&&(t.type=0|e.type),null!=e.totalVal&&(t.totalVal=0|e.totalVal),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.type=0,r.totalVal=0),null!=e.type&&e.hasOwnProperty("type")&&(r.type=e.type),null!=e.totalVal&&e.hasOwnProperty("totalVal")&&(r.totalVal=e.totalVal),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerEquip.AttrMsg";},e;}(),s),y.MessageMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.title="",e.prototype.msg="",e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.title&&Object.hasOwnProperty.call(e,"title")&&t.uint32(10).string(e.title),null!=e.msg&&Object.hasOwnProperty.call(e,"msg")&&t.uint32(18).string(e.msg),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.MessageMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.title=e.string();break;case 2:n.msg=e.string();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.title&&e.hasOwnProperty("title")&&!h.isString(e.title)?"title: string expected":null!=e.msg&&e.hasOwnProperty("msg")&&!h.isString(e.msg)?"msg: string expected":null;},e.fromObject=function(e){if(e instanceof y.MessageMsg)return e;var t=new y.MessageMsg();return null!=e.title&&(t.title=String(e.title)),null!=e.msg&&(t.msg=String(e.msg)),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.title="",r.msg=""),null!=e.title&&e.hasOwnProperty("title")&&(r.title=e.title),null!=e.msg&&e.hasOwnProperty("msg")&&(r.msg=e.msg),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/MessageMsg";},e;}(),y.player=((l={}).PlayerAttrUpdateMsg=function(){function e(e){if(this.att=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.att=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.att&&e.att.length)for(var r=0;r<e.att.length;++r)y.player.AttrMsg.encode(e.att[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.player.PlayerAttrUpdateMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.att&&n.att.length||(n.att=[]),n.att.push(y.player.AttrMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.att&&e.hasOwnProperty("att")){if(!Array.isArray(e.att))return"att: array expected";for(var t=0;t<e.att.length;++t){var r=y.player.AttrMsg.verify(e.att[t]);if(r)return"att."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.player.PlayerAttrUpdateMsg)return e;var t=new y.player.PlayerAttrUpdateMsg();if(e.att){if(!Array.isArray(e.att))throw TypeError(".player.PlayerAttrUpdateMsg.att: array expected");t.att=[];for(var r=0;r<e.att.length;++r){if("object"!=_typeof2(e.att[r]))throw TypeError(".player.PlayerAttrUpdateMsg.att: object expected");t.att[r]=y.player.AttrMsg.fromObject(e.att[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.att=[]),e.att&&e.att.length){r.att=[];for(var n=0;n<e.att.length;++n)r.att[n]=y.player.AttrMsg.toObject(e.att[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/player.PlayerAttrUpdateMsg";},e;}(),l.AttrMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.type=0,e.prototype.totalVal=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.type&&Object.hasOwnProperty.call(e,"type")&&t.uint32(8).int32(e.type),null!=e.totalVal&&Object.hasOwnProperty.call(e,"totalVal")&&t.uint32(16).int32(e.totalVal),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.player.AttrMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.type=e.int32();break;case 2:n.totalVal=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.type&&e.hasOwnProperty("type")&&!h.isInteger(e.type)?"type: integer expected":null!=e.totalVal&&e.hasOwnProperty("totalVal")&&!h.isInteger(e.totalVal)?"totalVal: integer expected":null;},e.fromObject=function(e){if(e instanceof y.player.AttrMsg)return e;var t=new y.player.AttrMsg();return null!=e.type&&(t.type=0|e.type),null!=e.totalVal&&(t.totalVal=0|e.totalVal),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.type=0,r.totalVal=0),null!=e.type&&e.hasOwnProperty("type")&&(r.type=e.type),null!=e.totalVal&&e.hasOwnProperty("totalVal")&&(r.totalVal=e.totalVal),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/player.AttrMsg";},e;}(),l),y.playerItem=((c={}).GetItemMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerItem.GetItemMsg();e.pos<r;){var o=e.uint32();e.skipType(7&o);}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null;},e.fromObject=function(e){return e instanceof y.playerItem.GetItemMsg?e:new y.playerItem.GetItemMsg();},e.toObject=function(){return{};},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerItem.GetItemMsg";},e;}(),c.ItemListMsg=function(){function e(e){if(this.itemList=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.itemList=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.itemList&&e.itemList.length)for(var r=0;r<e.itemList.length;++r)y.playerItem.ItemMsg.encode(e.itemList[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerItem.ItemListMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.itemList&&n.itemList.length||(n.itemList=[]),n.itemList.push(y.playerItem.ItemMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.itemList&&e.hasOwnProperty("itemList")){if(!Array.isArray(e.itemList))return"itemList: array expected";for(var t=0;t<e.itemList.length;++t){var r=y.playerItem.ItemMsg.verify(e.itemList[t]);if(r)return"itemList."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerItem.ItemListMsg)return e;var t=new y.playerItem.ItemListMsg();if(e.itemList){if(!Array.isArray(e.itemList))throw TypeError(".playerItem.ItemListMsg.itemList: array expected");t.itemList=[];for(var r=0;r<e.itemList.length;++r){if("object"!=_typeof2(e.itemList[r]))throw TypeError(".playerItem.ItemListMsg.itemList: object expected");t.itemList[r]=y.playerItem.ItemMsg.fromObject(e.itemList[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.itemList=[]),e.itemList&&e.itemList.length){r.itemList=[];for(var n=0;n<e.itemList.length;++n)r.itemList[n]=y.playerItem.ItemMsg.toObject(e.itemList[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerItem.ItemListMsg";},e;}(),c.ItemMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.prototype.itemId=0,e.prototype.itemNum=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),null!=e.itemId&&Object.hasOwnProperty.call(e,"itemId")&&t.uint32(16).int32(e.itemId),null!=e.itemNum&&Object.hasOwnProperty.call(e,"itemNum")&&t.uint32(24).int32(e.itemNum),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerItem.ItemMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;case 2:n.itemId=e.int32();break;case 3:n.itemNum=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id)?"id: integer expected":null!=e.itemId&&e.hasOwnProperty("itemId")&&!h.isInteger(e.itemId)?"itemId: integer expected":null!=e.itemNum&&e.hasOwnProperty("itemNum")&&!h.isInteger(e.itemNum)?"itemNum: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerItem.ItemMsg)return e;var t=new y.playerItem.ItemMsg();return null!=e.id&&(t.id=0|e.id),null!=e.itemId&&(t.itemId=0|e.itemId),null!=e.itemNum&&(t.itemNum=0|e.itemNum),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.id=0,r.itemId=0,r.itemNum=0),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),null!=e.itemId&&e.hasOwnProperty("itemId")&&(r.itemId=e.itemId),null!=e.itemNum&&e.hasOwnProperty("itemNum")&&(r.itemNum=e.itemNum),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerItem.ItemMsg";},e;}(),c.ItemNotifyMsg=function(){function e(e){if(this.itemList=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.itemList=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.itemList&&e.itemList.length)for(var r=0;r<e.itemList.length;++r)y.playerItem.ItemMsg.encode(e.itemList[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerItem.ItemNotifyMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.itemList&&n.itemList.length||(n.itemList=[]),n.itemList.push(y.playerItem.ItemMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.itemList&&e.hasOwnProperty("itemList")){if(!Array.isArray(e.itemList))return"itemList: array expected";for(var t=0;t<e.itemList.length;++t){var r=y.playerItem.ItemMsg.verify(e.itemList[t]);if(r)return"itemList."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerItem.ItemNotifyMsg)return e;var t=new y.playerItem.ItemNotifyMsg();if(e.itemList){if(!Array.isArray(e.itemList))throw TypeError(".playerItem.ItemNotifyMsg.itemList: array expected");t.itemList=[];for(var r=0;r<e.itemList.length;++r){if("object"!=_typeof2(e.itemList[r]))throw TypeError(".playerItem.ItemNotifyMsg.itemList: object expected");t.itemList[r]=y.playerItem.ItemMsg.fromObject(e.itemList[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.itemList=[]),e.itemList&&e.itemList.length){r.itemList=[];for(var n=0;n<e.itemList.length;++n)r.itemList[n]=y.playerItem.ItemMsg.toObject(e.itemList[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerItem.ItemNotifyMsg";},e;}(),c.UserItemReqMsg=function(){function e(e){if(this.selectIds=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.itemId=0,e.prototype.itemNum=0,e.prototype.selectIds=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.itemId&&Object.hasOwnProperty.call(e,"itemId")&&t.uint32(8).int32(e.itemId),null!=e.itemNum&&Object.hasOwnProperty.call(e,"itemNum")&&t.uint32(16).int32(e.itemNum),null!=e.selectIds&&e.selectIds.length){t.uint32(26).fork();for(var r=0;r<e.selectIds.length;++r)t.int32(e.selectIds[r]);t.ldelim();}return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerItem.UserItemReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.itemId=e.int32();break;case 2:n.itemNum=e.int32();break;case 3:if(n.selectIds&&n.selectIds.length||(n.selectIds=[]),2==(7&o))for(var i=e.uint32()+e.pos;e.pos<i;)n.selectIds.push(e.int32());else n.selectIds.push(e.int32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.itemId&&e.hasOwnProperty("itemId")&&!h.isInteger(e.itemId))return"itemId: integer expected";if(null!=e.itemNum&&e.hasOwnProperty("itemNum")&&!h.isInteger(e.itemNum))return"itemNum: integer expected";if(null!=e.selectIds&&e.hasOwnProperty("selectIds")){if(!Array.isArray(e.selectIds))return"selectIds: array expected";for(var t=0;t<e.selectIds.length;++t)if(!h.isInteger(e.selectIds[t]))return"selectIds: integer[] expected";}return null;},e.fromObject=function(e){if(e instanceof y.playerItem.UserItemReqMsg)return e;var t=new y.playerItem.UserItemReqMsg();if(null!=e.itemId&&(t.itemId=0|e.itemId),null!=e.itemNum&&(t.itemNum=0|e.itemNum),e.selectIds){if(!Array.isArray(e.selectIds))throw TypeError(".playerItem.UserItemReqMsg.selectIds: array expected");t.selectIds=[];for(var r=0;r<e.selectIds.length;++r)t.selectIds[r]=0|e.selectIds[r];}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.selectIds=[]),t.defaults&&(r.itemId=0,r.itemNum=0),null!=e.itemId&&e.hasOwnProperty("itemId")&&(r.itemId=e.itemId),null!=e.itemNum&&e.hasOwnProperty("itemNum")&&(r.itemNum=e.itemNum),e.selectIds&&e.selectIds.length){r.selectIds=[];for(var n=0;n<e.selectIds.length;++n)r.selectIds[n]=e.selectIds[n];}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerItem.UserItemReqMsg";},e;}(),c.UserItemResMsg=function(){function e(e){if(this.reward=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.reward=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.reward&&e.reward.length)for(var r=0;r<e.reward.length;++r)y.playerTask.RewardInfoMsg.encode(e.reward[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerItem.UserItemResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.reward&&n.reward.length||(n.reward=[]),n.reward.push(y.playerTask.RewardInfoMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.reward&&e.hasOwnProperty("reward")){if(!Array.isArray(e.reward))return"reward: array expected";for(var t=0;t<e.reward.length;++t){var r=y.playerTask.RewardInfoMsg.verify(e.reward[t]);if(r)return"reward."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerItem.UserItemResMsg)return e;var t=new y.playerItem.UserItemResMsg();if(e.reward){if(!Array.isArray(e.reward))throw TypeError(".playerItem.UserItemResMsg.reward: array expected");t.reward=[];for(var r=0;r<e.reward.length;++r){if("object"!=_typeof2(e.reward[r]))throw TypeError(".playerItem.UserItemResMsg.reward: object expected");t.reward[r]=y.playerTask.RewardInfoMsg.fromObject(e.reward[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.reward=[]),e.reward&&e.reward.length){r.reward=[];for(var n=0;n<e.reward.length;++n)r.reward[n]=y.playerTask.RewardInfoMsg.toObject(e.reward[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerItem.UserItemResMsg";},e;}(),c),y.playerSkill=((u={}).AllSkillReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.AllSkillReqMsg();e.pos<r;){var o=e.uint32();e.skipType(7&o);}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null;},e.fromObject=function(e){return e instanceof y.playerSkill.AllSkillReqMsg?e:new y.playerSkill.AllSkillReqMsg();},e.toObject=function(){return{};},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.AllSkillReqMsg";},e;}(),u.AllSkillResMsg=function(){function e(e){if(this.cultivateSkill={},this.unCultivateSkill={},e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.cultivateSkill=h.emptyObject,e.prototype.unCultivateSkill=h.emptyObject,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.cultivateSkill&&Object.hasOwnProperty.call(e,"cultivateSkill"))for(var r=Object.keys(e.cultivateSkill),n=0;n<r.length;++n)t.uint32(18).fork().uint32(8).int32(r[n]).uint32(16).int32(e.cultivateSkill[r[n]]).ldelim();if(null!=e.unCultivateSkill&&Object.hasOwnProperty.call(e,"unCultivateSkill"))for(r=Object.keys(e.unCultivateSkill),n=0;n<r.length;++n)t.uint32(26).fork().uint32(8).int32(r[n]).uint32(16).int32(e.unCultivateSkill[r[n]]).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r,n,o=void 0===t?e.len:e.pos+t,i=new y.playerSkill.AllSkillResMsg();e.pos<o;){var a=e.uint32();switch(a>>>3){case 2:i.cultivateSkill===h.emptyObject&&(i.cultivateSkill={});var s=e.uint32()+e.pos;for(r=0,n=0;e.pos<s;)switch((l=e.uint32())>>>3){case 1:r=e.int32();break;case 2:n=e.int32();break;default:e.skipType(7&l);}i.cultivateSkill[r]=n;break;case 3:for(i.unCultivateSkill===h.emptyObject&&(i.unCultivateSkill={}),s=e.uint32()+e.pos,r=0,n=0;e.pos<s;){var l;switch((l=e.uint32())>>>3){case 1:r=e.int32();break;case 2:n=e.int32();break;default:e.skipType(7&l);}}i.unCultivateSkill[r]=n;break;default:e.skipType(7&a);}}return i;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.cultivateSkill&&e.hasOwnProperty("cultivateSkill")){if(!h.isObject(e.cultivateSkill))return"cultivateSkill: object expected";for(var t=Object.keys(e.cultivateSkill),r=0;r<t.length;++r){if(!h.key32Re.test(t[r]))return"cultivateSkill: integer key{k:int32} expected";if(!h.isInteger(e.cultivateSkill[t[r]]))return"cultivateSkill: integer{k:int32} expected";}}if(null!=e.unCultivateSkill&&e.hasOwnProperty("unCultivateSkill")){if(!h.isObject(e.unCultivateSkill))return"unCultivateSkill: object expected";for(t=Object.keys(e.unCultivateSkill),r=0;r<t.length;++r){if(!h.key32Re.test(t[r]))return"unCultivateSkill: integer key{k:int32} expected";if(!h.isInteger(e.unCultivateSkill[t[r]]))return"unCultivateSkill: integer{k:int32} expected";}}return null;},e.fromObject=function(e){if(e instanceof y.playerSkill.AllSkillResMsg)return e;var t=new y.playerSkill.AllSkillResMsg();if(e.cultivateSkill){if("object"!=_typeof2(e.cultivateSkill))throw TypeError(".playerSkill.AllSkillResMsg.cultivateSkill: object expected");t.cultivateSkill={};for(var r=Object.keys(e.cultivateSkill),n=0;n<r.length;++n)t.cultivateSkill[r[n]]=0|e.cultivateSkill[r[n]];}if(e.unCultivateSkill){if("object"!=_typeof2(e.unCultivateSkill))throw TypeError(".playerSkill.AllSkillResMsg.unCultivateSkill: object expected");for(t.unCultivateSkill={},r=Object.keys(e.unCultivateSkill),n=0;n<r.length;++n)t.unCultivateSkill[r[n]]=0|e.unCultivateSkill[r[n]];}return t;},e.toObject=function(e,t){t||(t={});var r,n={};if((t.objects||t.defaults)&&(n.cultivateSkill={},n.unCultivateSkill={}),e.cultivateSkill&&(r=Object.keys(e.cultivateSkill)).length){n.cultivateSkill={};for(var o=0;o<r.length;++o)n.cultivateSkill[r[o]]=e.cultivateSkill[r[o]];}if(e.unCultivateSkill&&(r=Object.keys(e.unCultivateSkill)).length)for(n.unCultivateSkill={},o=0;o<r.length;++o)n.unCultivateSkill[r[o]]=e.unCultivateSkill[r[o]];return n;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.AllSkillResMsg";},e;}(),u.GetSkillSetMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.GetSkillSetMsg();e.pos<r;){var o=e.uint32();e.skipType(7&o);}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null;},e.fromObject=function(e){return e instanceof y.playerSkill.GetSkillSetMsg?e:new y.playerSkill.GetSkillSetMsg();},e.toObject=function(){return{};},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.GetSkillSetMsg";},e;}(),u.SkillSetMsg=function(){function e(e){if(this.skillSet=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.skillSet=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.skillSet&&e.skillSet.length)for(var r=0;r<e.skillSet.length;++r)y.playerSkill.SkillMsg.encode(e.skillSet[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.SkillSetMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.skillSet&&n.skillSet.length||(n.skillSet=[]),n.skillSet.push(y.playerSkill.SkillMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.skillSet&&e.hasOwnProperty("skillSet")){if(!Array.isArray(e.skillSet))return"skillSet: array expected";for(var t=0;t<e.skillSet.length;++t){var r=y.playerSkill.SkillMsg.verify(e.skillSet[t]);if(r)return"skillSet."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.playerSkill.SkillSetMsg)return e;var t=new y.playerSkill.SkillSetMsg();if(e.skillSet){if(!Array.isArray(e.skillSet))throw TypeError(".playerSkill.SkillSetMsg.skillSet: array expected");t.skillSet=[];for(var r=0;r<e.skillSet.length;++r){if("object"!=_typeof2(e.skillSet[r]))throw TypeError(".playerSkill.SkillSetMsg.skillSet: object expected");t.skillSet[r]=y.playerSkill.SkillMsg.fromObject(e.skillSet[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.skillSet=[]),e.skillSet&&e.skillSet.length){r.skillSet=[];for(var n=0;n<e.skillSet.length;++n)r.skillSet[n]=y.playerSkill.SkillMsg.toObject(e.skillSet[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.SkillSetMsg";},e;}(),u.SkillMsg=function(){function e(e){if(this.initiativeSkill={},this.passivitySkill={},e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.prototype.initiativeSkill=h.emptyObject,e.prototype.passivitySkill=h.emptyObject,e.prototype.default=!1,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),null!=e.initiativeSkill&&Object.hasOwnProperty.call(e,"initiativeSkill"))for(var r=Object.keys(e.initiativeSkill),n=0;n<r.length;++n)t.uint32(18).fork().uint32(8).int32(r[n]).uint32(16).int32(e.initiativeSkill[r[n]]).ldelim();if(null!=e.passivitySkill&&Object.hasOwnProperty.call(e,"passivitySkill"))for(r=Object.keys(e.passivitySkill),n=0;n<r.length;++n)t.uint32(26).fork().uint32(8).int32(r[n]).uint32(16).int32(e.passivitySkill[r[n]]).ldelim();return null!=e.default&&Object.hasOwnProperty.call(e,"default")&&t.uint32(32).bool(e.default),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r,n,o=void 0===t?e.len:e.pos+t,i=new y.playerSkill.SkillMsg();e.pos<o;){var a=e.uint32();switch(a>>>3){case 1:i.id=e.int32();break;case 2:i.initiativeSkill===h.emptyObject&&(i.initiativeSkill={});var s=e.uint32()+e.pos;for(r=0,n=0;e.pos<s;)switch((l=e.uint32())>>>3){case 1:r=e.int32();break;case 2:n=e.int32();break;default:e.skipType(7&l);}i.initiativeSkill[r]=n;break;case 3:for(i.passivitySkill===h.emptyObject&&(i.passivitySkill={}),s=e.uint32()+e.pos,r=0,n=0;e.pos<s;){var l;switch((l=e.uint32())>>>3){case 1:r=e.int32();break;case 2:n=e.int32();break;default:e.skipType(7&l);}}i.passivitySkill[r]=n;break;case 4:i.default=e.bool();break;default:e.skipType(7&a);}}return i;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id))return"id: integer expected";if(null!=e.initiativeSkill&&e.hasOwnProperty("initiativeSkill")){if(!h.isObject(e.initiativeSkill))return"initiativeSkill: object expected";for(var t=Object.keys(e.initiativeSkill),r=0;r<t.length;++r){if(!h.key32Re.test(t[r]))return"initiativeSkill: integer key{k:int32} expected";if(!h.isInteger(e.initiativeSkill[t[r]]))return"initiativeSkill: integer{k:int32} expected";}}if(null!=e.passivitySkill&&e.hasOwnProperty("passivitySkill")){if(!h.isObject(e.passivitySkill))return"passivitySkill: object expected";for(t=Object.keys(e.passivitySkill),r=0;r<t.length;++r){if(!h.key32Re.test(t[r]))return"passivitySkill: integer key{k:int32} expected";if(!h.isInteger(e.passivitySkill[t[r]]))return"passivitySkill: integer{k:int32} expected";}}return null!=e.default&&e.hasOwnProperty("default")&&"boolean"!=typeof e.default?"default: boolean expected":null;},e.fromObject=function(e){if(e instanceof y.playerSkill.SkillMsg)return e;var t=new y.playerSkill.SkillMsg();if(null!=e.id&&(t.id=0|e.id),e.initiativeSkill){if("object"!=_typeof2(e.initiativeSkill))throw TypeError(".playerSkill.SkillMsg.initiativeSkill: object expected");t.initiativeSkill={};for(var r=Object.keys(e.initiativeSkill),n=0;n<r.length;++n)t.initiativeSkill[r[n]]=0|e.initiativeSkill[r[n]];}if(e.passivitySkill){if("object"!=_typeof2(e.passivitySkill))throw TypeError(".playerSkill.SkillMsg.passivitySkill: object expected");for(t.passivitySkill={},r=Object.keys(e.passivitySkill),n=0;n<r.length;++n)t.passivitySkill[r[n]]=0|e.passivitySkill[r[n]];}return null!=e.default&&(t.default=Boolean(e.default)),t;},e.toObject=function(e,t){t||(t={});var r,n={};if((t.objects||t.defaults)&&(n.initiativeSkill={},n.passivitySkill={}),t.defaults&&(n.id=0,n.default=!1),null!=e.id&&e.hasOwnProperty("id")&&(n.id=e.id),e.initiativeSkill&&(r=Object.keys(e.initiativeSkill)).length){n.initiativeSkill={};for(var o=0;o<r.length;++o)n.initiativeSkill[r[o]]=e.initiativeSkill[r[o]];}if(e.passivitySkill&&(r=Object.keys(e.passivitySkill)).length)for(n.passivitySkill={},o=0;o<r.length;++o)n.passivitySkill[r[o]]=e.passivitySkill[r[o]];return null!=e.default&&e.hasOwnProperty("default")&&(n.default=e.default),n;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.SkillMsg";},e;}(),u.AddSkillReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.prototype.skillId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),null!=e.skillId&&Object.hasOwnProperty.call(e,"skillId")&&t.uint32(16).int32(e.skillId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.AddSkillReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;case 2:n.skillId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id)?"id: integer expected":null!=e.skillId&&e.hasOwnProperty("skillId")&&!h.isInteger(e.skillId)?"skillId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerSkill.AddSkillReqMsg)return e;var t=new y.playerSkill.AddSkillReqMsg();return null!=e.id&&(t.id=0|e.id),null!=e.skillId&&(t.skillId=0|e.skillId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.id=0,r.skillId=0),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),null!=e.skillId&&e.hasOwnProperty("skillId")&&(r.skillId=e.skillId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.AddSkillReqMsg";},e;}(),u.AddSkillResMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.prototype.skillId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),null!=e.skillId&&Object.hasOwnProperty.call(e,"skillId")&&t.uint32(16).int32(e.skillId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.AddSkillResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;case 2:n.skillId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id)?"id: integer expected":null!=e.skillId&&e.hasOwnProperty("skillId")&&!h.isInteger(e.skillId)?"skillId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerSkill.AddSkillResMsg)return e;var t=new y.playerSkill.AddSkillResMsg();return null!=e.id&&(t.id=0|e.id),null!=e.skillId&&(t.skillId=0|e.skillId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.id=0,r.skillId=0),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),null!=e.skillId&&e.hasOwnProperty("skillId")&&(r.skillId=e.skillId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.AddSkillResMsg";},e;}(),u.DelSkillReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.prototype.skillId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),null!=e.skillId&&Object.hasOwnProperty.call(e,"skillId")&&t.uint32(16).int32(e.skillId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.DelSkillReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;case 2:n.skillId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id)?"id: integer expected":null!=e.skillId&&e.hasOwnProperty("skillId")&&!h.isInteger(e.skillId)?"skillId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerSkill.DelSkillReqMsg)return e;var t=new y.playerSkill.DelSkillReqMsg();return null!=e.id&&(t.id=0|e.id),null!=e.skillId&&(t.skillId=0|e.skillId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.id=0,r.skillId=0),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),null!=e.skillId&&e.hasOwnProperty("skillId")&&(r.skillId=e.skillId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.DelSkillReqMsg";},e;}(),u.DelSkillResMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.prototype.skillId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),null!=e.skillId&&Object.hasOwnProperty.call(e,"skillId")&&t.uint32(16).int32(e.skillId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.DelSkillResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;case 2:n.skillId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id)?"id: integer expected":null!=e.skillId&&e.hasOwnProperty("skillId")&&!h.isInteger(e.skillId)?"skillId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerSkill.DelSkillResMsg)return e;var t=new y.playerSkill.DelSkillResMsg();return null!=e.id&&(t.id=0|e.id),null!=e.skillId&&(t.skillId=0|e.skillId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.id=0,r.skillId=0),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),null!=e.skillId&&e.hasOwnProperty("skillId")&&(r.skillId=e.skillId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.DelSkillResMsg";},e;}(),u.UpSkillReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.skillId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.skillId&&Object.hasOwnProperty.call(e,"skillId")&&t.uint32(8).int32(e.skillId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.UpSkillReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.skillId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.skillId&&e.hasOwnProperty("skillId")&&!h.isInteger(e.skillId)?"skillId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerSkill.UpSkillReqMsg)return e;var t=new y.playerSkill.UpSkillReqMsg();return null!=e.skillId&&(t.skillId=0|e.skillId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.skillId=0),null!=e.skillId&&e.hasOwnProperty("skillId")&&(r.skillId=e.skillId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.UpSkillReqMsg";},e;}(),u.UpSkillResMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.skillId=0,e.prototype.skillLv=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.skillId&&Object.hasOwnProperty.call(e,"skillId")&&t.uint32(8).int32(e.skillId),null!=e.skillLv&&Object.hasOwnProperty.call(e,"skillLv")&&t.uint32(16).int32(e.skillLv),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.UpSkillResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.skillId=e.int32();break;case 2:n.skillLv=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.skillId&&e.hasOwnProperty("skillId")&&!h.isInteger(e.skillId)?"skillId: integer expected":null!=e.skillLv&&e.hasOwnProperty("skillLv")&&!h.isInteger(e.skillLv)?"skillLv: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerSkill.UpSkillResMsg)return e;var t=new y.playerSkill.UpSkillResMsg();return null!=e.skillId&&(t.skillId=0|e.skillId),null!=e.skillLv&&(t.skillLv=0|e.skillLv),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.skillId=0,r.skillLv=0),null!=e.skillId&&e.hasOwnProperty("skillId")&&(r.skillId=e.skillId),null!=e.skillLv&&e.hasOwnProperty("skillLv")&&(r.skillLv=e.skillLv),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.UpSkillResMsg";},e;}(),u.SetDefaultReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.SetDefaultReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id)?"id: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerSkill.SetDefaultReqMsg)return e;var t=new y.playerSkill.SetDefaultReqMsg();return null!=e.id&&(t.id=0|e.id),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.id=0),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.SetDefaultReqMsg";},e;}(),u.SetDefaultResMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.SetDefaultResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id)?"id: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerSkill.SetDefaultResMsg)return e;var t=new y.playerSkill.SetDefaultResMsg();return null!=e.id&&(t.id=0|e.id),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.id=0),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.SetDefaultResMsg";},e;}(),u.CleanSkillReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.id=0,e.prototype.type=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.id&&Object.hasOwnProperty.call(e,"id")&&t.uint32(8).int32(e.id),null!=e.type&&Object.hasOwnProperty.call(e,"type")&&t.uint32(16).int32(e.type),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.CleanSkillReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.id=e.int32();break;case 2:n.type=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.id&&e.hasOwnProperty("id")&&!h.isInteger(e.id)?"id: integer expected":null!=e.type&&e.hasOwnProperty("type")&&!h.isInteger(e.type)?"type: integer expected":null;},e.fromObject=function(e){if(e instanceof y.playerSkill.CleanSkillReqMsg)return e;var t=new y.playerSkill.CleanSkillReqMsg();return null!=e.id&&(t.id=0|e.id),null!=e.type&&(t.type=0|e.type),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.id=0,r.type=0),null!=e.id&&e.hasOwnProperty("id")&&(r.id=e.id),null!=e.type&&e.hasOwnProperty("type")&&(r.type=e.type),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.CleanSkillReqMsg";},e;}(),u.CleanSkillResMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.skills=null,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.skills&&Object.hasOwnProperty.call(e,"skills")&&y.playerSkill.SkillMsg.encode(e.skills,t.uint32(10).fork()).ldelim(),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.playerSkill.CleanSkillResMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.skills=y.playerSkill.SkillMsg.decode(e,e.uint32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.skills&&e.hasOwnProperty("skills")){var t=y.playerSkill.SkillMsg.verify(e.skills);if(t)return"skills."+t;}return null;},e.fromObject=function(e){if(e instanceof y.playerSkill.CleanSkillResMsg)return e;var t=new y.playerSkill.CleanSkillResMsg();if(null!=e.skills){if("object"!=_typeof2(e.skills))throw TypeError(".playerSkill.CleanSkillResMsg.skills: object expected");t.skills=y.playerSkill.SkillMsg.fromObject(e.skills);}return t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.skills=null),null!=e.skills&&e.hasOwnProperty("skills")&&(r.skills=y.playerSkill.SkillMsg.toObject(e.skills,t)),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/playerSkill.CleanSkillResMsg";},e;}(),u),y.RoleLoginMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.nickname="",e.prototype.clientModel="",e.prototype.systemName="",e.prototype.systemVersion="",e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.nickname&&Object.hasOwnProperty.call(e,"nickname")&&t.uint32(10).string(e.nickname),null!=e.clientModel&&Object.hasOwnProperty.call(e,"clientModel")&&t.uint32(18).string(e.clientModel),null!=e.systemName&&Object.hasOwnProperty.call(e,"systemName")&&t.uint32(26).string(e.systemName),null!=e.systemVersion&&Object.hasOwnProperty.call(e,"systemVersion")&&t.uint32(34).string(e.systemVersion),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.RoleLoginMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.nickname=e.string();break;case 2:n.clientModel=e.string();break;case 3:n.systemName=e.string();break;case 4:n.systemVersion=e.string();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.nickname&&e.hasOwnProperty("nickname")&&!h.isString(e.nickname)?"nickname: string expected":null!=e.clientModel&&e.hasOwnProperty("clientModel")&&!h.isString(e.clientModel)?"clientModel: string expected":null!=e.systemName&&e.hasOwnProperty("systemName")&&!h.isString(e.systemName)?"systemName: string expected":null!=e.systemVersion&&e.hasOwnProperty("systemVersion")&&!h.isString(e.systemVersion)?"systemVersion: string expected":null;},e.fromObject=function(e){if(e instanceof y.RoleLoginMsg)return e;var t=new y.RoleLoginMsg();return null!=e.nickname&&(t.nickname=String(e.nickname)),null!=e.clientModel&&(t.clientModel=String(e.clientModel)),null!=e.systemName&&(t.systemName=String(e.systemName)),null!=e.systemVersion&&(t.systemVersion=String(e.systemVersion)),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.nickname="",r.clientModel="",r.systemName="",r.systemVersion=""),null!=e.nickname&&e.hasOwnProperty("nickname")&&(r.nickname=e.nickname),null!=e.clientModel&&e.hasOwnProperty("clientModel")&&(r.clientModel=e.clientModel),null!=e.systemName&&e.hasOwnProperty("systemName")&&(r.systemName=e.systemName),null!=e.systemVersion&&e.hasOwnProperty("systemVersion")&&(r.systemVersion=e.systemVersion),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/RoleLoginMsg";},e;}(),y.MemberInfoMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.playerId=0,e.prototype.agree=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.playerId&&Object.hasOwnProperty.call(e,"playerId")&&t.uint32(8).int32(e.playerId),null!=e.agree&&Object.hasOwnProperty.call(e,"agree")&&t.uint32(16).int32(e.agree),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.MemberInfoMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.playerId=e.int32();break;case 2:n.agree=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.playerId&&e.hasOwnProperty("playerId")&&!h.isInteger(e.playerId)?"playerId: integer expected":null!=e.agree&&e.hasOwnProperty("agree")&&!h.isInteger(e.agree)?"agree: integer expected":null;},e.fromObject=function(e){if(e instanceof y.MemberInfoMsg)return e;var t=new y.MemberInfoMsg();return null!=e.playerId&&(t.playerId=0|e.playerId),null!=e.agree&&(t.agree=0|e.agree),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.playerId=0,r.agree=0),null!=e.playerId&&e.hasOwnProperty("playerId")&&(r.playerId=e.playerId),null!=e.agree&&e.hasOwnProperty("agree")&&(r.agree=e.agree),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/MemberInfoMsg";},e;}(),y.CardMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.index=0,e.prototype.cardId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.index&&Object.hasOwnProperty.call(e,"index")&&t.uint32(8).int32(e.index),null!=e.cardId&&Object.hasOwnProperty.call(e,"cardId")&&t.uint32(16).int32(e.cardId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.CardMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.index=e.int32();break;case 2:n.cardId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.index&&e.hasOwnProperty("index")&&!h.isInteger(e.index)?"index: integer expected":null!=e.cardId&&e.hasOwnProperty("cardId")&&!h.isInteger(e.cardId)?"cardId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.CardMsg)return e;var t=new y.CardMsg();return null!=e.index&&(t.index=0|e.index),null!=e.cardId&&(t.cardId=0|e.cardId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.index=0,r.cardId=0),null!=e.index&&e.hasOwnProperty("index")&&(r.index=e.index),null!=e.cardId&&e.hasOwnProperty("cardId")&&(r.cardId=e.cardId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/CardMsg";},e;}(),y.ChangeMemberStatusMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.status=0,e.prototype.playerId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.status&&Object.hasOwnProperty.call(e,"status")&&t.uint32(8).int32(e.status),null!=e.playerId&&Object.hasOwnProperty.call(e,"playerId")&&t.uint32(16).int32(e.playerId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.ChangeMemberStatusMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.status=e.int32();break;case 2:n.playerId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.status&&e.hasOwnProperty("status")&&!h.isInteger(e.status)?"status: integer expected":null!=e.playerId&&e.hasOwnProperty("playerId")&&!h.isInteger(e.playerId)?"playerId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.ChangeMemberStatusMsg)return e;var t=new y.ChangeMemberStatusMsg();return null!=e.status&&(t.status=0|e.status),null!=e.playerId&&(t.playerId=0|e.playerId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.status=0,r.playerId=0),null!=e.status&&e.hasOwnProperty("status")&&(r.status=e.status),null!=e.playerId&&e.hasOwnProperty("playerId")&&(r.playerId=e.playerId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/ChangeMemberStatusMsg";},e;}(),y.ChangeOnlineMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.isOnline=!1,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.isOnline&&Object.hasOwnProperty.call(e,"isOnline")&&t.uint32(8).bool(e.isOnline),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.ChangeOnlineMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.isOnline=e.bool();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.isOnline&&e.hasOwnProperty("isOnline")&&"boolean"!=typeof e.isOnline?"isOnline: boolean expected":null;},e.fromObject=function(e){if(e instanceof y.ChangeOnlineMsg)return e;var t=new y.ChangeOnlineMsg();return null!=e.isOnline&&(t.isOnline=Boolean(e.isOnline)),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.isOnline=!1),null!=e.isOnline&&e.hasOwnProperty("isOnline")&&(r.isOnline=e.isOnline),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/ChangeOnlineMsg";},e;}(),y.CleanTeamMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.CleanTeamMsg();e.pos<r;){var o=e.uint32();e.skipType(7&o);}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null;},e.fromObject=function(e){return e instanceof y.CleanTeamMsg?e:new y.CleanTeamMsg();},e.toObject=function(){return{};},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/CleanTeamMsg";},e;}(),y.CreateTeamReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.typeId=0,e.prototype.ruleId=0,e.prototype.numberOfPeople=0,e.prototype.roundNum=0,e.prototype.payment=0,e.prototype.mode=0,e.prototype.fan=0,e.prototype.tuiZhu=!1,e.prototype.allowEnter=!1,e.prototype.fanLimit=0,e.prototype.special1=!1,e.prototype.special2=!1,e.prototype.special3=!1,e.prototype.fanMax=0,e.prototype.roundTop=0,e.prototype.fanTop=0,e.prototype.proxyPlayerId=0,e.prototype.multiHu=!1,e.prototype.qing=!1,e.prototype.piao=!1,e.prototype.la=!1,e.prototype.endBright=!1,e.prototype.andTen=!1,e.prototype.andWan=!1,e.prototype.noWinDouble=!1,e.prototype.ti=0,e.prototype.antiCheat=!1,e.prototype.teamName="",e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.typeId&&Object.hasOwnProperty.call(e,"typeId")&&t.uint32(8).int32(e.typeId),null!=e.ruleId&&Object.hasOwnProperty.call(e,"ruleId")&&t.uint32(16).int32(e.ruleId),null!=e.numberOfPeople&&Object.hasOwnProperty.call(e,"numberOfPeople")&&t.uint32(24).int32(e.numberOfPeople),null!=e.roundNum&&Object.hasOwnProperty.call(e,"roundNum")&&t.uint32(32).int32(e.roundNum),null!=e.payment&&Object.hasOwnProperty.call(e,"payment")&&t.uint32(40).int32(e.payment),null!=e.mode&&Object.hasOwnProperty.call(e,"mode")&&t.uint32(48).int32(e.mode),null!=e.fan&&Object.hasOwnProperty.call(e,"fan")&&t.uint32(56).int32(e.fan),null!=e.tuiZhu&&Object.hasOwnProperty.call(e,"tuiZhu")&&t.uint32(64).bool(e.tuiZhu),null!=e.allowEnter&&Object.hasOwnProperty.call(e,"allowEnter")&&t.uint32(72).bool(e.allowEnter),null!=e.fanLimit&&Object.hasOwnProperty.call(e,"fanLimit")&&t.uint32(80).int32(e.fanLimit),null!=e.special1&&Object.hasOwnProperty.call(e,"special1")&&t.uint32(88).bool(e.special1),null!=e.special2&&Object.hasOwnProperty.call(e,"special2")&&t.uint32(96).bool(e.special2),null!=e.special3&&Object.hasOwnProperty.call(e,"special3")&&t.uint32(104).bool(e.special3),null!=e.fanMax&&Object.hasOwnProperty.call(e,"fanMax")&&t.uint32(112).int32(e.fanMax),null!=e.roundTop&&Object.hasOwnProperty.call(e,"roundTop")&&t.uint32(120).int32(e.roundTop),null!=e.fanTop&&Object.hasOwnProperty.call(e,"fanTop")&&t.uint32(128).int32(e.fanTop),null!=e.proxyPlayerId&&Object.hasOwnProperty.call(e,"proxyPlayerId")&&t.uint32(136).int32(e.proxyPlayerId),null!=e.multiHu&&Object.hasOwnProperty.call(e,"multiHu")&&t.uint32(144).bool(e.multiHu),null!=e.qing&&Object.hasOwnProperty.call(e,"qing")&&t.uint32(152).bool(e.qing),null!=e.piao&&Object.hasOwnProperty.call(e,"piao")&&t.uint32(160).bool(e.piao),null!=e.la&&Object.hasOwnProperty.call(e,"la")&&t.uint32(168).bool(e.la),null!=e.endBright&&Object.hasOwnProperty.call(e,"endBright")&&t.uint32(176).bool(e.endBright),null!=e.andTen&&Object.hasOwnProperty.call(e,"andTen")&&t.uint32(184).bool(e.andTen),null!=e.andWan&&Object.hasOwnProperty.call(e,"andWan")&&t.uint32(192).bool(e.andWan),null!=e.noWinDouble&&Object.hasOwnProperty.call(e,"noWinDouble")&&t.uint32(200).bool(e.noWinDouble),null!=e.ti&&Object.hasOwnProperty.call(e,"ti")&&t.uint32(208).int32(e.ti),null!=e.antiCheat&&Object.hasOwnProperty.call(e,"antiCheat")&&t.uint32(216).bool(e.antiCheat),null!=e.teamName&&Object.hasOwnProperty.call(e,"teamName")&&t.uint32(226).string(e.teamName),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.CreateTeamReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.typeId=e.int32();break;case 2:n.ruleId=e.int32();break;case 3:n.numberOfPeople=e.int32();break;case 4:n.roundNum=e.int32();break;case 5:n.payment=e.int32();break;case 6:n.mode=e.int32();break;case 7:n.fan=e.int32();break;case 8:n.tuiZhu=e.bool();break;case 9:n.allowEnter=e.bool();break;case 10:n.fanLimit=e.int32();break;case 11:n.special1=e.bool();break;case 12:n.special2=e.bool();break;case 13:n.special3=e.bool();break;case 14:n.fanMax=e.int32();break;case 15:n.roundTop=e.int32();break;case 16:n.fanTop=e.int32();break;case 17:n.proxyPlayerId=e.int32();break;case 18:n.multiHu=e.bool();break;case 19:n.qing=e.bool();break;case 20:n.piao=e.bool();break;case 21:n.la=e.bool();break;case 22:n.endBright=e.bool();break;case 23:n.andTen=e.bool();break;case 24:n.andWan=e.bool();break;case 25:n.noWinDouble=e.bool();break;case 26:n.ti=e.int32();break;case 27:n.antiCheat=e.bool();break;case 28:n.teamName=e.string();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.typeId&&e.hasOwnProperty("typeId")&&!h.isInteger(e.typeId)?"typeId: integer expected":null!=e.ruleId&&e.hasOwnProperty("ruleId")&&!h.isInteger(e.ruleId)?"ruleId: integer expected":null!=e.numberOfPeople&&e.hasOwnProperty("numberOfPeople")&&!h.isInteger(e.numberOfPeople)?"numberOfPeople: integer expected":null!=e.roundNum&&e.hasOwnProperty("roundNum")&&!h.isInteger(e.roundNum)?"roundNum: integer expected":null!=e.payment&&e.hasOwnProperty("payment")&&!h.isInteger(e.payment)?"payment: integer expected":null!=e.mode&&e.hasOwnProperty("mode")&&!h.isInteger(e.mode)?"mode: integer expected":null!=e.fan&&e.hasOwnProperty("fan")&&!h.isInteger(e.fan)?"fan: integer expected":null!=e.tuiZhu&&e.hasOwnProperty("tuiZhu")&&"boolean"!=typeof e.tuiZhu?"tuiZhu: boolean expected":null!=e.allowEnter&&e.hasOwnProperty("allowEnter")&&"boolean"!=typeof e.allowEnter?"allowEnter: boolean expected":null!=e.fanLimit&&e.hasOwnProperty("fanLimit")&&!h.isInteger(e.fanLimit)?"fanLimit: integer expected":null!=e.special1&&e.hasOwnProperty("special1")&&"boolean"!=typeof e.special1?"special1: boolean expected":null!=e.special2&&e.hasOwnProperty("special2")&&"boolean"!=typeof e.special2?"special2: boolean expected":null!=e.special3&&e.hasOwnProperty("special3")&&"boolean"!=typeof e.special3?"special3: boolean expected":null!=e.fanMax&&e.hasOwnProperty("fanMax")&&!h.isInteger(e.fanMax)?"fanMax: integer expected":null!=e.roundTop&&e.hasOwnProperty("roundTop")&&!h.isInteger(e.roundTop)?"roundTop: integer expected":null!=e.fanTop&&e.hasOwnProperty("fanTop")&&!h.isInteger(e.fanTop)?"fanTop: integer expected":null!=e.proxyPlayerId&&e.hasOwnProperty("proxyPlayerId")&&!h.isInteger(e.proxyPlayerId)?"proxyPlayerId: integer expected":null!=e.multiHu&&e.hasOwnProperty("multiHu")&&"boolean"!=typeof e.multiHu?"multiHu: boolean expected":null!=e.qing&&e.hasOwnProperty("qing")&&"boolean"!=typeof e.qing?"qing: boolean expected":null!=e.piao&&e.hasOwnProperty("piao")&&"boolean"!=typeof e.piao?"piao: boolean expected":null!=e.la&&e.hasOwnProperty("la")&&"boolean"!=typeof e.la?"la: boolean expected":null!=e.endBright&&e.hasOwnProperty("endBright")&&"boolean"!=typeof e.endBright?"endBright: boolean expected":null!=e.andTen&&e.hasOwnProperty("andTen")&&"boolean"!=typeof e.andTen?"andTen: boolean expected":null!=e.andWan&&e.hasOwnProperty("andWan")&&"boolean"!=typeof e.andWan?"andWan: boolean expected":null!=e.noWinDouble&&e.hasOwnProperty("noWinDouble")&&"boolean"!=typeof e.noWinDouble?"noWinDouble: boolean expected":null!=e.ti&&e.hasOwnProperty("ti")&&!h.isInteger(e.ti)?"ti: integer expected":null!=e.antiCheat&&e.hasOwnProperty("antiCheat")&&"boolean"!=typeof e.antiCheat?"antiCheat: boolean expected":null!=e.teamName&&e.hasOwnProperty("teamName")&&!h.isString(e.teamName)?"teamName: string expected":null;},e.fromObject=function(e){if(e instanceof y.CreateTeamReqMsg)return e;var t=new y.CreateTeamReqMsg();return null!=e.typeId&&(t.typeId=0|e.typeId),null!=e.ruleId&&(t.ruleId=0|e.ruleId),null!=e.numberOfPeople&&(t.numberOfPeople=0|e.numberOfPeople),null!=e.roundNum&&(t.roundNum=0|e.roundNum),null!=e.payment&&(t.payment=0|e.payment),null!=e.mode&&(t.mode=0|e.mode),null!=e.fan&&(t.fan=0|e.fan),null!=e.tuiZhu&&(t.tuiZhu=Boolean(e.tuiZhu)),null!=e.allowEnter&&(t.allowEnter=Boolean(e.allowEnter)),null!=e.fanLimit&&(t.fanLimit=0|e.fanLimit),null!=e.special1&&(t.special1=Boolean(e.special1)),null!=e.special2&&(t.special2=Boolean(e.special2)),null!=e.special3&&(t.special3=Boolean(e.special3)),null!=e.fanMax&&(t.fanMax=0|e.fanMax),null!=e.roundTop&&(t.roundTop=0|e.roundTop),null!=e.fanTop&&(t.fanTop=0|e.fanTop),null!=e.proxyPlayerId&&(t.proxyPlayerId=0|e.proxyPlayerId),null!=e.multiHu&&(t.multiHu=Boolean(e.multiHu)),null!=e.qing&&(t.qing=Boolean(e.qing)),null!=e.piao&&(t.piao=Boolean(e.piao)),null!=e.la&&(t.la=Boolean(e.la)),null!=e.endBright&&(t.endBright=Boolean(e.endBright)),null!=e.andTen&&(t.andTen=Boolean(e.andTen)),null!=e.andWan&&(t.andWan=Boolean(e.andWan)),null!=e.noWinDouble&&(t.noWinDouble=Boolean(e.noWinDouble)),null!=e.ti&&(t.ti=0|e.ti),null!=e.antiCheat&&(t.antiCheat=Boolean(e.antiCheat)),null!=e.teamName&&(t.teamName=String(e.teamName)),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.typeId=0,r.ruleId=0,r.numberOfPeople=0,r.roundNum=0,r.payment=0,r.mode=0,r.fan=0,r.tuiZhu=!1,r.allowEnter=!1,r.fanLimit=0,r.special1=!1,r.special2=!1,r.special3=!1,r.fanMax=0,r.roundTop=0,r.fanTop=0,r.proxyPlayerId=0,r.multiHu=!1,r.qing=!1,r.piao=!1,r.la=!1,r.endBright=!1,r.andTen=!1,r.andWan=!1,r.noWinDouble=!1,r.ti=0,r.antiCheat=!1,r.teamName=""),null!=e.typeId&&e.hasOwnProperty("typeId")&&(r.typeId=e.typeId),null!=e.ruleId&&e.hasOwnProperty("ruleId")&&(r.ruleId=e.ruleId),null!=e.numberOfPeople&&e.hasOwnProperty("numberOfPeople")&&(r.numberOfPeople=e.numberOfPeople),null!=e.roundNum&&e.hasOwnProperty("roundNum")&&(r.roundNum=e.roundNum),null!=e.payment&&e.hasOwnProperty("payment")&&(r.payment=e.payment),null!=e.mode&&e.hasOwnProperty("mode")&&(r.mode=e.mode),null!=e.fan&&e.hasOwnProperty("fan")&&(r.fan=e.fan),null!=e.tuiZhu&&e.hasOwnProperty("tuiZhu")&&(r.tuiZhu=e.tuiZhu),null!=e.allowEnter&&e.hasOwnProperty("allowEnter")&&(r.allowEnter=e.allowEnter),null!=e.fanLimit&&e.hasOwnProperty("fanLimit")&&(r.fanLimit=e.fanLimit),null!=e.special1&&e.hasOwnProperty("special1")&&(r.special1=e.special1),null!=e.special2&&e.hasOwnProperty("special2")&&(r.special2=e.special2),null!=e.special3&&e.hasOwnProperty("special3")&&(r.special3=e.special3),null!=e.fanMax&&e.hasOwnProperty("fanMax")&&(r.fanMax=e.fanMax),null!=e.roundTop&&e.hasOwnProperty("roundTop")&&(r.roundTop=e.roundTop),null!=e.fanTop&&e.hasOwnProperty("fanTop")&&(r.fanTop=e.fanTop),null!=e.proxyPlayerId&&e.hasOwnProperty("proxyPlayerId")&&(r.proxyPlayerId=e.proxyPlayerId),null!=e.multiHu&&e.hasOwnProperty("multiHu")&&(r.multiHu=e.multiHu),null!=e.qing&&e.hasOwnProperty("qing")&&(r.qing=e.qing),null!=e.piao&&e.hasOwnProperty("piao")&&(r.piao=e.piao),null!=e.la&&e.hasOwnProperty("la")&&(r.la=e.la),null!=e.endBright&&e.hasOwnProperty("endBright")&&(r.endBright=e.endBright),null!=e.andTen&&e.hasOwnProperty("andTen")&&(r.andTen=e.andTen),null!=e.andWan&&e.hasOwnProperty("andWan")&&(r.andWan=e.andWan),null!=e.noWinDouble&&e.hasOwnProperty("noWinDouble")&&(r.noWinDouble=e.noWinDouble),null!=e.ti&&e.hasOwnProperty("ti")&&(r.ti=e.ti),null!=e.antiCheat&&e.hasOwnProperty("antiCheat")&&(r.antiCheat=e.antiCheat),null!=e.teamName&&e.hasOwnProperty("teamName")&&(r.teamName=e.teamName),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/CreateTeamReqMsg";},e;}(),y.EnterGoldPlaceReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.ruleId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.ruleId&&Object.hasOwnProperty.call(e,"ruleId")&&t.uint32(8).int32(e.ruleId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.EnterGoldPlaceReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.ruleId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.ruleId&&e.hasOwnProperty("ruleId")&&!h.isInteger(e.ruleId)?"ruleId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.EnterGoldPlaceReqMsg)return e;var t=new y.EnterGoldPlaceReqMsg();return null!=e.ruleId&&(t.ruleId=0|e.ruleId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.ruleId=0),null!=e.ruleId&&e.hasOwnProperty("ruleId")&&(r.ruleId=e.ruleId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/EnterGoldPlaceReqMsg";},e;}(),y.EnterTeamReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.teamId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.teamId&&Object.hasOwnProperty.call(e,"teamId")&&t.uint32(8).int32(e.teamId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.EnterTeamReqMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.teamId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.teamId&&e.hasOwnProperty("teamId")&&!h.isInteger(e.teamId)?"teamId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.EnterTeamReqMsg)return e;var t=new y.EnterTeamReqMsg();return null!=e.teamId&&(t.teamId=0|e.teamId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.teamId=0),null!=e.teamId&&e.hasOwnProperty("teamId")&&(r.teamId=e.teamId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/EnterTeamReqMsg";},e;}(),y.GaveupCardMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.playerId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.playerId&&Object.hasOwnProperty.call(e,"playerId")&&t.uint32(32).int32(e.playerId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.GaveupCardMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 4:n.playerId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.playerId&&e.hasOwnProperty("playerId")&&!h.isInteger(e.playerId)?"playerId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.GaveupCardMsg)return e;var t=new y.GaveupCardMsg();return null!=e.playerId&&(t.playerId=0|e.playerId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.playerId=0),null!=e.playerId&&e.hasOwnProperty("playerId")&&(r.playerId=e.playerId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/GaveupCardMsg";},e;}(),y.LeaveTeamReqMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.LeaveTeamReqMsg();e.pos<r;){var o=e.uint32();e.skipType(7&o);}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null;},e.fromObject=function(e){return e instanceof y.LeaveTeamReqMsg?e:new y.LeaveTeamReqMsg();},e.toObject=function(){return{};},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/LeaveTeamReqMsg";},e;}(),y.SendCardMsg=function(){function e(e){if(this.cardId=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.playerId=0,e.prototype.cardId=h.emptyArray,e.prototype.remaining=0,e.prototype.cardType=0,e.prototype.isShow=!1,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.playerId&&Object.hasOwnProperty.call(e,"playerId")&&t.uint32(8).int32(e.playerId),null!=e.cardId&&e.cardId.length){t.uint32(18).fork();for(var r=0;r<e.cardId.length;++r)t.int32(e.cardId[r]);t.ldelim();}return null!=e.remaining&&Object.hasOwnProperty.call(e,"remaining")&&t.uint32(24).int32(e.remaining),null!=e.cardType&&Object.hasOwnProperty.call(e,"cardType")&&t.uint32(32).int32(e.cardType),null!=e.isShow&&Object.hasOwnProperty.call(e,"isShow")&&t.uint32(40).bool(e.isShow),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.SendCardMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.playerId=e.int32();break;case 2:if(n.cardId&&n.cardId.length||(n.cardId=[]),2==(7&o))for(var i=e.uint32()+e.pos;e.pos<i;)n.cardId.push(e.int32());else n.cardId.push(e.int32());break;case 3:n.remaining=e.int32();break;case 4:n.cardType=e.int32();break;case 5:n.isShow=e.bool();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.playerId&&e.hasOwnProperty("playerId")&&!h.isInteger(e.playerId))return"playerId: integer expected";if(null!=e.cardId&&e.hasOwnProperty("cardId")){if(!Array.isArray(e.cardId))return"cardId: array expected";for(var t=0;t<e.cardId.length;++t)if(!h.isInteger(e.cardId[t]))return"cardId: integer[] expected";}return null!=e.remaining&&e.hasOwnProperty("remaining")&&!h.isInteger(e.remaining)?"remaining: integer expected":null!=e.cardType&&e.hasOwnProperty("cardType")&&!h.isInteger(e.cardType)?"cardType: integer expected":null!=e.isShow&&e.hasOwnProperty("isShow")&&"boolean"!=typeof e.isShow?"isShow: boolean expected":null;},e.fromObject=function(e){if(e instanceof y.SendCardMsg)return e;var t=new y.SendCardMsg();if(null!=e.playerId&&(t.playerId=0|e.playerId),e.cardId){if(!Array.isArray(e.cardId))throw TypeError(".SendCardMsg.cardId: array expected");t.cardId=[];for(var r=0;r<e.cardId.length;++r)t.cardId[r]=0|e.cardId[r];}return null!=e.remaining&&(t.remaining=0|e.remaining),null!=e.cardType&&(t.cardType=0|e.cardType),null!=e.isShow&&(t.isShow=Boolean(e.isShow)),t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.cardId=[]),t.defaults&&(r.playerId=0,r.remaining=0,r.cardType=0,r.isShow=!1),null!=e.playerId&&e.hasOwnProperty("playerId")&&(r.playerId=e.playerId),e.cardId&&e.cardId.length){r.cardId=[];for(var n=0;n<e.cardId.length;++n)r.cardId[n]=e.cardId[n];}return null!=e.remaining&&e.hasOwnProperty("remaining")&&(r.remaining=e.remaining),null!=e.cardType&&e.hasOwnProperty("cardType")&&(r.cardType=e.cardType),null!=e.isShow&&e.hasOwnProperty("isShow")&&(r.isShow=e.isShow),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/SendCardMsg";},e;}(),y.MemberCardMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.playerId=0,e.prototype.cards=null,e.prototype.pengCards=null,e.prototype.gangCards=null,e.prototype.chiCards=null,e.prototype.delCards=null,e.prototype.dingCards=null,e.prototype.banker=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.playerId&&Object.hasOwnProperty.call(e,"playerId")&&t.uint32(8).int32(e.playerId),null!=e.cards&&Object.hasOwnProperty.call(e,"cards")&&y.SendCardMsg.encode(e.cards,t.uint32(18).fork()).ldelim(),null!=e.pengCards&&Object.hasOwnProperty.call(e,"pengCards")&&y.SendCardMsg.encode(e.pengCards,t.uint32(26).fork()).ldelim(),null!=e.gangCards&&Object.hasOwnProperty.call(e,"gangCards")&&y.SendCardMsg.encode(e.gangCards,t.uint32(34).fork()).ldelim(),null!=e.chiCards&&Object.hasOwnProperty.call(e,"chiCards")&&y.SendCardMsg.encode(e.chiCards,t.uint32(42).fork()).ldelim(),null!=e.delCards&&Object.hasOwnProperty.call(e,"delCards")&&y.SendCardMsg.encode(e.delCards,t.uint32(50).fork()).ldelim(),null!=e.dingCards&&Object.hasOwnProperty.call(e,"dingCards")&&y.SendCardMsg.encode(e.dingCards,t.uint32(58).fork()).ldelim(),null!=e.banker&&Object.hasOwnProperty.call(e,"banker")&&t.uint32(64).int32(e.banker),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.MemberCardMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.playerId=e.int32();break;case 2:n.cards=y.SendCardMsg.decode(e,e.uint32());break;case 3:n.pengCards=y.SendCardMsg.decode(e,e.uint32());break;case 4:n.gangCards=y.SendCardMsg.decode(e,e.uint32());break;case 5:n.chiCards=y.SendCardMsg.decode(e,e.uint32());break;case 6:n.delCards=y.SendCardMsg.decode(e,e.uint32());break;case 7:n.dingCards=y.SendCardMsg.decode(e,e.uint32());break;case 8:n.banker=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.playerId&&e.hasOwnProperty("playerId")&&!h.isInteger(e.playerId)?"playerId: integer expected":null!=e.cards&&e.hasOwnProperty("cards")&&(t=y.SendCardMsg.verify(e.cards))?"cards."+t:null!=e.pengCards&&e.hasOwnProperty("pengCards")&&(t=y.SendCardMsg.verify(e.pengCards))?"pengCards."+t:null!=e.gangCards&&e.hasOwnProperty("gangCards")&&(t=y.SendCardMsg.verify(e.gangCards))?"gangCards."+t:null!=e.chiCards&&e.hasOwnProperty("chiCards")&&(t=y.SendCardMsg.verify(e.chiCards))?"chiCards."+t:null!=e.delCards&&e.hasOwnProperty("delCards")&&(t=y.SendCardMsg.verify(e.delCards))?"delCards."+t:null!=e.dingCards&&e.hasOwnProperty("dingCards")&&(t=y.SendCardMsg.verify(e.dingCards))?"dingCards."+t:null!=e.banker&&e.hasOwnProperty("banker")&&!h.isInteger(e.banker)?"banker: integer expected":null;var t;},e.fromObject=function(e){if(e instanceof y.MemberCardMsg)return e;var t=new y.MemberCardMsg();if(null!=e.playerId&&(t.playerId=0|e.playerId),null!=e.cards){if("object"!=_typeof2(e.cards))throw TypeError(".MemberCardMsg.cards: object expected");t.cards=y.SendCardMsg.fromObject(e.cards);}if(null!=e.pengCards){if("object"!=_typeof2(e.pengCards))throw TypeError(".MemberCardMsg.pengCards: object expected");t.pengCards=y.SendCardMsg.fromObject(e.pengCards);}if(null!=e.gangCards){if("object"!=_typeof2(e.gangCards))throw TypeError(".MemberCardMsg.gangCards: object expected");t.gangCards=y.SendCardMsg.fromObject(e.gangCards);}if(null!=e.chiCards){if("object"!=_typeof2(e.chiCards))throw TypeError(".MemberCardMsg.chiCards: object expected");t.chiCards=y.SendCardMsg.fromObject(e.chiCards);}if(null!=e.delCards){if("object"!=_typeof2(e.delCards))throw TypeError(".MemberCardMsg.delCards: object expected");t.delCards=y.SendCardMsg.fromObject(e.delCards);}if(null!=e.dingCards){if("object"!=_typeof2(e.dingCards))throw TypeError(".MemberCardMsg.dingCards: object expected");t.dingCards=y.SendCardMsg.fromObject(e.dingCards);}return null!=e.banker&&(t.banker=0|e.banker),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.playerId=0,r.cards=null,r.pengCards=null,r.gangCards=null,r.chiCards=null,r.delCards=null,r.dingCards=null,r.banker=0),null!=e.playerId&&e.hasOwnProperty("playerId")&&(r.playerId=e.playerId),null!=e.cards&&e.hasOwnProperty("cards")&&(r.cards=y.SendCardMsg.toObject(e.cards,t)),null!=e.pengCards&&e.hasOwnProperty("pengCards")&&(r.pengCards=y.SendCardMsg.toObject(e.pengCards,t)),null!=e.gangCards&&e.hasOwnProperty("gangCards")&&(r.gangCards=y.SendCardMsg.toObject(e.gangCards,t)),null!=e.chiCards&&e.hasOwnProperty("chiCards")&&(r.chiCards=y.SendCardMsg.toObject(e.chiCards,t)),null!=e.delCards&&e.hasOwnProperty("delCards")&&(r.delCards=y.SendCardMsg.toObject(e.delCards,t)),null!=e.dingCards&&e.hasOwnProperty("dingCards")&&(r.dingCards=y.SendCardMsg.toObject(e.dingCards,t)),null!=e.banker&&e.hasOwnProperty("banker")&&(r.banker=e.banker),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/MemberCardMsg";},e;}(),y.MemberResultMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.playerId=0,e.prototype.nickname="",e.prototype.totalFan=0,e.prototype.ziMO=0,e.prototype.jiePao=0,e.prototype.dianPao=0,e.prototype.anGang=0,e.prototype.mingGang=0,e.prototype.tongHuaShun=0,e.prototype.zhaDan=0,e.prototype.wuHuaNiu=0,e.prototype.wuXiaoNiu=0,e.prototype.huLu=0,e.prototype.tongHua=0,e.prototype.sunZi=0,e.prototype.niuNiu=0,e.prototype.headimgurl="",e.prototype.winCount=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.playerId&&Object.hasOwnProperty.call(e,"playerId")&&t.uint32(8).int32(e.playerId),null!=e.nickname&&Object.hasOwnProperty.call(e,"nickname")&&t.uint32(18).string(e.nickname),null!=e.totalFan&&Object.hasOwnProperty.call(e,"totalFan")&&t.uint32(24).int32(e.totalFan),null!=e.ziMO&&Object.hasOwnProperty.call(e,"ziMO")&&t.uint32(32).int32(e.ziMO),null!=e.jiePao&&Object.hasOwnProperty.call(e,"jiePao")&&t.uint32(40).int32(e.jiePao),null!=e.dianPao&&Object.hasOwnProperty.call(e,"dianPao")&&t.uint32(48).int32(e.dianPao),null!=e.anGang&&Object.hasOwnProperty.call(e,"anGang")&&t.uint32(56).int32(e.anGang),null!=e.mingGang&&Object.hasOwnProperty.call(e,"mingGang")&&t.uint32(64).int32(e.mingGang),null!=e.tongHuaShun&&Object.hasOwnProperty.call(e,"tongHuaShun")&&t.uint32(72).int32(e.tongHuaShun),null!=e.zhaDan&&Object.hasOwnProperty.call(e,"zhaDan")&&t.uint32(80).int32(e.zhaDan),null!=e.wuHuaNiu&&Object.hasOwnProperty.call(e,"wuHuaNiu")&&t.uint32(88).int32(e.wuHuaNiu),null!=e.wuXiaoNiu&&Object.hasOwnProperty.call(e,"wuXiaoNiu")&&t.uint32(96).int32(e.wuXiaoNiu),null!=e.huLu&&Object.hasOwnProperty.call(e,"huLu")&&t.uint32(104).int32(e.huLu),null!=e.tongHua&&Object.hasOwnProperty.call(e,"tongHua")&&t.uint32(112).int32(e.tongHua),null!=e.sunZi&&Object.hasOwnProperty.call(e,"sunZi")&&t.uint32(120).int32(e.sunZi),null!=e.niuNiu&&Object.hasOwnProperty.call(e,"niuNiu")&&t.uint32(128).int32(e.niuNiu),null!=e.headimgurl&&Object.hasOwnProperty.call(e,"headimgurl")&&t.uint32(138).string(e.headimgurl),null!=e.winCount&&Object.hasOwnProperty.call(e,"winCount")&&t.uint32(144).int32(e.winCount),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.MemberResultMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.playerId=e.int32();break;case 2:n.nickname=e.string();break;case 3:n.totalFan=e.int32();break;case 4:n.ziMO=e.int32();break;case 5:n.jiePao=e.int32();break;case 6:n.dianPao=e.int32();break;case 7:n.anGang=e.int32();break;case 8:n.mingGang=e.int32();break;case 9:n.tongHuaShun=e.int32();break;case 10:n.zhaDan=e.int32();break;case 11:n.wuHuaNiu=e.int32();break;case 12:n.wuXiaoNiu=e.int32();break;case 13:n.huLu=e.int32();break;case 14:n.tongHua=e.int32();break;case 15:n.sunZi=e.int32();break;case 16:n.niuNiu=e.int32();break;case 17:n.headimgurl=e.string();break;case 18:n.winCount=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.playerId&&e.hasOwnProperty("playerId")&&!h.isInteger(e.playerId)?"playerId: integer expected":null!=e.nickname&&e.hasOwnProperty("nickname")&&!h.isString(e.nickname)?"nickname: string expected":null!=e.totalFan&&e.hasOwnProperty("totalFan")&&!h.isInteger(e.totalFan)?"totalFan: integer expected":null!=e.ziMO&&e.hasOwnProperty("ziMO")&&!h.isInteger(e.ziMO)?"ziMO: integer expected":null!=e.jiePao&&e.hasOwnProperty("jiePao")&&!h.isInteger(e.jiePao)?"jiePao: integer expected":null!=e.dianPao&&e.hasOwnProperty("dianPao")&&!h.isInteger(e.dianPao)?"dianPao: integer expected":null!=e.anGang&&e.hasOwnProperty("anGang")&&!h.isInteger(e.anGang)?"anGang: integer expected":null!=e.mingGang&&e.hasOwnProperty("mingGang")&&!h.isInteger(e.mingGang)?"mingGang: integer expected":null!=e.tongHuaShun&&e.hasOwnProperty("tongHuaShun")&&!h.isInteger(e.tongHuaShun)?"tongHuaShun: integer expected":null!=e.zhaDan&&e.hasOwnProperty("zhaDan")&&!h.isInteger(e.zhaDan)?"zhaDan: integer expected":null!=e.wuHuaNiu&&e.hasOwnProperty("wuHuaNiu")&&!h.isInteger(e.wuHuaNiu)?"wuHuaNiu: integer expected":null!=e.wuXiaoNiu&&e.hasOwnProperty("wuXiaoNiu")&&!h.isInteger(e.wuXiaoNiu)?"wuXiaoNiu: integer expected":null!=e.huLu&&e.hasOwnProperty("huLu")&&!h.isInteger(e.huLu)?"huLu: integer expected":null!=e.tongHua&&e.hasOwnProperty("tongHua")&&!h.isInteger(e.tongHua)?"tongHua: integer expected":null!=e.sunZi&&e.hasOwnProperty("sunZi")&&!h.isInteger(e.sunZi)?"sunZi: integer expected":null!=e.niuNiu&&e.hasOwnProperty("niuNiu")&&!h.isInteger(e.niuNiu)?"niuNiu: integer expected":null!=e.headimgurl&&e.hasOwnProperty("headimgurl")&&!h.isString(e.headimgurl)?"headimgurl: string expected":null!=e.winCount&&e.hasOwnProperty("winCount")&&!h.isInteger(e.winCount)?"winCount: integer expected":null;},e.fromObject=function(e){if(e instanceof y.MemberResultMsg)return e;var t=new y.MemberResultMsg();return null!=e.playerId&&(t.playerId=0|e.playerId),null!=e.nickname&&(t.nickname=String(e.nickname)),null!=e.totalFan&&(t.totalFan=0|e.totalFan),null!=e.ziMO&&(t.ziMO=0|e.ziMO),null!=e.jiePao&&(t.jiePao=0|e.jiePao),null!=e.dianPao&&(t.dianPao=0|e.dianPao),null!=e.anGang&&(t.anGang=0|e.anGang),null!=e.mingGang&&(t.mingGang=0|e.mingGang),null!=e.tongHuaShun&&(t.tongHuaShun=0|e.tongHuaShun),null!=e.zhaDan&&(t.zhaDan=0|e.zhaDan),null!=e.wuHuaNiu&&(t.wuHuaNiu=0|e.wuHuaNiu),null!=e.wuXiaoNiu&&(t.wuXiaoNiu=0|e.wuXiaoNiu),null!=e.huLu&&(t.huLu=0|e.huLu),null!=e.tongHua&&(t.tongHua=0|e.tongHua),null!=e.sunZi&&(t.sunZi=0|e.sunZi),null!=e.niuNiu&&(t.niuNiu=0|e.niuNiu),null!=e.headimgurl&&(t.headimgurl=String(e.headimgurl)),null!=e.winCount&&(t.winCount=0|e.winCount),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.playerId=0,r.nickname="",r.totalFan=0,r.ziMO=0,r.jiePao=0,r.dianPao=0,r.anGang=0,r.mingGang=0,r.tongHuaShun=0,r.zhaDan=0,r.wuHuaNiu=0,r.wuXiaoNiu=0,r.huLu=0,r.tongHua=0,r.sunZi=0,r.niuNiu=0,r.headimgurl="",r.winCount=0),null!=e.playerId&&e.hasOwnProperty("playerId")&&(r.playerId=e.playerId),null!=e.nickname&&e.hasOwnProperty("nickname")&&(r.nickname=e.nickname),null!=e.totalFan&&e.hasOwnProperty("totalFan")&&(r.totalFan=e.totalFan),null!=e.ziMO&&e.hasOwnProperty("ziMO")&&(r.ziMO=e.ziMO),null!=e.jiePao&&e.hasOwnProperty("jiePao")&&(r.jiePao=e.jiePao),null!=e.dianPao&&e.hasOwnProperty("dianPao")&&(r.dianPao=e.dianPao),null!=e.anGang&&e.hasOwnProperty("anGang")&&(r.anGang=e.anGang),null!=e.mingGang&&e.hasOwnProperty("mingGang")&&(r.mingGang=e.mingGang),null!=e.tongHuaShun&&e.hasOwnProperty("tongHuaShun")&&(r.tongHuaShun=e.tongHuaShun),null!=e.zhaDan&&e.hasOwnProperty("zhaDan")&&(r.zhaDan=e.zhaDan),null!=e.wuHuaNiu&&e.hasOwnProperty("wuHuaNiu")&&(r.wuHuaNiu=e.wuHuaNiu),null!=e.wuXiaoNiu&&e.hasOwnProperty("wuXiaoNiu")&&(r.wuXiaoNiu=e.wuXiaoNiu),null!=e.huLu&&e.hasOwnProperty("huLu")&&(r.huLu=e.huLu),null!=e.tongHua&&e.hasOwnProperty("tongHua")&&(r.tongHua=e.tongHua),null!=e.sunZi&&e.hasOwnProperty("sunZi")&&(r.sunZi=e.sunZi),null!=e.niuNiu&&e.hasOwnProperty("niuNiu")&&(r.niuNiu=e.niuNiu),null!=e.headimgurl&&e.hasOwnProperty("headimgurl")&&(r.headimgurl=e.headimgurl),null!=e.winCount&&e.hasOwnProperty("winCount")&&(r.winCount=e.winCount),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/MemberResultMsg";},e;}(),y.MembersCardMsg=function(){function e(e){if(this.memberCard=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.memberCard=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.memberCard&&e.memberCard.length)for(var r=0;r<e.memberCard.length;++r)y.MemberCardMsg.encode(e.memberCard[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.MembersCardMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.memberCard&&n.memberCard.length||(n.memberCard=[]),n.memberCard.push(y.MemberCardMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.memberCard&&e.hasOwnProperty("memberCard")){if(!Array.isArray(e.memberCard))return"memberCard: array expected";for(var t=0;t<e.memberCard.length;++t){var r=y.MemberCardMsg.verify(e.memberCard[t]);if(r)return"memberCard."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.MembersCardMsg)return e;var t=new y.MembersCardMsg();if(e.memberCard){if(!Array.isArray(e.memberCard))throw TypeError(".MembersCardMsg.memberCard: array expected");t.memberCard=[];for(var r=0;r<e.memberCard.length;++r){if("object"!=_typeof2(e.memberCard[r]))throw TypeError(".MembersCardMsg.memberCard: object expected");t.memberCard[r]=y.MemberCardMsg.fromObject(e.memberCard[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.memberCard=[]),e.memberCard&&e.memberCard.length){r.memberCard=[];for(var n=0;n<e.memberCard.length;++n)r.memberCard[n]=y.MemberCardMsg.toObject(e.memberCard[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/MembersCardMsg";},e;}(),y.MemberSettlementMsg=function(){function e(e){if(this.cords=[],this.huTypes=[],this.gangCords=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.playerId=0,e.prototype.hu=0,e.prototype.fan=0,e.prototype.ziMo=!1,e.prototype.ying=!1,e.prototype.dianPao=!1,e.prototype.cords=h.emptyArray,e.prototype.baseFan=0,e.prototype.huTypes=h.emptyArray,e.prototype.fanTotal=0,e.prototype.gangFan=0,e.prototype.gangCords=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.playerId&&Object.hasOwnProperty.call(e,"playerId")&&t.uint32(8).int32(e.playerId),null!=e.hu&&Object.hasOwnProperty.call(e,"hu")&&t.uint32(16).int32(e.hu),null!=e.fan&&Object.hasOwnProperty.call(e,"fan")&&t.uint32(24).int32(e.fan),null!=e.ziMo&&Object.hasOwnProperty.call(e,"ziMo")&&t.uint32(32).bool(e.ziMo),null!=e.ying&&Object.hasOwnProperty.call(e,"ying")&&t.uint32(40).bool(e.ying),null!=e.dianPao&&Object.hasOwnProperty.call(e,"dianPao")&&t.uint32(48).bool(e.dianPao),null!=e.cords&&e.cords.length){t.uint32(58).fork();for(var r=0;r<e.cords.length;++r)t.int32(e.cords[r]);t.ldelim();}if(null!=e.baseFan&&Object.hasOwnProperty.call(e,"baseFan")&&t.uint32(64).int32(e.baseFan),null!=e.huTypes&&e.huTypes.length){for(t.uint32(74).fork(),r=0;r<e.huTypes.length;++r)t.int32(e.huTypes[r]);t.ldelim();}if(null!=e.fanTotal&&Object.hasOwnProperty.call(e,"fanTotal")&&t.uint32(80).int32(e.fanTotal),null!=e.gangFan&&Object.hasOwnProperty.call(e,"gangFan")&&t.uint32(88).int32(e.gangFan),null!=e.gangCords&&e.gangCords.length){for(t.uint32(98).fork(),r=0;r<e.gangCords.length;++r)t.int32(e.gangCords[r]);t.ldelim();}return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.MemberSettlementMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.playerId=e.int32();break;case 2:n.hu=e.int32();break;case 3:n.fan=e.int32();break;case 4:n.ziMo=e.bool();break;case 5:n.ying=e.bool();break;case 6:n.dianPao=e.bool();break;case 7:if(n.cords&&n.cords.length||(n.cords=[]),2==(7&o))for(var i=e.uint32()+e.pos;e.pos<i;)n.cords.push(e.int32());else n.cords.push(e.int32());break;case 8:n.baseFan=e.int32();break;case 9:if(n.huTypes&&n.huTypes.length||(n.huTypes=[]),2==(7&o))for(i=e.uint32()+e.pos;e.pos<i;)n.huTypes.push(e.int32());else n.huTypes.push(e.int32());break;case 10:n.fanTotal=e.int32();break;case 11:n.gangFan=e.int32();break;case 12:if(n.gangCords&&n.gangCords.length||(n.gangCords=[]),2==(7&o))for(i=e.uint32()+e.pos;e.pos<i;)n.gangCords.push(e.int32());else n.gangCords.push(e.int32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.playerId&&e.hasOwnProperty("playerId")&&!h.isInteger(e.playerId))return"playerId: integer expected";if(null!=e.hu&&e.hasOwnProperty("hu")&&!h.isInteger(e.hu))return"hu: integer expected";if(null!=e.fan&&e.hasOwnProperty("fan")&&!h.isInteger(e.fan))return"fan: integer expected";if(null!=e.ziMo&&e.hasOwnProperty("ziMo")&&"boolean"!=typeof e.ziMo)return"ziMo: boolean expected";if(null!=e.ying&&e.hasOwnProperty("ying")&&"boolean"!=typeof e.ying)return"ying: boolean expected";if(null!=e.dianPao&&e.hasOwnProperty("dianPao")&&"boolean"!=typeof e.dianPao)return"dianPao: boolean expected";if(null!=e.cords&&e.hasOwnProperty("cords")){if(!Array.isArray(e.cords))return"cords: array expected";for(var t=0;t<e.cords.length;++t)if(!h.isInteger(e.cords[t]))return"cords: integer[] expected";}if(null!=e.baseFan&&e.hasOwnProperty("baseFan")&&!h.isInteger(e.baseFan))return"baseFan: integer expected";if(null!=e.huTypes&&e.hasOwnProperty("huTypes")){if(!Array.isArray(e.huTypes))return"huTypes: array expected";for(t=0;t<e.huTypes.length;++t)if(!h.isInteger(e.huTypes[t]))return"huTypes: integer[] expected";}if(null!=e.fanTotal&&e.hasOwnProperty("fanTotal")&&!h.isInteger(e.fanTotal))return"fanTotal: integer expected";if(null!=e.gangFan&&e.hasOwnProperty("gangFan")&&!h.isInteger(e.gangFan))return"gangFan: integer expected";if(null!=e.gangCords&&e.hasOwnProperty("gangCords")){if(!Array.isArray(e.gangCords))return"gangCords: array expected";for(t=0;t<e.gangCords.length;++t)if(!h.isInteger(e.gangCords[t]))return"gangCords: integer[] expected";}return null;},e.fromObject=function(e){if(e instanceof y.MemberSettlementMsg)return e;var t=new y.MemberSettlementMsg();if(null!=e.playerId&&(t.playerId=0|e.playerId),null!=e.hu&&(t.hu=0|e.hu),null!=e.fan&&(t.fan=0|e.fan),null!=e.ziMo&&(t.ziMo=Boolean(e.ziMo)),null!=e.ying&&(t.ying=Boolean(e.ying)),null!=e.dianPao&&(t.dianPao=Boolean(e.dianPao)),e.cords){if(!Array.isArray(e.cords))throw TypeError(".MemberSettlementMsg.cords: array expected");t.cords=[];for(var r=0;r<e.cords.length;++r)t.cords[r]=0|e.cords[r];}if(null!=e.baseFan&&(t.baseFan=0|e.baseFan),e.huTypes){if(!Array.isArray(e.huTypes))throw TypeError(".MemberSettlementMsg.huTypes: array expected");for(t.huTypes=[],r=0;r<e.huTypes.length;++r)t.huTypes[r]=0|e.huTypes[r];}if(null!=e.fanTotal&&(t.fanTotal=0|e.fanTotal),null!=e.gangFan&&(t.gangFan=0|e.gangFan),e.gangCords){if(!Array.isArray(e.gangCords))throw TypeError(".MemberSettlementMsg.gangCords: array expected");for(t.gangCords=[],r=0;r<e.gangCords.length;++r)t.gangCords[r]=0|e.gangCords[r];}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.cords=[],r.huTypes=[],r.gangCords=[]),t.defaults&&(r.playerId=0,r.hu=0,r.fan=0,r.ziMo=!1,r.ying=!1,r.dianPao=!1,r.baseFan=0,r.fanTotal=0,r.gangFan=0),null!=e.playerId&&e.hasOwnProperty("playerId")&&(r.playerId=e.playerId),null!=e.hu&&e.hasOwnProperty("hu")&&(r.hu=e.hu),null!=e.fan&&e.hasOwnProperty("fan")&&(r.fan=e.fan),null!=e.ziMo&&e.hasOwnProperty("ziMo")&&(r.ziMo=e.ziMo),null!=e.ying&&e.hasOwnProperty("ying")&&(r.ying=e.ying),null!=e.dianPao&&e.hasOwnProperty("dianPao")&&(r.dianPao=e.dianPao),e.cords&&e.cords.length){r.cords=[];for(var n=0;n<e.cords.length;++n)r.cords[n]=e.cords[n];}if(null!=e.baseFan&&e.hasOwnProperty("baseFan")&&(r.baseFan=e.baseFan),e.huTypes&&e.huTypes.length)for(r.huTypes=[],n=0;n<e.huTypes.length;++n)r.huTypes[n]=e.huTypes[n];if(null!=e.fanTotal&&e.hasOwnProperty("fanTotal")&&(r.fanTotal=e.fanTotal),null!=e.gangFan&&e.hasOwnProperty("gangFan")&&(r.gangFan=e.gangFan),e.gangCords&&e.gangCords.length)for(r.gangCords=[],n=0;n<e.gangCords.length;++n)r.gangCords[n]=e.gangCords[n];return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/MemberSettlementMsg";},e;}(),y.MoveToMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.v1=0,e.prototype.v2=0,e.prototype.v3=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.v1&&Object.hasOwnProperty.call(e,"v1")&&t.uint32(8).int32(e.v1),null!=e.v2&&Object.hasOwnProperty.call(e,"v2")&&t.uint32(16).int32(e.v2),null!=e.v3&&Object.hasOwnProperty.call(e,"v3")&&t.uint32(24).int32(e.v3),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.MoveToMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.v1=e.int32();break;case 2:n.v2=e.int32();break;case 3:n.v3=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.v1&&e.hasOwnProperty("v1")&&!h.isInteger(e.v1)?"v1: integer expected":null!=e.v2&&e.hasOwnProperty("v2")&&!h.isInteger(e.v2)?"v2: integer expected":null!=e.v3&&e.hasOwnProperty("v3")&&!h.isInteger(e.v3)?"v3: integer expected":null;},e.fromObject=function(e){if(e instanceof y.MoveToMsg)return e;var t=new y.MoveToMsg();return null!=e.v1&&(t.v1=0|e.v1),null!=e.v2&&(t.v2=0|e.v2),null!=e.v3&&(t.v3=0|e.v3),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.v1=0,r.v2=0,r.v3=0),null!=e.v1&&e.hasOwnProperty("v1")&&(r.v1=e.v1),null!=e.v2&&e.hasOwnProperty("v2")&&(r.v2=e.v2),null!=e.v3&&e.hasOwnProperty("v3")&&(r.v3=e.v3),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/MoveToMsg";},e;}(),y.NextTurnMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.nextTurn=0,e.prototype.round=0,e.prototype.new=!1,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.nextTurn&&Object.hasOwnProperty.call(e,"nextTurn")&&t.uint32(8).int32(e.nextTurn),null!=e.round&&Object.hasOwnProperty.call(e,"round")&&t.uint32(16).int32(e.round),null!=e.new&&Object.hasOwnProperty.call(e,"new")&&t.uint32(24).bool(e.new),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.NextTurnMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.nextTurn=e.int32();break;case 2:n.round=e.int32();break;case 3:n.new=e.bool();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.nextTurn&&e.hasOwnProperty("nextTurn")&&!h.isInteger(e.nextTurn)?"nextTurn: integer expected":null!=e.round&&e.hasOwnProperty("round")&&!h.isInteger(e.round)?"round: integer expected":null!=e.new&&e.hasOwnProperty("new")&&"boolean"!=typeof e.new?"new: boolean expected":null;},e.fromObject=function(e){if(e instanceof y.NextTurnMsg)return e;var t=new y.NextTurnMsg();return null!=e.nextTurn&&(t.nextTurn=0|e.nextTurn),null!=e.round&&(t.round=0|e.round),null!=e.new&&(t.new=Boolean(e.new)),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.nextTurn=0,r.round=0,r.new=!1),null!=e.nextTurn&&e.hasOwnProperty("nextTurn")&&(r.nextTurn=e.nextTurn),null!=e.round&&e.hasOwnProperty("round")&&(r.round=e.round),null!=e.new&&e.hasOwnProperty("new")&&(r.new=e.new),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/NextTurnMsg";},e;}(),y.OverMsg=function(){function e(e){if(this.memberResult=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.teamId=0,e.prototype.memberResult=h.emptyArray,e.prototype.leader=0,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.teamId&&Object.hasOwnProperty.call(e,"teamId")&&t.uint32(8).int32(e.teamId),null!=e.memberResult&&e.memberResult.length)for(var r=0;r<e.memberResult.length;++r)y.MemberResultMsg.encode(e.memberResult[r],t.uint32(18).fork()).ldelim();return null!=e.leader&&Object.hasOwnProperty.call(e,"leader")&&t.uint32(24).int32(e.leader),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.OverMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.teamId=e.int32();break;case 2:n.memberResult&&n.memberResult.length||(n.memberResult=[]),n.memberResult.push(y.MemberResultMsg.decode(e,e.uint32()));break;case 3:n.leader=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.teamId&&e.hasOwnProperty("teamId")&&!h.isInteger(e.teamId))return"teamId: integer expected";if(null!=e.memberResult&&e.hasOwnProperty("memberResult")){if(!Array.isArray(e.memberResult))return"memberResult: array expected";for(var t=0;t<e.memberResult.length;++t){var r=y.MemberResultMsg.verify(e.memberResult[t]);if(r)return"memberResult."+r;}}return null!=e.leader&&e.hasOwnProperty("leader")&&!h.isInteger(e.leader)?"leader: integer expected":null;},e.fromObject=function(e){if(e instanceof y.OverMsg)return e;var t=new y.OverMsg();if(null!=e.teamId&&(t.teamId=0|e.teamId),e.memberResult){if(!Array.isArray(e.memberResult))throw TypeError(".OverMsg.memberResult: array expected");t.memberResult=[];for(var r=0;r<e.memberResult.length;++r){if("object"!=_typeof2(e.memberResult[r]))throw TypeError(".OverMsg.memberResult: object expected");t.memberResult[r]=y.MemberResultMsg.fromObject(e.memberResult[r]);}}return null!=e.leader&&(t.leader=0|e.leader),t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.memberResult=[]),t.defaults&&(r.teamId=0,r.leader=0),null!=e.teamId&&e.hasOwnProperty("teamId")&&(r.teamId=e.teamId),e.memberResult&&e.memberResult.length){r.memberResult=[];for(var n=0;n<e.memberResult.length;++n)r.memberResult[n]=y.MemberResultMsg.toObject(e.memberResult[n],t);}return null!=e.leader&&e.hasOwnProperty("leader")&&(r.leader=e.leader),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/OverMsg";},e;}(),y.RoomListMsg=function(){function e(e){if(this.roomList=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.roomList=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.roomList&&e.roomList.length)for(var r=0;r<e.roomList.length;++r)y.RoomInfo.encode(e.roomList[r],t.uint32(10).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.RoomListMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.roomList&&n.roomList.length||(n.roomList=[]),n.roomList.push(y.RoomInfo.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.roomList&&e.hasOwnProperty("roomList")){if(!Array.isArray(e.roomList))return"roomList: array expected";for(var t=0;t<e.roomList.length;++t){var r=y.RoomInfo.verify(e.roomList[t]);if(r)return"roomList."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.RoomListMsg)return e;var t=new y.RoomListMsg();if(e.roomList){if(!Array.isArray(e.roomList))throw TypeError(".RoomListMsg.roomList: array expected");t.roomList=[];for(var r=0;r<e.roomList.length;++r){if("object"!=_typeof2(e.roomList[r]))throw TypeError(".RoomListMsg.roomList: object expected");t.roomList[r]=y.RoomInfo.fromObject(e.roomList[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.roomList=[]),e.roomList&&e.roomList.length){r.roomList=[];for(var n=0;n<e.roomList.length;++n)r.roomList[n]=y.RoomInfo.toObject(e.roomList[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/RoomListMsg";},e;}(),y.RoomInfo=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.teamId=0,e.prototype.teamName="",e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.teamId&&Object.hasOwnProperty.call(e,"teamId")&&t.uint32(8).int32(e.teamId),null!=e.teamName&&Object.hasOwnProperty.call(e,"teamName")&&t.uint32(18).string(e.teamName),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.RoomInfo();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.teamId=e.int32();break;case 2:n.teamName=e.string();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.teamId&&e.hasOwnProperty("teamId")&&!h.isInteger(e.teamId)?"teamId: integer expected":null!=e.teamName&&e.hasOwnProperty("teamName")&&!h.isString(e.teamName)?"teamName: string expected":null;},e.fromObject=function(e){if(e instanceof y.RoomInfo)return e;var t=new y.RoomInfo();return null!=e.teamId&&(t.teamId=0|e.teamId),null!=e.teamName&&(t.teamName=String(e.teamName)),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.teamId=0,r.teamName=""),null!=e.teamId&&e.hasOwnProperty("teamId")&&(r.teamId=e.teamId),null!=e.teamName&&e.hasOwnProperty("teamName")&&(r.teamName=e.teamName),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/RoomInfo";},e;}(),y.SetBankerMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.playerId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.playerId&&Object.hasOwnProperty.call(e,"playerId")&&t.uint32(8).int32(e.playerId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.SetBankerMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.playerId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.playerId&&e.hasOwnProperty("playerId")&&!h.isInteger(e.playerId)?"playerId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.SetBankerMsg)return e;var t=new y.SetBankerMsg();return null!=e.playerId&&(t.playerId=0|e.playerId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.playerId=0),null!=e.playerId&&e.hasOwnProperty("playerId")&&(r.playerId=e.playerId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/SetBankerMsg";},e;}(),y.SimpleSettlementMsg=function(){function e(e){if(this.memberSettlement=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.memberSettlement=h.emptyArray,e.prototype.huCord=0,e.prototype.isOver=!1,e.prototype.winPlayerId=0,e.prototype.bankerId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.memberSettlement&&e.memberSettlement.length)for(var r=0;r<e.memberSettlement.length;++r)y.MemberSettlementMsg.encode(e.memberSettlement[r],t.uint32(10).fork()).ldelim();return null!=e.huCord&&Object.hasOwnProperty.call(e,"huCord")&&t.uint32(16).int32(e.huCord),null!=e.isOver&&Object.hasOwnProperty.call(e,"isOver")&&t.uint32(24).bool(e.isOver),null!=e.winPlayerId&&Object.hasOwnProperty.call(e,"winPlayerId")&&t.uint32(32).int32(e.winPlayerId),null!=e.bankerId&&Object.hasOwnProperty.call(e,"bankerId")&&t.uint32(40).int32(e.bankerId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.SimpleSettlementMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.memberSettlement&&n.memberSettlement.length||(n.memberSettlement=[]),n.memberSettlement.push(y.MemberSettlementMsg.decode(e,e.uint32()));break;case 2:n.huCord=e.int32();break;case 3:n.isOver=e.bool();break;case 4:n.winPlayerId=e.int32();break;case 5:n.bankerId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.memberSettlement&&e.hasOwnProperty("memberSettlement")){if(!Array.isArray(e.memberSettlement))return"memberSettlement: array expected";for(var t=0;t<e.memberSettlement.length;++t){var r=y.MemberSettlementMsg.verify(e.memberSettlement[t]);if(r)return"memberSettlement."+r;}}return null!=e.huCord&&e.hasOwnProperty("huCord")&&!h.isInteger(e.huCord)?"huCord: integer expected":null!=e.isOver&&e.hasOwnProperty("isOver")&&"boolean"!=typeof e.isOver?"isOver: boolean expected":null!=e.winPlayerId&&e.hasOwnProperty("winPlayerId")&&!h.isInteger(e.winPlayerId)?"winPlayerId: integer expected":null!=e.bankerId&&e.hasOwnProperty("bankerId")&&!h.isInteger(e.bankerId)?"bankerId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.SimpleSettlementMsg)return e;var t=new y.SimpleSettlementMsg();if(e.memberSettlement){if(!Array.isArray(e.memberSettlement))throw TypeError(".SimpleSettlementMsg.memberSettlement: array expected");t.memberSettlement=[];for(var r=0;r<e.memberSettlement.length;++r){if("object"!=_typeof2(e.memberSettlement[r]))throw TypeError(".SimpleSettlementMsg.memberSettlement: object expected");t.memberSettlement[r]=y.MemberSettlementMsg.fromObject(e.memberSettlement[r]);}}return null!=e.huCord&&(t.huCord=0|e.huCord),null!=e.isOver&&(t.isOver=Boolean(e.isOver)),null!=e.winPlayerId&&(t.winPlayerId=0|e.winPlayerId),null!=e.bankerId&&(t.bankerId=0|e.bankerId),t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.memberSettlement=[]),t.defaults&&(r.huCord=0,r.isOver=!1,r.winPlayerId=0,r.bankerId=0),e.memberSettlement&&e.memberSettlement.length){r.memberSettlement=[];for(var n=0;n<e.memberSettlement.length;++n)r.memberSettlement[n]=y.MemberSettlementMsg.toObject(e.memberSettlement[n],t);}return null!=e.huCord&&e.hasOwnProperty("huCord")&&(r.huCord=e.huCord),null!=e.isOver&&e.hasOwnProperty("isOver")&&(r.isOver=e.isOver),null!=e.winPlayerId&&e.hasOwnProperty("winPlayerId")&&(r.winPlayerId=e.winPlayerId),null!=e.bankerId&&e.hasOwnProperty("bankerId")&&(r.bankerId=e.bankerId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/SimpleSettlementMsg";},e;}(),y.StartMsg=function(){function e(e){if(this.cardIds=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.turn=0,e.prototype.playerId=0,e.prototype.cardIds=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.turn&&Object.hasOwnProperty.call(e,"turn")&&t.uint32(8).int32(e.turn),null!=e.playerId&&Object.hasOwnProperty.call(e,"playerId")&&t.uint32(16).int32(e.playerId),null!=e.cardIds&&e.cardIds.length)for(var r=0;r<e.cardIds.length;++r)y.CardMsg.encode(e.cardIds[r],t.uint32(26).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.StartMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.turn=e.int32();break;case 2:n.playerId=e.int32();break;case 3:n.cardIds&&n.cardIds.length||(n.cardIds=[]),n.cardIds.push(y.CardMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.turn&&e.hasOwnProperty("turn")&&!h.isInteger(e.turn))return"turn: integer expected";if(null!=e.playerId&&e.hasOwnProperty("playerId")&&!h.isInteger(e.playerId))return"playerId: integer expected";if(null!=e.cardIds&&e.hasOwnProperty("cardIds")){if(!Array.isArray(e.cardIds))return"cardIds: array expected";for(var t=0;t<e.cardIds.length;++t){var r=y.CardMsg.verify(e.cardIds[t]);if(r)return"cardIds."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.StartMsg)return e;var t=new y.StartMsg();if(null!=e.turn&&(t.turn=0|e.turn),null!=e.playerId&&(t.playerId=0|e.playerId),e.cardIds){if(!Array.isArray(e.cardIds))throw TypeError(".StartMsg.cardIds: array expected");t.cardIds=[];for(var r=0;r<e.cardIds.length;++r){if("object"!=_typeof2(e.cardIds[r]))throw TypeError(".StartMsg.cardIds: object expected");t.cardIds[r]=y.CardMsg.fromObject(e.cardIds[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.cardIds=[]),t.defaults&&(r.turn=0,r.playerId=0),null!=e.turn&&e.hasOwnProperty("turn")&&(r.turn=e.turn),null!=e.playerId&&e.hasOwnProperty("playerId")&&(r.playerId=e.playerId),e.cardIds&&e.cardIds.length){r.cardIds=[];for(var n=0;n<e.cardIds.length;++n)r.cardIds[n]=y.CardMsg.toObject(e.cardIds[n],t);}return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/StartMsg";},e;}(),y.TeamAddMemberRespMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.info=null,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.info&&Object.hasOwnProperty.call(e,"info")&&y.TeamMemberInfoMsg.encode(e.info,t.uint32(10).fork()).ldelim(),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.TeamAddMemberRespMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.info=y.TeamMemberInfoMsg.decode(e,e.uint32());break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.info&&e.hasOwnProperty("info")){var t=y.TeamMemberInfoMsg.verify(e.info);if(t)return"info."+t;}return null;},e.fromObject=function(e){if(e instanceof y.TeamAddMemberRespMsg)return e;var t=new y.TeamAddMemberRespMsg();if(null!=e.info){if("object"!=_typeof2(e.info))throw TypeError(".TeamAddMemberRespMsg.info: object expected");t.info=y.TeamMemberInfoMsg.fromObject(e.info);}return t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.info=null),null!=e.info&&e.hasOwnProperty("info")&&(r.info=y.TeamMemberInfoMsg.toObject(e.info,t)),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/TeamAddMemberRespMsg";},e;}(),y.TeamInfoRespMsg=function(){function e(e){if(this.infos=[],this.preOutCard=[],this.bottomCard=[],this.cards=[],e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.teamId=0,e.prototype.typeId=0,e.prototype.rule=0,e.prototype.leaderPlayerId=0,e.prototype.infos=h.emptyArray,e.prototype.teamStatu=0,e.prototype.turn=0,e.prototype.banker=0,e.prototype.anyCardId=0,e.prototype.nowRound=0,e.prototype.totalRound=0,e.prototype.isShouldOutCard=!1,e.prototype.mode=0,e.prototype.fanLimit=0,e.prototype.fanMax=0,e.prototype.fan=0,e.prototype.createTeamMsg=null,e.prototype.fanTotal=0,e.prototype.fanSingle=0,e.prototype.delay=h.Long?h.Long.fromBits(0,0,!1):0,e.prototype.simplepRound=h.Long?h.Long.fromBits(0,0,!1):0,e.prototype.preInCard=0,e.prototype.preOutCard=h.emptyArray,e.prototype.preOutCardPlayerId=0,e.prototype.bottomCard=h.emptyArray,e.prototype.cards=h.emptyArray,e.create=function(t){return new e(t);},e.encode=function(e,t){if(t||(t=f.create()),null!=e.teamId&&Object.hasOwnProperty.call(e,"teamId")&&t.uint32(8).int32(e.teamId),null!=e.typeId&&Object.hasOwnProperty.call(e,"typeId")&&t.uint32(16).int32(e.typeId),null!=e.rule&&Object.hasOwnProperty.call(e,"rule")&&t.uint32(24).int32(e.rule),null!=e.leaderPlayerId&&Object.hasOwnProperty.call(e,"leaderPlayerId")&&t.uint32(32).int32(e.leaderPlayerId),null!=e.infos&&e.infos.length)for(var r=0;r<e.infos.length;++r)y.TeamMemberInfoMsg.encode(e.infos[r],t.uint32(42).fork()).ldelim();if(null!=e.teamStatu&&Object.hasOwnProperty.call(e,"teamStatu")&&t.uint32(48).int32(e.teamStatu),null!=e.turn&&Object.hasOwnProperty.call(e,"turn")&&t.uint32(56).int32(e.turn),null!=e.banker&&Object.hasOwnProperty.call(e,"banker")&&t.uint32(64).int32(e.banker),null!=e.anyCardId&&Object.hasOwnProperty.call(e,"anyCardId")&&t.uint32(72).int32(e.anyCardId),null!=e.nowRound&&Object.hasOwnProperty.call(e,"nowRound")&&t.uint32(80).int32(e.nowRound),null!=e.totalRound&&Object.hasOwnProperty.call(e,"totalRound")&&t.uint32(88).int32(e.totalRound),null!=e.isShouldOutCard&&Object.hasOwnProperty.call(e,"isShouldOutCard")&&t.uint32(96).bool(e.isShouldOutCard),null!=e.mode&&Object.hasOwnProperty.call(e,"mode")&&t.uint32(104).int32(e.mode),null!=e.fanLimit&&Object.hasOwnProperty.call(e,"fanLimit")&&t.uint32(112).int32(e.fanLimit),null!=e.fanMax&&Object.hasOwnProperty.call(e,"fanMax")&&t.uint32(120).int32(e.fanMax),null!=e.fan&&Object.hasOwnProperty.call(e,"fan")&&t.uint32(128).int32(e.fan),null!=e.createTeamMsg&&Object.hasOwnProperty.call(e,"createTeamMsg")&&y.CreateTeamReqMsg.encode(e.createTeamMsg,t.uint32(138).fork()).ldelim(),null!=e.fanTotal&&Object.hasOwnProperty.call(e,"fanTotal")&&t.uint32(144).int32(e.fanTotal),null!=e.fanSingle&&Object.hasOwnProperty.call(e,"fanSingle")&&t.uint32(152).int32(e.fanSingle),null!=e.delay&&Object.hasOwnProperty.call(e,"delay")&&t.uint32(160).int64(e.delay),null!=e.simplepRound&&Object.hasOwnProperty.call(e,"simplepRound")&&t.uint32(168).int64(e.simplepRound),null!=e.preInCard&&Object.hasOwnProperty.call(e,"preInCard")&&t.uint32(176).int32(e.preInCard),null!=e.preOutCard&&e.preOutCard.length){for(t.uint32(186).fork(),r=0;r<e.preOutCard.length;++r)t.int32(e.preOutCard[r]);t.ldelim();}if(null!=e.preOutCardPlayerId&&Object.hasOwnProperty.call(e,"preOutCardPlayerId")&&t.uint32(192).int32(e.preOutCardPlayerId),null!=e.bottomCard&&e.bottomCard.length){for(t.uint32(202).fork(),r=0;r<e.bottomCard.length;++r)t.int32(e.bottomCard[r]);t.ldelim();}if(null!=e.cards&&e.cards.length)for(r=0;r<e.cards.length;++r)y.CardMsg.encode(e.cards[r],t.uint32(210).fork()).ldelim();return t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.TeamInfoRespMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.teamId=e.int32();break;case 2:n.typeId=e.int32();break;case 3:n.rule=e.int32();break;case 4:n.leaderPlayerId=e.int32();break;case 5:n.infos&&n.infos.length||(n.infos=[]),n.infos.push(y.TeamMemberInfoMsg.decode(e,e.uint32()));break;case 6:n.teamStatu=e.int32();break;case 7:n.turn=e.int32();break;case 8:n.banker=e.int32();break;case 9:n.anyCardId=e.int32();break;case 10:n.nowRound=e.int32();break;case 11:n.totalRound=e.int32();break;case 12:n.isShouldOutCard=e.bool();break;case 13:n.mode=e.int32();break;case 14:n.fanLimit=e.int32();break;case 15:n.fanMax=e.int32();break;case 16:n.fan=e.int32();break;case 17:n.createTeamMsg=y.CreateTeamReqMsg.decode(e,e.uint32());break;case 18:n.fanTotal=e.int32();break;case 19:n.fanSingle=e.int32();break;case 20:n.delay=e.int64();break;case 21:n.simplepRound=e.int64();break;case 22:n.preInCard=e.int32();break;case 23:if(n.preOutCard&&n.preOutCard.length||(n.preOutCard=[]),2==(7&o))for(var i=e.uint32()+e.pos;e.pos<i;)n.preOutCard.push(e.int32());else n.preOutCard.push(e.int32());break;case 24:n.preOutCardPlayerId=e.int32();break;case 25:if(n.bottomCard&&n.bottomCard.length||(n.bottomCard=[]),2==(7&o))for(i=e.uint32()+e.pos;e.pos<i;)n.bottomCard.push(e.int32());else n.bottomCard.push(e.int32());break;case 26:n.cards&&n.cards.length||(n.cards=[]),n.cards.push(y.CardMsg.decode(e,e.uint32()));break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.teamId&&e.hasOwnProperty("teamId")&&!h.isInteger(e.teamId))return"teamId: integer expected";if(null!=e.typeId&&e.hasOwnProperty("typeId")&&!h.isInteger(e.typeId))return"typeId: integer expected";if(null!=e.rule&&e.hasOwnProperty("rule")&&!h.isInteger(e.rule))return"rule: integer expected";if(null!=e.leaderPlayerId&&e.hasOwnProperty("leaderPlayerId")&&!h.isInteger(e.leaderPlayerId))return"leaderPlayerId: integer expected";if(null!=e.infos&&e.hasOwnProperty("infos")){if(!Array.isArray(e.infos))return"infos: array expected";for(var t=0;t<e.infos.length;++t)if(r=y.TeamMemberInfoMsg.verify(e.infos[t]))return"infos."+r;}if(null!=e.teamStatu&&e.hasOwnProperty("teamStatu")&&!h.isInteger(e.teamStatu))return"teamStatu: integer expected";if(null!=e.turn&&e.hasOwnProperty("turn")&&!h.isInteger(e.turn))return"turn: integer expected";if(null!=e.banker&&e.hasOwnProperty("banker")&&!h.isInteger(e.banker))return"banker: integer expected";if(null!=e.anyCardId&&e.hasOwnProperty("anyCardId")&&!h.isInteger(e.anyCardId))return"anyCardId: integer expected";if(null!=e.nowRound&&e.hasOwnProperty("nowRound")&&!h.isInteger(e.nowRound))return"nowRound: integer expected";if(null!=e.totalRound&&e.hasOwnProperty("totalRound")&&!h.isInteger(e.totalRound))return"totalRound: integer expected";if(null!=e.isShouldOutCard&&e.hasOwnProperty("isShouldOutCard")&&"boolean"!=typeof e.isShouldOutCard)return"isShouldOutCard: boolean expected";if(null!=e.mode&&e.hasOwnProperty("mode")&&!h.isInteger(e.mode))return"mode: integer expected";if(null!=e.fanLimit&&e.hasOwnProperty("fanLimit")&&!h.isInteger(e.fanLimit))return"fanLimit: integer expected";if(null!=e.fanMax&&e.hasOwnProperty("fanMax")&&!h.isInteger(e.fanMax))return"fanMax: integer expected";if(null!=e.fan&&e.hasOwnProperty("fan")&&!h.isInteger(e.fan))return"fan: integer expected";if(null!=e.createTeamMsg&&e.hasOwnProperty("createTeamMsg")&&(r=y.CreateTeamReqMsg.verify(e.createTeamMsg)))return"createTeamMsg."+r;if(null!=e.fanTotal&&e.hasOwnProperty("fanTotal")&&!h.isInteger(e.fanTotal))return"fanTotal: integer expected";if(null!=e.fanSingle&&e.hasOwnProperty("fanSingle")&&!h.isInteger(e.fanSingle))return"fanSingle: integer expected";if(null!=e.delay&&e.hasOwnProperty("delay")&&!(h.isInteger(e.delay)||e.delay&&h.isInteger(e.delay.low)&&h.isInteger(e.delay.high)))return"delay: integer|Long expected";if(null!=e.simplepRound&&e.hasOwnProperty("simplepRound")&&!(h.isInteger(e.simplepRound)||e.simplepRound&&h.isInteger(e.simplepRound.low)&&h.isInteger(e.simplepRound.high)))return"simplepRound: integer|Long expected";if(null!=e.preInCard&&e.hasOwnProperty("preInCard")&&!h.isInteger(e.preInCard))return"preInCard: integer expected";if(null!=e.preOutCard&&e.hasOwnProperty("preOutCard")){if(!Array.isArray(e.preOutCard))return"preOutCard: array expected";for(t=0;t<e.preOutCard.length;++t)if(!h.isInteger(e.preOutCard[t]))return"preOutCard: integer[] expected";}if(null!=e.preOutCardPlayerId&&e.hasOwnProperty("preOutCardPlayerId")&&!h.isInteger(e.preOutCardPlayerId))return"preOutCardPlayerId: integer expected";if(null!=e.bottomCard&&e.hasOwnProperty("bottomCard")){if(!Array.isArray(e.bottomCard))return"bottomCard: array expected";for(t=0;t<e.bottomCard.length;++t)if(!h.isInteger(e.bottomCard[t]))return"bottomCard: integer[] expected";}if(null!=e.cards&&e.hasOwnProperty("cards")){if(!Array.isArray(e.cards))return"cards: array expected";for(t=0;t<e.cards.length;++t){var r;if(r=y.CardMsg.verify(e.cards[t]))return"cards."+r;}}return null;},e.fromObject=function(e){if(e instanceof y.TeamInfoRespMsg)return e;var t=new y.TeamInfoRespMsg();if(null!=e.teamId&&(t.teamId=0|e.teamId),null!=e.typeId&&(t.typeId=0|e.typeId),null!=e.rule&&(t.rule=0|e.rule),null!=e.leaderPlayerId&&(t.leaderPlayerId=0|e.leaderPlayerId),e.infos){if(!Array.isArray(e.infos))throw TypeError(".TeamInfoRespMsg.infos: array expected");t.infos=[];for(var r=0;r<e.infos.length;++r){if("object"!=_typeof2(e.infos[r]))throw TypeError(".TeamInfoRespMsg.infos: object expected");t.infos[r]=y.TeamMemberInfoMsg.fromObject(e.infos[r]);}}if(null!=e.teamStatu&&(t.teamStatu=0|e.teamStatu),null!=e.turn&&(t.turn=0|e.turn),null!=e.banker&&(t.banker=0|e.banker),null!=e.anyCardId&&(t.anyCardId=0|e.anyCardId),null!=e.nowRound&&(t.nowRound=0|e.nowRound),null!=e.totalRound&&(t.totalRound=0|e.totalRound),null!=e.isShouldOutCard&&(t.isShouldOutCard=Boolean(e.isShouldOutCard)),null!=e.mode&&(t.mode=0|e.mode),null!=e.fanLimit&&(t.fanLimit=0|e.fanLimit),null!=e.fanMax&&(t.fanMax=0|e.fanMax),null!=e.fan&&(t.fan=0|e.fan),null!=e.createTeamMsg){if("object"!=_typeof2(e.createTeamMsg))throw TypeError(".TeamInfoRespMsg.createTeamMsg: object expected");t.createTeamMsg=y.CreateTeamReqMsg.fromObject(e.createTeamMsg);}if(null!=e.fanTotal&&(t.fanTotal=0|e.fanTotal),null!=e.fanSingle&&(t.fanSingle=0|e.fanSingle),null!=e.delay&&(h.Long?(t.delay=h.Long.fromValue(e.delay)).unsigned=!1:"string"==typeof e.delay?t.delay=parseInt(e.delay,10):"number"==typeof e.delay?t.delay=e.delay:"object"==_typeof2(e.delay)&&(t.delay=new h.LongBits(e.delay.low>>>0,e.delay.high>>>0).toNumber())),null!=e.simplepRound&&(h.Long?(t.simplepRound=h.Long.fromValue(e.simplepRound)).unsigned=!1:"string"==typeof e.simplepRound?t.simplepRound=parseInt(e.simplepRound,10):"number"==typeof e.simplepRound?t.simplepRound=e.simplepRound:"object"==_typeof2(e.simplepRound)&&(t.simplepRound=new h.LongBits(e.simplepRound.low>>>0,e.simplepRound.high>>>0).toNumber())),null!=e.preInCard&&(t.preInCard=0|e.preInCard),e.preOutCard){if(!Array.isArray(e.preOutCard))throw TypeError(".TeamInfoRespMsg.preOutCard: array expected");for(t.preOutCard=[],r=0;r<e.preOutCard.length;++r)t.preOutCard[r]=0|e.preOutCard[r];}if(null!=e.preOutCardPlayerId&&(t.preOutCardPlayerId=0|e.preOutCardPlayerId),e.bottomCard){if(!Array.isArray(e.bottomCard))throw TypeError(".TeamInfoRespMsg.bottomCard: array expected");for(t.bottomCard=[],r=0;r<e.bottomCard.length;++r)t.bottomCard[r]=0|e.bottomCard[r];}if(e.cards){if(!Array.isArray(e.cards))throw TypeError(".TeamInfoRespMsg.cards: array expected");for(t.cards=[],r=0;r<e.cards.length;++r){if("object"!=_typeof2(e.cards[r]))throw TypeError(".TeamInfoRespMsg.cards: object expected");t.cards[r]=y.CardMsg.fromObject(e.cards[r]);}}return t;},e.toObject=function(e,t){t||(t={});var r={};if((t.arrays||t.defaults)&&(r.infos=[],r.preOutCard=[],r.bottomCard=[],r.cards=[]),t.defaults){if(r.teamId=0,r.typeId=0,r.rule=0,r.leaderPlayerId=0,r.teamStatu=0,r.turn=0,r.banker=0,r.anyCardId=0,r.nowRound=0,r.totalRound=0,r.isShouldOutCard=!1,r.mode=0,r.fanLimit=0,r.fanMax=0,r.fan=0,r.createTeamMsg=null,r.fanTotal=0,r.fanSingle=0,h.Long){var n=new h.Long(0,0,!1);r.delay=t.longs===String?n.toString():t.longs===Number?n.toNumber():n;}else r.delay=t.longs===String?"0":0;h.Long?(n=new h.Long(0,0,!1),r.simplepRound=t.longs===String?n.toString():t.longs===Number?n.toNumber():n):r.simplepRound=t.longs===String?"0":0,r.preInCard=0,r.preOutCardPlayerId=0;}if(null!=e.teamId&&e.hasOwnProperty("teamId")&&(r.teamId=e.teamId),null!=e.typeId&&e.hasOwnProperty("typeId")&&(r.typeId=e.typeId),null!=e.rule&&e.hasOwnProperty("rule")&&(r.rule=e.rule),null!=e.leaderPlayerId&&e.hasOwnProperty("leaderPlayerId")&&(r.leaderPlayerId=e.leaderPlayerId),e.infos&&e.infos.length){r.infos=[];for(var o=0;o<e.infos.length;++o)r.infos[o]=y.TeamMemberInfoMsg.toObject(e.infos[o],t);}if(null!=e.teamStatu&&e.hasOwnProperty("teamStatu")&&(r.teamStatu=e.teamStatu),null!=e.turn&&e.hasOwnProperty("turn")&&(r.turn=e.turn),null!=e.banker&&e.hasOwnProperty("banker")&&(r.banker=e.banker),null!=e.anyCardId&&e.hasOwnProperty("anyCardId")&&(r.anyCardId=e.anyCardId),null!=e.nowRound&&e.hasOwnProperty("nowRound")&&(r.nowRound=e.nowRound),null!=e.totalRound&&e.hasOwnProperty("totalRound")&&(r.totalRound=e.totalRound),null!=e.isShouldOutCard&&e.hasOwnProperty("isShouldOutCard")&&(r.isShouldOutCard=e.isShouldOutCard),null!=e.mode&&e.hasOwnProperty("mode")&&(r.mode=e.mode),null!=e.fanLimit&&e.hasOwnProperty("fanLimit")&&(r.fanLimit=e.fanLimit),null!=e.fanMax&&e.hasOwnProperty("fanMax")&&(r.fanMax=e.fanMax),null!=e.fan&&e.hasOwnProperty("fan")&&(r.fan=e.fan),null!=e.createTeamMsg&&e.hasOwnProperty("createTeamMsg")&&(r.createTeamMsg=y.CreateTeamReqMsg.toObject(e.createTeamMsg,t)),null!=e.fanTotal&&e.hasOwnProperty("fanTotal")&&(r.fanTotal=e.fanTotal),null!=e.fanSingle&&e.hasOwnProperty("fanSingle")&&(r.fanSingle=e.fanSingle),null!=e.delay&&e.hasOwnProperty("delay")&&("number"==typeof e.delay?r.delay=t.longs===String?String(e.delay):e.delay:r.delay=t.longs===String?h.Long.prototype.toString.call(e.delay):t.longs===Number?new h.LongBits(e.delay.low>>>0,e.delay.high>>>0).toNumber():e.delay),null!=e.simplepRound&&e.hasOwnProperty("simplepRound")&&("number"==typeof e.simplepRound?r.simplepRound=t.longs===String?String(e.simplepRound):e.simplepRound:r.simplepRound=t.longs===String?h.Long.prototype.toString.call(e.simplepRound):t.longs===Number?new h.LongBits(e.simplepRound.low>>>0,e.simplepRound.high>>>0).toNumber():e.simplepRound),null!=e.preInCard&&e.hasOwnProperty("preInCard")&&(r.preInCard=e.preInCard),e.preOutCard&&e.preOutCard.length)for(r.preOutCard=[],o=0;o<e.preOutCard.length;++o)r.preOutCard[o]=e.preOutCard[o];if(null!=e.preOutCardPlayerId&&e.hasOwnProperty("preOutCardPlayerId")&&(r.preOutCardPlayerId=e.preOutCardPlayerId),e.bottomCard&&e.bottomCard.length)for(r.bottomCard=[],o=0;o<e.bottomCard.length;++o)r.bottomCard[o]=e.bottomCard[o];if(e.cards&&e.cards.length)for(r.cards=[],o=0;o<e.cards.length;++o)r.cards[o]=y.CardMsg.toObject(e.cards[o],t);return r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/TeamInfoRespMsg";},e;}(),y.TeamMemberInfoMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.playerId=h.Long?h.Long.fromBits(0,0,!1):0,e.prototype.status=0,e.prototype.nickname="",e.prototype.position=0,e.prototype.skinId=0,e.prototype.level=0,e.prototype.memberCardMsg=null,e.prototype.fan=0,e.prototype.fanTotal=0,e.prototype.headimgurl="",e.prototype.sex=0,e.prototype.lookCard=!1,e.prototype.gaveUpCard=!1,e.prototype.loser=!1,e.prototype.isShow=!1,e.prototype.currentFan=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.playerId&&Object.hasOwnProperty.call(e,"playerId")&&t.uint32(8).int64(e.playerId),null!=e.status&&Object.hasOwnProperty.call(e,"status")&&t.uint32(16).int32(e.status),null!=e.nickname&&Object.hasOwnProperty.call(e,"nickname")&&t.uint32(26).string(e.nickname),null!=e.position&&Object.hasOwnProperty.call(e,"position")&&t.uint32(32).int32(e.position),null!=e.skinId&&Object.hasOwnProperty.call(e,"skinId")&&t.uint32(40).int32(e.skinId),null!=e.level&&Object.hasOwnProperty.call(e,"level")&&t.uint32(48).int32(e.level),null!=e.memberCardMsg&&Object.hasOwnProperty.call(e,"memberCardMsg")&&y.MemberCardMsg.encode(e.memberCardMsg,t.uint32(58).fork()).ldelim(),null!=e.fan&&Object.hasOwnProperty.call(e,"fan")&&t.uint32(64).int32(e.fan),null!=e.fanTotal&&Object.hasOwnProperty.call(e,"fanTotal")&&t.uint32(72).int32(e.fanTotal),null!=e.headimgurl&&Object.hasOwnProperty.call(e,"headimgurl")&&t.uint32(82).string(e.headimgurl),null!=e.sex&&Object.hasOwnProperty.call(e,"sex")&&t.uint32(88).int32(e.sex),null!=e.lookCard&&Object.hasOwnProperty.call(e,"lookCard")&&t.uint32(96).bool(e.lookCard),null!=e.gaveUpCard&&Object.hasOwnProperty.call(e,"gaveUpCard")&&t.uint32(104).bool(e.gaveUpCard),null!=e.loser&&Object.hasOwnProperty.call(e,"loser")&&t.uint32(112).bool(e.loser),null!=e.isShow&&Object.hasOwnProperty.call(e,"isShow")&&t.uint32(120).bool(e.isShow),null!=e.currentFan&&Object.hasOwnProperty.call(e,"currentFan")&&t.uint32(128).int32(e.currentFan),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.TeamMemberInfoMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.playerId=e.int64();break;case 2:n.status=e.int32();break;case 3:n.nickname=e.string();break;case 4:n.position=e.int32();break;case 5:n.skinId=e.int32();break;case 6:n.level=e.int32();break;case 7:n.memberCardMsg=y.MemberCardMsg.decode(e,e.uint32());break;case 8:n.fan=e.int32();break;case 9:n.fanTotal=e.int32();break;case 10:n.headimgurl=e.string();break;case 11:n.sex=e.int32();break;case 12:n.lookCard=e.bool();break;case 13:n.gaveUpCard=e.bool();break;case 14:n.loser=e.bool();break;case 15:n.isShow=e.bool();break;case 16:n.currentFan=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){if("object"!=_typeof2(e)||null===e)return"object expected";if(null!=e.playerId&&e.hasOwnProperty("playerId")&&!(h.isInteger(e.playerId)||e.playerId&&h.isInteger(e.playerId.low)&&h.isInteger(e.playerId.high)))return"playerId: integer|Long expected";if(null!=e.status&&e.hasOwnProperty("status")&&!h.isInteger(e.status))return"status: integer expected";if(null!=e.nickname&&e.hasOwnProperty("nickname")&&!h.isString(e.nickname))return"nickname: string expected";if(null!=e.position&&e.hasOwnProperty("position")&&!h.isInteger(e.position))return"position: integer expected";if(null!=e.skinId&&e.hasOwnProperty("skinId")&&!h.isInteger(e.skinId))return"skinId: integer expected";if(null!=e.level&&e.hasOwnProperty("level")&&!h.isInteger(e.level))return"level: integer expected";if(null!=e.memberCardMsg&&e.hasOwnProperty("memberCardMsg")){var t=y.MemberCardMsg.verify(e.memberCardMsg);if(t)return"memberCardMsg."+t;}return null!=e.fan&&e.hasOwnProperty("fan")&&!h.isInteger(e.fan)?"fan: integer expected":null!=e.fanTotal&&e.hasOwnProperty("fanTotal")&&!h.isInteger(e.fanTotal)?"fanTotal: integer expected":null!=e.headimgurl&&e.hasOwnProperty("headimgurl")&&!h.isString(e.headimgurl)?"headimgurl: string expected":null!=e.sex&&e.hasOwnProperty("sex")&&!h.isInteger(e.sex)?"sex: integer expected":null!=e.lookCard&&e.hasOwnProperty("lookCard")&&"boolean"!=typeof e.lookCard?"lookCard: boolean expected":null!=e.gaveUpCard&&e.hasOwnProperty("gaveUpCard")&&"boolean"!=typeof e.gaveUpCard?"gaveUpCard: boolean expected":null!=e.loser&&e.hasOwnProperty("loser")&&"boolean"!=typeof e.loser?"loser: boolean expected":null!=e.isShow&&e.hasOwnProperty("isShow")&&"boolean"!=typeof e.isShow?"isShow: boolean expected":null!=e.currentFan&&e.hasOwnProperty("currentFan")&&!h.isInteger(e.currentFan)?"currentFan: integer expected":null;},e.fromObject=function(e){if(e instanceof y.TeamMemberInfoMsg)return e;var t=new y.TeamMemberInfoMsg();if(null!=e.playerId&&(h.Long?(t.playerId=h.Long.fromValue(e.playerId)).unsigned=!1:"string"==typeof e.playerId?t.playerId=parseInt(e.playerId,10):"number"==typeof e.playerId?t.playerId=e.playerId:"object"==_typeof2(e.playerId)&&(t.playerId=new h.LongBits(e.playerId.low>>>0,e.playerId.high>>>0).toNumber())),null!=e.status&&(t.status=0|e.status),null!=e.nickname&&(t.nickname=String(e.nickname)),null!=e.position&&(t.position=0|e.position),null!=e.skinId&&(t.skinId=0|e.skinId),null!=e.level&&(t.level=0|e.level),null!=e.memberCardMsg){if("object"!=_typeof2(e.memberCardMsg))throw TypeError(".TeamMemberInfoMsg.memberCardMsg: object expected");t.memberCardMsg=y.MemberCardMsg.fromObject(e.memberCardMsg);}return null!=e.fan&&(t.fan=0|e.fan),null!=e.fanTotal&&(t.fanTotal=0|e.fanTotal),null!=e.headimgurl&&(t.headimgurl=String(e.headimgurl)),null!=e.sex&&(t.sex=0|e.sex),null!=e.lookCard&&(t.lookCard=Boolean(e.lookCard)),null!=e.gaveUpCard&&(t.gaveUpCard=Boolean(e.gaveUpCard)),null!=e.loser&&(t.loser=Boolean(e.loser)),null!=e.isShow&&(t.isShow=Boolean(e.isShow)),null!=e.currentFan&&(t.currentFan=0|e.currentFan),t;},e.toObject=function(e,t){t||(t={});var r={};if(t.defaults){if(h.Long){var n=new h.Long(0,0,!1);r.playerId=t.longs===String?n.toString():t.longs===Number?n.toNumber():n;}else r.playerId=t.longs===String?"0":0;r.status=0,r.nickname="",r.position=0,r.skinId=0,r.level=0,r.memberCardMsg=null,r.fan=0,r.fanTotal=0,r.headimgurl="",r.sex=0,r.lookCard=!1,r.gaveUpCard=!1,r.loser=!1,r.isShow=!1,r.currentFan=0;}return null!=e.playerId&&e.hasOwnProperty("playerId")&&("number"==typeof e.playerId?r.playerId=t.longs===String?String(e.playerId):e.playerId:r.playerId=t.longs===String?h.Long.prototype.toString.call(e.playerId):t.longs===Number?new h.LongBits(e.playerId.low>>>0,e.playerId.high>>>0).toNumber():e.playerId),null!=e.status&&e.hasOwnProperty("status")&&(r.status=e.status),null!=e.nickname&&e.hasOwnProperty("nickname")&&(r.nickname=e.nickname),null!=e.position&&e.hasOwnProperty("position")&&(r.position=e.position),null!=e.skinId&&e.hasOwnProperty("skinId")&&(r.skinId=e.skinId),null!=e.level&&e.hasOwnProperty("level")&&(r.level=e.level),null!=e.memberCardMsg&&e.hasOwnProperty("memberCardMsg")&&(r.memberCardMsg=y.MemberCardMsg.toObject(e.memberCardMsg,t)),null!=e.fan&&e.hasOwnProperty("fan")&&(r.fan=e.fan),null!=e.fanTotal&&e.hasOwnProperty("fanTotal")&&(r.fanTotal=e.fanTotal),null!=e.headimgurl&&e.hasOwnProperty("headimgurl")&&(r.headimgurl=e.headimgurl),null!=e.sex&&e.hasOwnProperty("sex")&&(r.sex=e.sex),null!=e.lookCard&&e.hasOwnProperty("lookCard")&&(r.lookCard=e.lookCard),null!=e.gaveUpCard&&e.hasOwnProperty("gaveUpCard")&&(r.gaveUpCard=e.gaveUpCard),null!=e.loser&&e.hasOwnProperty("loser")&&(r.loser=e.loser),null!=e.isShow&&e.hasOwnProperty("isShow")&&(r.isShow=e.isShow),null!=e.currentFan&&e.hasOwnProperty("currentFan")&&(r.currentFan=e.currentFan),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/TeamMemberInfoMsg";},e;}(),y.TeamMemberLeaveRespMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.memberPlayerId=0,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.memberPlayerId&&Object.hasOwnProperty.call(e,"memberPlayerId")&&t.uint32(8).int32(e.memberPlayerId),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.TeamMemberLeaveRespMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.memberPlayerId=e.int32();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.memberPlayerId&&e.hasOwnProperty("memberPlayerId")&&!h.isInteger(e.memberPlayerId)?"memberPlayerId: integer expected":null;},e.fromObject=function(e){if(e instanceof y.TeamMemberLeaveRespMsg)return e;var t=new y.TeamMemberLeaveRespMsg();return null!=e.memberPlayerId&&(t.memberPlayerId=0|e.memberPlayerId),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.memberPlayerId=0),null!=e.memberPlayerId&&e.hasOwnProperty("memberPlayerId")&&(r.memberPlayerId=e.memberPlayerId),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/TeamMemberLeaveRespMsg";},e;}(),y.TeamUpdateLineRespMsg=function(){function e(e){if(e)for(var t=Object.keys(e),r=0;r<t.length;++r)null!=e[t[r]]&&(this[t[r]]=e[t[r]]);}return e.prototype.memberPlayerId=0,e.prototype.isOnline=!1,e.create=function(t){return new e(t);},e.encode=function(e,t){return t||(t=f.create()),null!=e.memberPlayerId&&Object.hasOwnProperty.call(e,"memberPlayerId")&&t.uint32(8).int32(e.memberPlayerId),null!=e.isOnline&&Object.hasOwnProperty.call(e,"isOnline")&&t.uint32(16).bool(e.isOnline),t;},e.encodeDelimited=function(e,t){return this.encode(e,t).ldelim();},e.decode=function(e,t){e instanceof d||(e=d.create(e));for(var r=void 0===t?e.len:e.pos+t,n=new y.TeamUpdateLineRespMsg();e.pos<r;){var o=e.uint32();switch(o>>>3){case 1:n.memberPlayerId=e.int32();break;case 2:n.isOnline=e.bool();break;default:e.skipType(7&o);}}return n;},e.decodeDelimited=function(e){return e instanceof d||(e=new d(e)),this.decode(e,e.uint32());},e.verify=function(e){return"object"!=_typeof2(e)||null===e?"object expected":null!=e.memberPlayerId&&e.hasOwnProperty("memberPlayerId")&&!h.isInteger(e.memberPlayerId)?"memberPlayerId: integer expected":null!=e.isOnline&&e.hasOwnProperty("isOnline")&&"boolean"!=typeof e.isOnline?"isOnline: boolean expected":null;},e.fromObject=function(e){if(e instanceof y.TeamUpdateLineRespMsg)return e;var t=new y.TeamUpdateLineRespMsg();return null!=e.memberPlayerId&&(t.memberPlayerId=0|e.memberPlayerId),null!=e.isOnline&&(t.isOnline=Boolean(e.isOnline)),t;},e.toObject=function(e,t){t||(t={});var r={};return t.defaults&&(r.memberPlayerId=0,r.isOnline=!1),null!=e.memberPlayerId&&e.hasOwnProperty("memberPlayerId")&&(r.memberPlayerId=e.memberPlayerId),null!=e.isOnline&&e.hasOwnProperty("isOnline")&&(r.isOnline=e.isOnline),r;},e.prototype.toJSON=function(){return this.constructor.toObject(this,p.util.toJSONOptions);},e.getTypeUrl=function(e){return void 0===e&&(e="type.googleapis.com"),e+"/TeamUpdateLineRespMsg";},e;}(),t.exports=y,cc._RF.pop();},{"protobufjs/minimal.js":9}],soldier:[function(e,t,r){"use strict";cc._RF.push(t,"723bapX0cVMWLHqO6N7iHb6","soldier");var _n64,o=this&&this.__extends||(_n64=function n(e,t){return(_n64=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n64(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=e("../../../ai/base/AIState"),s=e("../../../ai/SoldierAi"),l=e("../../../common/move"),c=e("../../../Logic/Game"),u=e("../../creature"),p=cc._decorator,d=p.ccclass,f=p.property,h=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.soldier1Attack=[],t.soldier1Dead=[],t.soldier1Walk=[],t.soldier2Attack=[],t.soldier2Dead=[],t.soldier2Walk=[],t.soldier3Attack=[],t.soldier3Dead=[],t.soldier3Walk=[],t.soldier4Attack=[],t.soldier4Dead=[],t.soldier4Walk=[],t.level=null,t.framesOfAnim=null,t.station=null,t.stationNo=null,t.soldierData=null,t.barrack=null,t.isPlayingWalk=!1,t.isAttacking=!1,t;}var r;return o(t,e),r=t,t.prototype.onLoad=function(){this.framesOfAnim=[[this.soldier1Attack,this.soldier1Dead,this.soldier1Walk],[this.soldier2Attack,this.soldier2Dead,this.soldier2Walk],[this.soldier3Attack,this.soldier3Dead,this.soldier3Walk],[this.soldier4Attack,this.soldier4Dead,this.soldier4Walk]],this.soldierData=c.default.configMgr.alive,cc.log("\u58EB\u5175\u52A0\u8F7D\uFF0Csoldier.onLoad()");},t.prototype.init=function(e,t,r,n){this.creatureAi=new s.default(this),this._move=new l.default(this.node),this.level=r;var o=this.soldierData.get(this.level);this.maxHp=this.cHP=o.hp,this.speedOfMove=o.speedOfMove,this.intervalOfAttack=o.intervalOfAttack,this.aggressivity=o.aggressivity,this.rangeOfAttack=o.rangeOfAttack,this.rangeOfInvestigate=o.rangeOfInvestigate,this.intervalOfThink=o.intervalOfThink,this.stationNo=e,this.station=t,this.frameAnim.setSpriteFrame(this.framesOfAnim[r-1][2][0]),this.refreshBloodBar(),this.barrack=n,this.isPlayingWalk=!1,this.state=a.AIState.IDLE,this.initCreature();},t.prototype.walk=function(e,t){void 0===t&&(t=null),this.updateDir(e),this.isPlayingWalk||(this.frameAnim.setFrameArray(this.framesOfAnim[this.level-1][2]),this.frameAnim.play(!0),this.isPlayingWalk=!0),this.move(e,function(){this.frameAnim.stop(),this.isPlayingWalk=!1,null!==t&&t();}.bind(this));},t.prototype.stopWalk=function(){this.frameAnim.stop(),this.isPlayingWalk=!1,this._move.stopMove();},t.prototype.refreshState=function(){this.refreshBloodBar(),0===this.cHP&&(this.die(r.soldiersOfAlive,this),this.playDie(this.framesOfAnim[this.level-1][1],this.releaseSelf.bind(this)));},t.prototype.releaseSelf=function(){this.barrack.releaseSoldier(this);},t.prototype.back=function(){this.state!==a.AIState.BACK&&(this.inStation()||this.walk(this.station,function(){}.bind(this)));},t.prototype.stopBack=function(){this.stopWalk();},t.prototype.inStation=function(){return this.getWPos().sub(this.station).mag()<2;},t.prototype.track=function(e){this.walk(e,function(){}.bind(this));},t.prototype.stopTrack=function(){this.stopWalk();},t.prototype.attack=function(e){this.isAttacking||(this.isAttacking=!0,this.frameAnim.setFrameArray(this.framesOfAnim[this.level-1][0]),this.frameAnim.play(!1,!1,!1,function(){this.isAttacking=!1,e.injure(this.aggressivity);}.bind(this)));},t.prototype.stopAttack=function(){this.isAttacking=!1,this.frameAnim.stop();},t.soldiersOfAlive=null,i([f({type:[cc.SpriteFrame],tooltip:"\u7B49\u7EA71\u7684\u58EB\u5175\u653B\u51FB\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"soldier1Attack",void 0),i([f({type:[cc.SpriteFrame],tooltip:"\u7B49\u7EA71\u7684\u58EB\u5175\u6B7B\u4EA1\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"soldier1Dead",void 0),i([f({type:[cc.SpriteFrame],tooltip:"\u7B49\u7EA71\u7684\u58EB\u5175\u884C\u8D70\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"soldier1Walk",void 0),i([f({type:[cc.SpriteFrame],tooltip:"\u7B49\u7EA72\u7684\u58EB\u5175\u653B\u51FB\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"soldier2Attack",void 0),i([f({type:[cc.SpriteFrame],tooltip:"\u7B49\u7EA72\u7684\u58EB\u5175\u6B7B\u4EA1\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"soldier2Dead",void 0),i([f({type:[cc.SpriteFrame],tooltip:"\u7B49\u7EA72\u7684\u58EB\u5175\u884C\u8D70\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"soldier2Walk",void 0),i([f({type:[cc.SpriteFrame],tooltip:"\u7B49\u7EA73\u7684\u58EB\u5175\u653B\u51FB\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"soldier3Attack",void 0),i([f({type:[cc.SpriteFrame],tooltip:"\u7B49\u7EA73\u7684\u58EB\u5175\u6B7B\u4EA1\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"soldier3Dead",void 0),i([f({type:[cc.SpriteFrame],tooltip:"\u7B49\u7EA73\u7684\u58EB\u5175\u884C\u8D70\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"soldier3Walk",void 0),i([f({type:[cc.SpriteFrame],tooltip:"\u7B49\u7EA74\u7684\u58EB\u5175\u653B\u51FB\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"soldier4Attack",void 0),i([f({type:[cc.SpriteFrame],tooltip:"\u7B49\u7EA74\u7684\u58EB\u5175\u6B7B\u4EA1\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"soldier4Dead",void 0),i([f({type:[cc.SpriteFrame],tooltip:"\u7B49\u7EA74\u7684\u58EB\u5175\u884C\u8D70\u5E27\u52A8\u753B\u56FE\u7247"})],t.prototype,"soldier4Walk",void 0),r=i([d],t);}(u.default);r.default=h,cc._RF.pop();},{"../../../Logic/Game":"Game","../../../ai/SoldierAi":"SoldierAi","../../../ai/base/AIState":"AIState","../../../common/move":"move","../../creature":"creature"}],soundsManager:[function(e,t,r){"use strict";cc._RF.push(t,"8469a2dt0JLx5rqIeUclwoq","soundsManager"),Object.defineProperty(r,"__esModule",{value:!0});var n=e("../../UIFrame/CocosHelper"),o=e("./storageManager"),i=function(){function e(){this.isBGMMute=!1,this.isEffectMute=!1,this.curBGM=null;var e=o.default.ins.getData("isBGMMute");this.isBGMMute="true"==e;var t=o.default.ins.getData("isEffectMute");this.isEffectMute="true"==t;}return e.init=function(){this.ins=new e();},Object.defineProperty(e.prototype,"IsBGMMute",{get:function get(){return this.isBGMMute;},enumerable:!1,configurable:!0}),Object.defineProperty(e.prototype,"IsEffectMute",{get:function get(){return this.isEffectMute;},enumerable:!1,configurable:!0}),e.prototype.openBGM=function(){this.isBGMMute&&(this.isBGMMute=!1,o.default.ins.storageData("isBGMMute",!1),this.curBGM&&this.playBGM(this.curBGM));},e.prototype.closeBGM=function(){this.isBGMMute||(this.isBGMMute=!0,o.default.ins.storageData("isBGMMute",!0),cc.audioEngine.pauseMusic());},e.prototype.openEffect=function(){this.isEffectMute&&(this.isEffectMute=!1,o.default.ins.storageData("isEffectMute",!1));},e.prototype.closeEffect=function(){this.isEffectMute||(this.isEffectMute=!0,o.default.ins.storageData("isEffectMute",!0),cc.audioEngine.stopAllEffects());},e.prototype.playBGM=function(e){var t=this;this.isBGMMute||n.default.loadBundleSync("sounds",null).then(function(r){r.load(e,cc.AudioClip,function(e,t){e?cc.error("\u5854 AudioClip \u52A0\u8F7D\u5931\u8D25"+e):cc.audioEngine.playMusic(t,!0);}.bind(t));});},e.prototype.playEffect=function(e){var t=this;this.isEffectMute||n.default.loadBundleSync("sounds",null).then(function(r){r.load(e,cc.AudioClip,function(e,t){e?cc.error("\u97F3\u6548AudioClip \u52A0\u8F7D\u5931\u8D25"+e):cc.audioEngine.playEffect(t,!1);}.bind(t));});},e.ins=null,e;}();r.default=i,cc._RF.pop();},{"../../UIFrame/CocosHelper":"CocosHelper","./storageManager":"storageManager"}],starReview:[function(e,t,r){"use strict";cc._RF.push(t,"17a5bpiCUROtoTufMZ9GBwd","starReview");var _n65,o=this&&this.__extends||(_n65=function n(e,t){return(_n65=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t;}||function(e,t){for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);})(e,t);},function(e,t){function r(){this.constructor=e;}_n65(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r());}),i=this&&this.__decorate||function(e,t,r,n){var o,i=arguments.length,a=i<3?t:null===n?n=Object.getOwnPropertyDescriptor(t,r):n;if("object"==(typeof Reflect==="undefined"?"undefined":_typeof2(Reflect))&&"function"==typeof Reflect.decorate)a=Reflect.decorate(e,t,r,n);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,r,a):o(t,r))||a);return i>3&&a&&Object.defineProperty(t,r,a),a;};Object.defineProperty(r,"__esModule",{value:!0});var a=cc._decorator,s=a.ccclass,l=a.property,c=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.stars=[],t;}return o(t,e),t.prototype.setReview=function(e){for(var t=0;t<e;t++)this.stars[t].active=!0;},i([l({type:[cc.Node]})],t.prototype,"stars",void 0),i([s],t);}(cc.Component);r.default=c,cc._RF.pop();},{}],storageManager:[function(e,t,r){"use strict";cc._RF.push(t,"5b356Jms5BGTa+3XY/EELA9","storageManager"),Object.defineProperty(r,"__esModule",{value:!0});var n=function(){function e(){this.ls=cc.sys.localStorage;}return e.init=function(){this.ins=new e();},e.prototype.storageData=function(e,t){this.ls.setItem(e,t);},e.prototype.getData=function(e){return this.ls.getItem(e);},e.prototype.removeData=function(e){this.ls.removeItem(e);},e.ins=null,e;}();r.default=n,cc._RF.pop();},{}],"use_v2.1-2.2.1_cc.Toggle_event":[function(e,t){"use strict";cc._RF.push(t,"afbefWMwIdIFoC7jcvq5kqp","use_v2.1-2.2.1_cc.Toggle_event"),cc.Toggle&&(cc.Toggle._triggerEventInScript_isChecked=!0),cc._RF.pop();},{}],utils:[function(e,t,r){"use strict";cc._RF.push(t,"c81achqaJRGE79sgbdiAK1F","utils"),Object.defineProperty(r,"__esModule",{value:!0});var n=function(){function e(){}return e.getRandomInterger=function(e,t){return e+Math.floor(Math.random()*(t-e+1));},e.remvoeItemOfArray=function(e,t){var r=e.indexOf(t);e.splice(r,1);},e.getDisOfTwoPos=function(e,t){return e.sub(t).mag();},e.getUniqueId=function(){return++e.uniqueId;},e.log=function(e){console.log("\u65E5\u5FD7:"+JSON.stringify(e));},e.uniqueId=0,e;}();r.default=n,cc._RF.pop();},{}]},{},["use_v2.1-2.2.1_cc.Toggle_event","Game","ChatMgr","ConfigMgr","PlayerCheckPointMgr","PlayerMgr","LightningChain","LightningDemo","Chat","BundleMgr","Scene","UIConfig","AdapterMgr","CocosHelper","EventCenter","EventType","FixedMgr","FormMgr","ModalMgr","ResMgr","SceneMgr","SoundMgr","Struct","TipsMgr","ToastMgr","UIBase","UIForm","UIManager","UIModalScript","UIToast","WindowMgr","SysConfig","SysDefine","UIGameState","UIJoystick","UILevelScreenrightUp","UIProgress","UISelectLevelBottom","UISelectLevelTop","UISoundSet","UILevel","UISelectLevel","UIdKFight","UILoading","UITip","UIChat","UIChe","UICredits","UIHomeStartAnim","UIResultFail","UIResultWin","UIShowPause","HeroAi","HeroAttack","HeroBack","HeroChase","HeroIdle","MonsterAi","SoldierAi","AIState","CreatureBaseAI","CreatureBaseBehavior","MonsterAttack","MonsterBack","MonsterChase","MonsterIdle","SoldierAttack","SoldierBack","SoldierChase","SoldierIdle","UIHomeStartAnim_Auto","UILoading_Auto","UISelectLevel_Auto","UIStoreBoard_Auto","ButtonPlus","DateUtil","List","ListItem","Ad","HttpUtils","LRUCache","MathUtils","Pool","PriorityQueue","PriorityStack","animationPath","frameAnimation","Joystick","ThroughInputEvents","gameDataManager","levelDataManager","soundsManager","storageManager","utils","move","nodeSort","starReview","CSVManager","ClientDataBase","Alive","Builders","GlobalConfig","HeroData","Level","Round","RoundMonster","Tower","builder","creature","Hero","HeroArrow","monster","monsterFactory","arrowBullet","arrowTower","arrower","artilleryBullet","artilleryTower","barrack","soldier","magiclanBullet","magiclanTower","NetworkEvent","RequestHandler","ServerConfig","ServerConnect","protoMsg"]); 
 			});
 		define("ccRequire.js", function(require, module, exports){ 			
"use strict";

var moduleMap = {
  'assets/internal/index.js': function assetsInternalIndexJs() {
    return require('assets/internal/index.js');
  },
  'src/scripts/resources/index.js': function srcScriptsResourcesIndexJs() {
    return require('src/scripts/resources/index.js');
  },
  'src/scripts/levelData/index.js': function srcScriptsLevelDataIndexJs() {
    return require('src/scripts/levelData/index.js');
  },
  'src/scripts/prefabs/index.js': function srcScriptsPrefabsIndexJs() {
    return require('src/scripts/prefabs/index.js');
  },
  'assets/main/index.js': function assetsMainIndexJs() {
    return require('assets/main/index.js');
  } // tail
};
window.__cocos_require__ = function (moduleName) {
  var func = moduleMap[moduleName];
  if (!func) {
    throw new Error("cannot find module ".concat(moduleName));
  }
  return func();
}; 
 			});
 		define("main.js", function(require, module, exports){ 			
"use strict";

window.boot = function () {
  var settings = window._CCSettings;
  window._CCSettings = undefined;
  var onStart = function onStart() {
    cc.view.enableRetina(true);
    cc.view.resizeWithBrowserSize(true);
    var launchScene = settings.launchScene;

    // load scene
    cc.director.loadScene(launchScene, null, function () {
      console.log('Success to load scene: ' + launchScene);
    });
  };
  var isSubContext = cc.sys.platform === cc.sys.WECHAT_GAME_SUB;
  var option = {
    id: 'GameCanvas',
    debugMode: settings.debug ? cc.debug.DebugMode.INFO : cc.debug.DebugMode.ERROR,
    showFPS: !isSubContext && settings.debug,
    frameRate: 60,
    groupList: settings.groupList,
    collisionMatrix: settings.collisionMatrix
  };
  cc.assetManager.init({
    bundleVers: settings.bundleVers,
    subpackages: settings.subpackages,
    remoteBundles: settings.remoteBundles,
    server: settings.server,
    subContextRoot: settings.subContextRoot
  });
  var RESOURCES = cc.AssetManager.BuiltinBundleName.RESOURCES;
  var INTERNAL = cc.AssetManager.BuiltinBundleName.INTERNAL;
  var MAIN = cc.AssetManager.BuiltinBundleName.MAIN;
  var START_SCENE = cc.AssetManager.BuiltinBundleName.START_SCENE;
  var bundleRoot = [INTERNAL];
  settings.hasResourcesBundle && bundleRoot.push(RESOURCES);
  settings.hasStartSceneBundle && bundleRoot.push(MAIN);
  var count = 0;
  function cb(err) {
    if (err) return console.error(err.message, err.stack);
    count++;
    if (count === bundleRoot.length + 1) {
      // if there is start-scene bundle. should load start-scene bundle in the last stage
      // Otherwise the main bundle should be the last
      cc.assetManager.loadBundle(settings.hasStartSceneBundle ? START_SCENE : MAIN, function (err) {
        if (!err) cc.game.run(option, onStart);
      });
    }
  }

  // load plugins
  cc.assetManager.loadScript(settings.jsList.map(function (x) {
    return 'src/' + x;
  }), cb);

  // load bundles
  for (var i = 0; i < bundleRoot.length; i++) {
    cc.assetManager.loadBundle(bundleRoot[i], cb);
  }
}; 
 			});
 		define("src/scripts/levelData/index.js", function(require, module, exports){ 			
"use strict";

(function r(e, n, t) {
  function i(u, f) {
    if (!n[u]) {
      if (!e[u]) {
        var _ = u.split("/");
        if (_ = _[_.length - 1], !e[_]) {
          var p = "function" == typeof __require && __require;
          if (!f && p) return p(_, !0);
          if (o) return o(_, !0);
          throw new Error("Cannot find module '" + u + "'");
        }
        u = _;
      }
      var a = n[u] = {
        exports: {}
      };
      e[u][0].call(a.exports, function (r) {
        return i(e[u][1][r] || r);
      }, a, a.exports, r, e, n, t);
    }
    return n[u].exports;
  }
  for (var o = "function" == typeof __require && __require, u = 0; u < t.length; u++) i(t[u]);
  return i;
})({}, {}, []); 
 			});
 		define("src/scripts/prefabs/index.js", function(require, module, exports){ 			
"use strict";

var _typeof2 = require("../../../@babel/runtime/helpers/typeof");
window.__require = function t(e, i, c) {
  function r(n, f) {
    if (!i[n]) {
      if (!e[n]) {
        var u = n.split("/");
        if (u = u[u.length - 1], !e[u]) {
          var s = "function" == typeof __require && __require;
          if (!f && s) return s(u, !0);
          if (o) return o(u, !0);
          throw new Error("Cannot find module '" + n + "'");
        }
        n = u;
      }
      var p = i[n] = {
        exports: {}
      };
      e[n][0].call(p.exports, function (t) {
        return r(e[n][1][t] || t);
      }, p, p.exports, t, e, i, c);
    }
    return i[n].exports;
  }
  for (var o = "function" == typeof __require && __require, n = 0; n < c.length; n++) r(c[n]);
  return r;
}({
  audioSwitch: [function (t, e, i) {
    "use strict";

    cc._RF.push(e, "3da8chXsqBLt5E5IHlqLyJp", "audioSwitch");
    var _c,
      r = this && this.__extends || (_c = function c(t, e) {
        return (_c = Object.setPrototypeOf || {
          __proto__: []
        } instanceof Array && function (t, e) {
          t.__proto__ = e;
        } || function (t, e) {
          for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && (t[i] = e[i]);
        })(t, e);
      }, function (t, e) {
        function i() {
          this.constructor = t;
        }
        _c(t, e), t.prototype = null === e ? Object.create(e) : (i.prototype = e.prototype, new i());
      }),
      o = this && this.__decorate || function (t, e, i, c) {
        var r,
          o = arguments.length,
          n = o < 3 ? e : null === c ? c = Object.getOwnPropertyDescriptor(e, i) : c;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, c);else for (var f = t.length - 1; f >= 0; f--) (r = t[f]) && (n = (o < 3 ? r(n) : o > 3 ? r(e, i, n) : r(e, i)) || n);
        return o > 3 && n && Object.defineProperty(e, i, n), n;
      };
    Object.defineProperty(i, "__esModule", {
      value: !0
    });
    var n = t("../../../scripts/common/module/soundsManager"),
      f = cc._decorator,
      u = f.ccclass,
      s = f.property,
      p = function (t) {
        function e() {
          var e = null !== t && t.apply(this, arguments) || this;
          return e.musicOff = null, e.musicOn = null, e.effectOff = null, e.effectOn = null, e.musicSwitch = null, e.effectSwitch = null, e;
        }
        return r(e, t), e.prototype.onLoad = function () {
          this.initSwitch();
        }, e.prototype.start = function () {}, e.prototype.initSwitch = function () {
          var t = n.default.ins.IsBGMMute,
            e = n.default.ins.IsEffectMute;
          this.musicSwitch.spriteFrame = t ? this.musicOff : this.musicOn, this.effectSwitch.spriteFrame = e ? this.effectOff : this.effectOn;
        }, e.prototype.musicSwitchButton = function () {
          n.default.ins.IsBGMMute ? (n.default.ins.openBGM(), this.musicSwitch.spriteFrame = this.musicOn) : (n.default.ins.closeBGM(), this.musicSwitch.spriteFrame = this.musicOff);
        }, e.prototype.effecttSwitchButton = function () {
          n.default.ins.IsEffectMute ? (n.default.ins.openEffect(), this.effectSwitch.spriteFrame = this.effectOn) : (n.default.ins.closeEffect(), this.effectSwitch.spriteFrame = this.effectOff);
        }, o([s({
          type: cc.SpriteFrame
        })], e.prototype, "musicOff", void 0), o([s({
          type: cc.SpriteFrame
        })], e.prototype, "musicOn", void 0), o([s({
          type: cc.SpriteFrame
        })], e.prototype, "effectOff", void 0), o([s({
          type: cc.SpriteFrame
        })], e.prototype, "effectOn", void 0), o([s({
          type: cc.Sprite
        })], e.prototype, "musicSwitch", void 0), o([s({
          type: cc.Sprite
        })], e.prototype, "effectSwitch", void 0), o([u], e);
      }(cc.Component);
    i.default = p, cc._RF.pop();
  }, {
    "../../../scripts/common/module/soundsManager": void 0
  }]
}, {}, ["audioSwitch"]); 
 			});
 		define("src/scripts/resources/index.js", function(require, module, exports){ 			
"use strict";

(function r(e, n, t) {
  function i(u, f) {
    if (!n[u]) {
      if (!e[u]) {
        var _ = u.split("/");
        if (_ = _[_.length - 1], !e[_]) {
          var p = "function" == typeof __require && __require;
          if (!f && p) return p(_, !0);
          if (o) return o(_, !0);
          throw new Error("Cannot find module '" + u + "'");
        }
        u = _;
      }
      var a = n[u] = {
        exports: {}
      };
      e[u][0].call(a.exports, function (r) {
        return i(e[u][1][r] || r);
      }, a, a.exports, r, e, n, t);
    }
    return n[u].exports;
  }
  for (var o = "function" == typeof __require && __require, u = 0; u < t.length; u++) i(t[u]);
  return i;
})({}, {}, []); 
 			});
 		define("src/settings.js", function(require, module, exports){ 			
"use strict";

window._CCSettings = {
  platform: "wechatgame",
  groupList: ["default", "Bullet", "Enemy", "Soldier", "Hero"],
  collisionMatrix: [[false], [false, false, true], [false, true, false, true, true], [false, false, true, false], [false, false, true, false, false]],
  hasResourcesBundle: true,
  hasStartSceneBundle: false,
  remoteBundles: ["resources", "levelData", "prefabs"],
  subpackages: ["sounds"],
  launchScene: "db://assets/scenes/Main.fire",
  orientation: "landscape",
  server: "https://res2.hwei2wei.top/king/1.0.22/",
  jsList: [],
  bundleVers: {
    internal: "9147e",
    resources: "5d8e4",
    levelData: "8d71b",
    prefabs: "61dd6",
    sounds: "725e4",
    main: "c9694"
  }
}; 
 			});
 		var global = (function () { return this })();	if (!global && typeof GameGlobal !== 'undefined') global = GameGlobal;	var pluginInfoMap = {};	;	global.requirePlugin = global.requirePlugin || function(path) {		    var position = path.indexOf('/');    		var alias = '';    		var pagePath = '';    		if (position !== -1) {    		    alias = path.substr(0, position);    		    pagePath = path.substr(position + 1, path.length);    		}    		else {    		    alias = path;    		}    		if (pluginInfoMap.hasOwnProperty(alias)) {    		    var realPath = '';    		    if (pagePath.length === 0) {    		        realPath =  '__plugin__/' + pluginInfoMap[alias].appid;    		        return require(realPath);    		    } else {    		        realPath = '__plugin__/' + pluginInfoMap[alias].appid + '/' + pagePath;    		        return require(realPath);    		    }    		}    		else {    		    console.error('not found alias: ', alias);    		    throw new Error('Plugin ' + alias + ' is not defined.')    		}	};	define("game.js", function(require, module, exports){ 			
"use strict";

require('adapter-min.js');
__globalAdapter.init();
requirePlugin('cocos');
__globalAdapter.adaptEngine();
require('./ccRequire');
require('./src/settings');
// Introduce Cocos Service here
require('./main'); // TODO: move to common

// Adjust devicePixelRatio
cc.view._maxPixelRatio = 4;
if (cc.sys.platform !== cc.sys.WECHAT_GAME_SUB) {
  // Release Image objects after uploaded gl texture
  cc.macro.CLEANUP_IMAGE_CACHE = true;
}
window.boot(); 
 			}); 	require("game.js");
 	
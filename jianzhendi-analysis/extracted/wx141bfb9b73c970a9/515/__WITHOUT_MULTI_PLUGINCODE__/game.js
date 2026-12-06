
	define("@babel/runtime/helpers/Arrayincludes.js", function(require, module, exports){ 			
Array.prototype.includes||Object.defineProperty(Array.prototype,"includes",{value:function(r,e){if(null==this)throw new TypeError('"this" is null or not defined');var t=Object(this),n=t.length>>>0;if(0==n)return!1;for(var i,o,a=0|e,u=Math.max(0<=a?a:n-Math.abs(a),0);u<n;){if((i=t[u])===(o=r)||"number"==typeof i&&"number"==typeof o&&isNaN(i)&&isNaN(o))return!0;u++}return!1}}); 
 			});
 		define("@babel/runtime/helpers/Objectvalues.js", function(require, module, exports){ 			
Object.values||(Object.values=function(e){if(e!==Object(e))throw new TypeError("Object.values called on a non-object");var t,r=[];for(t in e)Object.prototype.hasOwnProperty.call(e,t)&&r.push(e[t]);return r}); 
 			});
 		define("@babel/runtime/helpers/arrayLikeToArray.js", function(require, module, exports){ 			
function _arrayLikeToArray(r,a){(null==a||a>r.length)&&(a=r.length);for(var e=0,n=new Array(a);e<a;e++)n[e]=r[e];return n}module.exports=_arrayLikeToArray; 
 			});
 		define("@babel/runtime/helpers/arrayWithHoles.js", function(require, module, exports){ 			
function _arrayWithHoles(r){if(Array.isArray(r))return r}module.exports=_arrayWithHoles; 
 			});
 		define("@babel/runtime/helpers/arrayWithoutHoles.js", function(require, module, exports){ 			
var arrayLikeToArray=require("./arrayLikeToArray");function _arrayWithoutHoles(r){if(Array.isArray(r))return arrayLikeToArray(r)}module.exports=_arrayWithoutHoles; 
 			});
 		define("@babel/runtime/helpers/assertThisInitialized.js", function(require, module, exports){ 			
function _assertThisInitialized(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}module.exports=_assertThisInitialized; 
 			});
 		define("@babel/runtime/helpers/classCallCheck.js", function(require, module, exports){ 			
function _classCallCheck(a,l){if(!(a instanceof l))throw new TypeError("Cannot call a class as a function")}module.exports=_classCallCheck; 
 			});
 		define("@babel/runtime/helpers/construct.js", function(require, module, exports){ 			
var setPrototypeOf=require("./setPrototypeOf"),isNativeReflectConstruct=require("./isNativeReflectConstruct");function _construct(t,e,r){return isNativeReflectConstruct()?module.exports=_construct=Reflect.construct.bind():module.exports=_construct=function(t,e,r){var o=[null];o.push.apply(o,e);var c=new(Function.bind.apply(t,o));return r&&setPrototypeOf(c,r.prototype),c},_construct.apply(null,arguments)}module.exports=_construct; 
 			});
 		define("@babel/runtime/helpers/createClass.js", function(require, module, exports){ 			
var toPropertyKey=require("./toPropertyKey");function _defineProperties(e,r){for(var t=0;t<r.length;t++){var o=r[t];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,toPropertyKey(o.key),o)}}function _createClass(e,r,t){return r&&_defineProperties(e.prototype,r),t&&_defineProperties(e,t),Object.defineProperty(e,"prototype",{writable:!1}),e}module.exports=_createClass; 
 			});
 		define("@babel/runtime/helpers/createForOfIteratorHelper.js", function(require, module, exports){ 			
var unsupportedIterableToArray=require("./unsupportedIterableToArray");function _createForOfIteratorHelper(r,e){var t="undefined"!=typeof Symbol&&r[Symbol.iterator]||r["@@iterator"];if(!t){if(Array.isArray(r)||(t=unsupportedIterableToArray(r))||e&&r&&"number"==typeof r.length){t&&(r=t);var n=0,o=function(){};return{s:o,n:function(){return n>=r.length?{done:!0}:{done:!1,value:r[n++]}},e:function(r){throw r},f:o}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var a,u=!0,i=!1;return{s:function(){t=t.call(r)},n:function(){var r=t.next();return u=r.done,r},e:function(r){i=!0,a=r},f:function(){try{u||null==t.return||t.return()}finally{if(i)throw a}}}}module.exports=_createForOfIteratorHelper; 
 			});
 		define("@babel/runtime/helpers/defineProperty.js", function(require, module, exports){ 			
var toPropertyKey=require("./toPropertyKey");function _defineProperty(e,r,t){return(r=toPropertyKey(r))in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}module.exports=_defineProperty; 
 			});
 		define("@babel/runtime/helpers/get.js", function(require, module, exports){ 			
var superPropBase=require("./superPropBase");function _get(){return"undefined"!=typeof Reflect&&Reflect.get?module.exports=_get=Reflect.get.bind():module.exports=_get=function(e,t,r){var o=superPropBase(e,t);if(o){var p=Object.getOwnPropertyDescriptor(o,t);return p.get?p.get.call(arguments.length<3?e:r):p.value}},_get.apply(this,arguments)}module.exports=_get; 
 			});
 		define("@babel/runtime/helpers/getPrototypeOf.js", function(require, module, exports){ 			
function _getPrototypeOf(t){return module.exports=_getPrototypeOf=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},_getPrototypeOf(t)}module.exports=_getPrototypeOf; 
 			});
 		define("@babel/runtime/helpers/inherits.js", function(require, module, exports){ 			
var setPrototypeOf=require("./setPrototypeOf");function _inherits(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&setPrototypeOf(e,t)}module.exports=_inherits; 
 			});
 		define("@babel/runtime/helpers/isNativeFunction.js", function(require, module, exports){ 			
function _isNativeFunction(n){return-1!==Function.toString.call(n).indexOf("[native code]")}module.exports=_isNativeFunction; 
 			});
 		define("@babel/runtime/helpers/isNativeReflectConstruct.js", function(require, module, exports){ 			
function _isNativeReflectConstruct(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(t){return!1}}module.exports=_isNativeReflectConstruct; 
 			});
 		define("@babel/runtime/helpers/iterableToArray.js", function(require, module, exports){ 			
function _iterableToArray(r){if("undefined"!=typeof Symbol&&null!=r[Symbol.iterator]||null!=r["@@iterator"])return Array.from(r)}module.exports=_iterableToArray; 
 			});
 		define("@babel/runtime/helpers/iterableToArrayLimit.js", function(require, module, exports){ 			
function _iterableToArrayLimit(r,e){var l=null==r?null:"undefined"!=typeof Symbol&&r[Symbol.iterator]||r["@@iterator"];if(null!=l){var t,n,i,a,u=[],o=!0,f=!1;try{if(i=(l=l.call(r)).next,0===e){if(Object(l)!==l)return;o=!1}else for(;!(o=(t=i.call(l)).done)&&(u.push(t.value),u.length!==e);o=!0);}catch(r){f=!0,n=r}finally{try{if(!o&&null!=l.return&&(a=l.return(),Object(a)!==a))return}finally{if(f)throw n}}return u}}module.exports=_iterableToArrayLimit; 
 			});
 		define("@babel/runtime/helpers/nonIterableRest.js", function(require, module, exports){ 			
function _nonIterableRest(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=_nonIterableRest; 
 			});
 		define("@babel/runtime/helpers/nonIterableSpread.js", function(require, module, exports){ 			
function _nonIterableSpread(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}module.exports=_nonIterableSpread; 
 			});
 		define("@babel/runtime/helpers/possibleConstructorReturn.js", function(require, module, exports){ 			
var _typeof=require("./typeof"),assertThisInitialized=require("./assertThisInitialized");function _possibleConstructorReturn(e,r){if(r&&("object"===_typeof(r)||"function"==typeof r))return r;if(void 0!==r)throw new TypeError("Derived constructors may only return object or undefined");return assertThisInitialized(e)}module.exports=_possibleConstructorReturn; 
 			});
 		define("@babel/runtime/helpers/regeneratorRuntime.js", function(require, module, exports){ 			
var t=require("./typeof");function r(){module.exports=r=function(){return e},module.exports.__esModule=!0,module.exports.default=module.exports;var e={},n=Object.prototype,o=n.hasOwnProperty,i=Object.defineProperty||function(t,r,e){t[r]=e.value},a="function"==typeof Symbol?Symbol:{},c=a.iterator||"@@iterator",u=a.asyncIterator||"@@asyncIterator",l=a.toStringTag||"@@toStringTag";function h(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{h({},"")}catch(t){h=function(t,r,e){return t[r]=e}}function f(t,r,e,n){var o=r&&r.prototype instanceof d?r:d,a=Object.create(o.prototype),c=new k(n||[]);return i(a,"_invoke",{value:E(t,e,c)}),a}function s(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}e.wrap=f;var p={};function d(){}function v(){}function y(){}var g={};h(g,c,(function(){return this}));var m=Object.getPrototypeOf,w=m&&m(m(G([])));w&&w!==n&&o.call(w,c)&&(g=w);var x=y.prototype=d.prototype=Object.create(g);function L(t){["next","throw","return"].forEach((function(r){h(t,r,(function(t){return this._invoke(r,t)}))}))}function b(r,e){function n(i,a,c,u){var l=s(r[i],r,a);if("throw"!==l.type){var h=l.arg,f=h.value;return f&&"object"==t(f)&&o.call(f,"__await")?e.resolve(f.__await).then((function(t){n("next",t,c,u)}),(function(t){n("throw",t,c,u)})):e.resolve(f).then((function(t){h.value=t,c(h)}),(function(t){return n("throw",t,c,u)}))}u(l.arg)}var a;i(this,"_invoke",{value:function(t,r){function o(){return new e((function(e,o){n(t,r,e,o)}))}return a=a?a.then(o,o):o()}})}function E(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return N()}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var c=_(a,e);if(c){if(c===p)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var u=s(t,r,e);if("normal"===u.type){if(n=e.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:e.done}}"throw"===u.type&&(n="completed",e.method="throw",e.arg=u.arg)}}}function _(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,_(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),p;var o=s(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,p;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,p):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,p)}function O(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function j(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function k(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(O,this),this.reset(!0)}function G(t){if(t){var r=t[c];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var e=-1,n=function r(){for(;++e<t.length;)if(o.call(t,e))return r.value=t[e],r.done=!1,r;return r.value=void 0,r.done=!0,r};return n.next=n}}return{next:N}}function N(){return{value:void 0,done:!0}}return v.prototype=y,i(x,"constructor",{value:y,configurable:!0}),i(y,"constructor",{value:v,configurable:!0}),v.displayName=h(y,l,"GeneratorFunction"),e.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===v||"GeneratorFunction"===(r.displayName||r.name))},e.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,h(t,l,"GeneratorFunction")),t.prototype=Object.create(x),t},e.awrap=function(t){return{__await:t}},L(b.prototype),h(b.prototype,u,(function(){return this})),e.AsyncIterator=b,e.async=function(t,r,n,o,i){void 0===i&&(i=Promise);var a=new b(f(t,r,n,o),i);return e.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},L(x),h(x,l,"Generator"),h(x,c,(function(){return this})),h(x,"toString",(function(){return"[object Generator]"})),e.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},e.values=G,k.prototype={constructor:k,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(j),!t)for(var r in this)"t"===r.charAt(0)&&o.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function e(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var n=this.tryEntries.length-1;n>=0;--n){var i=this.tryEntries[n],a=i.completion;if("root"===i.tryLoc)return e("end");if(i.tryLoc<=this.prev){var c=o.call(i,"catchLoc"),u=o.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return e(i.catchLoc,!0);if(this.prev<i.finallyLoc)return e(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return e(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return e(i.finallyLoc)}}}},abrupt:function(t,r){for(var e=this.tryEntries.length-1;e>=0;--e){var n=this.tryEntries[e];if(n.tryLoc<=this.prev&&o.call(n,"finallyLoc")&&this.prev<n.finallyLoc){var i=n;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),p},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),j(e),p}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;j(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:G(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},e}module.exports=r,module.exports.__esModule=!0,module.exports.default=module.exports;
 
 			});
 		define("@babel/runtime/helpers/setPrototypeOf.js", function(require, module, exports){ 			
function _setPrototypeOf(t,e){return module.exports=_setPrototypeOf=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(t,e){return t.__proto__=e,t},_setPrototypeOf(t,e)}module.exports=_setPrototypeOf; 
 			});
 		define("@babel/runtime/helpers/slicedToArray.js", function(require, module, exports){ 			
var arrayWithHoles=require("./arrayWithHoles"),iterableToArrayLimit=require("./iterableToArrayLimit"),unsupportedIterableToArray=require("./unsupportedIterableToArray"),nonIterableRest=require("./nonIterableRest");function _slicedToArray(r,e){return arrayWithHoles(r)||iterableToArrayLimit(r,e)||unsupportedIterableToArray(r,e)||nonIterableRest()}module.exports=_slicedToArray; 
 			});
 		define("@babel/runtime/helpers/superPropBase.js", function(require, module, exports){ 			
var getPrototypeOf=require("./getPrototypeOf");function _superPropBase(e,r){for(;!Object.prototype.hasOwnProperty.call(e,r)&&null!==(e=getPrototypeOf(e)););return e}module.exports=_superPropBase; 
 			});
 		define("@babel/runtime/helpers/toConsumableArray.js", function(require, module, exports){ 			
var arrayWithoutHoles=require("./arrayWithoutHoles"),iterableToArray=require("./iterableToArray"),unsupportedIterableToArray=require("./unsupportedIterableToArray"),nonIterableSpread=require("./nonIterableSpread");function _toConsumableArray(r){return arrayWithoutHoles(r)||iterableToArray(r)||unsupportedIterableToArray(r)||nonIterableSpread()}module.exports=_toConsumableArray; 
 			});
 		define("@babel/runtime/helpers/toPrimitive.js", function(require, module, exports){ 			
var _typeof=require("./typeof");function _toPrimitive(r,t){if("object"!==_typeof(r)||null===r)return r;var e=r[Symbol.toPrimitive];if(void 0!==e){var i=e.call(r,t||"default");if("object"!==_typeof(i))return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(r)}module.exports=_toPrimitive; 
 			});
 		define("@babel/runtime/helpers/toPropertyKey.js", function(require, module, exports){ 			
var _typeof=require("./typeof"),toPrimitive=require("./toPrimitive");function _toPropertyKey(r){var t=toPrimitive(r,"string");return"symbol"===_typeof(t)?t:String(t)}module.exports=_toPropertyKey; 
 			});
 		define("@babel/runtime/helpers/typeof.js", function(require, module, exports){ 			
function _typeof(o){return module.exports=_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			});
 		define("@babel/runtime/helpers/unsupportedIterableToArray.js", function(require, module, exports){ 			
var arrayLikeToArray=require("./arrayLikeToArray");function _unsupportedIterableToArray(r,e){if(r){if("string"==typeof r)return arrayLikeToArray(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);return"Object"===t&&r.constructor&&(t=r.constructor.name),"Map"===t||"Set"===t?Array.from(r):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?arrayLikeToArray(r,e):void 0}}module.exports=_unsupportedIterableToArray; 
 			});
 		define("@babel/runtime/helpers/wrapNativeSuper.js", function(require, module, exports){ 			
var getPrototypeOf=require("./getPrototypeOf"),setPrototypeOf=require("./setPrototypeOf"),isNativeFunction=require("./isNativeFunction"),construct=require("./construct");function _wrapNativeSuper(t){var e="function"==typeof Map?new Map:void 0;return module.exports=_wrapNativeSuper=function(t){if(null===t||!isNativeFunction(t))return t;if("function"!=typeof t)throw new TypeError("Super expression must either be null or a function");if(void 0!==e){if(e.has(t))return e.get(t);e.set(t,r)}function r(){return construct(t,arguments,getPrototypeOf(this).constructor)}return r.prototype=Object.create(t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),setPrototypeOf(r,t)},_wrapNativeSuper(t)}module.exports=_wrapNativeSuper; 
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
        throw (n = new Error("Cannot find module '" + t + "'")).code = "MODULE_NOT_FOUND", n;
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

    var r = window.fsUtils,
      o = r.getUserDataPath,
      i = r.readJsonSync,
      c = r.makeDirSync,
      a = r.writeFileSync,
      s = r.copyFile,
      l = r.downloadFile,
      u = r.writeFile,
      f = r.deleteFile,
      d = r.rmdirSync,
      p = r.unzip,
      h = r.isOutOfStorage,
      m = !1,
      y = null,
      g = !1,
      v = [],
      b = [],
      w = !1,
      _ = 0,
      E = /^https?:\/\/.*/;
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
        t instanceof Error || !t.version ? (t instanceof Error || d(this.cacheDir, !0), this.cachedFiles = new cc.AssetManager.Cache(), c(this.cacheDir, !0), a(e, JSON.stringify({
          files: this.cachedFiles._map,
          version: this.version
        }), "utf8")) : this.cachedFiles = new cc.AssetManager.Cache(t.files), this.tempFiles = new cc.AssetManager.Cache();
      },
      updateLastTime: function updateLastTime(e) {
        this.cachedFiles.has(e) && (this.cachedFiles.get(e).lastTime = Date.now());
      },
      _write: function _write() {
        g = !(y = null), u(this.cacheDir + "/" + this.cachedFileName, JSON.stringify({
          files: this.cachedFiles._map,
          version: this.version
        }), "utf8", function () {
          g = !1;
          for (var e = 0, t = b.length; e < t; e++) b[e]();
          b.length = 0, b.push.apply(b, v), v.length = 0;
        });
      },
      writeCacheFile: function writeCacheFile(e) {
        y ? e && b.push(e) : (y = setTimeout(this._write.bind(this), this.writeFileInterval), !0 === g ? e && v.push(e) : e && b.push(e));
      },
      _cache: function _cache() {
        var t,
          n = this;
        for (t in this.cacheQueue) {
          var e = function e(_e) {
              if (m = !1, _e) {
                if (h(_e.message)) return n.outOfStorage = !0, void (n.autoClear && n.clearLRU());
              } else n.cachedFiles.add(t, {
                bundle: a,
                url: u,
                lastTime: c
              }), delete n.cacheQueue[t], n.writeCacheFile();
              cc.js.isEmptyObject(n.cacheQueue) || (m = !0, setTimeout(n._cache.bind(n), n.cacheInterval));
            },
            r = this.cacheQueue[t],
            o = r.srcUrl,
            i = r.isCopy,
            a = r.cacheBundleRoot,
            c = Date.now().toString(),
            u = "",
            u = (a ? "".concat(this.cacheDir, "/").concat(a, "/") : "".concat(this.cacheDir, "/")).concat(c).concat(_++).concat(cc.path.extname(t));
          return void (i ? s(o, u, e) : l(o, u, null, e));
        }
        m = !1;
      },
      cacheFile: function cacheFile(e, t, n, r, o) {
        !(n = void 0 !== n ? n : this.cacheEnabled) || this.cacheQueue[e] || this.cachedFiles.has(e) || (this.cacheQueue[e] = {
          srcUrl: t,
          cacheBundleRoot: r,
          isCopy: o
        }, m || (m = !0, this.outOfStorage ? m = !1 : setTimeout(this._cache.bind(this), this.cacheInterval)));
      },
      clearCache: function clearCache() {
        var t = this;
        d(this.cacheDir, !0), this.cachedFiles = new cc.AssetManager.Cache(), c(this.cacheDir, !0);
        var e = this.cacheDir + "/" + this.cachedFileName;
        this.outOfStorage = !1, a(e, JSON.stringify({
          files: this.cachedFiles._map,
          version: this.version
        }), "utf8"), cc.assetManager.bundles.forEach(function (e) {
          E.test(e.base) && t.makeBundleFolder(e.name);
        });
      },
      clearLRU: function clearLRU() {
        if (!w) {
          w = !0;
          var n = [],
            r = this;
          if (this.cachedFiles.forEach(function (t, e) {
            "internal" !== t.bundle && (r._isZipFile(e) && cc.assetManager.bundles.find(function (e) {
              return -1 !== e.base.indexOf(t.url);
            }) || n.push({
              originUrl: e,
              url: t.url,
              lastTime: t.lastTime
            }));
          }), n.sort(function (e, t) {
            return e.lastTime - t.lastTime;
          }), n.length = Math.floor(n.length / 3), 0 !== n.length) {
            for (var e = 0, t = n.length; e < t; e++) this.cachedFiles.remove(n[e].originUrl);
            this.writeCacheFile(function () {
              setTimeout(function e() {
                var t = n.pop();
                r._isZipFile(t.originUrl) ? (d(t.url, !0), r._deleteFileCB()) : f(t.url, r._deleteFileCB.bind(r)), 0 < n.length ? setTimeout(e, r.deleteInterval) : w = !1;
              }, r.deleteInterval);
            });
          }
        }
      },
      removeCache: function removeCache(e) {
        var t, n;
        this.cachedFiles.has(e) && (n = (t = this).cachedFiles.remove(e).url, this.writeCacheFile(function () {
          t._isZipFile(e) ? (d(n, !0), t._deleteFileCB()) : f(n, t._deleteFileCB.bind(t));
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
          i = "".concat(this.cacheDir, "/").concat(n, "/").concat(o).concat(_++),
          a = this;
        c(i, !0), p(e, i, function (e) {
          return e ? (d(i, !0), h(e.message) && (a.outOfStorage = !0, a.autoClear && a.clearLRU()), void (r && r(e))) : (a.cachedFiles.add(t, {
            bundle: n,
            url: i,
            lastTime: o
          }), a.writeCacheFile(), void (r && r(null, i)));
        });
      },
      _isZipFile: function _isZipFile(e) {
        return ".zip" === e.slice(-4);
      }
    };
  }, {}],
  3: [function (e, t, n) {
    "use strict";

    var r,
      s,
      l = e("../cache-manager"),
      o = window.fsUtils,
      f = o.fs,
      d = o.downloadFile,
      i = o.readText,
      a = o.readArrayBuffer,
      c = o.readJson,
      p = o.loadSubpackage,
      h = o.getUserDataPath,
      u = o.exists,
      m = /^https?:\/\/.*/,
      y = {},
      g = cc.assetManager.downloader,
      v = cc.assetManager.parser,
      e = cc.assetManager.presets,
      b = __globalAdapter.isSubContext;
    g.maxConcurrency = 8, g.maxRequestsPerFrame = 64, e.scene.maxConcurrency = 10, e.scene.maxRequestsPerFrame = 64;
    var w = {},
      _ = {};
    function E(e, t, n) {
      "function" == typeof t && (n = t, t = null), m.test(e) ? n && n(new Error("Can not load remote scripts")) : (__cocos_require__(e), n && n(null));
    }
    function x(e, t, n) {
      "function" == typeof t && (n = t, t = null);
      var t = cc.sys;
      (t = (t.platform === t.TAOBAO ? window.document : document).createElement("audio")).src = e, n && n(null, t);
    }
    function S(r, t, o, e, i) {
      var n = L(r, o);
      n.inLocal ? t(n.url, o, i) : n.inCache ? (l.updateLastTime(r), t(n.url, o, function (e, t) {
        e && l.removeCache(r), i(e, t);
      })) : d(r, null, o.header, e, function (e, n) {
        e ? i(e, null) : t(n, o, function (e, t) {
          e || (l.tempFiles.add(r, n), l.cacheFile(r, n, o.cacheEnabled, o.__cacheBundleRoot__, !0)), i(e, t);
        });
      });
    }
    function O(e, t, n) {
      a(e, n);
    }
    function T(e, t, n) {
      i(e, n);
    }
    function N(e, t, n) {
      c(e, n);
    }
    var M = b ? function (e, t, n) {
        e = (e = L(e, t).url).slice(r.length + 1);
        e = __cocos_require__(cc.path.changeExtname(e, ".js"));
        n && n(null, e);
      } : function (e, t, n) {
        S(e, N, t, t.onFileProgress, n);
      },
      o = b ? function (e, t, n) {
        n(null, "Arial");
      } : function (e, t, n) {
        n(null, __globalAdapter.loadFont(e) || "Arial");
      };
    function A(t, e, n) {
      u(t, function (e) {
        e ? n(null, t) : n(new Error("file ".concat(t, " does not exist!")));
      });
    }
    function C(e, t, n) {
      S(e, A, t, t.onFileProgress, n);
    }
    function P(e, n, r) {
      a(e, function (e, t) {
        return e ? r(e) : void I(t, n, r);
      });
    }
    function D(e, n, r) {
      a(e, function (e, t) {
        return e ? r(e) : void j(t, n, r);
      });
    }
    var I = v.parsePVRTex,
      j = v.parsePKMTex;
    e = b ? function (e, t, n) {
      n(null, e = L(e, t).url);
    } : C;
    g.downloadDomAudio = x, g.downloadScript = E, v.parsePVRTex = P, v.parsePKMTex = D, g.register({
      ".js": E,
      ".mp3": C,
      ".ogg": C,
      ".wav": C,
      ".m4a": C,
      ".png": e,
      ".jpg": e,
      ".bmp": e,
      ".jpeg": e,
      ".gif": e,
      ".ico": e,
      ".tiff": e,
      ".image": e,
      ".webp": e,
      ".pvr": C,
      ".pkm": C,
      ".font": C,
      ".eot": C,
      ".ttf": C,
      ".woff": C,
      ".svg": C,
      ".ttc": C,
      ".txt": C,
      ".xml": C,
      ".vsh": C,
      ".fsh": C,
      ".atlas": C,
      ".tmx": C,
      ".tsx": C,
      ".plist": C,
      ".fnt": C,
      ".json": M,
      ".ExportJson": C,
      ".binary": C,
      ".bin": C,
      ".dbbin": C,
      ".skel": C,
      ".mp4": C,
      ".avi": C,
      ".mov": C,
      ".mpg": C,
      ".mpeg": C,
      ".rm": C,
      ".rmvb": C,
      bundle: function bundle(e, t, a) {
        var n,
          c,
          r = cc.path.basename(e),
          o = t.version || cc.assetManager.downloader.bundleVers[r];
        if (w[r]) {
          var i = "subpackages/".concat(r, "/config.").concat(o ? o + "." : "", "json"),
            u = function u() {
              M(i, t, function (e, t) {
                t && (t.base = "subpackages/".concat(r, "/")), a(e, t);
              });
            };
          if (y[r]) return u();
          p(r, t.onFileProgress, function (e) {
            e ? a(e, null) : (y[r] = !0, u());
          });
        } else {
          m.test(e) || !b && e.startsWith(h()) ? (c = e, n = "src/scripts/".concat(r, "/index.js"), l.makeBundleFolder(r)) : _[r] ? (c = "".concat(s, "remote/").concat(r), n = "src/scripts/".concat(r, "/index.js"), l.makeBundleFolder(r)) : (c = "assets/".concat(r), n = "assets/".concat(r, "/index.js")), __cocos_require__(n), t.__cacheBundleRoot__ = r;
          i = "".concat(c, "/config.").concat(o ? o + "." : "", "json");
          M(i, t, function (e, n) {
            var r, o, i;
            e ? a && a(e) : n.isZip ? (e = n.zipVersion, e = "".concat(c, "/res.").concat(e ? e + "." : "", "zip"), r = e, o = t, i = function i(e, t) {
              e ? a && a(e) : (n.base = t + "/res/", (e = cc.sys).platform !== e.ALIPAY_GAME || e.os !== e.OS_ANDROID || f.accessSync({
                path: t = t + "res/"
              }) && (n.base = t), a && a(null, n));
            }, (e = l.cachedFiles.get(r)) ? (l.updateLastTime(r), i && i(null, e.url)) : m.test(r) ? d(r, null, o.header, o.onFileProgress, function (e, t) {
              e ? i && i(e) : l.unzipAndCacheBundle(r, t, o.__cacheBundleRoot__, i);
            }) : l.unzipAndCacheBundle(r, r, o.__cacheBundleRoot__, i)) : (n.base = c + "/", a && a(null, n));
          });
        }
      },
      default: function _default(e, t, n) {
        S(e, T, t, t.onFileProgress, n);
      }
    }), v.register({
      ".png": g.downloadDomImage,
      ".jpg": g.downloadDomImage,
      ".bmp": g.downloadDomImage,
      ".jpeg": g.downloadDomImage,
      ".gif": g.downloadDomImage,
      ".ico": g.downloadDomImage,
      ".tiff": g.downloadDomImage,
      ".image": g.downloadDomImage,
      ".webp": g.downloadDomImage,
      ".pvr": P,
      ".pkm": D,
      ".font": o,
      ".eot": o,
      ".ttf": o,
      ".woff": o,
      ".svg": o,
      ".ttc": o,
      ".mp3": x,
      ".ogg": x,
      ".wav": x,
      ".m4a": x,
      ".txt": T,
      ".xml": T,
      ".vsh": T,
      ".fsh": T,
      ".atlas": T,
      ".tmx": T,
      ".tsx": T,
      ".fnt": T,
      ".plist": function plist(e, t, r) {
        i(e, function (e, t) {
          var n = null;
          e || (n = cc.plistParser.parse(t)) || (e = new Error("parse failed")), r && r(e, n);
        });
      },
      ".binary": O,
      ".bin": O,
      ".dbbin": O,
      ".skel": O,
      ".ExportJson": N
    });
    var R,
      L = b ? function (e, t) {
        return {
          url: e = !m.test(e) ? r + "/" + e : e
        };
      } : function (e, t) {
        var n = !1,
          r = !1;
        return !e.startsWith(h()) && m.test(e) ? t.reload || ((t = l.cachedFiles.get(e)) ? (r = !0, e = t.url) : (t = l.tempFiles.get(e)) && (n = !0, e = t)) : n = !0, {
          url: e,
          inLocal: n,
          inCache: r
        };
      };
    b ? (R = cc.assetManager.init, cc.assetManager.init = function (e) {
      R.call(cc.assetManager, e), r = e.subContextRoot || "";
    }) : (cc.assetManager.transformPipeline.append(function (e) {
      for (var t = e.output = e.input, n = 0, r = t.length; n < r; n++) {
        var o = t[n],
          i = o.options;
        o.config ? i.__cacheBundleRoot__ = o.config.name : "bundle" !== o.ext && (i.cacheEnabled = void 0 !== i.cacheEnabled && i.cacheEnabled);
      }
    }), R = cc.assetManager.init, cc.assetManager.init = function (e) {
      R.call(cc.assetManager, e), e.subpackages && e.subpackages.forEach(function (e) {
        return w[e] = "subpackages/" + e;
      }), e.remoteBundles && e.remoteBundles.forEach(function (e) {
        return _[e] = !0;
      }), (s = e.server || "") && !s.endsWith("/") && (s += "/"), l.init();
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
        e && e.offEnded && this._onended._binded && (this._onended._binded = !1, e.offEnded && e.offEnded(this._onended));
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
          t.onKeyboardComplete && t.onKeyboardComplete();
        }, e.onKeyboardComplete = function () {
          n._editing = !1, u = null, n._unregisterKeyboardEvent(), r.editBoxEditingDidEnded();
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
          e._paused || (e._intervalId = window.requestAnimFrame(_t), 30 === i && !__globalAdapter.setPreferredFramesPerSecond && (o = !o) || r.mainLoop());
        }, e._intervalId = window.requestAnimFrame(_t), e._paused = !1);
      },
      _initRenderer: function _initRenderer() {
        var e, t;
        this._rendererInitialized || ((t = cc.sys).platform === t.TAOBAO ? this.frame = this.container = window.document.createElement("DIV") : this.frame = this.container = document.createElement("DIV"), e = __globalAdapter.isSubContext ? window.sharedCanvas || __globalAdapter.getSharedCanvas() : t.platform === t.TAOBAO ? window.canvas : canvas, this.canvas = e, this._determineRenderType(), this.renderType === this.RENDER_TYPE_WEBGL && (t = {
          stencil: !0,
          antialias: cc.macro.ENABLE_WEBGL_ANTIALIAS,
          alpha: cc.macro.ENABLE_TRANSPARENT_CANVAS,
          preserveDrawingBuffer: !1
        }, o.initWebGL(e, t), this._renderContext = o.device._gl, !cc.macro.CLEANUP_IMAGE_CACHE && a && (a.enabled = !0)), this._renderContext || (this.renderType = this.RENDER_TYPE_CANVAS, o.initCanvas(e), this._renderContext = o.device._ctx), this._rendererInitialized = !0);
      },
      _initEvents: function _initEvents() {
        this.config.registerSystemEvent && r.registerSystemEvent(this.canvas);
        var t = !1;
        __globalAdapter.onAudioInterruptionEnd && __globalAdapter.onAudioInterruptionEnd(function () {
          cc.audioEngine && cc.audioEngine._restore();
        }), __globalAdapter.onAudioInterruptionBegin && __globalAdapter.onAudioInterruptionBegin(function () {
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
        o = t.platform || "iOS";
      e.isNative = !1, e.isBrowser = !1, e.isMobile = !0, e.language = n.substr(0, 2), e.languageCode = n.toLowerCase(), "android" === (o = o.toLowerCase()) ? e.os = e.OS_ANDROID : "ios" === o && (e.os = e.OS_IOS);
      var r = r.toLowerCase(),
        o = /[\d\.]+/.exec(r = "android p" === r ? "android p 9.0" : r);
      e.osVersion = o ? o[0] : r, e.osMainVersion = parseInt(e.osVersion), e.browserType = null, e.browserVersion = null, o = t.windowWidth, r = t.windowHeight, t = t.pixelRatio || 1, e.windowPixelResolution = {
        width: t * o,
        height: t * r
      }, e.localStorage = window.localStorage, t = !__globalAdapter.isSubContext, r = !1;
      try {
        r = document.createElement("canvas").toDataURL("image/webp").startsWith("data:image/webp");
      } catch (e) {}
      e.capabilities = {
        canvas: !0,
        opengl: !!t,
        webp: r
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
        e.isRetinaEnabled() && (r = e._devicePixelRatio = Math.min(e._maxPixelRatio, window.devicePixelRatio || 1)), __globalAdapter.isSubContext || (n *= r, (e = cc.game.canvas).width === (t *= r) && e.height === n || (e.width = t, e.height = n));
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

    t.exports = {
      cloneMethod: function cloneMethod(e, t, n, r) {
        t[n] && (e[r = r || n] = t[n].bind(t));
      }
    };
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
        u = /\/x?html?$/.test(t),
        t = u ? p.entityMap : {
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
      }(i, o, a), r.domBuilder = n.domBuilder || o, u && (c[""] = "http://www.w3.org/1999/xhtml"), c.xml = c.xml || "http://www.w3.org/XML/1998/namespace", e ? r.parse(e, c, t) : r.errorHandler.error("invalid doc source"), o.doc;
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
        t = this.doc.createProcessingInstruction(e, t);
        this.locator && l(this.locator, t), d(this, t);
      },
      ignorableWhitespace: function ignorableWhitespace(e, t, n) {},
      characters: function characters(e, t, n) {
        var r;
        (e = o.apply(this, arguments)) && (r = this.cdata ? this.doc.createCDATASection(e) : this.doc.createTextNode(e), this.currentElement ? this.currentElement.appendChild(r) : /^\s*$/.test(e) && this.doc.appendChild(r), this.locator && l(this.locator, r));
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
        r && r.createDocumentType && (n = r.createDocumentType(e, t, n), this.locator && l(this.locator, n), d(this, n));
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
  20: [function (e, t, n) {
    "use strict";

    function d(e) {
      return (d = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (e) {
        return _typeof2(e);
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : _typeof2(e);
      })(e);
    }
    function r(e, t) {
      for (var n in e) t[n] = e[n];
    }
    function o(e, t) {
      var n = e.prototype;
      if (!(n instanceof t)) {
        var r,
          o = function o() {};
        for (r in o.prototype = t.prototype, o = new o(), n) o[r] = n[r];
        e.prototype = n = o;
      }
      n.constructor != e && ("function" != typeof e && console.error("unknow Class:" + e), n.constructor = e);
    }
    var i,
      a = {},
      c = (a.ELEMENT_NODE = 1, a.ATTRIBUTE_NODE = 2, a.TEXT_NODE = 3, a.CDATA_SECTION_NODE = 4, a.ENTITY_REFERENCE_NODE = 5, a.ENTITY_NODE = 6, a.PROCESSING_INSTRUCTION_NODE = 7, a.COMMENT_NODE = 8, a.DOCUMENT_NODE = 9, a.DOCUMENT_TYPE_NODE = 10, a.DOCUMENT_FRAGMENT_NODE = 11, a.NOTATION_NODE = 12, {}),
      u = {};
    c.INDEX_SIZE_ERR = (u[1] = "Index size error", 1), c.DOMSTRING_SIZE_ERR = (u[2] = "DOMString size error", 2), c.HIERARCHY_REQUEST_ERR = (u[3] = "Hierarchy request error", 3), c.WRONG_DOCUMENT_ERR = (u[4] = "Wrong document", 4), c.INVALID_CHARACTER_ERR = (u[5] = "Invalid character", 5), c.NO_DATA_ALLOWED_ERR = (u[6] = "No data allowed", 6), c.NO_MODIFICATION_ALLOWED_ERR = (u[7] = "No modification allowed", 7), c.NOT_FOUND_ERR = (u[8] = "Not found", 8), c.NOT_SUPPORTED_ERR = (u[9] = "Not supported", 9), c.INUSE_ATTRIBUTE_ERR = (u[10] = "Attribute in use", 10), c.INVALID_STATE_ERR = (u[11] = "Invalid state", 11), c.SYNTAX_ERR = (u[12] = "Syntax error", 12), c.INVALID_MODIFICATION_ERR = (u[13] = "Invalid modification", 13), c.NAMESPACE_ERR = (u[14] = "Invalid namespace", 14), c.INVALID_ACCESS_ERR = (u[15] = "Invalid access", 15);
    function s(e, t) {
      var n;
      return t instanceof Error ? n = t : (n = this, Error.call(this, u[e]), this.message = u[e], Error.captureStackTrace && Error.captureStackTrace(this, s)), n.code = e, t && (this.message = this.message + ": " + t), n;
    }
    function p() {}
    function l(e, t) {
      this._node = e, this._refresh = t, f(this);
    }
    function f(e) {
      var t = e._node._inc || e._node.ownerDocument._inc;
      if (e._inc != t) {
        var n,
          r = e._refresh(e._node);
        for (n in W(e, "length", r.length), r) e[n] = r[n];
        e._inc = t;
      }
    }
    function h() {}
    function m(e, t) {
      for (var n = e.length; n--;) if (e[n] === t) return n;
    }
    function y(e, t, n, r) {
      r ? t[m(t, r)] = n : t[t.length++] = n, !e || (t = (n.ownerElement = e).ownerDocument) && (r && x(t, e, r), e = e, n = n, (t = t) && t._inc++, "http://www.w3.org/2000/xmlns/" == n.namespaceURI && (e._nsMap[n.prefix ? n.localName : ""] = n.value));
    }
    function g(e, t, n) {
      var r = m(t, n);
      if (!(0 <= r)) throw s(8, new Error(e.tagName + "@" + n));
      for (var o, i = t.length - 1; r < i;) t[r] = t[++r];
      t.length = i, !e || (o = e.ownerDocument) && (x(o, e, n), n.ownerElement = null);
    }
    function v(e) {
      if (this._features = {}, e) for (var t in e) this._features = e[t];
    }
    function b() {}
    function w(e) {
      return ("<" == e ? "&lt;" : ">" == e && "&gt;") || "&" == e && "&amp;" || '"' == e && "&quot;" || "&#" + e.charCodeAt() + ";";
    }
    function _(e, t) {
      if (t(e)) return 1;
      if (e = e.firstChild) do {
        if (_(e, t)) return 1;
      } while (e = e.nextSibling);
    }
    function E() {}
    function x(e, t, n) {
      e && e._inc++, "http://www.w3.org/2000/xmlns/" == n.namespaceURI && delete t._nsMap[n.prefix ? n.localName : ""];
    }
    function S(e, t, n) {
      if (e && e._inc) {
        e._inc++;
        var r = t.childNodes;
        if (n) r[r.length++] = n;else {
          for (var o = t.firstChild, i = 0; o;) o = (r[i++] = o).nextSibling;
          r.length = i;
        }
      }
    }
    function O(e, t) {
      var n = t.previousSibling,
        r = t.nextSibling;
      return n ? n.nextSibling = r : e.firstChild = r, r ? r.previousSibling = n : e.lastChild = n, S(e.ownerDocument, e), t;
    }
    function T(e, t, n) {
      var r = t.parentNode;
      if (r && r.removeChild(t), 11 === t.nodeType) {
        var o = t.firstChild;
        if (null == o) return t;
        var i = t.lastChild;
      } else o = i = t;
      r = n ? n.previousSibling : e.lastChild;
      for (o.previousSibling = r, i.nextSibling = n, r ? r.nextSibling = o : e.firstChild = o, null == n ? e.lastChild = i : n.previousSibling = i; o.parentNode = e, o !== i && (o = o.nextSibling););
      return S(e.ownerDocument || e, e), 11 == t.nodeType && (t.firstChild = t.lastChild = null), t;
    }
    function N() {
      this._nsMap = {};
    }
    function M() {}
    function A() {}
    function C() {}
    function P() {}
    function D() {}
    function I() {}
    function j() {}
    function R() {}
    function L() {}
    function k() {}
    function F() {}
    function H() {}
    function B(e, t) {
      var n,
        r = [],
        o = 9 == this.nodeType && this.documentElement || this,
        i = o.prefix,
        a = o.namespaceURI;
      return V(this, r, e, t, n = a && null == i && null == (i = o.lookupPrefix(a)) ? [{
        namespace: a,
        prefix: null
      }] : n), r.join("");
    }
    function U(e, t, n) {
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
    function V(e, t, n, r, o) {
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
          for (var l, f, d, s = 0; s < a; s++) U(l = i.item(s), 0, o) && (f = l.prefix || "", d = l.namespaceURI, t.push(f ? " xmlns:" + f : " xmlns", '="', d, '"'), o.push({
            prefix: f,
            namespace: d
          })), V(l, t, n, r, o);
          if (U(e, 0, o) && (f = e.prefix || "", d = e.namespaceURI, t.push(f ? " xmlns:" + f : " xmlns", '="', d, '"'), o.push({
            prefix: f,
            namespace: d
          })), c || n && !/^(?:meta|link|img|br|hr|input)$/i.test(u)) {
            if (t.push(">"), n && /^script$/i.test(u)) for (; c;) c.data ? t.push(c.data) : V(c, t, n, r, o), c = c.nextSibling;else for (; c;) V(c, t, n, r, o), c = c.nextSibling;
            t.push("</", u, ">");
          } else t.push("/>");
          return;
        case 9:
        case 11:
          for (c = e.firstChild; c;) V(c, t, n, r, o), c = c.nextSibling;
          return;
        case 2:
          return t.push(" ", e.name, '="', e.value.replace(/[<&"]/g, w), '"');
        case 3:
          return t.push(e.data.replace(/[<&]/g, w));
        case 4:
          return t.push("<![CDATA[", e.data, "]]>");
        case 8:
          return t.push("\x3c!--", e.data, "--\x3e");
        case 10:
          var p = e.publicId,
            u = e.systemId;
          return t.push("<!DOCTYPE ", e.name), void (p ? (t.push(' PUBLIC "', p), u && "." != u && t.push('" "', u), t.push('">')) : u && "." != u ? t.push(' SYSTEM "', u, '">') : ((u = e.internalSubset) && t.push(" [", u, "]"), t.push(">")));
        case 7:
          return t.push("<?", e.target, " ", e.data, "?>");
        case 5:
          return t.push("&", e.nodeName, ";");
        default:
          t.push("??", e.nodeName);
      }
    }
    function W(e, t, n) {
      e[t] = n;
    }
    s.prototype = Error.prototype, r(c, s), p.prototype = {
      length: 0,
      item: function item(e) {
        return this[e] || null;
      },
      toString: function toString(e, t) {
        for (var n = [], r = 0; r < this.length; r++) V(this[r], n, e, t);
        return n.join("");
      }
    }, l.prototype.item = function (e) {
      return f(this), this[e];
    }, o(l, p), h.prototype = {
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
        if (t && t != this._ownerElement) throw new s(10);
        t = this.getNamedItem(e.nodeName);
        return y(this._ownerElement, this, e, t), t;
      },
      setNamedItemNS: function setNamedItemNS(e) {
        var t = e.ownerElement;
        if (t && t != this._ownerElement) throw new s(10);
        return t = this.getNamedItemNS(e.namespaceURI, e.localName), y(this._ownerElement, this, e, t), t;
      },
      removeNamedItem: function removeNamedItem(e) {
        e = this.getNamedItem(e);
        return g(this._ownerElement, this, e), e;
      },
      removeNamedItemNS: function removeNamedItemNS(e, t) {
        t = this.getNamedItemNS(e, t);
        return g(this._ownerElement, this, t), t;
      },
      getNamedItemNS: function getNamedItemNS(e, t) {
        for (var n = this.length; n--;) {
          var r = this[n];
          if (r.localName == t && r.namespaceURI == e) return r;
        }
        return null;
      }
    }, v.prototype = {
      hasFeature: function hasFeature(e, t) {
        e = this._features[e.toLowerCase()];
        return !(!e || t && !(t in e));
      },
      createDocument: function createDocument(e, t, n) {
        var r = new E();
        return r.implementation = this, r.childNodes = new p(), (r.doctype = n) && r.appendChild(n), t && (t = r.createElementNS(e, t), r.appendChild(t)), r;
      },
      createDocumentType: function createDocumentType(e, t, n) {
        var r = new I();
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
        return T(this, e, t);
      },
      replaceChild: function replaceChild(e, t) {
        this.insertBefore(e, t), t && this.removeChild(t);
      },
      removeChild: function removeChild(e) {
        return O(this, e);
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
    }, r(a, b), r(a, b.prototype), E.prototype = {
      nodeName: "#document",
      nodeType: 9,
      doctype: null,
      documentElement: null,
      _inc: 1,
      insertBefore: function insertBefore(e, t) {
        if (11 != e.nodeType) return null == this.documentElement && 1 == e.nodeType && (this.documentElement = e), T(this, e, t), e.ownerDocument = this, e;
        for (var n = e.firstChild; n;) {
          var r = n.nextSibling;
          this.insertBefore(n, t), n = r;
        }
        return e;
      },
      removeChild: function removeChild(e) {
        return this.documentElement == e && (this.documentElement = null), O(this, e);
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
        return _(this.documentElement, function (e) {
          if (1 == e.nodeType && e.getAttribute("id") == t) return n = e, !0;
        }), n;
      },
      createElement: function createElement(e) {
        var t = new N();
        return t.ownerDocument = this, t.nodeName = e, t.tagName = e, t.childNodes = new p(), (t.attributes = new h())._ownerElement = t;
      },
      createDocumentFragment: function createDocumentFragment() {
        var e = new k();
        return e.ownerDocument = this, e.childNodes = new p(), e;
      },
      createTextNode: function createTextNode(e) {
        var t = new C();
        return t.ownerDocument = this, t.appendData(e), t;
      },
      createComment: function createComment(e) {
        var t = new P();
        return t.ownerDocument = this, t.appendData(e), t;
      },
      createCDATASection: function createCDATASection(e) {
        var t = new D();
        return t.ownerDocument = this, t.appendData(e), t;
      },
      createProcessingInstruction: function createProcessingInstruction(e, t) {
        var n = new F();
        return n.ownerDocument = this, n.tagName = n.target = e, n.nodeValue = n.data = t, n;
      },
      createAttribute: function createAttribute(e) {
        var t = new M();
        return t.ownerDocument = this, t.name = e, t.nodeName = e, t.localName = e, t.specified = !0, t;
      },
      createEntityReference: function createEntityReference(e) {
        var t = new L();
        return t.ownerDocument = this, t.nodeName = e, t;
      },
      createElementNS: function createElementNS(e, t) {
        var n = new N(),
          r = t.split(":"),
          o = n.attributes = new h();
        return n.childNodes = new p(), n.ownerDocument = this, n.nodeName = t, n.tagName = t, n.namespaceURI = e, 2 == r.length ? (n.prefix = r[0], n.localName = r[1]) : n.localName = t, o._ownerElement = n;
      },
      createAttributeNS: function createAttributeNS(e, t) {
        var n = new M(),
          r = t.split(":");
        return n.ownerDocument = this, n.nodeName = t, n.name = t, n.namespaceURI = e, n.specified = !0, 2 == r.length ? (n.prefix = r[0], n.localName = r[1]) : n.localName = t, n;
      }
    }, o(E, b), E.prototype.getElementsByTagName = (N.prototype = {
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
        return 11 === e.nodeType ? this.insertBefore(e, null) : function (e, t) {
          var n = t.parentNode;
          n && (r = e.lastChild, n.removeChild(t), r = e.lastChild);
          var r = e.lastChild;
          return t.parentNode = e, t.previousSibling = r, t.nextSibling = null, r ? r.nextSibling = t : e.firstChild = t, e.lastChild = t, S(e.ownerDocument, e, t), t;
        }(this, e);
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
        t = this.getAttributeNodeNS(e, t);
        t && this.removeAttributeNode(t);
      },
      hasAttributeNS: function hasAttributeNS(e, t) {
        return null != this.getAttributeNodeNS(e, t);
      },
      getAttributeNS: function getAttributeNS(e, t) {
        t = this.getAttributeNodeNS(e, t);
        return t && t.value || "";
      },
      setAttributeNS: function setAttributeNS(e, t, n) {
        t = this.ownerDocument.createAttributeNS(e, t);
        t.value = t.nodeValue = "" + n, this.setAttributeNode(t);
      },
      getAttributeNodeNS: function getAttributeNodeNS(e, t) {
        return this.attributes.getNamedItemNS(e, t);
      },
      getElementsByTagName: function getElementsByTagName(r) {
        return new l(this, function (t) {
          var n = [];
          return _(t, function (e) {
            e === t || 1 != e.nodeType || "*" !== r && e.tagName != r || n.push(e);
          }), n;
        });
      },
      getElementsByTagNameNS: function getElementsByTagNameNS(r, o) {
        return new l(this, function (t) {
          var n = [];
          return _(t, function (e) {
            e === t || 1 !== e.nodeType || "*" !== r && e.namespaceURI !== r || "*" !== o && e.localName != o || n.push(e);
          }), n;
        });
      }
    }).getElementsByTagName, E.prototype.getElementsByTagNameNS = N.prototype.getElementsByTagNameNS, o(N, b), M.prototype.nodeType = 2, o(M, b), A.prototype = {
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
        throw new Error(u[3]);
      },
      deleteData: function deleteData(e, t) {
        this.replaceData(e, t, "");
      },
      replaceData: function replaceData(e, t, n) {
        var r = this.data.substring(0, e),
          t = this.data.substring(e + t);
        this.nodeValue = this.data = n = r + n + t, this.length = n.length;
      }
    }, o(A, b), C.prototype = {
      nodeName: "#text",
      nodeType: 3,
      splitText: function splitText(e) {
        var t = (n = this.data).substring(e),
          n = n.substring(0, e);
        this.data = this.nodeValue = n, this.length = n.length;
        t = this.ownerDocument.createTextNode(t);
        return this.parentNode && this.parentNode.insertBefore(t, this.nextSibling), t;
      }
    }, o(C, A), P.prototype = {
      nodeName: "#comment",
      nodeType: 8
    }, o(P, A), D.prototype = {
      nodeName: "#cdata-section",
      nodeType: 4
    }, o(D, A), I.prototype.nodeType = 10, o(I, b), j.prototype.nodeType = 12, o(j, b), R.prototype.nodeType = 6, o(R, b), L.prototype.nodeType = 5, o(L, b), k.prototype.nodeName = "#document-fragment", k.prototype.nodeType = 11, o(k, b), F.prototype.nodeType = 7, o(F, b), H.prototype.serializeToString = function (e, t, n) {
      return B.call(e, t, n);
    }, b.prototype.toString = B;
    try {
      Object.defineProperty && (i = function e(t) {
        switch (t.nodeType) {
          case 1:
          case 11:
            var n = [];
            for (t = t.firstChild; t;) 7 !== t.nodeType && 8 !== t.nodeType && n.push(e(t)), t = t.nextSibling;
            return n.join("");
          default:
            return t.nodeValue;
        }
      }, Object.defineProperty(l.prototype, "length", {
        get: function get() {
          return f(this), this.$$length;
        }
      }), Object.defineProperty(b.prototype, "textContent", {
        get: function get() {
          return i(this);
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
      }), W = function W(e, t, n) {
        e["$$" + t] = n;
      });
    } catch (e) {}
    n.DOMImplementation = v, n.XMLSerializer = H;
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
      I = 3,
      j = 4,
      R = 5,
      L = 6,
      k = 7;
    function a() {}
    function F(e, t) {
      return t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber, t;
    }
    function H(e, t, n) {
      for (var r = e.tagName, o = null, i = e.length; i--;) {
        var a = e[i],
          c = a.qName,
          u = a.value,
          c = 0 < (l = c.indexOf(":")) ? (s = a.prefix = c.slice(0, l), f = c.slice(l + 1), "xmlns" === s && f) : (s = null, "xmlns" === (f = c) && "");
        a.localName = f, !1 !== c && (null == o && (o = {}, p(n, n = {})), n[c] = o[c] = u, a.uri = "http://www.w3.org/2000/xmlns/", t.startPrefixMapping(c, u));
      }
      for (var s, i = e.length; i--;) (s = (a = e[i]).prefix) && ("xml" === s && (a.uri = "http://www.w3.org/XML/1998/namespace"), "xmlns" !== s && (a.uri = n[s || ""]));
      var l,
        f = 0 < (l = r.indexOf(":")) ? (s = e.prefix = r.slice(0, l), e.localName = r.slice(l + 1)) : (s = null, e.localName = r),
        d = e.uri = n[s || ""];
      if (t.startElement(d, f, r, e), !e.closed) return e.currentNSMap = n, e.localNSMap = o, 1;
      if (t.endElement(d, f, r), o) for (s in o) t.endPrefixMapping(s);
    }
    function p(e, t) {
      for (var n in e) t[n] = e[n];
    }
    function B(e) {}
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
                g = n.indexOf("<", h);
              if (g < 0) return n.substr(h).match(/^\s*$/) || (m = o.doc, y = m.createTextNode(n.substr(h)), m.appendChild(y), o.currentElement = y);
              switch (h < g && t(g), n.charAt(g + 1)) {
                case "/":
                  var v = n.indexOf(">", g + 3),
                    b = n.substring(g + 2, v),
                    w = d.pop();
                  v < 0 ? (b = n.substring(g + 2).replace(/[\s<].*/, ""), i.error("end tag name: " + b + " is not complete:" + w.tagName), v = g + 1 + b.length) : b.match(/\s</) && (b = b.replace(/[\s<].*/, ""), i.error("end tag name: " + b + " maybe not complete"), v = g + 1 + b.length);
                  var _ = w.localNSMap,
                    E = w.tagName == b;
                  if (E || w.tagName && w.tagName.toLowerCase() == b.toLowerCase()) {
                    if (o.endElement(w.uri, w.localName, b), _) for (var x in _) o.endPrefixMapping(x);
                    E || i.fatalError("end tag name: " + b + " is not match the current start tagName:" + w.tagName);
                  } else d.push(w);
                  v++;
                  break;
                case "?":
                  f && c(g), v = function (e, t, n) {
                    var r = e.indexOf("?>", t);
                    if (r) {
                      t = e.substring(t, r).match(/^<\?(\S*)\s*([\s\S]*?)\s*$/);
                      if (t) {
                        t[0].length;
                        return n.processingInstruction(t[1], t[2]), r + 2;
                      }
                      return -1;
                    }
                    return -1;
                  }(n, g, o);
                  break;
                case "!":
                  f && c(g), v = function (e, t, n, r) {
                    {
                      if ("-" === e.charAt(t + 2)) {
                        if ("-" !== e.charAt(t + 3)) return -1;
                        var o = e.indexOf("--\x3e", t + 4);
                        return t < o ? (n.comment(e, t + 4, o - t - 4), o + 3) : (r.error("Unclosed comment"), -1);
                      }
                      if ("CDATA[" == e.substr(t + 3, 6)) {
                        o = e.indexOf("]]>", t + 9);
                        return n.startCDATA(), n.characters(e, t + 9, o - t - 9), n.endCDATA(), o + 3;
                      }
                      var i = function (e, t) {
                          var n,
                            r = [],
                            o = /'[^']+'|"[^"]+"|[^\s<>\/=]+=?|(\/?\s*>|<)/g;
                          o.lastIndex = t, o.exec(e);
                          for (; n = o.exec(e);) if (r.push(n), n[1]) return r;
                        }(e, t),
                        r = i.length;
                      if (1 < r && /!doctype/i.test(i[0][0])) {
                        o = i[1][0], e = 3 < r && /^public$/i.test(i[2][0]) && i[3][0], t = 4 < r && i[4][0], r = i[r - 1];
                        return n.startDTD(o, e && e.replace(/^(['"])(.*?)\1$/, "$2"), t && t.replace(/^(['"])(.*?)\1$/, "$2")), n.endDTD(), r.index + r[0].length;
                      }
                    }
                    return -1;
                  }(n, g, o, i);
                  break;
                default:
                  f && c(g);
                  var S = new B(),
                    O = d[d.length - 1].currentNSMap,
                    v = function (e, t, n, r, o, i) {
                      var a,
                        c = ++t,
                        u = C;
                      for (;;) {
                        var s = e.charAt(c);
                        switch (s) {
                          case "=":
                            if (u === P) a = e.slice(t, c), u = I;else {
                              if (u !== D) throw new Error("attribute equal must after attrName");
                              u = I;
                            }
                            break;
                          case "'":
                          case '"':
                            if (u === I || u === P) {
                              if (u === P && (i.warning('attribute value must after "="'), a = e.slice(t, c)), t = c + 1, !(0 < (c = e.indexOf(s, t)))) throw new Error("attribute value no end '" + s + "' match");
                              l = e.slice(t, c).replace(/&#?\w+;/g, o), n.add(a, l, t - 1), u = R;
                            } else {
                              if (u != j) throw new Error('attribute value must after "="');
                              l = e.slice(t, c).replace(/&#?\w+;/g, o), n.add(a, l, t), i.warning('attribute "' + a + '" missed start quot(' + s + ")!!"), t = c + 1, u = R;
                            }
                            break;
                          case "/":
                            switch (u) {
                              case C:
                                n.setTagName(e.slice(t, c));
                              case R:
                              case L:
                              case k:
                                u = k, n.closed = !0;
                              case j:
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
                              case k:
                                break;
                              case j:
                              case P:
                                "/" === (l = e.slice(t, c)).slice(-1) && (n.closed = !0, l = l.slice(0, -1));
                              case D:
                                u === D && (l = a), u == j ? (i.warning('attribute "' + l + '" missed quot(")!!'), n.add(a, l.replace(/&#?\w+;/g, o), t)) : ("http://www.w3.org/1999/xhtml" === r[""] && l.match(/^(?:disabled|checked|selected)$/i) || i.warning('attribute "' + l + '" missed value!! "' + l + '" instead!!'), n.add(l, l, t));
                                break;
                              case I:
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
                              case j:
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
                              case I:
                                u = j, t = c;
                                break;
                              case k:
                                throw new Error("elements closed character '/' and '>' must be connected to");
                            }
                        }
                        c++;
                      }
                    }(n, g, S, O, a, i),
                    T = S.length;
                  if (!S.closed && function (e, t, n, r) {
                    var o = r[n];
                    null == o && ((o = e.lastIndexOf("</" + n + ">")) < t && (o = e.lastIndexOf("</" + n)), r[n] = o);
                    return o < t;
                  }(n, v, S.tagName, p) && (S.closed = !0, r.nbsp || i.warning("unclosed xml attribute")), f && T) {
                    for (var N = F(f, {}), M = 0; M < T; M++) {
                      var A = S[M];
                      c(A.offset), A.locator = F(f, {});
                    }
                    o.locator = N, H(S, o, O) && d.push(S), o.locator = f;
                  } else H(S, o, O) && d.push(S);
                  "http://www.w3.org/1999/xhtml" !== S.uri || S.closed ? v++ : v = function (e, t, n, r, o) {
                    if (/^(?:script|textarea)$/i.test(n)) {
                      var i = e.indexOf("</" + n + ">", t),
                        e = e.substring(t + 1, i);
                      if (/[&<]/.test(e)) return /^script$/i.test(n) || (e = e.replace(/&#?\w+;/g, r)), o.characters(e, 0, e.length), i;
                    }
                    return t + 1;
                  }(n, v, S.tagName, a, o);
              }
            } catch (e) {
              i.error("element parse error: " + e), v = -1;
            }
            h < v ? h = v : t(Math.max(g, h) + 1);
          }
        }(e, t, n, r, this.errorHandler), r.endDocument();
      }
    }, B.prototype = {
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
    "./wrapper/engine": 54,
    "./wrapper/error-reporter": 56,
    "./wrapper/fs-utils": 57,
    "./wrapper/sub-context-adapter": 1,
    "./wrapper/systemInfo": 58,
    "./wrapper/unify": 59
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
    var i = (e = e("./HTMLAudioElement")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function c() {
      return (c = "undefined" != typeof Reflect && Reflect.get ? Reflect.get : function (e, t, n) {
        var r = function (e, t) {
          for (; !Object.prototype.hasOwnProperty.call(e, t) && null !== (e = l(e)););
          return e;
        }(e, t);
        if (r) {
          t = Object.getOwnPropertyDescriptor(r, t);
          return t.get ? t.get.call(arguments.length < 3 ? e : n) : t.value;
        }
      }).apply(this, arguments);
    }
    function u(e, t) {
      return (u = Object.setPrototypeOf || function (e, t) {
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
          t = l(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = l(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function l(e) {
      return (l = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    var f = 1,
      d = {},
      e = function () {
        !function (e, t) {
          if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
          e.prototype = Object.create(t && t.prototype, {
            constructor: {
              value: e,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(e, "prototype", {
            writable: !1
          }), t && u(e, t);
        }(o, i["default"]);
        var e,
          t,
          n,
          r = s(o);
        function o(e) {
          var t;
          !function (e, t) {
            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
          }(this, o), (t = r.call(this))._$sn = f++, t.HAVE_NOTHING = 0, t.HAVE_METADATA = 1, t.HAVE_CURRENT_DATA = 2, t.HAVE_FUTURE_DATA = 3, t.HAVE_ENOUGH_DATA = 4, t.readyState = 0;
          var n = wx.createInnerAudioContext();
          return d[t._$sn] = n, t._canplayEvents = ["load", "loadend", "canplay", "canplaythrough", "loadedmetadata"], n.onCanplay(function () {
            t._loaded = !0, t.readyState = t.HAVE_CURRENT_DATA, t._canplayEvents.forEach(function (e) {
              t.dispatchEvent({
                type: e
              });
            });
          }), n.onPlay(function () {
            t._paused = d[t._$sn].paused, t.dispatchEvent({
              type: "play"
            });
          }), n.onPause(function () {
            t._paused = d[t._$sn].paused, t.dispatchEvent({
              type: "pause"
            });
          }), n.onEnded(function () {
            t._paused = d[t._$sn].paused, !1 === d[t._$sn].loop && t.dispatchEvent({
              type: "ended"
            }), t.readyState = 4;
          }), n.onError(function () {
            t._paused = d[t._$sn].paused, t.dispatchEvent({
              type: "error"
            });
          }), e ? t.src = e : t._src = "", t._loop = n.loop, t._autoplay = n.autoplay, t._paused = n.paused, t._volume = n.volume, t._muted = !1, t;
        }
        return e = o, (t = [{
          key: "addEventListener",
          value: function value(e, t) {
            var n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : {};
            c(l(o.prototype), "addEventListener", this).call(this, e, t, n), e = String(e).toLowerCase(), this._loaded && -1 !== this._canplayEvents.indexOf(e) && this.dispatchEvent({
              type: e
            });
          }
        }, {
          key: "load",
          value: function value() {}
        }, {
          key: "play",
          value: function value() {
            d[this._$sn].play();
          }
        }, {
          key: "resume",
          value: function value() {
            d[this._$sn].resume();
          }
        }, {
          key: "pause",
          value: function value() {
            d[this._$sn].pause();
          }
        }, {
          key: "stop",
          value: function value() {
            d[this._$sn].stop();
          }
        }, {
          key: "destroy",
          value: function value() {
            d[this._$sn].destroy();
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
            return d[this._$sn].currentTime;
          },
          set: function set(e) {
            d[this._$sn].seek(e);
          }
        }, {
          key: "duration",
          get: function get() {
            return d[this._$sn].duration;
          }
        }, {
          key: "src",
          get: function get() {
            return this._src;
          },
          set: function set(e) {
            this._src = e, this._loaded = !1, this.readyState = this.HAVE_NOTHING, d[this._$sn].src = e;
          }
        }, {
          key: "loop",
          get: function get() {
            return this._loop;
          },
          set: function set(e) {
            this._loop = e, d[this._$sn].loop = e;
          }
        }, {
          key: "autoplay",
          get: function get() {
            return this.autoplay;
          },
          set: function set(e) {
            this._autoplay = e, d[this._$sn].autoplay = e;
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
            this._volume = e, this._muted || (d[this._$sn].volume = e);
          }
        }, {
          key: "muted",
          get: function get() {
            return this._muted;
          },
          set: function set(e) {
            this._muted = e, d[this._$sn].volume = e ? 0 : this._volume;
          }
        }, {
          key: "cloneNode",
          value: function value() {
            var e = new o();
            return e.loop = this.loop, e.autoplay = this.autoplay, e.src = this.src, e;
          }
        }]) && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
          writable: !1
        }), o;
      }();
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
      e.type = "canvas";
      e.getContext;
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
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = (e = e("./Node")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf || function (e, t) {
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
          t = s(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = s(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function s(e) {
      return (s = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && c(e, t);
      }(o, i["default"]);
      var e,
        t,
        n,
        r = u(o);
      function o() {
        var e;
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, o), (e = r.call(this)).className = "", e.children = [], e;
      }
      return e = o, t && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }();
    n.default = e, t.exports = n.default;
  }, {
    "./Node": 40
  }],
  27: [function (e, t, n) {
    "use strict";

    function r(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function o(e, t, n) {
      return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = o(function e() {
      !function (e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
      }(this, e);
    }), t.exports = n.default;
  }, {}],
  28: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var r = e("../util/index.js");
    function o(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function i(e, t, n) {
      return t && o(e.prototype, t), n && o(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    var a = i(function e(t) {
      !function (e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
      }(this, e), this.touches = [], this.targetTouches = [], this.changedTouches = [], this.preventDefault = r.noop, this.stopPropagation = r.noop, this.type = t, this.target = window.canvas, this.currentTarget = window.canvas;
    });
    function c(n) {
      return function (e) {
        var t = new a(n);
        t.touches = e.touches, t.targetTouches = Array.prototype.slice.call(e.touches), t.changedTouches = e.changedTouches, t.timeStamp = e.timeStamp, document.dispatchEvent(t);
      };
    }
    n.default = a, wx.onTouchStart(c("touchstart")), wx.onTouchMove(c("touchmove")), wx.onTouchEnd(c("touchend")), wx.onTouchCancel(c("touchcancel")), t.exports = n.default;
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

    function o(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = new WeakMap();
    n.default = function () {
      function e() {
        !function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, e), i.set(this, {});
      }
      var t, n, r;
      return t = e, (n = [{
        key: "addEventListener",
        value: function value(e, t) {
          var n = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : {},
            r = i.get(this);
          r || i.set(this, r = {}), r[e] || (r[e] = []), r[e].push(t), n.capture, n.once, n.passive;
        }
      }, {
        key: "removeEventListener",
        value: function value(e, t) {
          var n = i.get(this);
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
            t = i.get(this)[e.type];
          if (t) for (var n = 0; n < t.length; n++) t[n](e);
        }
      }]) && o(t.prototype, n), r && o(t, r), Object.defineProperty(t, "prototype", {
        writable: !1
      }), e;
    }(), t.exports = n.default;
  }, {}],
  31: [function (e, t, n) {
    "use strict";

    function o(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = function () {
      function e() {
        !function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, e);
      }
      var t, n, r;
      return t = e, (n = [{
        key: "construct",
        value: function value() {}
      }]) && o(t.prototype, n), r && o(t, r), Object.defineProperty(t, "prototype", {
        writable: !1
      }), e;
    }(), t.exports = n.default;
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
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = (e = e("./HTMLMediaElement")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf || function (e, t) {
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
          t = s(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = s(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function s(e) {
      return (s = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && c(e, t);
      }(o, i["default"]);
      var e,
        t,
        n,
        r = u(o);
      function o() {
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, o), r.call(this, "audio");
      }
      return e = o, t && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }();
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
    r = GameGlobal.screencanvas.constructor;
    n.default = r, t.exports = n.default;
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
    var r,
      i = (r = e("./Element")) && r.__esModule ? r : {
        default: r
      },
      a = e("./util/index.js"),
      c = e("./WindowProperties");
    function u(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function s(e, t) {
      return (s = Object.setPrototypeOf || function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }
    function l(n) {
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
          t = f(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = f(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function f(e) {
      return (f = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && s(e, t);
      }(o, i["default"]);
      var e,
        t,
        n,
        r = l(o);
      function o() {
        var e,
          t = 0 < arguments.length && void 0 !== arguments[0] ? arguments[0] : "";
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, o), (e = r.call(this)).className = "", e.childern = [], e.style = {
          width: "".concat(c.innerWidth, "px"),
          height: "".concat(c.innerHeight, "px")
        }, e.insertBefore = a.noop, e.innerHTML = "", e.tagName = t.toUpperCase(), e;
      }
      return e = o, (t = [{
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
            width: c.innerWidth,
            height: c.innerHeight
          };
        }
      }, {
        key: "focus",
        value: function value() {}
      }]) && u(e.prototype, t), n && u(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), o;
    }();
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
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = (e = e("./HTMLElement")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf || function (e, t) {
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
          t = s(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = s(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function s(e) {
      return (s = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && c(e, t);
      }(o, i["default"]);
      var e,
        t,
        n,
        r = u(o);
      function o(e) {
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, o), r.call(this, e);
      }
      return e = o, (t = [{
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
      }]) && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), o;
    }();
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
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = (e = e("./HTMLMediaElement")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf || function (e, t) {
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
          t = s(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = s(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function s(e) {
      return (s = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && c(e, t);
      }(o, i["default"]);
      var e,
        t,
        n,
        r = u(o);
      function o() {
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, o), r.call(this, "video");
      }
      return e = o, t && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }();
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

    function r(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function o(e, t, n) {
      return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = o(function e() {
      !function (e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
      }(this, e);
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
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = (e = e("./EventTarget.js")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function c(e, t) {
      return (c = Object.setPrototypeOf || function (e, t) {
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
          t = s(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return function (e) {
            if (void 0 !== e) return e;
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }(e);
        }(this, r ? (e = s(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function s(e) {
      return (s = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && c(e, t);
      }(o, i["default"]);
      var e,
        t,
        n,
        r = u(o);
      function o() {
        var e;
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, o), (e = r.call(this)).childNodes = [], e;
      }
      return e = o, (t = [{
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
      }]) && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), o;
    }();
    n.default = e, t.exports = n.default;
  }, {
    "./EventTarget.js": 30
  }],
  41: [function (e, t, n) {
    "use strict";

    function r(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function o(e, t, n) {
      return t && r(e.prototype, t), n && r(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), e;
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0, n.default = o(function e() {
      !function (e, t) {
        if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
      }(this, e);
    }), t.exports = n.default;
  }, {}],
  42: [function (e, t, n) {
    "use strict";

    function o(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.default = void 0;
    var i = new WeakMap(),
      r = function () {
        function r(e) {
          var t = this,
            n = 1 < arguments.length && void 0 !== arguments[1] ? arguments[1] : [];
          if (!function (e, t) {
            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
          }(this, r), this.binaryType = "", this.bufferedAmount = 0, this.extensions = "", this.onclose = null, this.onerror = null, this.onmessage = null, this.onopen = null, this.protocol = "", this.readyState = 3, "string" != typeof e || !/(^ws:\/\/)|(^wss:\/\/)/.test(e)) throw new TypeError("Failed to construct 'WebSocket': The URL '".concat(e, "' is invalid"));
          this.url = e, this.readyState = r.CONNECTING;
          n = wx.connectSocket({
            url: e,
            protocols: Array.isArray(n) ? n : [n],
            tcpNoDelay: !0
          });
          return i.set(this, n), n.onClose(function (e) {
            t.readyState = r.CLOSED, "function" == typeof t.onclose && t.onclose(e);
          }), n.onMessage(function (e) {
            "function" == typeof t.onmessage && t.onmessage(e);
          }), n.onOpen(function () {
            t.readyState = r.OPEN, "function" == typeof t.onopen && t.onopen();
          }), n.onError(function (e) {
            "function" == typeof t.onerror && t.onerror(new Error(e.errMsg));
          }), this;
        }
        var e, t, n;
        return e = r, (t = [{
          key: "close",
          value: function value(e, t) {
            this.readyState = r.CLOSING, i.get(this).close({
              code: e,
              reason: t
            });
          }
        }, {
          key: "send",
          value: function value(e) {
            if (!("string" == typeof e || e instanceof ArrayBuffer || ArrayBuffer.isView(e))) throw new TypeError("Failed to send message: The data ".concat(e, " is invalid"));
            i.get(this).send({
              data: e
            });
          }
        }]) && o(e.prototype, t), n && o(e, n), Object.defineProperty(e, "prototype", {
          writable: !1
        }), r;
      }();
    (n.default = r).CONNECTING = 0, r.OPEN = 1, r.CLOSING = 2, r.CLOSED = 3, t.exports = n.default;
  }, {}],
  43: [function (e, t, n) {
    "use strict";

    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.screen = n.performance = n.ontouchstart = n.ontouchmove = n.ontouchend = n.innerWidth = n.innerHeight = n.devicePixelRatio = void 0;
    var r = wx.getSystemInfoSync(),
      o = r.screenWidth,
      i = r.screenHeight,
      a = r.devicePixelRatio;
    n.devicePixelRatio = a;
    r = o;
    n.innerWidth = r;
    a = i;
    n.innerHeight = a, n.screen = {
      width: o,
      height: i,
      availWidth: r,
      availHeight: a,
      availLeft: 0,
      availTop: 0
    };
    a = {
      now: Date.now
    };
    n.performance = a;
    n.ontouchstart = null;
    n.ontouchmove = null;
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
    var i = (e = e("./EventTarget.js")) && e.__esModule ? e : {
      default: e
    };
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r);
      }
    }
    function u(e, t) {
      return (u = Object.setPrototypeOf || function (e, t) {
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
          t = c(n);
        return function (e, t) {
          {
            if (t && ("object" === o(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw new TypeError("Derived constructors may only return object or undefined");
          }
          return l(e);
        }(this, r ? (e = c(this).constructor, Reflect.construct(t, arguments, e)) : t.apply(this, arguments));
      };
    }
    function l(e) {
      if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return e;
    }
    function c(e) {
      return (c = Object.setPrototypeOf ? Object.getPrototypeOf : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      })(e);
    }
    var f = new WeakMap(),
      d = new WeakMap(),
      p = new WeakMap(),
      h = new WeakMap(),
      m = new WeakMap();
    function y(e) {
      if ("function" == typeof this["on".concat(e)]) {
        for (var t = arguments.length, n = new Array(1 < t ? t - 1 : 0), r = 1; r < t; r++) n[r - 1] = arguments[r];
        this["on".concat(e)].apply(this, n);
      }
    }
    function g(e) {
      this.readyState = e, y.call(this, "readystatechange");
    }
    e = function () {
      !function (e, t) {
        if ("function" != typeof t && null !== t) throw new TypeError("Super expression must either be null or a function");
        e.prototype = Object.create(t && t.prototype, {
          constructor: {
            value: e,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(e, "prototype", {
          writable: !1
        }), t && u(e, t);
      }(c, i["default"]);
      var e,
        t,
        n,
        r = s(c);
      function c() {
        var e;
        return function (e, t) {
          if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
        }(this, c), (e = r.call(this)).timeout = 0, e.onabort = null, e.onerror = null, e.onload = null, e.onloadstart = null, e.onprogress = null, e.ontimeout = null, e.onloadend = null, e.onreadystatechange = null, e.readyState = 0, e.response = null, e.responseText = null, e.responseType = "", e.responseXML = null, e.status = 0, e.statusText = "", e.upload = {}, e.withCredentials = !1, p.set(l(e), {
          "content-type": "application/x-www-form-urlencoded"
        }), h.set(l(e), {}), e;
      }
      return e = c, (t = [{
        key: "abort",
        value: function value() {
          var e = m.get(this);
          e && e.abort();
        }
      }, {
        key: "getAllResponseHeaders",
        value: function value() {
          var t = h.get(this);
          return Object.keys(t).map(function (e) {
            return "".concat(e, ": ").concat(t[e]);
          }).join("\n");
        }
      }, {
        key: "getResponseHeader",
        value: function value(e) {
          return h.get(this)[e];
        }
      }, {
        key: "open",
        value: function value(e, t) {
          d.set(this, e), f.set(this, t), g.call(this, c.OPENED);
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
            url: f.get(this),
            method: d.get(this),
            header: p.get(this),
            dataType: "other",
            responseType: "arraybuffer" === this.responseType ? "arraybuffer" : "text",
            timeout: this.timeout || void 0,
            success: function success(e) {
              var t = e.data,
                n = e.statusCode,
                e = e.header;
              switch (a.status = n, h.set(a, e), y.call(a, "loadstart"), g.call(a, c.HEADERS_RECEIVED), g.call(a, c.LOADING), a.responseType) {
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
              g.call(a, c.DONE), y.call(a, "load"), y.call(a, "loadend");
            },
            fail: function fail(e) {
              e = e.errMsg;
              -1 !== e.indexOf("abort") ? y.call(a, "abort") : -1 !== e.indexOf("timeout") ? y.call(a, "timeout") : y.call(a, "error", e), y.call(a, "loadend");
            }
          });
          m.set(this, e);
        }
      }, {
        key: "setRequestHeader",
        value: function value(e, t) {
          var n = p.get(this);
          n[e] = t, p.set(this, n);
        }
      }, {
        key: "addEventListener",
        value: function value(e, t) {
          var n;
          "function" == typeof t && (n = this, this["on" + e] = function (e) {
            t.call(n, e);
          });
        }
      }]) && a(e.prototype, t), n && a(e, n), Object.defineProperty(e, "prototype", {
        writable: !1
      }), c;
    }();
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
      if ("function" != typeof WeakMap) return null;
      var t = new WeakMap(),
        n = new WeakMap();
      return (f = function f(e) {
        return e ? n : t;
      })(e);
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
    var c = function (e, t) {
        if (!t && e && e.__esModule) return e;
        if (null === e || "object" !== a(e) && "function" != typeof e) return {
          default: e
        };
        t = s(t);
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
      u = r(e("./document"));
    r(e("./HTMLElement"));
    function r(e) {
      return e && e.__esModule ? e : {
        default: e
      };
    }
    function s(e) {
      if ("function" != typeof WeakMap) return null;
      var t = new WeakMap(),
        n = new WeakMap();
      return (s = function s(e) {
        return e ? n : t;
      })(e);
    }
    var l = GameGlobal;
    GameGlobal.__isAdapterInjected || (GameGlobal.__isAdapterInjected = !0, function () {
      c.document = u.default, c.addEventListener = function (e, t) {
        c.document.addEventListener(e, t);
      }, c.removeEventListener = function (e, t) {
        c.document.removeEventListener(e, t);
      }, c.dispatchEvent = c.document.dispatchEvent;
      var e = wx.getSystemInfoSync().platform;
      if ("undefined" == typeof __devtoolssubcontext && "devtools" === e) {
        for (var t in c) {
          var n = Object.getOwnPropertyDescriptor(l, t);
          n && !0 !== n.configurable || Object.defineProperty(window, t, {
            value: c[t]
          });
        }
        for (var r in c.document) {
          var o = Object.getOwnPropertyDescriptor(l.document, r);
          o && !0 !== o.configurable || Object.defineProperty(l.document, r, {
            value: c.document[r]
          });
        }
        window.parent = window;
      } else {
        for (var i in c) l[i] = c[i];
        l.window = c, window = l, window.top = window.parent = window;
      }
    }());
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
    var r = e("./util/index.js"),
      o = wx.getSystemInfoSync();
    console.log(o);
    var i = o.system,
      a = o.platform,
      e = o.language,
      o = o.version,
      i = !!i && -1 !== i.toLowerCase().indexOf("android") ? "Android; CPU ".concat(i) : "iPhone; CPU iPhone OS ".concat(i, " like Mac OS X"),
      o = "Mozilla/5.0 (".concat(i, ") AppleWebKit/603.1.30 (KHTML, like Gecko) Mobile/14E8301 MicroMessenger/").concat(o, " MiniGame NetType/WIFI Language/").concat(e),
      c = {
        platform: a,
        language: e,
        appVersion: "5.0 (".concat(i, ") AppleWebKit/601.1.46 (KHTML, like Gecko) Version/9.0 Mobile/13B143 Safari/601.1"),
        userAgent: o,
        onLine: !0,
        geolocation: {
          getCurrentPosition: r.noop,
          watchPosition: r.noop,
          clearWatch: r.noop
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
    };
    Object.defineProperty(n, "Audio", {
      enumerable: !0,
      get: function get() {
        return l.default;
      }
    }), Object.defineProperty(n, "DeviceMotionEvent", {
      enumerable: !0,
      get: function get() {
        return b.DeviceMotionEvent;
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
        return g.default;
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
        return b.MouseEvent;
      }
    }), Object.defineProperty(n, "TouchEvent", {
      enumerable: !0,
      get: function get() {
        return b.TouchEvent;
      }
    }), Object.defineProperty(n, "WebGLRenderingContext", {
      enumerable: !0,
      get: function get() {
        return v.default;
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
    }), n.setTimeout = n.setInterval = n.requestAnimationFrame = void 0;
    var o = x(e("./Canvas")),
      i = x(e("./navigator")),
      a = x(e("./XMLHttpRequest")),
      c = x(e("./WebSocket")),
      u = x(e("./Image")),
      s = x(e("./ImageBitmap")),
      l = x(e("./Audio")),
      f = x(e("./FileReader")),
      d = x(e("./HTMLElement")),
      p = x(e("./HTMLImageElement")),
      h = x(e("./HTMLCanvasElement")),
      m = x(e("./HTMLMediaElement")),
      y = x(e("./HTMLAudioElement")),
      g = x(e("./HTMLVideoElement")),
      v = x(e("./WebGLRenderingContext")),
      b = e("./EventIniter/index.js"),
      w = x(e("./localStorage")),
      _ = x(e("./location")),
      E = e("./WindowProperties");
    function x(e) {
      return e && e.__esModule ? e : {
        default: e
      };
    }
    Object.keys(E).forEach(function (e) {
      "default" !== e && "__esModule" !== e && (Object.prototype.hasOwnProperty.call(r, e) || e in n && n[e] === E[e] || Object.defineProperty(n, e, {
        enumerable: !0,
        get: function get() {
          return E[e];
        }
      }));
    }), GameGlobal.screencanvas = GameGlobal.screencanvas || new o.default();
    var S = GameGlobal.screencanvas;
    n.canvas = S;
    var O = GameGlobal,
      T = O.setTimeout,
      N = O.setInterval,
      e = O.clearTimeout,
      o = O.clearInterval,
      S = O.requestAnimationFrame,
      O = O.cancelAnimationFrame;
    n.cancelAnimationFrame = O, n.requestAnimationFrame = S, n.clearInterval = o, n.clearTimeout = e, n.setInterval = N, n.setTimeout = T;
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
      n && (this._isCompressed() ? this._packable = !1 : (e = this.width, t = this.height, !this._image || e > n.maxFrameSize || t > n.maxFrameSize || this._getHash() !== n.Atlas.DEFAULT_HASH ? this._packable = !1 : this._image && this._image.getContext && (this._packable = !0)));
    });
  }, {}],
  53: [function (e, t, n) {
    "use strict";

    var s, l, f, r, o;
    cc && cc.VideoPlayer && cc.VideoPlayer.Impl && __globalAdapter.createVideo && (s = cc.Mat4, l = cc.mat4(), f = cc.mat4(), r = cc.VideoPlayer.Impl, o = cc.VideoPlayer.Impl.prototype, cc.VideoPlayer.prototype._updateVideoSource = function () {
      var t = this,
        n = this._clip;
      this.resourceType === cc.VideoPlayer.ResourceType.REMOTE ? this._impl.setURL(this.remoteURL, this._mute || 0 === this._volume) : n && (n._nativeAsset ? this._impl.setURL(n._nativeAsset, this._mute || 0 === this._volume) : cc.assetManager.postLoadNative(n, function (e) {
        e ? console.error(e.message, e.stack) : t._impl.setURL(n._nativeAsset, t._mute || 0 === t._volume);
      }));
    }, o._bindEvent = function () {
      var e = this._video,
        t = this;
      e && (e.onPlay(function () {
        t._video === e && (t._playing = !0, t._dispatchEvent(r.EventType.PLAYING));
      }), e.onEnded(function () {
        t._video === e && (t._playing = !1, t._currentTime = t._duration, t._dispatchEvent(r.EventType.COMPLETED));
      }), e.onPause(function () {
        t._video === e && (t._playing = !1, t._dispatchEvent(r.EventType.PAUSED));
      }), e.onTimeUpdate(function (e) {
        t._duration = e.duration, t._currentTime = e.position;
      }));
    }, o._unbindEvent = function () {
      var e = this._video;
      e && (e.offPlay(), e.offEnded(), e.offPause(), e.offTimeUpdate());
    }, o.setVisible = function (e) {
      var t = this._video;
      t && this._visible !== e && (t.width = e && this._actualWidth || 0, this._visible = e);
    }, o.createDomElementIfNeeded = function () {
      __globalAdapter.createVideo ? this._video || (this._video = __globalAdapter.createVideo(), this._video.showCenterPlayBtn = !1, this._video.controls = !1, this._duration = 0, this._currentTime = 0, this._loaded = !1, this.setVisible(!1), this._bindEvent()) : cc.warn("VideoPlayer not supported");
    }, o.setURL = function (e) {
      var t,
        n = this._video;
      n && n.src !== e && (n.stop(), this._unbindEvent(), n.autoplay = !0, n.src = e, n.muted = !0, (t = this)._loaded = !1, n.onPlay(function () {
        n.offPlay(), t._bindEvent(), n.stop(), n.muted = !1, t._loaded = !0, t._playing = !1, t._currentTime = 0, t._dispatchEvent(r.EventType.READY_TO_PLAY), n.autoplay = !1;
      }));
    }, o.getURL = function () {
      var e = this._video;
      return e ? e.src : "";
    }, o.play = function () {
      var e = this._video;
      e && this._visible && !this._playing && e.play();
    }, o.setStayOnBottom = function (e) {}, o.pause = function () {
      var e = this._video;
      this._playing && e && e.pause();
    }, o.resume = function () {
      var e = this._video;
      !this._playing && e && e.play();
    }, o.stop = function () {
      var t = this,
        e = this._video;
      e && this._visible && e.stop().then(function (e) {
        !e.errMsg || e.errMsg.includes("ok") ? (t._currentTime = 0, t._playing = !1, t._dispatchEvent(r.EventType.STOPPED)) : console.error("failed to stop video player");
      });
    }, o.setVolume = function (e) {}, o.seekTo = function (e) {
      var t = this._video;
      t && this._loaded && t.seek(e);
    }, o.isPlaying = function () {
      return this._playing;
    }, o.duration = function () {
      return this._duration;
    }, o.currentTime = function () {
      return this._currentTime;
    }, o.setKeepAspectRatioEnabled = function (e) {
      console.warn("On wechat game videoPlayer is always keep the aspect ratio");
    }, o.isKeepAspectRatioEnabled = function () {
      return !0;
    }, o.isFullScreenEnabled = function () {
      return this._fullScreenEnabled;
    }, o.setFullScreenEnabled = function (e) {
      var t = this._video;
      t && this._fullScreenEnabled !== e && (e ? t.requestFullScreen() : t.exitFullScreen(), this._fullScreenEnabled = e);
    }, o.enable = function () {
      this.setVisible(!0);
    }, o.disable = function () {
      this._playing && this._video.pause(), this.setVisible(!1);
    }, o.destroy = function () {
      this.disable(), this._unbindEvent(), this._video && (this._video.destroy(), this._video = void 0);
    }, o.updateMatrix = function (e) {
      var t, n, r, o, i, a, c, u;
      this._video && this._visible && (i = cc.Camera.findCamera(e)) && (e.getWorldMatrix(l), this._m00 === l.m[0] && this._m01 === l.m[1] && this._m04 === l.m[4] && this._m05 === l.m[5] && this._m12 === l.m[12] && this._m13 === l.m[13] && this._w === e._contentSize.width && this._h === e._contentSize.height || (this._m00 = l.m[0], this._m01 = l.m[1], this._m04 = l.m[4], this._m05 = l.m[5], this._m12 = l.m[12], this._m13 = l.m[13], this._w = e._contentSize.width, this._h = e._contentSize.height, i.getWorldToScreenMatrix2D(f), s.multiply(f, f, l), t = cc.view._scaleX, n = cc.view._scaleY, u = cc.view._devicePixelRatio, c = f.m[0] * (t /= u), a = f.m[5] * (n /= u), r = this._w * c, o = this._h * a, i = r * e._anchorPoint.x, c = o * e._anchorPoint.y, e = (a = cc.view._viewportRect).x / u, u = a.y / u, e = f.m[12] * t - i + e, c = f.m[13] * n - c + u, u = cc.view.getFrameSize().height, this._video.x = e, this._video.y = u - o - c, this._actualWidth = this._video.width = r, this._video.height = o));
    });
  }, {}],
  54: [function (e, t, n) {
    "use strict";

    e("./VideoPlayer"), e("./pc-adapter"), e("./Texture2D");
  }, {
    "./Texture2D": 52,
    "./VideoPlayer": 53,
    "./pc-adapter": 55
  }],
  55: [function (e, t, n) {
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
  56: [function (e, t, n) {
    "use strict";

    wx.onError && wx.onError(function e(t) {
      wx.offError && wx.offError(e);
      var n,
        r,
        o,
        i = Math.random() < .01;
      !__globalAdapter.isSubContext && i && (!(n = wx.getSystemInfoSync()) || (r = cc.Canvas.instance.node) && ((o = new cc.Node()).color = cc.Color.BLACK, i = o.addComponent(cc.Label), o.height = r.height - 60, o.width = r.width - 60, i.overflow = cc.Label.Overflow.SHRINK, i.horizontalAlign = cc.Label.HorizontalAlign.LEFT, i.verticalAlign = cc.Label.VerticalAlign.TOP, i.fontSize = 24, i.string = "出错了，请截屏发送给游戏开发者（Please send this screenshot to the game developer）\nPlatform: WeChat " + n.version + "\nEngine: Cocos Creator v" + window.CocosEngine + "\nDevice: " + n.brand + " " + n.model + " System: " + n.system + "\nError:\n" + t.message, cc.LabelOutline && (o.addComponent(cc.LabelOutline).color = cc.Color.WHITE), o.once("touchend", function () {
        o.destroy(), setTimeout(function () {
          cc.director.resume();
        }, 1e3);
      }), o.parent = r, cc.director.pause()));
    });
  }, {}],
  57: [function (e, t, n) {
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
          };
          e && (i.filePath = e), n && (i.header = n);
          i = wx.downloadFile(i);
          r && i.onProgressUpdate(r);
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
  58: [function (e, t, n) {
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
  59: [function (e, t, n) {
    "use strict";

    var s,
      l,
      f,
      d,
      r,
      a,
      e = e("../../../common/utils");
    function p() {
      var e = wx.getSystemInfoSync();
      return e.deviceOrientation ? "landscape" === e.deviceOrientation : e.screenWidth > e.screenHeight;
    }
    window.__globalAdapter && (s = window.__globalAdapter, l = wx.getSystemInfoSync(), f = l.windowWidth, d = l.windowHeight, s.isSubContext = void 0 === wx.getOpenDataContext, s.isDevTool = "devtools" === l.platform, e.cloneMethod(s, wx, "getSystemInfoSync"), e.cloneMethod(s, wx, "onTouchStart"), e.cloneMethod(s, wx, "onTouchMove"), e.cloneMethod(s, wx, "onTouchEnd"), e.cloneMethod(s, wx, "onTouchCancel"), e.cloneMethod(s, wx, "createInnerAudioContext"), e.cloneMethod(s, wx, "onAudioInterruptionEnd"), e.cloneMethod(s, wx, "onAudioInterruptionBegin"), e.cloneMethod(s, wx, "createVideo"), e.cloneMethod(s, wx, "setPreferredFramesPerSecond"), e.cloneMethod(s, wx, "showKeyboard"), e.cloneMethod(s, wx, "hideKeyboard"), e.cloneMethod(s, wx, "updateKeyboard"), e.cloneMethod(s, wx, "onKeyboardInput"), e.cloneMethod(s, wx, "onKeyboardConfirm"), e.cloneMethod(s, wx, "onKeyboardComplete"), e.cloneMethod(s, wx, "offKeyboardInput"), e.cloneMethod(s, wx, "offKeyboardConfirm"), e.cloneMethod(s, wx, "offKeyboardComplete"), e.cloneMethod(s, wx, "getOpenDataContext"), e.cloneMethod(s, wx, "onMessage"), e.cloneMethod(s, wx, "getSharedCanvas"), e.cloneMethod(s, wx, "loadFont"), e.cloneMethod(s, wx, "onShow"), e.cloneMethod(s, wx, "onHide"), e.cloneMethod(s, wx, "onError"), e.cloneMethod(s, wx, "offError"), r = !1, a = 1, wx.onDeviceOrientationChange && wx.onDeviceOrientationChange(function (e) {
      "landscape" === e.value ? a = 1 : "landscapeReverse" === e.value && (a = -1);
    }), Object.assign(s, {
      startAccelerometer: function startAccelerometer(i) {
        r ? wx.startAccelerometer && wx.startAccelerometer({
          fail: function fail(e) {
            console.error("start accelerometer failed", e);
          }
        }) : (r = !0, wx.onAccelerometerChange && wx.onAccelerometerChange(function (e) {
          var t,
            n = {},
            r = e.x,
            o = e.y;
          p() && (t = r, r = -o, o = t), n.x = r * a, n.y = o * a, n.z = e.z, i && i(n);
        }));
      },
      stopAccelerometer: function stopAccelerometer() {
        wx.stopAccelerometer && wx.stopAccelerometer({
          fail: function fail(e) {
            console.error("stop accelerometer failed", e);
          }
        });
      }
    }), s.getSafeArea = function () {
      var e,
        t,
        n = l.safeArea,
        r = n.top,
        o = n.left,
        i = n.bottom,
        a = n.right,
        c = n.width,
        u = n.height;
      return "ios" === l.platform && !s.isDevTool && p() && (e = r, t = o, n = u, r = d - a, o = e, i = d - t - (t = f - (e = i)), a = e, u = c - t, c = n), {
        top: r,
        left: o,
        bottom: i,
        right: a,
        width: c,
        height: u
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
//# sourceMappingURL=index.js.map 
 			});
 		define("assets/start-scene/index.js", function(require, module, exports){ 			
"use strict";

require("../../@babel/runtime/helpers/Arrayincludes");
require("../../@babel/runtime/helpers/Objectvalues");
var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _classCallCheck2 = require("../../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../../@babel/runtime/helpers/createClass");
var _possibleConstructorReturn2 = require("../../@babel/runtime/helpers/possibleConstructorReturn");
var _getPrototypeOf2 = require("../../@babel/runtime/helpers/getPrototypeOf");
var _inherits2 = require("../../@babel/runtime/helpers/inherits");
var _defineProperty2 = require("../../@babel/runtime/helpers/defineProperty");
var _slicedToArray2 = require("../../@babel/runtime/helpers/slicedToArray");
var _createForOfIteratorHelper2 = require("../../@babel/runtime/helpers/createForOfIteratorHelper");
var _toConsumableArray2 = require("../../@babel/runtime/helpers/toConsumableArray");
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
window.__require = function t(e, n, i) {
  function r(o, s) {
    if (!n[o]) {
      if (!e[o]) {
        var c = o.split("/");
        if (c = c[c.length - 1], !e[c]) {
          var u = "function" == typeof __require && __require;
          if (!s && u) return u(c, !0);
          if (a) return a(c, !0);
          throw new Error("Cannot find module '" + o + "'");
        }
        o = c;
      }
      var l = n[o] = {
        exports: {}
      };
      e[o][0].call(l.exports, function (t) {
        return r(e[o][1][t] || t);
      }, l, l.exports, t, e, n, i);
    }
    return n[o].exports;
  }
  for (var a = "function" == typeof __require && __require, o = 0; o < i.length; o++) r(i[o]);
  return r;
}({
  1: [function (t, e, n) {
    "use strict";

    n.byteLength = function (t) {
      var e = u(t),
        n = e[0],
        i = e[1];
      return 3 * (n + i) / 4 - i;
    }, n.toByteArray = function (t) {
      var e,
        n,
        i = u(t),
        o = i[0],
        s = i[1],
        c = new a(l(0, o, s)),
        h = 0,
        p = s > 0 ? o - 4 : o;
      for (n = 0; n < p; n += 4) e = r[t.charCodeAt(n)] << 18 | r[t.charCodeAt(n + 1)] << 12 | r[t.charCodeAt(n + 2)] << 6 | r[t.charCodeAt(n + 3)], c[h++] = e >> 16 & 255, c[h++] = e >> 8 & 255, c[h++] = 255 & e;
      return 2 === s && (e = r[t.charCodeAt(n)] << 2 | r[t.charCodeAt(n + 1)] >> 4, c[h++] = 255 & e), 1 === s && (e = r[t.charCodeAt(n)] << 10 | r[t.charCodeAt(n + 1)] << 4 | r[t.charCodeAt(n + 2)] >> 2, c[h++] = e >> 8 & 255, c[h++] = 255 & e), c;
    }, n.fromByteArray = function (t) {
      for (var e, n = t.length, r = n % 3, a = [], o = 0, s = n - r; o < s; o += 16383) a.push(h(t, o, o + 16383 > s ? s : o + 16383));
      return 1 === r ? (e = t[n - 1], a.push(i[e >> 2] + i[e << 4 & 63] + "==")) : 2 === r && (e = (t[n - 2] << 8) + t[n - 1], a.push(i[e >> 10] + i[e >> 4 & 63] + i[e << 2 & 63] + "=")), a.join("");
    };
    for (var i = [], r = [], a = "undefined" != typeof Uint8Array ? Uint8Array : Array, o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", s = 0, c = o.length; s < c; ++s) i[s] = o[s], r[o.charCodeAt(s)] = s;
    function u(t) {
      var e = t.length;
      if (e % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
      var n = t.indexOf("=");
      return -1 === n && (n = e), [n, n === e ? 0 : 4 - n % 4];
    }
    function l(t, e, n) {
      return 3 * (e + n) / 4 - n;
    }
    function h(t, e, n) {
      for (var r, a, o = [], s = e; s < n; s += 3) r = (t[s] << 16 & 16711680) + (t[s + 1] << 8 & 65280) + (255 & t[s + 2]), o.push(i[(a = r) >> 18 & 63] + i[a >> 12 & 63] + i[a >> 6 & 63] + i[63 & a]);
      return o.join("");
    }
    r["-".charCodeAt(0)] = 62, r["_".charCodeAt(0)] = 63;
  }, {}],
  2: [function (t, e, n) {
    (function (e) {
      "use strict";

      var i = t("base64-js"),
        r = t("ieee754"),
        a = t("isarray");
      function o() {
        return c.TYPED_ARRAY_SUPPORT ? 2147483647 : 1073741823;
      }
      function s(t, e) {
        if (o() < e) throw new RangeError("Invalid typed array length");
        return c.TYPED_ARRAY_SUPPORT ? (t = new Uint8Array(e)).__proto__ = c.prototype : (null === t && (t = new c(e)), t.length = e), t;
      }
      function c(t, e, n) {
        if (!(c.TYPED_ARRAY_SUPPORT || this instanceof c)) return new c(t, e, n);
        if ("number" == typeof t) {
          if ("string" == typeof e) throw new Error("If encoding is specified then the first argument must be a string");
          return p(this, t);
        }
        return u(this, t, e, n);
      }
      function u(t, e, n, i) {
        if ("number" == typeof e) throw new TypeError('"value" argument must not be a number');
        return "undefined" != typeof ArrayBuffer && e instanceof ArrayBuffer ? g(t, e, n, i) : "string" == typeof e ? f(t, e, n) : m(t, e);
      }
      function l(t) {
        if ("number" != typeof t) throw new TypeError('"size" argument must be a number');
        if (t < 0) throw new RangeError('"size" argument must not be negative');
      }
      function h(t, e, n, i) {
        return l(e), e <= 0 ? s(t, e) : void 0 !== n ? "string" == typeof i ? s(t, e).fill(n, i) : s(t, e).fill(n) : s(t, e);
      }
      function p(t, e) {
        if (l(e), t = s(t, e < 0 ? 0 : 0 | y(e)), !c.TYPED_ARRAY_SUPPORT) for (var n = 0; n < e; ++n) t[n] = 0;
        return t;
      }
      function f(t, e, n) {
        if ("string" == typeof n && "" !== n || (n = "utf8"), !c.isEncoding(n)) throw new TypeError('"encoding" must be a valid string encoding');
        var i = 0 | v(e, n),
          r = (t = s(t, i)).write(e, n);
        return r !== i && (t = t.slice(0, r)), t;
      }
      function d(t, e) {
        var n = e.length < 0 ? 0 : 0 | y(e.length);
        t = s(t, n);
        for (var i = 0; i < n; i += 1) t[i] = 255 & e[i];
        return t;
      }
      function g(t, e, n, i) {
        if (e.byteLength, n < 0 || e.byteLength < n) throw new RangeError("'offset' is out of bounds");
        if (e.byteLength < n + (i || 0)) throw new RangeError("'length' is out of bounds");
        return e = void 0 === n && void 0 === i ? new Uint8Array(e) : void 0 === i ? new Uint8Array(e, n) : new Uint8Array(e, n, i), c.TYPED_ARRAY_SUPPORT ? (t = e).__proto__ = c.prototype : t = d(t, e), t;
      }
      function m(t, e) {
        if (c.isBuffer(e)) {
          var n = 0 | y(e.length);
          return 0 === (t = s(t, n)).length ? t : (e.copy(t, 0, 0, n), t);
        }
        if (e) {
          if ("undefined" != typeof ArrayBuffer && e.buffer instanceof ArrayBuffer || "length" in e) return "number" != typeof e.length || (i = e.length) != i ? s(t, 0) : d(t, e);
          if ("Buffer" === e.type && a(e.data)) return d(t, e.data);
        }
        var i;
        throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.");
      }
      function y(t) {
        if (t >= o()) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + o().toString(16) + " bytes");
        return 0 | t;
      }
      function v(t, e) {
        if (c.isBuffer(t)) return t.length;
        if ("undefined" != typeof ArrayBuffer && "function" == typeof ArrayBuffer.isView && (ArrayBuffer.isView(t) || t instanceof ArrayBuffer)) return t.byteLength;
        "string" != typeof t && (t = "" + t);
        var n = t.length;
        if (0 === n) return 0;
        for (var i = !1;;) switch (e) {
          case "ascii":
          case "latin1":
          case "binary":
            return n;
          case "utf8":
          case "utf-8":
          case void 0:
            return Y(t).length;
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return 2 * n;
          case "hex":
            return n >>> 1;
          case "base64":
            return Q(t).length;
          default:
            if (i) return Y(t).length;
            e = ("" + e).toLowerCase(), i = !0;
        }
      }
      function _(t, e, n) {
        var i = !1;
        if ((void 0 === e || e < 0) && (e = 0), e > this.length) return "";
        if ((void 0 === n || n > this.length) && (n = this.length), n <= 0) return "";
        if ((n >>>= 0) <= (e >>>= 0)) return "";
        for (t || (t = "utf8");;) switch (t) {
          case "hex":
            return M(this, e, n);
          case "utf8":
          case "utf-8":
            return E(this, e, n);
          case "ascii":
            return R(this, e, n);
          case "latin1":
          case "binary":
            return D(this, e, n);
          case "base64":
            return O(this, e, n);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return L(this, e, n);
          default:
            if (i) throw new TypeError("Unknown encoding: " + t);
            t = (t + "").toLowerCase(), i = !0;
        }
      }
      function b(t, e, n) {
        var i = t[e];
        t[e] = t[n], t[n] = i;
      }
      function k(t, e, n, i, r) {
        if (0 === t.length) return -1;
        if ("string" == typeof n ? (i = n, n = 0) : n > 2147483647 ? n = 2147483647 : n < -2147483648 && (n = -2147483648), n = +n, isNaN(n) && (n = r ? 0 : t.length - 1), n < 0 && (n = t.length + n), n >= t.length) {
          if (r) return -1;
          n = t.length - 1;
        } else if (n < 0) {
          if (!r) return -1;
          n = 0;
        }
        if ("string" == typeof e && (e = c.from(e, i)), c.isBuffer(e)) return 0 === e.length ? -1 : S(t, e, n, i, r);
        if ("number" == typeof e) return e &= 255, c.TYPED_ARRAY_SUPPORT && "function" == typeof Uint8Array.prototype.indexOf ? r ? Uint8Array.prototype.indexOf.call(t, e, n) : Uint8Array.prototype.lastIndexOf.call(t, e, n) : S(t, [e], n, i, r);
        throw new TypeError("val must be string, number or Buffer");
      }
      function S(t, e, n, i, r) {
        var a,
          o = 1,
          s = t.length,
          c = e.length;
        if (void 0 !== i && ("ucs2" === (i = String(i).toLowerCase()) || "ucs-2" === i || "utf16le" === i || "utf-16le" === i)) {
          if (t.length < 2 || e.length < 2) return -1;
          o = 2, s /= 2, c /= 2, n /= 2;
        }
        function u(t, e) {
          return 1 === o ? t[e] : t.readUInt16BE(e * o);
        }
        if (r) {
          var l = -1;
          for (a = n; a < s; a++) if (u(t, a) === u(e, -1 === l ? 0 : a - l)) {
            if (-1 === l && (l = a), a - l + 1 === c) return l * o;
          } else -1 !== l && (a -= a - l), l = -1;
        } else for (n + c > s && (n = s - c), a = n; a >= 0; a--) {
          for (var h = !0, p = 0; p < c; p++) if (u(t, a + p) !== u(e, p)) {
            h = !1;
            break;
          }
          if (h) return a;
        }
        return -1;
      }
      function w(t, e, n, i) {
        n = Number(n) || 0;
        var r = t.length - n;
        i ? (i = Number(i)) > r && (i = r) : i = r;
        var a = e.length;
        if (a % 2 != 0) throw new TypeError("Invalid hex string");
        i > a / 2 && (i = a / 2);
        for (var o = 0; o < i; ++o) {
          var s = parseInt(e.substr(2 * o, 2), 16);
          if (isNaN(s)) return o;
          t[n + o] = s;
        }
        return o;
      }
      function A(t, e, n, i) {
        return $(Y(e, t.length - n), t, n, i);
      }
      function I(t, e, n, i) {
        return $(K(e), t, n, i);
      }
      function P(t, e, n, i) {
        return I(t, e, n, i);
      }
      function C(t, e, n, i) {
        return $(Q(e), t, n, i);
      }
      function T(t, e, n, i) {
        return $(z(e, t.length - n), t, n, i);
      }
      function O(t, e, n) {
        return 0 === e && n === t.length ? i.fromByteArray(t) : i.fromByteArray(t.slice(e, n));
      }
      function E(t, e, n) {
        n = Math.min(t.length, n);
        for (var i = [], r = e; r < n;) {
          var a,
            o,
            s,
            c,
            u = t[r],
            l = null,
            h = u > 239 ? 4 : u > 223 ? 3 : u > 191 ? 2 : 1;
          if (r + h <= n) switch (h) {
            case 1:
              u < 128 && (l = u);
              break;
            case 2:
              128 == (192 & (a = t[r + 1])) && (c = (31 & u) << 6 | 63 & a) > 127 && (l = c);
              break;
            case 3:
              a = t[r + 1], o = t[r + 2], 128 == (192 & a) && 128 == (192 & o) && (c = (15 & u) << 12 | (63 & a) << 6 | 63 & o) > 2047 && (c < 55296 || c > 57343) && (l = c);
              break;
            case 4:
              a = t[r + 1], o = t[r + 2], s = t[r + 3], 128 == (192 & a) && 128 == (192 & o) && 128 == (192 & s) && (c = (15 & u) << 18 | (63 & a) << 12 | (63 & o) << 6 | 63 & s) > 65535 && c < 1114112 && (l = c);
          }
          null === l ? (l = 65533, h = 1) : l > 65535 && (l -= 65536, i.push(l >>> 10 & 1023 | 55296), l = 56320 | 1023 & l), i.push(l), r += h;
        }
        return x(i);
      }
      n.Buffer = c, n.SlowBuffer = function (t) {
        return +t != t && (t = 0), c.alloc(+t);
      }, n.INSPECT_MAX_BYTES = 50, c.TYPED_ARRAY_SUPPORT = void 0 !== e.TYPED_ARRAY_SUPPORT ? e.TYPED_ARRAY_SUPPORT : function () {
        try {
          var t = new Uint8Array(1);
          return t.__proto__ = {
            __proto__: Uint8Array.prototype,
            foo: function foo() {
              return 42;
            }
          }, 42 === t.foo() && "function" == typeof t.subarray && 0 === t.subarray(1, 1).byteLength;
        } catch (e) {
          return !1;
        }
      }(), n.kMaxLength = o(), c.poolSize = 8192, c._augment = function (t) {
        return t.__proto__ = c.prototype, t;
      }, c.from = function (t, e, n) {
        return u(null, t, e, n);
      }, c.TYPED_ARRAY_SUPPORT && (c.prototype.__proto__ = Uint8Array.prototype, c.__proto__ = Uint8Array, "undefined" != typeof Symbol && Symbol.species && c[Symbol.species] === c && Object.defineProperty(c, Symbol.species, {
        value: null,
        configurable: !0
      })), c.alloc = function (t, e, n) {
        return h(null, t, e, n);
      }, c.allocUnsafe = function (t) {
        return p(null, t);
      }, c.allocUnsafeSlow = function (t) {
        return p(null, t);
      }, c.isBuffer = function (t) {
        return !(null == t || !t._isBuffer);
      }, c.compare = function (t, e) {
        if (!c.isBuffer(t) || !c.isBuffer(e)) throw new TypeError("Arguments must be Buffers");
        if (t === e) return 0;
        for (var n = t.length, i = e.length, r = 0, a = Math.min(n, i); r < a; ++r) if (t[r] !== e[r]) {
          n = t[r], i = e[r];
          break;
        }
        return n < i ? -1 : i < n ? 1 : 0;
      }, c.isEncoding = function (t) {
        switch (String(t).toLowerCase()) {
          case "hex":
          case "utf8":
          case "utf-8":
          case "ascii":
          case "latin1":
          case "binary":
          case "base64":
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return !0;
          default:
            return !1;
        }
      }, c.concat = function (t, e) {
        if (!a(t)) throw new TypeError('"list" argument must be an Array of Buffers');
        if (0 === t.length) return c.alloc(0);
        var n;
        if (void 0 === e) for (e = 0, n = 0; n < t.length; ++n) e += t[n].length;
        var i = c.allocUnsafe(e),
          r = 0;
        for (n = 0; n < t.length; ++n) {
          var o = t[n];
          if (!c.isBuffer(o)) throw new TypeError('"list" argument must be an Array of Buffers');
          o.copy(i, r), r += o.length;
        }
        return i;
      }, c.byteLength = v, c.prototype._isBuffer = !0, c.prototype.swap16 = function () {
        var t = this.length;
        if (t % 2 != 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
        for (var e = 0; e < t; e += 2) b(this, e, e + 1);
        return this;
      }, c.prototype.swap32 = function () {
        var t = this.length;
        if (t % 4 != 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
        for (var e = 0; e < t; e += 4) b(this, e, e + 3), b(this, e + 1, e + 2);
        return this;
      }, c.prototype.swap64 = function () {
        var t = this.length;
        if (t % 8 != 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
        for (var e = 0; e < t; e += 8) b(this, e, e + 7), b(this, e + 1, e + 6), b(this, e + 2, e + 5), b(this, e + 3, e + 4);
        return this;
      }, c.prototype.toString = function () {
        var t = 0 | this.length;
        return 0 === t ? "" : 0 === arguments.length ? E(this, 0, t) : _.apply(this, arguments);
      }, c.prototype.equals = function (t) {
        if (!c.isBuffer(t)) throw new TypeError("Argument must be a Buffer");
        return this === t || 0 === c.compare(this, t);
      }, c.prototype.inspect = function () {
        var t = "",
          e = n.INSPECT_MAX_BYTES;
        return this.length > 0 && (t = this.toString("hex", 0, e).match(/.{2}/g).join(" "), this.length > e && (t += " ... ")), "<Buffer " + t + ">";
      }, c.prototype.compare = function (t, e, n, i, r) {
        if (!c.isBuffer(t)) throw new TypeError("Argument must be a Buffer");
        if (void 0 === e && (e = 0), void 0 === n && (n = t ? t.length : 0), void 0 === i && (i = 0), void 0 === r && (r = this.length), e < 0 || n > t.length || i < 0 || r > this.length) throw new RangeError("out of range index");
        if (i >= r && e >= n) return 0;
        if (i >= r) return -1;
        if (e >= n) return 1;
        if (this === t) return 0;
        for (var a = (r >>>= 0) - (i >>>= 0), o = (n >>>= 0) - (e >>>= 0), s = Math.min(a, o), u = this.slice(i, r), l = t.slice(e, n), h = 0; h < s; ++h) if (u[h] !== l[h]) {
          a = u[h], o = l[h];
          break;
        }
        return a < o ? -1 : o < a ? 1 : 0;
      }, c.prototype.includes = function (t, e, n) {
        return -1 !== this.indexOf(t, e, n);
      }, c.prototype.indexOf = function (t, e, n) {
        return k(this, t, e, n, !0);
      }, c.prototype.lastIndexOf = function (t, e, n) {
        return k(this, t, e, n, !1);
      }, c.prototype.write = function (t, e, n, i) {
        if (void 0 === e) i = "utf8", n = this.length, e = 0;else if (void 0 === n && "string" == typeof e) i = e, n = this.length, e = 0;else {
          if (!isFinite(e)) throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
          e |= 0, isFinite(n) ? (n |= 0, void 0 === i && (i = "utf8")) : (i = n, n = void 0);
        }
        var r = this.length - e;
        if ((void 0 === n || n > r) && (n = r), t.length > 0 && (n < 0 || e < 0) || e > this.length) throw new RangeError("Attempt to write outside buffer bounds");
        i || (i = "utf8");
        for (var a = !1;;) switch (i) {
          case "hex":
            return w(this, t, e, n);
          case "utf8":
          case "utf-8":
            return A(this, t, e, n);
          case "ascii":
            return I(this, t, e, n);
          case "latin1":
          case "binary":
            return P(this, t, e, n);
          case "base64":
            return C(this, t, e, n);
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return T(this, t, e, n);
          default:
            if (a) throw new TypeError("Unknown encoding: " + i);
            i = ("" + i).toLowerCase(), a = !0;
        }
      }, c.prototype.toJSON = function () {
        return {
          type: "Buffer",
          data: Array.prototype.slice.call(this._arr || this, 0)
        };
      };
      var N = 4096;
      function x(t) {
        var e = t.length;
        if (e <= N) return String.fromCharCode.apply(String, t);
        for (var n = "", i = 0; i < e;) n += String.fromCharCode.apply(String, t.slice(i, i += N));
        return n;
      }
      function R(t, e, n) {
        var i = "";
        n = Math.min(t.length, n);
        for (var r = e; r < n; ++r) i += String.fromCharCode(127 & t[r]);
        return i;
      }
      function D(t, e, n) {
        var i = "";
        n = Math.min(t.length, n);
        for (var r = e; r < n; ++r) i += String.fromCharCode(t[r]);
        return i;
      }
      function M(t, e, n) {
        var i,
          r = t.length;
        (!e || e < 0) && (e = 0), (!n || n < 0 || n > r) && (n = r);
        for (var a = "", o = e; o < n; ++o) a += (i = t[o]) < 16 ? "0" + i.toString(16) : i.toString(16);
        return a;
      }
      function L(t, e, n) {
        for (var i = t.slice(e, n), r = "", a = 0; a < i.length; a += 2) r += String.fromCharCode(i[a] + 256 * i[a + 1]);
        return r;
      }
      function j(t, e, n) {
        if (t % 1 != 0 || t < 0) throw new RangeError("offset is not uint");
        if (t + e > n) throw new RangeError("Trying to access beyond buffer length");
      }
      function U(t, e, n, i, r, a) {
        if (!c.isBuffer(t)) throw new TypeError('"buffer" argument must be a Buffer instance');
        if (e > r || e < a) throw new RangeError('"value" argument is out of bounds');
        if (n + i > t.length) throw new RangeError("Index out of range");
      }
      function F(t, e, n, i) {
        e < 0 && (e = 65535 + e + 1);
        for (var r = 0, a = Math.min(t.length - n, 2); r < a; ++r) t[n + r] = (e & 255 << 8 * (i ? r : 1 - r)) >>> 8 * (i ? r : 1 - r);
      }
      function B(t, e, n, i) {
        e < 0 && (e = 4294967295 + e + 1);
        for (var r = 0, a = Math.min(t.length - n, 4); r < a; ++r) t[n + r] = e >>> 8 * (i ? r : 3 - r) & 255;
      }
      function q(t, e, n, i) {
        if (n + i > t.length) throw new RangeError("Index out of range");
        if (n < 0) throw new RangeError("Index out of range");
      }
      function H(t, e, n, i, a) {
        return a || q(t, 0, n, 4), r.write(t, e, n, i, 23, 4), n + 4;
      }
      function G(t, e, n, i, a) {
        return a || q(t, 0, n, 8), r.write(t, e, n, i, 52, 8), n + 8;
      }
      c.prototype.slice = function (t, e) {
        var n,
          i = this.length;
        if ((t = ~~t) < 0 ? (t += i) < 0 && (t = 0) : t > i && (t = i), (e = void 0 === e ? i : ~~e) < 0 ? (e += i) < 0 && (e = 0) : e > i && (e = i), e < t && (e = t), c.TYPED_ARRAY_SUPPORT) (n = this.subarray(t, e)).__proto__ = c.prototype;else {
          var r = e - t;
          n = new c(r, void 0);
          for (var a = 0; a < r; ++a) n[a] = this[a + t];
        }
        return n;
      }, c.prototype.readUIntLE = function (t, e, n) {
        t |= 0, e |= 0, n || j(t, e, this.length);
        for (var i = this[t], r = 1, a = 0; ++a < e && (r *= 256);) i += this[t + a] * r;
        return i;
      }, c.prototype.readUIntBE = function (t, e, n) {
        t |= 0, e |= 0, n || j(t, e, this.length);
        for (var i = this[t + --e], r = 1; e > 0 && (r *= 256);) i += this[t + --e] * r;
        return i;
      }, c.prototype.readUInt8 = function (t, e) {
        return e || j(t, 1, this.length), this[t];
      }, c.prototype.readUInt16LE = function (t, e) {
        return e || j(t, 2, this.length), this[t] | this[t + 1] << 8;
      }, c.prototype.readUInt16BE = function (t, e) {
        return e || j(t, 2, this.length), this[t] << 8 | this[t + 1];
      }, c.prototype.readUInt32LE = function (t, e) {
        return e || j(t, 4, this.length), (this[t] | this[t + 1] << 8 | this[t + 2] << 16) + 16777216 * this[t + 3];
      }, c.prototype.readUInt32BE = function (t, e) {
        return e || j(t, 4, this.length), 16777216 * this[t] + (this[t + 1] << 16 | this[t + 2] << 8 | this[t + 3]);
      }, c.prototype.readIntLE = function (t, e, n) {
        t |= 0, e |= 0, n || j(t, e, this.length);
        for (var i = this[t], r = 1, a = 0; ++a < e && (r *= 256);) i += this[t + a] * r;
        return i >= (r *= 128) && (i -= Math.pow(2, 8 * e)), i;
      }, c.prototype.readIntBE = function (t, e, n) {
        t |= 0, e |= 0, n || j(t, e, this.length);
        for (var i = e, r = 1, a = this[t + --i]; i > 0 && (r *= 256);) a += this[t + --i] * r;
        return a >= (r *= 128) && (a -= Math.pow(2, 8 * e)), a;
      }, c.prototype.readInt8 = function (t, e) {
        return e || j(t, 1, this.length), 128 & this[t] ? -1 * (255 - this[t] + 1) : this[t];
      }, c.prototype.readInt16LE = function (t, e) {
        e || j(t, 2, this.length);
        var n = this[t] | this[t + 1] << 8;
        return 32768 & n ? 4294901760 | n : n;
      }, c.prototype.readInt16BE = function (t, e) {
        e || j(t, 2, this.length);
        var n = this[t + 1] | this[t] << 8;
        return 32768 & n ? 4294901760 | n : n;
      }, c.prototype.readInt32LE = function (t, e) {
        return e || j(t, 4, this.length), this[t] | this[t + 1] << 8 | this[t + 2] << 16 | this[t + 3] << 24;
      }, c.prototype.readInt32BE = function (t, e) {
        return e || j(t, 4, this.length), this[t] << 24 | this[t + 1] << 16 | this[t + 2] << 8 | this[t + 3];
      }, c.prototype.readFloatLE = function (t, e) {
        return e || j(t, 4, this.length), r.read(this, t, !0, 23, 4);
      }, c.prototype.readFloatBE = function (t, e) {
        return e || j(t, 4, this.length), r.read(this, t, !1, 23, 4);
      }, c.prototype.readDoubleLE = function (t, e) {
        return e || j(t, 8, this.length), r.read(this, t, !0, 52, 8);
      }, c.prototype.readDoubleBE = function (t, e) {
        return e || j(t, 8, this.length), r.read(this, t, !1, 52, 8);
      }, c.prototype.writeUIntLE = function (t, e, n, i) {
        t = +t, e |= 0, n |= 0, i || U(this, t, e, n, Math.pow(2, 8 * n) - 1, 0);
        var r = 1,
          a = 0;
        for (this[e] = 255 & t; ++a < n && (r *= 256);) this[e + a] = t / r & 255;
        return e + n;
      }, c.prototype.writeUIntBE = function (t, e, n, i) {
        t = +t, e |= 0, n |= 0, i || U(this, t, e, n, Math.pow(2, 8 * n) - 1, 0);
        var r = n - 1,
          a = 1;
        for (this[e + r] = 255 & t; --r >= 0 && (a *= 256);) this[e + r] = t / a & 255;
        return e + n;
      }, c.prototype.writeUInt8 = function (t, e, n) {
        return t = +t, e |= 0, n || U(this, t, e, 1, 255, 0), c.TYPED_ARRAY_SUPPORT || (t = Math.floor(t)), this[e] = 255 & t, e + 1;
      }, c.prototype.writeUInt16LE = function (t, e, n) {
        return t = +t, e |= 0, n || U(this, t, e, 2, 65535, 0), c.TYPED_ARRAY_SUPPORT ? (this[e] = 255 & t, this[e + 1] = t >>> 8) : F(this, t, e, !0), e + 2;
      }, c.prototype.writeUInt16BE = function (t, e, n) {
        return t = +t, e |= 0, n || U(this, t, e, 2, 65535, 0), c.TYPED_ARRAY_SUPPORT ? (this[e] = t >>> 8, this[e + 1] = 255 & t) : F(this, t, e, !1), e + 2;
      }, c.prototype.writeUInt32LE = function (t, e, n) {
        return t = +t, e |= 0, n || U(this, t, e, 4, 4294967295, 0), c.TYPED_ARRAY_SUPPORT ? (this[e + 3] = t >>> 24, this[e + 2] = t >>> 16, this[e + 1] = t >>> 8, this[e] = 255 & t) : B(this, t, e, !0), e + 4;
      }, c.prototype.writeUInt32BE = function (t, e, n) {
        return t = +t, e |= 0, n || U(this, t, e, 4, 4294967295, 0), c.TYPED_ARRAY_SUPPORT ? (this[e] = t >>> 24, this[e + 1] = t >>> 16, this[e + 2] = t >>> 8, this[e + 3] = 255 & t) : B(this, t, e, !1), e + 4;
      }, c.prototype.writeIntLE = function (t, e, n, i) {
        if (t = +t, e |= 0, !i) {
          var r = Math.pow(2, 8 * n - 1);
          U(this, t, e, n, r - 1, -r);
        }
        var a = 0,
          o = 1,
          s = 0;
        for (this[e] = 255 & t; ++a < n && (o *= 256);) t < 0 && 0 === s && 0 !== this[e + a - 1] && (s = 1), this[e + a] = (t / o >> 0) - s & 255;
        return e + n;
      }, c.prototype.writeIntBE = function (t, e, n, i) {
        if (t = +t, e |= 0, !i) {
          var r = Math.pow(2, 8 * n - 1);
          U(this, t, e, n, r - 1, -r);
        }
        var a = n - 1,
          o = 1,
          s = 0;
        for (this[e + a] = 255 & t; --a >= 0 && (o *= 256);) t < 0 && 0 === s && 0 !== this[e + a + 1] && (s = 1), this[e + a] = (t / o >> 0) - s & 255;
        return e + n;
      }, c.prototype.writeInt8 = function (t, e, n) {
        return t = +t, e |= 0, n || U(this, t, e, 1, 127, -128), c.TYPED_ARRAY_SUPPORT || (t = Math.floor(t)), t < 0 && (t = 255 + t + 1), this[e] = 255 & t, e + 1;
      }, c.prototype.writeInt16LE = function (t, e, n) {
        return t = +t, e |= 0, n || U(this, t, e, 2, 32767, -32768), c.TYPED_ARRAY_SUPPORT ? (this[e] = 255 & t, this[e + 1] = t >>> 8) : F(this, t, e, !0), e + 2;
      }, c.prototype.writeInt16BE = function (t, e, n) {
        return t = +t, e |= 0, n || U(this, t, e, 2, 32767, -32768), c.TYPED_ARRAY_SUPPORT ? (this[e] = t >>> 8, this[e + 1] = 255 & t) : F(this, t, e, !1), e + 2;
      }, c.prototype.writeInt32LE = function (t, e, n) {
        return t = +t, e |= 0, n || U(this, t, e, 4, 2147483647, -2147483648), c.TYPED_ARRAY_SUPPORT ? (this[e] = 255 & t, this[e + 1] = t >>> 8, this[e + 2] = t >>> 16, this[e + 3] = t >>> 24) : B(this, t, e, !0), e + 4;
      }, c.prototype.writeInt32BE = function (t, e, n) {
        return t = +t, e |= 0, n || U(this, t, e, 4, 2147483647, -2147483648), t < 0 && (t = 4294967295 + t + 1), c.TYPED_ARRAY_SUPPORT ? (this[e] = t >>> 24, this[e + 1] = t >>> 16, this[e + 2] = t >>> 8, this[e + 3] = 255 & t) : B(this, t, e, !1), e + 4;
      }, c.prototype.writeFloatLE = function (t, e, n) {
        return H(this, t, e, !0, n);
      }, c.prototype.writeFloatBE = function (t, e, n) {
        return H(this, t, e, !1, n);
      }, c.prototype.writeDoubleLE = function (t, e, n) {
        return G(this, t, e, !0, n);
      }, c.prototype.writeDoubleBE = function (t, e, n) {
        return G(this, t, e, !1, n);
      }, c.prototype.copy = function (t, e, n, i) {
        if (n || (n = 0), i || 0 === i || (i = this.length), e >= t.length && (e = t.length), e || (e = 0), i > 0 && i < n && (i = n), i === n) return 0;
        if (0 === t.length || 0 === this.length) return 0;
        if (e < 0) throw new RangeError("targetStart out of bounds");
        if (n < 0 || n >= this.length) throw new RangeError("sourceStart out of bounds");
        if (i < 0) throw new RangeError("sourceEnd out of bounds");
        i > this.length && (i = this.length), t.length - e < i - n && (i = t.length - e + n);
        var r,
          a = i - n;
        if (this === t && n < e && e < i) for (r = a - 1; r >= 0; --r) t[r + e] = this[r + n];else if (a < 1e3 || !c.TYPED_ARRAY_SUPPORT) for (r = 0; r < a; ++r) t[r + e] = this[r + n];else Uint8Array.prototype.set.call(t, this.subarray(n, n + a), e);
        return a;
      }, c.prototype.fill = function (t, e, n, i) {
        if ("string" == typeof t) {
          if ("string" == typeof e ? (i = e, e = 0, n = this.length) : "string" == typeof n && (i = n, n = this.length), 1 === t.length) {
            var r = t.charCodeAt(0);
            r < 256 && (t = r);
          }
          if (void 0 !== i && "string" != typeof i) throw new TypeError("encoding must be a string");
          if ("string" == typeof i && !c.isEncoding(i)) throw new TypeError("Unknown encoding: " + i);
        } else "number" == typeof t && (t &= 255);
        if (e < 0 || this.length < e || this.length < n) throw new RangeError("Out of range index");
        if (n <= e) return this;
        var a;
        if (e >>>= 0, n = void 0 === n ? this.length : n >>> 0, t || (t = 0), "number" == typeof t) for (a = e; a < n; ++a) this[a] = t;else {
          var o = c.isBuffer(t) ? t : Y(new c(t, i).toString()),
            s = o.length;
          for (a = 0; a < n - e; ++a) this[a + e] = o[a % s];
        }
        return this;
      };
      var V = /[^+\/0-9A-Za-z-_]/g;
      function J(t) {
        if ((t = W(t).replace(V, "")).length < 2) return "";
        for (; t.length % 4 != 0;) t += "=";
        return t;
      }
      function W(t) {
        return t.trim ? t.trim() : t.replace(/^\s+|\s+$/g, "");
      }
      function Y(t, e) {
        var n;
        e = e || 1 / 0;
        for (var i = t.length, r = null, a = [], o = 0; o < i; ++o) {
          if ((n = t.charCodeAt(o)) > 55295 && n < 57344) {
            if (!r) {
              if (n > 56319) {
                (e -= 3) > -1 && a.push(239, 191, 189);
                continue;
              }
              if (o + 1 === i) {
                (e -= 3) > -1 && a.push(239, 191, 189);
                continue;
              }
              r = n;
              continue;
            }
            if (n < 56320) {
              (e -= 3) > -1 && a.push(239, 191, 189), r = n;
              continue;
            }
            n = 65536 + (r - 55296 << 10 | n - 56320);
          } else r && (e -= 3) > -1 && a.push(239, 191, 189);
          if (r = null, n < 128) {
            if ((e -= 1) < 0) break;
            a.push(n);
          } else if (n < 2048) {
            if ((e -= 2) < 0) break;
            a.push(n >> 6 | 192, 63 & n | 128);
          } else if (n < 65536) {
            if ((e -= 3) < 0) break;
            a.push(n >> 12 | 224, n >> 6 & 63 | 128, 63 & n | 128);
          } else {
            if (!(n < 1114112)) throw new Error("Invalid code point");
            if ((e -= 4) < 0) break;
            a.push(n >> 18 | 240, n >> 12 & 63 | 128, n >> 6 & 63 | 128, 63 & n | 128);
          }
        }
        return a;
      }
      function K(t) {
        for (var e = [], n = 0; n < t.length; ++n) e.push(255 & t.charCodeAt(n));
        return e;
      }
      function z(t, e) {
        for (var n, i, r, a = [], o = 0; o < t.length && !((e -= 2) < 0); ++o) i = (n = t.charCodeAt(o)) >> 8, r = n % 256, a.push(r), a.push(i);
        return a;
      }
      function Q(t) {
        return i.toByteArray(J(t));
      }
      function $(t, e, n, i) {
        for (var r = 0; r < i && !(r + n >= e.length || r >= t.length); ++r) e[r + n] = t[r];
        return r;
      }
    }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
  }, {
    "base64-js": 1,
    ieee754: 4,
    isarray: 3
  }],
  3: [function (t, e) {
    var n = {}.toString;
    e.exports = Array.isArray || function (t) {
      return "[object Array]" == n.call(t);
    };
  }, {}],
  4: [function (t, e, n) {
    n.read = function (t, e, n, i, r) {
      var a,
        o,
        s = 8 * r - i - 1,
        c = (1 << s) - 1,
        u = c >> 1,
        l = -7,
        h = n ? r - 1 : 0,
        p = n ? -1 : 1,
        f = t[e + h];
      for (h += p, a = f & (1 << -l) - 1, f >>= -l, l += s; l > 0; a = 256 * a + t[e + h], h += p, l -= 8);
      for (o = a & (1 << -l) - 1, a >>= -l, l += i; l > 0; o = 256 * o + t[e + h], h += p, l -= 8);
      if (0 === a) a = 1 - u;else {
        if (a === c) return o ? NaN : 1 / 0 * (f ? -1 : 1);
        o += Math.pow(2, i), a -= u;
      }
      return (f ? -1 : 1) * o * Math.pow(2, a - i);
    }, n.write = function (t, e, n, i, r, a) {
      var o,
        s,
        c,
        u = 8 * a - r - 1,
        l = (1 << u) - 1,
        h = l >> 1,
        p = 23 === r ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
        f = i ? 0 : a - 1,
        d = i ? 1 : -1,
        g = e < 0 || 0 === e && 1 / e < 0 ? 1 : 0;
      for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (s = isNaN(e) ? 1 : 0, o = l) : (o = Math.floor(Math.log(e) / Math.LN2), e * (c = Math.pow(2, -o)) < 1 && (o--, c *= 2), (e += o + h >= 1 ? p / c : p * Math.pow(2, 1 - h)) * c >= 2 && (o++, c /= 2), o + h >= l ? (s = 0, o = l) : o + h >= 1 ? (s = (e * c - 1) * Math.pow(2, r), o += h) : (s = e * Math.pow(2, h - 1) * Math.pow(2, r), o = 0)); r >= 8; t[n + f] = 255 & s, f += d, s /= 256, r -= 8);
      for (o = o << r | s, u += r; u > 0; t[n + f] = 255 & o, f += d, o /= 256, u -= 8);
      t[n + f - d] |= 128 * g;
    };
  }, {}],
  5: [function (t, e, n) {
    var i;
    i = function i(t) {
      t.version = "1.2.2";
      var e = function () {
          for (var t = 0, e = new Array(256), n = 0; 256 != n; ++n) t = 1 & (t = 1 & (t = 1 & (t = 1 & (t = 1 & (t = 1 & (t = 1 & (t = 1 & (t = n) ? -306674912 ^ t >>> 1 : t >>> 1) ? -306674912 ^ t >>> 1 : t >>> 1) ? -306674912 ^ t >>> 1 : t >>> 1) ? -306674912 ^ t >>> 1 : t >>> 1) ? -306674912 ^ t >>> 1 : t >>> 1) ? -306674912 ^ t >>> 1 : t >>> 1) ? -306674912 ^ t >>> 1 : t >>> 1) ? -306674912 ^ t >>> 1 : t >>> 1, e[n] = t;
          return "undefined" != typeof Int32Array ? new Int32Array(e) : e;
        }(),
        n = function (t) {
          var e = 0,
            n = 0,
            i = 0,
            r = "undefined" != typeof Int32Array ? new Int32Array(4096) : new Array(4096);
          for (i = 0; 256 != i; ++i) r[i] = t[i];
          for (i = 0; 256 != i; ++i) for (n = t[i], e = 256 + i; e < 4096; e += 256) n = r[e] = n >>> 8 ^ t[255 & n];
          var a = [];
          for (i = 1; 16 != i; ++i) a[i - 1] = "undefined" != typeof Int32Array ? r.subarray(256 * i, 256 * i + 256) : r.slice(256 * i, 256 * i + 256);
          return a;
        }(e),
        i = n[0],
        r = n[1],
        a = n[2],
        o = n[3],
        s = n[4],
        c = n[5],
        u = n[6],
        l = n[7],
        h = n[8],
        p = n[9],
        f = n[10],
        d = n[11],
        g = n[12],
        m = n[13],
        y = n[14];
      t.table = e, t.bstr = function (t, n) {
        for (var i = -1 ^ n, r = 0, a = t.length; r < a;) i = i >>> 8 ^ e[255 & (i ^ t.charCodeAt(r++))];
        return ~i;
      }, t.buf = function (t, n) {
        for (var v = -1 ^ n, _ = t.length - 15, b = 0; b < _;) v = y[t[b++] ^ 255 & v] ^ m[t[b++] ^ v >> 8 & 255] ^ g[t[b++] ^ v >> 16 & 255] ^ d[t[b++] ^ v >>> 24] ^ f[t[b++]] ^ p[t[b++]] ^ h[t[b++]] ^ l[t[b++]] ^ u[t[b++]] ^ c[t[b++]] ^ s[t[b++]] ^ o[t[b++]] ^ a[t[b++]] ^ r[t[b++]] ^ i[t[b++]] ^ e[t[b++]];
        for (_ += 15; b < _;) v = v >>> 8 ^ e[255 & (v ^ t[b++])];
        return ~v;
      }, t.str = function (t, n) {
        for (var i = -1 ^ n, r = 0, a = t.length, o = 0, s = 0; r < a;) (o = t.charCodeAt(r++)) < 128 ? i = i >>> 8 ^ e[255 & (i ^ o)] : o < 2048 ? i = (i = i >>> 8 ^ e[255 & (i ^ (192 | o >> 6 & 31))]) >>> 8 ^ e[255 & (i ^ (128 | 63 & o))] : o >= 55296 && o < 57344 ? (o = 64 + (1023 & o), s = 1023 & t.charCodeAt(r++), i = (i = (i = (i = i >>> 8 ^ e[255 & (i ^ (240 | o >> 8 & 7))]) >>> 8 ^ e[255 & (i ^ (128 | o >> 2 & 63))]) >>> 8 ^ e[255 & (i ^ (128 | s >> 6 & 15 | (3 & o) << 4))]) >>> 8 ^ e[255 & (i ^ (128 | 63 & s))]) : i = (i = (i = i >>> 8 ^ e[255 & (i ^ (224 | o >> 12 & 15))]) >>> 8 ^ e[255 & (i ^ (128 | o >> 6 & 63))]) >>> 8 ^ e[255 & (i ^ (128 | 63 & o))];
        return ~i;
      };
    }, "undefined" == typeof DO_NOT_EXPORT_CRC ? "object" == _typeof2(n) ? i(n) : "function" == typeof define && define.amd ? define(function () {
      var t = {};
      return i(t), t;
    }) : i({}) : i({});
  }, {}],
  6: [function (t, e) {
    "use strict";

    var n = new RegExp("(%[a-f0-9]{2})|([^%]+?)", "gi"),
      i = new RegExp("(%[a-f0-9]{2})+", "gi");
    function r(t, e) {
      try {
        return [decodeURIComponent(t.join(""))];
      } catch (a) {}
      if (1 === t.length) return t;
      e = e || 1;
      var n = t.slice(0, e),
        i = t.slice(e);
      return Array.prototype.concat.call([], r(n), r(i));
    }
    function a(t) {
      try {
        return decodeURIComponent(t);
      } catch (a) {
        for (var e = t.match(n) || [], i = 1; i < e.length; i++) e = (t = r(e, i).join("")).match(n) || [];
        return t;
      }
    }
    function o(t) {
      for (var e = {
          "%FE%FF": "\uFFFD\uFFFD",
          "%FF%FE": "\uFFFD\uFFFD"
        }, n = i.exec(t); n;) {
        try {
          e[n[0]] = decodeURIComponent(n[0]);
        } catch (u) {
          var r = a(n[0]);
          r !== n[0] && (e[n[0]] = r);
        }
        n = i.exec(t);
      }
      e["%C2"] = "\uFFFD";
      for (var o = Object.keys(e), s = 0; s < o.length; s++) {
        var c = o[s];
        t = t.replace(new RegExp(c, "g"), e[c]);
      }
      return t;
    }
    e.exports = function (t) {
      if ("string" != typeof t) throw new TypeError("Expected `encodedURI` to be of type `string`, got `" + _typeof2(t) + "`");
      try {
        return t = t.replace(/\+/g, " "), decodeURIComponent(t);
      } catch (e) {
        return o(t);
      }
    };
  }, {}],
  7: [function (t, e) {
    "use strict";

    e.exports = function (t, e) {
      for (var n = {}, i = Object.keys(t), r = Array.isArray(e), a = 0; a < i.length; a++) {
        var o = i[a],
          s = t[o];
        (r ? -1 !== e.indexOf(o) : e(o, s, t)) && (n[o] = s);
      }
      return n;
    };
  }, {}],
  8: [function (t, e, n) {
    "use strict";

    var i = t("strict-uri-encode"),
      r = t("decode-uri-component"),
      a = t("split-on-first"),
      o = t("filter-obj"),
      s = function s(t) {
        return null == t;
      },
      c = Symbol("encodeFragmentIdentifier");
    function u(t) {
      switch (t.arrayFormat) {
        case "index":
          return function (e) {
            return function (n, i) {
              var r = n.length;
              return void 0 === i || t.skipNull && null === i || t.skipEmptyString && "" === i ? n : null === i ? [].concat(_toConsumableArray2(n), [[p(e, t), "[", r, "]"].join("")]) : [].concat(_toConsumableArray2(n), [[p(e, t), "[", p(r, t), "]=", p(i, t)].join("")]);
            };
          };
        case "bracket":
          return function (e) {
            return function (n, i) {
              return void 0 === i || t.skipNull && null === i || t.skipEmptyString && "" === i ? n : null === i ? [].concat(_toConsumableArray2(n), [[p(e, t), "[]"].join("")]) : [].concat(_toConsumableArray2(n), [[p(e, t), "[]=", p(i, t)].join("")]);
            };
          };
        case "colon-list-separator":
          return function (e) {
            return function (n, i) {
              return void 0 === i || t.skipNull && null === i || t.skipEmptyString && "" === i ? n : null === i ? [].concat(_toConsumableArray2(n), [[p(e, t), ":list="].join("")]) : [].concat(_toConsumableArray2(n), [[p(e, t), ":list=", p(i, t)].join("")]);
            };
          };
        case "comma":
        case "separator":
        case "bracket-separator":
          {
            var _e2 = "bracket-separator" === t.arrayFormat ? "[]=" : "=";
            return function (n) {
              return function (i, r) {
                return void 0 === r || t.skipNull && null === r || t.skipEmptyString && "" === r ? i : (r = null === r ? "" : r, 0 === i.length ? [[p(n, t), _e2, p(r, t)].join("")] : [[i, p(r, t)].join(t.arrayFormatSeparator)]);
              };
            };
          }
        default:
          return function (e) {
            return function (n, i) {
              return void 0 === i || t.skipNull && null === i || t.skipEmptyString && "" === i ? n : null === i ? [].concat(_toConsumableArray2(n), [p(e, t)]) : [].concat(_toConsumableArray2(n), [[p(e, t), "=", p(i, t)].join("")]);
            };
          };
      }
    }
    function l(t) {
      var e;
      switch (t.arrayFormat) {
        case "index":
          return function (t, n, i) {
            e = /\[(\d*)\]$/.exec(t), t = t.replace(/\[\d*\]$/, ""), e ? (void 0 === i[t] && (i[t] = {}), i[t][e[1]] = n) : i[t] = n;
          };
        case "bracket":
          return function (t, n, i) {
            e = /(\[\])$/.exec(t), t = t.replace(/\[\]$/, ""), e ? void 0 !== i[t] ? i[t] = [].concat(i[t], n) : i[t] = [n] : i[t] = n;
          };
        case "colon-list-separator":
          return function (t, n, i) {
            e = /(:list)$/.exec(t), t = t.replace(/:list$/, ""), e ? void 0 !== i[t] ? i[t] = [].concat(i[t], n) : i[t] = [n] : i[t] = n;
          };
        case "comma":
        case "separator":
          return function (e, n, i) {
            var r = "string" == typeof n && n.includes(t.arrayFormatSeparator),
              a = "string" == typeof n && !r && f(n, t).includes(t.arrayFormatSeparator);
            n = a ? f(n, t) : n;
            var o = r || a ? n.split(t.arrayFormatSeparator).map(function (e) {
              return f(e, t);
            }) : null === n ? n : f(n, t);
            i[e] = o;
          };
        case "bracket-separator":
          return function (e, n, i) {
            var r = /(\[\])$/.test(e);
            if (e = e.replace(/\[\]$/, ""), !r) return void (i[e] = n ? f(n, t) : n);
            var a = null === n ? [] : n.split(t.arrayFormatSeparator).map(function (e) {
              return f(e, t);
            });
            void 0 !== i[e] ? i[e] = [].concat(i[e], a) : i[e] = a;
          };
        default:
          return function (t, e, n) {
            void 0 !== n[t] ? n[t] = [].concat(n[t], e) : n[t] = e;
          };
      }
    }
    function h(t) {
      if ("string" != typeof t || 1 !== t.length) throw new TypeError("arrayFormatSeparator must be single character string");
    }
    function p(t, e) {
      return e.encode ? e.strict ? i(t) : encodeURIComponent(t) : t;
    }
    function f(t, e) {
      return e.decode ? r(t) : t;
    }
    function d(t) {
      return Array.isArray(t) ? t.sort() : "object" == _typeof2(t) ? d(Object.keys(t)).sort(function (t, e) {
        return Number(t) - Number(e);
      }).map(function (e) {
        return t[e];
      }) : t;
    }
    function g(t) {
      var e = t.indexOf("#");
      return -1 !== e && (t = t.slice(0, e)), t;
    }
    function m(t) {
      var e = "";
      var n = t.indexOf("#");
      return -1 !== n && (e = t.slice(n)), e;
    }
    function y(t) {
      var e = (t = g(t)).indexOf("?");
      return -1 === e ? "" : t.slice(e + 1);
    }
    function v(t, e) {
      return e.parseNumbers && !Number.isNaN(Number(t)) && "string" == typeof t && "" !== t.trim() ? t = Number(t) : !e.parseBooleans || null === t || "true" !== t.toLowerCase() && "false" !== t.toLowerCase() || (t = "true" === t.toLowerCase()), t;
    }
    function _(t, e) {
      h((e = Object.assign({
        decode: !0,
        sort: !0,
        arrayFormat: "none",
        arrayFormatSeparator: ",",
        parseNumbers: !1,
        parseBooleans: !1
      }, e)).arrayFormatSeparator);
      var n = l(e),
        i = Object.create(null);
      if ("string" != typeof t) return i;
      if (!(t = t.trim().replace(/^[?#&]/, ""))) return i;
      var _iterator = _createForOfIteratorHelper2(t.split("&")),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _r2 = _step.value;
          if ("" === _r2) continue;
          var _a = a(e.decode ? _r2.replace(/\+/g, " ") : _r2, "="),
            _a2 = _slicedToArray2(_a, 2),
            _t3 = _a2[0],
            _o = _a2[1];
          _o = void 0 === _o ? null : ["comma", "separator", "bracket-separator"].includes(e.arrayFormat) ? _o : f(_o, e), n(f(_t3, e), _o, i);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      for (var _i = 0, _Object$keys = Object.keys(i); _i < _Object$keys.length; _i++) {
        var _r = _Object$keys[_i];
        var _t2 = i[_r];
        if ("object" == _typeof2(_t2) && null !== _t2) for (var _i2 = 0, _Object$keys2 = Object.keys(_t2); _i2 < _Object$keys2.length; _i2++) {
          var _n = _Object$keys2[_i2];
          _t2[_n] = v(_t2[_n], e);
        } else i[_r] = v(_t2, e);
      }
      return !1 === e.sort ? i : (!0 === e.sort ? Object.keys(i).sort() : Object.keys(i).sort(e.sort)).reduce(function (t, e) {
        var n = i[e];
        return Boolean(n) && "object" == _typeof2(n) && !Array.isArray(n) ? t[e] = d(n) : t[e] = n, t;
      }, Object.create(null));
    }
    n.extract = y, n.parse = _, n.stringify = function (t, e) {
      if (!t) return "";
      h((e = Object.assign({
        encode: !0,
        strict: !0,
        arrayFormat: "none",
        arrayFormatSeparator: ","
      }, e)).arrayFormatSeparator);
      var n = function n(_n2) {
          return e.skipNull && s(t[_n2]) || e.skipEmptyString && "" === t[_n2];
        },
        i = u(e),
        r = {};
      for (var _i3 = 0, _Object$keys3 = Object.keys(t); _i3 < _Object$keys3.length; _i3++) {
        var _o2 = _Object$keys3[_i3];
        n(_o2) || (r[_o2] = t[_o2]);
      }
      var a = Object.keys(r);
      return !1 !== e.sort && a.sort(e.sort), a.map(function (n) {
        var r = t[n];
        return void 0 === r ? "" : null === r ? p(n, e) : Array.isArray(r) ? 0 === r.length && "bracket-separator" === e.arrayFormat ? p(n, e) + "[]" : r.reduce(i(n), []).join("&") : p(n, e) + "=" + p(r, e);
      }).filter(function (t) {
        return t.length > 0;
      }).join("&");
    }, n.parseUrl = function (t, e) {
      e = Object.assign({
        decode: !0
      }, e);
      var _a3 = a(t, "#"),
        _a4 = _slicedToArray2(_a3, 2),
        n = _a4[0],
        i = _a4[1];
      return Object.assign({
        url: n.split("?")[0] || "",
        query: _(y(t), e)
      }, e && e.parseFragmentIdentifier && i ? {
        fragmentIdentifier: f(i, e)
      } : {});
    }, n.stringifyUrl = function (t, e) {
      e = Object.assign(_defineProperty2({
        encode: !0,
        strict: !0
      }, c, !0), e);
      var i = g(t.url).split("?")[0] || "",
        r = n.extract(t.url),
        a = n.parse(r, {
          sort: !1
        }),
        o = Object.assign(a, t.query);
      var s = n.stringify(o, e);
      s && (s = "?".concat(s));
      var u = m(t.url);
      return t.fragmentIdentifier && (u = "#".concat(e[c] ? p(t.fragmentIdentifier, e) : t.fragmentIdentifier)), "".concat(i).concat(s).concat(u);
    }, n.pick = function (t, e, i) {
      i = Object.assign(_defineProperty2({
        parseFragmentIdentifier: !0
      }, c, !1), i);
      var _n$parseUrl = n.parseUrl(t, i),
        r = _n$parseUrl.url,
        a = _n$parseUrl.query,
        s = _n$parseUrl.fragmentIdentifier;
      return n.stringifyUrl({
        url: r,
        query: o(a, e),
        fragmentIdentifier: s
      }, i);
    }, n.exclude = function (t, e, i) {
      var r = Array.isArray(e) ? function (t) {
        return !e.includes(t);
      } : function (t, n) {
        return !e(t, n);
      };
      return n.pick(t, r, i);
    };
  }, {
    "decode-uri-component": 6,
    "filter-obj": 7,
    "split-on-first": 9,
    "strict-uri-encode": 10
  }],
  9: [function (t, e) {
    "use strict";

    e.exports = function (t, e) {
      if ("string" != typeof t || "string" != typeof e) throw new TypeError("Expected the arguments to be of type `string`");
      if ("" === e) return [t];
      var n = t.indexOf(e);
      return -1 === n ? [t] : [t.slice(0, n), t.slice(n + e.length)];
    };
  }, {}],
  10: [function (t, e) {
    "use strict";

    e.exports = function (t) {
      return encodeURIComponent(t).replace(/[!'()*]/g, function (t) {
        return "%".concat(t.charCodeAt(0).toString(16).toUpperCase());
      });
    };
  }, {}],
  AdapterComponent: [function (t, e, n) {
    "use strict";

    cc._RF.push(e, "d43eaxvBJZJap5z5JQUF2DD", "AdapterComponent");
    var i = this && this.__decorate || function (t, e, n, i) {
      var r,
        a = arguments.length,
        o = a < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, n) : i;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, n, i);else for (var s = t.length - 1; s >= 0; s--) (r = t[s]) && (o = (a < 3 ? r(o) : a > 3 ? r(e, n, o) : r(e, n)) || o);
      return a > 3 && o && Object.defineProperty(e, n, o), o;
    };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var r = t("./mini-game-viewport"),
      _cc$_decorator = cc._decorator,
      a = _cc$_decorator.ccclass,
      o = _cc$_decorator.executionOrder,
      s = _cc$_decorator.requireComponent;
    var c = /*#__PURE__*/function (_cc$Component) {
      function c() {
        _classCallCheck2(this, c);
        return _callSuper(this, c, arguments);
      }
      _inherits2(c, _cc$Component);
      return _createClass2(c, [{
        key: "onLoad",
        value: function onLoad() {
          var t = this.getComponent(cc.Canvas);
          if (!t) return;
          if (this.detachViewport = r.attachMiniGameViewport(t, function (_ref) {
            var t = _ref.width,
              e = _ref.height;
            return e / t < 16 / 9 ? cc.ResolutionPolicy.FIXED_HEIGHT : cc.ResolutionPolicy.FIXED_WIDTH;
          }), this.detachViewport) return;
          var e = cc.view.getVisibleSize();
          e.height / e.width < 16 / 9 && (t.fitHeight = !0, t.fitWidth = !1);
        }
      }, {
        key: "onDestroy",
        value: function onDestroy() {
          var t;
          null === (t = this.detachViewport) || void 0 === t || t.call(this);
        }
      }]);
    }(cc.Component);
    c = i([a, o(-100), s(cc.Canvas)], c), n.default = c, cc._RF.pop();
  }, {
    "./mini-game-viewport": "mini-game-viewport"
  }],
  SpinePreviewMode: [function (t, e, n) {
    "use strict";

    cc._RF.push(e, "8c218VUmjBMTZeN3vW/KbZT", "SpinePreviewMode");
    var i = this && this.__decorate || function (t, e, n, i) {
      var r,
        a = arguments.length,
        o = a < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, n) : i;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, n, i);else for (var s = t.length - 1; s >= 0; s--) (r = t[s]) && (o = (a < 3 ? r(o) : a > 3 ? r(e, n, o) : r(e, n)) || o);
      return a > 3 && o && Object.defineProperty(e, n, o), o;
    };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var _cc$_decorator2 = cc._decorator,
      r = _cc$_decorator2.ccclass,
      a = _cc$_decorator2.property;
    var o = /*#__PURE__*/function (_cc$Component2) {
      function o() {
        _classCallCheck2(this, o);
        return _callSuper(this, o, arguments);
      }
      _inherits2(o, _cc$Component2);
      return _createClass2(o, null, [{
        key: "spinePreviewMode",
        value: function spinePreviewMode() {}
      }]);
    }(cc.Component);
    o = i([r], o), n.default = o, o.spinePreviewMode(), cc._RF.pop();
  }, {}],
  blockEditorPrefab: [function (t, e, n) {
    "use strict";

    cc._RF.push(e, "5c0a1NoiWZPf7dwBgQqTPdJ", "blockEditorPrefab");
    var i = this && this.__decorate || function (t, e, n, i) {
      var r,
        a = arguments.length,
        o = a < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, n) : i;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, n, i);else for (var s = t.length - 1; s >= 0; s--) (r = t[s]) && (o = (a < 3 ? r(o) : a > 3 ? r(e, n, o) : r(e, n)) || o);
      return a > 3 && o && Object.defineProperty(e, n, o), o;
    };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var _cc$_decorator3 = cc._decorator,
      r = _cc$_decorator3.ccclass,
      a = _cc$_decorator3.property;
    var o = /*#__PURE__*/function (_cc$Component3) {
      function o() {
        var _this2;
        _classCallCheck2(this, o);
        _this2 = _callSuper(this, o, arguments), _this2.layerNumber = null, _this2.blockImg = null, _this2.moldTypeText = null, _this2.rolNum = 0, _this2.rowNum = 0, _this2.layerIndex = 0, _this2.moldType = 0, _this2.deleteCallback = null;
        return _this2;
      }
      _inherits2(o, _cc$Component3);
      return _createClass2(o, [{
        key: "start",
        value: function start() {
          this.node.on(cc.Node.EventType.TOUCH_END, this.deleteBlock, this);
        }
      }, {
        key: "setBlockLayerNum",
        value: function setBlockLayerNum(t, e, n, i, r) {
          this.rolNum = t, this.rowNum = e, this.layerIndex = n, this.moldType = i, 2 == this.moldType ? this.moldTypeText.active = !0 : this.moldTypeText.active = !1, this.deleteCallback = r, this.layerNumber.node.active = !0, this.layerNumber.string = "" + this.layerIndex;
        }
      }, {
        key: "setBlockImgType",
        value: function setBlockImgType(t, e) {
          this.moldType = e, 2 == this.moldType ? this.moldTypeText.active = !0 : this.moldTypeText.active = !1, this.blockImg.active = 0 != t;
        }
      }, {
        key: "deleteBlock",
        value: function deleteBlock() {
          this.deleteCallback && this.deleteCallback(this.rolNum, this.rowNum, this.layerIndex);
        }
      }]);
    }(cc.Component);
    i([a(cc.Label)], o.prototype, "layerNumber", void 0), i([a(cc.Node)], o.prototype, "blockImg", void 0), i([a(cc.Node)], o.prototype, "moldTypeText", void 0), o = i([r], o), n.default = o, cc._RF.pop();
  }, {}],
  "build-only": [function (t, e, n) {
    "use strict";

    function i() {}
    cc._RF.push(e, "6fe25/F/jFD/o2kJNhBQs/y", "build-only"), Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.getBuildLocalIP = n.getBuildEnvName = n.getAlipayBuildChannel = n.isAliFarm = n.getLogLevel = n.getBuildNumber = n.isBeta3Env = n.isBetaEnv = void 0, n.isBetaEnv = function () {
      return !1;
    }, n.isBeta3Env = function () {
      return !1;
    }, n.getBuildNumber = function () {
      return 1211;
    }, n.getLogLevel = function () {
      return 1;
    }, n.isAliFarm = function () {}, n.getAlipayBuildChannel = i, n.getBuildEnvName = function () {
      return "undefined";
    }, n.getBuildLocalIP = function () {}, cc._RF.pop();
  }, {}],
  "client-event-key": [function (t, e, n) {
    "use strict";

    cc._RF.push(e, "55c2cupfTBFope+hhRTisfy", "client-event-key"), Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.CmdEvents = void 0, n.CmdEvents = {
      UPDATE_SERVER_TIME: "update_server_time",
      NET_STATUS_CHANGE: "net_status_change",
      RE_CONNECTED: "re_connected",
      CHANGE_ACCOUNT: "CmdEvents.change_account",
      CreateRoleInfo: "CmdEvents.CreateRoleInfo",
      CreateRoleRst: "CmdEvents.CreateRoleRst",
      CHANGE_INFO: "CmdEvents.change_info",
      LoginSuccesss: "CmdEvents.LoginSuccesss",
      DIALOG_OPEN: "CmdEvents.dialog_open",
      DIALOG_CLOSE: "CmdEvents.dialog_close",
      DIALOG_EX_DESTROY: "CmdEvents.dialog_ex_destroy",
      SelectAvatar: "CmdEvents.SelectAvatar"
    }, cc._RF.pop();
  }, {}],
  "data-env": [function (t, e, n) {
    "use strict";

    cc._RF.push(e, "2af60/iE7lNdKoauwbjspyW", "data-env"), Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.isLeitingOS = n.isLeitingCN = n.getLocalEnvConfig = n.getWssCacert = n.checkIsTest = n.isAlipayFarmOrPlanet = n.isAlipayFarmOrTest = n.getRemoteResourceHost = n.getEnvConfig = n.getLocalSocketTestURL = n.getEnvName = n.GetTagParams = void 0;
    var i = t("./data-type"),
      r = t("./build-only"),
      a = t("../sdk/platform-utils");
    var o = i.ENV.beta,
      s = !1;
    {
      var _t4 = r.isBetaEnv();
      _t4 && (s = _t4, _t4 && (o = i.ENV.beta));
      var _e3 = r.isBeta3Env();
      _e3 && (s = _e3, _e3 && (o = i.ENV.beta3));
    }
    var c;
    (function (t) {
      t.Default = "192.168.31.96", t.BaiLu = "192.168.31.78", t.SongShu = "192.168.31.96", t.BaZhuaYu = "192.168.31.62", t.Baobao = "192.168.31.104", t.Panda = "192.168.31.216", t.Heizhu = "192.168.28.51";
    })(c || (c = {}));
    var u = c.BaZhuaYu;
    {
      console.log("old env = ", o);
      var _t5 = o;
      var _e4 = r.getBuildEnvName();
      console.log("build env name = ", _e4);
      var _n3 = ["local", "betaCloud"];
      if (_e4 && _n3.includes(_e4)) {
        var _n4 = _e4;
        _t5 = i.ENV[_n4], o = _t5, s = !0, console.log("build new env = ", _t5, "overrideEnv = ", s);
      }
      _t5 == i.ENV.local && r.getBuildLocalIP() && (u = r.getBuildLocalIP()), console.log("\u5F53\u524D\u73AF\u5883\uFF1AisBetaEnv:", r.isBetaEnv(), "overrideEnv:", s, "env:", o, "newEnv:", _t5);
    }
    var l = {
        local: {
          evn: i.ENV.local,
          host: ["http://".concat(u, ":8080")],
          ugcHost: "http://".concat(u, ":8088"),
          ugcResHost: "http://test-static.easygame2021.com/bazhuayu/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          reportPrefix: "local",
          socketHost: "ws://".concat(u, ":7101/sheep/ws")
        },
        beta: {
          evn: i.ENV.beta,
          host: ["https://beta-come-up.easygame2021.com"],
          ugcHost: "https://beta-game-ugc.easygame2021.com",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
          socketHost: "wss://beta-come-up.easygame2021.com/gateway/ws",
          pem: "resources/ssl/cacert.pem",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportPrefix: "beta",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        beta3: {
          evn: i.ENV.beta3,
          host: ["https://beta-sheep-3.easygame2021.com"],
          ugcHost: "https://beta-game-ugc.easygame2021.com",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
          socketHost: "wss://beta-sheep-3.easygame2021.com/ws",
          reportPrefix: "beta3"
        },
        betaLocal: {
          evn: i.ENV.betaLocal,
          host: ["http://local.easygame2021.com"],
          ugcHost: "https://beta-game-ugc.easygame2021.com",
          ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "ws://local.easygame2021.com/gateway/ws",
          pem: "resources/ssl/cacert.pem",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportPrefix: "betaLocal",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        betaK3s: {
          evn: i.ENV.betaK3s,
          host: ["http://k3s1.local.com"],
          ugcHost: "https://beta-game-ugc.easygame2021.com",
          ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          reportPrefix: "local",
          socketHost: "ws://k3s1.local.com/gateway/ws"
        },
        betaK3s_2: {
          evn: i.ENV.betaK3s_2,
          host: ["http://k3s2.local.com"],
          ugcHost: "https://beta-game-ugc.easygame2021.com",
          ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          reportPrefix: "local",
          socketHost: "ws://k3s2.local.com/gateway/ws"
        },
        betaPlayer: {
          evn: i.ENV.betaPlayer,
          host: ["https://beta-sheep-2.easygame2021.com"],
          ugcHost: "https://beta-game-ugc.easygame2021.com",
          ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://beta-sheep-2.easygame2021.com/gateway/ws",
          pem: "resources/ssl/cacert.pem",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportPrefix: "betaPlayer",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        betaFire: {
          evn: i.ENV.betaFire,
          host: ["https://beta-sheep-fire.easygame2021.com"],
          ugcHost: "https://beta-game-ugc.easygame2021.com",
          ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://beta-sheep-fire.easygame2021.com/gateway/ws",
          pem: "resources/ssl/cacert.pem",
          reportPrefix: "betaFire",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        betaCloud: {
          evn: i.ENV.betaCloud,
          host: ["https://beta-sheep-cloud.easygame2021.com"],
          ugcHost: "https://beta-game-ugc.easygame2021.com",
          ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://beta-sheep-cloud.easygame2021.com/gateway/ws",
          pem: "resources/ssl/cacert.pem",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportPrefix: "betaCloud",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        onlineWx: {
          evn: i.ENV.onlineWx,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          pem: "resources/ssl/cacert.pem",
          reportPrefix: "wx",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        leiTing: {
          evn: i.ENV.leiTing,
          host: ["https://yanlgygameos.ltgamesglobal.net"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://yanlgydlos.ltgamesglobal.net/patch/release/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          pem: "resources/ssl/cacert.pem",
          appId: "93fba8e1364546e8aebde8645fc01124",
          reportServerUrl: "https://yanglgyosshushu.ltgamesglobal.net",
          reportPrefix: "leiting"
        },
        leiTingTest: {
          evn: i.ENV.leiTingTest,
          host: ["https://yanlgygameinneros.ltgamesglobal.net"],
          ugcHost: "https://beta-game-ugc.easygame2021.com",
          ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
          cfgHost: "https://yanlgydlos.ltgamesglobal.net/patch/release/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          pem: "resources/ssl/cacert.pem",
          appId: "93fba8e1364546e8aebde8645fc01124",
          reportServerUrl: "https://yanglgyosshushu.ltgamesglobal.net",
          reportPrefix: "leiting_test"
        },
        leiTingCnTest: {
          evn: i.ENV.leiTingCnTest,
          host: ["https://yanglgygameinner.leiting.com"],
          ugcHost: "https://beta-game-ugc.easygame2021.com",
          ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://yanglgygameinner.leiting.com/gateway/ws",
          pem: "resources/ssl/cacert.pem",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com",
          reportPrefix: "leiting_cn_test"
        },
        leiTingCn: {
          evn: i.ENV.leiTingCn,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          pem: "resources/ssl/cacert.pem",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com",
          reportPrefix: "leiting_cn"
        },
        onlineOppo: {
          evn: i.ENV.onlineOppo,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com",
          reportPrefix: "oppo"
        },
        onlineVivo: {
          evn: i.ENV.onlineVivo,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com",
          reportPrefix: "vivo"
        },
        onlineQq: {
          evn: i.ENV.onlineQq,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          reportPrefix: "qq",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        onlineKs: {
          evn: i.ENV.onlineKs,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          reportPrefix: "ks",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        onlineTt: {
          evn: i.ENV.onlineTt,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          reportPrefix: "tt",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        onlineHw: {
          evn: i.ENV.onlineHw,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          reportPrefix: "hw",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        onlineAlipay: {
          evn: i.ENV.onlineAlipay,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          reportPrefix: "alipay",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        onlineAlipayFarm: {
          evn: i.ENV.onlineAlipayFarm,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          reportPrefix: "alipay-farm",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        onlineAlipayPlanet: {
          evn: i.ENV.onlineAlipayPlanet,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          reportPrefix: "alipay-planet",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        betaAlipayFarm: {
          evn: i.ENV.beta,
          host: ["https://beta-come-up.easygame2021.com"],
          ugcHost: "https://beta-game-ugc.easygame2021.com",
          ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://beta-come-up.easygame2021.com/gateway/ws",
          pem: "resources/ssl/cacert.pem",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportPrefix: "beta",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        onlineXhs: {
          evn: i.ENV.onlineXhs,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          pem: "resources/ssl/cacert.pem",
          reportPrefix: "xhs",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        testXhs: {
          evn: i.ENV.testXhs,
          host: ["https://beta-sheep-cloud.easygame2021.com"],
          ugcHost: "https://beta-game-ugc.easygame2021.com",
          ugcResHost: "http://test-static.easygame2021.com/game-ugc-beta/JUGC3CSDBUMWD4MOQPSOT7/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://beta-sheep-cloud.easygame2021.com/gateway/ws",
          pem: "resources/ssl/cacert.pem",
          reportPrefix: "xhs",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com"
        },
        onlineJd: {
          evn: i.ENV.onlineJd,
          host: ["https://cat-match.easygame2021.com", "https://cat-match.jianyou2021.com"],
          ugcHost: "https://joyo-game-ugc.easygame2021.com",
          ugcResHost: "https://incubator-static.easygame2021.com/game-ugc/",
          cfgHost: "https://cat-match-static.easygame2021.com/",
          socketHost: "wss://cat-match.easygame2021.com/gateway/ws",
          socketHosts: ["wss://cat-match.easygame2021.com/gateway/ws", "wss://cat-match.jianyou2021.com/gateway/ws"],
          pem: "resources/ssl/cacert.pem",
          reportPrefix: "jd",
          appId: "3a32e65098c4422ba0a85b8fa52ae770",
          reportServerUrl: "https://shu.easygame2021.com"
        }
      },
      h = {
        user_action_set_id: 1201632247,
        secret_key: "474459d909a5fff90fefdec92791e99a",
        appid: "wx141bfb9b73c970a9"
      };
    n.GetTagParams = function () {
      return a.default.isPlatform(a.Platform.wx) ? h : null;
    }, function () {
      if (!s) if (a.default.isPlatform(a.Platform.wx)) o = i.ENV.onlineWx;else if (a.default.isPlatform(a.Platform.qq)) o = i.ENV.onlineQq;else if (a.default.isPlatform(a.Platform.ks)) o = i.ENV.onlineKs;else if (a.default.isPlatform(a.Platform.tt)) o = i.ENV.onlineTt;else if (a.default.isPlatform(a.Platform.oppo)) o = i.ENV.onlineOppo;else if (a.default.isPlatform(a.Platform.vivo)) o = i.ENV.onlineVivo;else if (a.default.isPlatform(a.Platform.hw)) o = i.ENV.onlineHw;else if (a.default.isAlipayGame()) switch (a.default.getPlatform()) {
        case a.Platform.alipay:
          o = i.ENV.onlineAlipay;
          break;
        case a.Platform.alipay_farm:
          o = i.ENV.onlineAlipayFarm;
          break;
        case a.Platform.alipay_planet:
          o = i.ENV.onlineAlipayPlanet;
          break;
        default:
          cc.error("\u672A\u77E5\u652F\u4ED8\u5B9D\u6E20\u9053\uFF0C\u4FDD\u6301\u5F53\u524D\u73AF\u5883\u914D\u7F6E");
      } else a.default.isPlatform(a.Platform.xhs) ? o = i.ENV.onlineXhs : a.default.isPlatform(a.Platform.android) || a.default.isPlatform(a.Platform.ios) ? o = i.ENV.leiTingCn : a.default.isPlatform(a.Platform.jd) && (o = i.ENV.onlineJd);
    }(), n.getEnvName = function () {
      return o;
    }, n.getLocalSocketTestURL = function () {
      return i.ENV.local, "";
    }, n.getEnvConfig = function () {
      var t = n.getLocalSocketTestURL();
      return t ? Object.assign(Object.assign({}, l[o]), {
        socketHost: t,
        socketHosts: [t]
      }) : l[o];
    }, n.getRemoteResourceHost = function () {
      switch (o) {
        case i.ENV.local:
        case i.ENV.beta:
        case i.ENV.beta3:
        case i.ENV.betaLocal:
        case i.ENV.betaK3s:
        case i.ENV.betaK3s_2:
        case i.ENV.betaPlayer:
        case i.ENV.betaFire:
        case i.ENV.betaCloud:
        case i.ENV.betaAlipayFarm:
        case i.ENV.leiTingTest:
        case i.ENV.leiTingCnTest:
        case i.ENV.testXhs:
          return "https://test-static.easygame2021.com/";
        default:
          return n.getEnvConfig().cfgHost || "";
      }
    }, n.isAlipayFarmOrTest = function () {
      return a.default.isPlatform(a.Platform.alipay_farm) || o === i.ENV.betaAlipayFarm;
    }, n.isAlipayFarmOrPlanet = function () {
      return a.default.isPlatform(a.Platform.alipay_farm) || a.default.isPlatform(a.Platform.alipay_planet) || o === i.ENV.betaAlipayFarm;
    }, n.checkIsTest = function () {
      return [i.ENV.local, i.ENV.beta, i.ENV.beta3, i.ENV.betaLocal, i.ENV.betaK3s, i.ENV.betaK3s_2, i.ENV.betaPlayer, i.ENV.betaCloud].indexOf(o) > -1;
    }, n.getWssCacert = function () {
      var t = l[o].pem;
      return t && "" != t ? cc.url.raw(t) : "";
    }, n.getLocalEnvConfig = function (t) {
      return l[t];
    }, n.isLeitingCN = function () {
      return n.getEnvConfig().evn == i.ENV.leiTingCn || n.getEnvConfig().evn == i.ENV.leiTingCnTest;
    }, n.isLeitingOS = function () {
      return n.getEnvConfig().evn == i.ENV.leiTing || n.getEnvConfig().evn == i.ENV.leiTingTest;
    }, cc._RF.pop();
  }, {
    "../sdk/platform-utils": "platform-utils",
    "./build-only": "build-only",
    "./data-type": "data-type"
  }],
  "data-type": [function (t, e, n) {
    "use strict";

    cc._RF.push(e, "8cbe9Sgf2lHObO7pL4MBQTS", "data-type"), Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.AppIdType = n.AppIdList = n.BundleName = n.SceneName = n.ENV = void 0, function (t) {
      t.local = "local", t.beta3 = "beta3", t.beta = "beta", t.betaLocal = "betaLocal", t.betaK3s = "betaK3s", t.onlineWx = "onlineWx", t.leiTing = "leiTing", t.leiTingTest = "leiTingTest", t.onlineOppo = "onlineOppo", t.onlineVivo = "onlineVivo", t.onlineQq = "onlineQq", t.onlineKs = "onlineKs", t.onlineTt = "onlineTt", t.onlineXhs = "onlineXhs", t.testXhs = "testXhs", t.leiTingCn = "leiTingCn", t.leiTingCnTest = "leiTingCnTest", t.onlineHw = "onlineHw", t.onlineAlipay = "onlineAlipay", t.onlineAlipayFarm = "onlineAlipayFarm", t.onlineAlipayPlanet = "onlineAlipayPlanet", t.betaAlipayFarm = "betaAlipayFarm", t.betaPlayer = "betaPlayer", t.betaFire = "betaFire", t.betaCloud = "betaCloud", t.betaK3s_2 = "betaK3s_2", t.onlineJd = "onlineJd";
    }(n.ENV || (n.ENV = {})), function (t) {
      t.hotupdate = "hotupdate", t.main = "main", t.game = "game";
    }(n.SceneName || (n.SceneName = {})), function (t) {
      t.none = "none", t.localBundle = "local-bundle", t.scriptBundle = "script-bundle", t.resources = "resources", t.postcardBundle = "postcard-bundle";
    }(n.BundleName || (n.BundleName = {})), function (t) {
      t.beta1 = "wx0ec878b93ec3ee9e", t.beta2 = "wx28c165b3f6d18032", t.beta3 = "wx0df7f60b1fcc71f0", t.beta4 = "wx7f90cc9f7fdb8325", t.beta5 = "wx411b60cbef57d7be";
    }(n.AppIdList || (n.AppIdList = {})), function (t) {
      t[t.beta1 = 1] = "beta1", t[t.beta2 = 2] = "beta2", t[t.beta3 = 3] = "beta3", t[t.beta4 = 4] = "beta4", t[t.beta5 = 5] = "beta5";
    }(n.AppIdType || (n.AppIdType = {})), cc._RF.pop();
  }, {}],
  index: [function (t, e, n) {
    (function (t, i) {
      "use strict";

      function r(t, e, n) {
        return (e = v(e)) in t ? Object.defineProperty(t, e, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : t[e] = n, t;
      }
      function a(t) {
        return function (t) {
          if (Array.isArray(t)) return s(t);
        }(t) || function (t) {
          if ("undefined" != typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t);
        }(t) || o(t) || function () {
          throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
        }();
      }
      function o(t, e) {
        if (t) {
          if ("string" == typeof t) return s(t, e);
          var n = Object.prototype.toString.call(t).slice(8, -1);
          return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s(t, e) : void 0;
        }
      }
      function s(t, e) {
        (null == e || e > t.length) && (e = t.length);
        for (var n = 0, i = new Array(e); n < e; n++) i[n] = t[n];
        return i;
      }
      function c(t, e) {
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
      }
      function u(t, e) {
        return (u = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
          return t.__proto__ = e, t;
        })(t, e);
      }
      function l(t) {
        var e = function () {
          if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
          if (Reflect.construct.sham) return !1;
          if ("function" == typeof Proxy) return !0;
          try {
            return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
          } catch (t) {
            return !1;
          }
        }();
        return function () {
          var n,
            i = f(t);
          if (e) {
            var r = f(this).constructor;
            n = Reflect.construct(i, arguments, r);
          } else n = i.apply(this, arguments);
          return h(this, n);
        };
      }
      function h(t, e) {
        if (e && ("object" === d(e) || "function" == typeof e)) return e;
        if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
        return p(t);
      }
      function p(t) {
        if (void 0 === t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return t;
      }
      function f(t) {
        return (f = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) {
          return t.__proto__ || Object.getPrototypeOf(t);
        })(t);
      }
      function d(t) {
        return (d = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (t) {
          return _typeof2(t);
        } : function (t) {
          return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : _typeof2(t);
        })(t);
      }
      function g(t, e) {
        if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
      }
      function m(t, e) {
        for (var n = 0; n < e.length; n++) {
          var i = e[n];
          i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(t, v(i.key), i);
        }
      }
      function y(t, e, n) {
        return e && m(t.prototype, e), n && m(t, n), Object.defineProperty(t, "prototype", {
          writable: !1
        }), t;
      }
      function v(t) {
        var e = function (t) {
          if ("object" !== d(t) || null === t) return t;
          var e = t[Symbol.toPrimitive];
          if (void 0 !== e) {
            var n = e.call(t, "string");
            if ("object" !== d(n)) return n;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }
          return String(t);
        }(t);
        return "symbol" === d(e) ? e : String(e);
      }
      cc._RF.push(e, "5c6ae07rNVCpZIuaGErhasr", "index"), n.__esModule = !0, n.SDK = void 0;
      var _,
        b,
        k = "LOCAL_ID",
        S = "QUEUE_ACTIONS",
        w = "CLICK_ID",
        A = "QUEUE_LOST_MAP",
        I = "REMOTE_CONFIG",
        P = "REMOTE_COMMON_CONFIG",
        C = "OPENID",
        T = {
          init: "init",
          reporting: "reporting",
          fail: "fail"
        },
        O = {
          maxSdkInstance: 4,
          maxQueueLength: 500,
          actionParamMaxLength: 1e4,
          autoTrack: !0,
          reportThreshold: 5,
          reportDelay: 1,
          inspectDelay: 30,
          cgiBatchSize: 50,
          requestConcurrency: 4,
          requestTimeout: 1e4,
          signVersion: "1.0",
          realTimeActionList: ["START_APP", "REGISTER", "PURCHASE"]
        },
        E = {
          JS_RUN_ERROR: "JS_RUN_ERROR",
          REQUEST_ERROR: "REQUEST_ERROR",
          REQUEST_CONFIG_ERROR: "REQUEST_CONFIG_ERROR",
          JS_QUEUE_LOG: "JS_QUEUE_LOG",
          PROXY_ERROR: "PROXY_ERROR",
          PROXY_POLYFILL: "PROXY_POLYFILL",
          QUEUE_LOST_NUM: "QUEUE_LOST_NUM",
          REQ_TOTAL: "REQ_TOTAL",
          SIGN_ERROR: "SIGN_ERROR"
        },
        N = "UNKNOWN",
        x = "TRUE",
        R = "FALSE",
        D = "TENCENT",
        M = "BYTEDANCE",
        L = "KUAISHOU",
        j = "ALIBABA",
        U = "BAIDU",
        F = "OTHERS",
        B = "TICKET_INTERVAL_CHANGE",
        q = (b = function b(t) {
          return "".concat("@dn-sdk/minigame", "_").concat("production", "_").concat(t);
        }, {
          getSync: function getSync(t) {
            var e;
            try {
              e = wx.getStorageSync(b(t));
            } catch (t) {
              return console.error("storage get error", t), e;
            }
            return e;
          },
          setSync: function setSync(t, e) {
            try {
              wx.setStorageSync(b(t), e);
            } catch (t) {
              return console.error("storage set error", t), !1;
            }
            return !0;
          }
        }),
        H = function H() {
          if (_) return _;
          try {
            return _ = wx.getSystemInfoSync();
          } catch (r) {
            return {};
          }
        },
        G = function () {
          var t;
          return function () {
            if (!t) {
              var e = H(),
                n = e.system,
                i = void 0 === n ? "" : n,
                r = (null == i ? void 0 : i.split(" ")) || [],
                a = function (t) {
                  if (!t) return N;
                  var e = (null == t ? void 0 : t.toUpperCase()) || "";
                  return e.indexOf("ANDROID") > -1 ? "ANDROID" : e.indexOf("IOS") > -1 ? "IOS" : e.indexOf("MAC") > -1 ? "OSX" : e.indexOf("WINDOWS") > -1 ? "WINDOWS" : N;
                }(r[0]),
                o = function (t) {
                  return !t || t.length <= 0 ? "" : 2 === t.length ? t[1] : 3 === t.length && "Windows" === t[0] ? "".concat(t[1], " ").concat(t[2]) : t[t.length - 1];
                }(r);
              t = {
                benchmark_level: e.benchmarkLevel,
                device_brand: e.brand,
                screen_height: Math.floor(e.screenHeight),
                screen_width: Math.floor(e.screenWidth),
                wx_lib_version: e.SDKVersion,
                wx_version: e.version,
                wx_platform: e.platform,
                device_model: e.model,
                os: a,
                os_version: o
              };
            }
            return t;
          };
        }(),
        V = function () {
          var t;
          return function () {
            try {
              if (t) return t;
              t || (t = q.getSync(k) || ""), t || (t = ot(), q.setSync(k, t));
            } catch (t) {}
            return t;
          };
        }(),
        J = function () {
          var t = "unknown",
            e = !1;
          return function () {
            if (!e) try {
              wx.getNetworkType({
                success: function success(e) {
                  t = e.networkType;
                },
                fail: function fail() {
                  t = "unknown";
                }
              }), wx.onNetworkStatusChange(function (e) {
                t = e.networkType;
              }), e = !0;
            } catch (t) {}
            return t;
          };
        }();
      J();
      var W = function () {
          var t = "";
          return function () {
            return t || (t = q.getSync(C) || ""), t;
          };
        }(),
        Y = function () {
          var t;
          return function () {
            if (t) return t;
            try {
              var e = wx.getAccountInfoSync();
              return nt(e.miniProgram) ? t = e.miniProgram : {};
            } catch (e) {
              return {};
            }
          };
        }();
      function K(t) {
        var e = null == t ? void 0 : t.query;
        if (!nt(e)) return "";
        var n = "";
        return e.gdt_vid || [1045, 1046, 1084].indexOf(null == t ? void 0 : t.scene) > -1 ? n = D : e.clue_token || e.clickid && e.item_id ? n = M : e.callback && "kuaishou" === e.ksChannel ? n = L : e.bd_vid || e.ai && e.d && e.q && e.c ? n = U : e.uctrackid ? n = j : (e.trackid || e.imp || [1065, 1069, 1194].indexOf(null == t ? void 0 : t.scene) > -1 && (e.callback || e.u)) && (n = F), n;
      }
      function z(t, e) {
        try {
          var n = G(),
            i = Y(),
            r = {
              sdk_version: "1.5.7",
              sdk_name: "@dn-sdk/minigame",
              device_brand: null == n ? void 0 : n.device_brand,
              device_model: null == n ? void 0 : n.device_model,
              wx_version: null == n ? void 0 : n.wx_version,
              wx_lib_version: null == n ? void 0 : n.wx_lib_version,
              wx_platform: null == n ? void 0 : n.wx_platform,
              os: null == n ? void 0 : n.os,
              os_version: null == n ? void 0 : n.os_version,
              local_id: V(),
              env_version: null == i ? void 0 : i.envVersion,
              appid: null == i ? void 0 : i.appId
            },
            a = Object.assign(r, t);
          wx.request({
            url: "https://api.datanexus.qq.com/data-nexus-trace/log",
            data: a,
            method: "POST",
            timeout: O.requestTimeout,
            success: function success(t) {
              "function" == typeof e && 200 === (null == t ? void 0 : t.statusCode) && e();
            }
          });
        } catch (n) {
          yt.error(n);
        }
      }
      var Q = function () {
        function t() {
          g(this, t);
        }
        return y(t, null, [{
          key: "revise",
          value: function value(t) {
            t > 0 && !this.isRevised && (this.offsetTime = t - Date.now(), this.isRevised = !0);
          }
        }, {
          key: "getRevisedcurrentTimeMillis",
          value: function value() {
            return this.isRevised ? Date.now() + this.offsetTime : -1;
          }
        }]), t;
      }();
      function $(t) {
        return new Promise(function (e, n) {
          wx.request({
            method: "POST",
            url: "https://api.datanexus.qq.com/data-nexus-config/v1/sdk/config/get",
            data: t,
            timeout: O.requestTimeout,
            success: function success(t) {
              X(t, e, "config/get", n), tt(t);
            },
            fail: function fail(t) {
              Z(t, "config/get", n);
            }
          });
        });
      }
      function X(t, e, n, i) {
        var r,
          a,
          o,
          s,
          c = null == t ? void 0 : t.statusCode,
          u = null == (r = null == t ? void 0 : t.data) ? void 0 : r.code;
        if (200 !== c || 0 !== u) {
          var l = u;
          200 !== c && (l = "number" == typeof c ? -1 * c : -888), z({
            log_type: E.REQUEST_CONFIG_ERROR,
            message: "cgiName: ".concat(n, ", statusCode: ").concat(c, ", code: ").concat(u, ", traceid: ").concat(null == (o = null == t ? void 0 : t.data) ? void 0 : o.trace_id),
            code: l
          }), null == i || i(null == (s = null == t ? void 0 : t.data) ? void 0 : s.data);
        } else e(null == (a = t.data) ? void 0 : a.data);
      }
      function Z(t, e, n) {
        z({
          log_type: E.REQUEST_CONFIG_ERROR,
          message: "cgiName: ".concat(e, " , message: ").concat(null == t ? void 0 : t.errMsg, " "),
          code: "number" == typeof (null == t ? void 0 : t.errno) ? -1 * t.errno : -999
        }), null == n || n(t);
      }
      function tt(t) {
        var e,
          n = 1 * (null == (e = null == t ? void 0 : t.header) ? void 0 : e["Server-Time"]);
        n > 17266752e5 && Q.revise(n);
      }
      Q.offsetTime = 0, Q.isRevised = !1;
      var et = Object.prototype.toString,
        nt = function nt(t) {
          return "[object Object]" === et.call(t);
        },
        it = function it(t) {
          return "[object Array]" === et.call(t);
        },
        rt = function rt(t) {
          return "[object Function]" === et.call(t);
        },
        at = new Date().getTime();
      function ot() {
        var t = new Date().getTime(),
          e = Math.abs(1e3 * (t - at));
        return "xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx".replace(/[xy]/g, function (n) {
          var i = 16 * Math.random();
          return t > 0 ? (i = (t + i) % 16 | 0, t = Math.floor(t / 16)) : (i = (e + i) % 16 | 0, e = Math.floor(e / 16)), ("x" === n ? i : 3 & i | 8).toString(16).replace(/-/g, "");
        });
      }
      var st = /^v?(?:\d+)(\.(?:[x*]|\d+)(\.(?:[x*]|\d+)(\.(?:[x*]|\d+))?(?:-[\da-z\-]+(?:\.[\da-z\-]+)*)?(?:\+[\da-z\-]+(?:\.[\da-z\-]+)*)?)?)?$/i,
        ct = function ct(t) {
          if ("string" != typeof t) throw new TypeError("Invalid argument expected string");
          if (!st.test(t)) throw new Error("Invalid argument not valid semver ('".concat(t, "' received)"));
        },
        ut = function ut(t) {
          return isNaN(Number(t)) ? t : Number(t);
        },
        lt = function lt(t) {
          var e = t.replace(/^v/, "").replace(/\+.*$/, ""),
            n = function (t) {
              return -1 === t.indexOf("-") ? t.length : t.indexOf("-");
            }(e),
            i = e.substring(0, n).split(".");
          return i.push(e.substring(n + 1)), i;
        },
        ht = function ht(t, e) {
          [t, e].forEach(ct);
          for (var n = lt(t), i = lt(e), r = 0; r < Math.max(n.length - 1, i.length - 1); r++) {
            var a = parseInt(n[r] || "0", 10),
              o = parseInt(i[r] || "0", 10);
            if (a > o) return 1;
            if (o > a) return -1;
          }
          var s = n[n.length - 1],
            c = i[i.length - 1];
          if (s && c) for (var u = s.split(".").map(ut), l = c.split(".").map(ut), h = 0; h < Math.max(u.length, l.length); h++) {
            if (void 0 === u[h] || "string" == typeof l[h] && "number" == typeof u[h]) return -1;
            if (void 0 === l[h] || "string" == typeof u[h] && "number" == typeof l[h] || u[h] > l[h]) return 1;
            if (l[h] > u[h]) return -1;
          } else if (s || c) return s ? -1 : 1;
          return 0;
        },
        pt = function pt(t) {
          return nt(t) ? (function (t) {
            var e = ["user_action_set_id", "secret_key", "appid", "openid", "unionid", "user_unique_id", "auto_track", "auto_attr", "on_report_fail", "on_report_complete"];
            for (var n in t) e.includes(n) || yt.warn("Invalid property '".concat(n, "' found in config"));
          }(t), "number" != typeof t.user_action_set_id ? "user_action_set_id \u53C2\u6570\u9700\u4E3A number \u7C7B\u578B" : t.user_action_set_id <= 0 ? "user_action_set_id \u53C2\u6570\u9700\u5927\u4E8E 0" : "string" != typeof t.secret_key ? "secret_key \u53C2\u6570\u9700\u4E3A string \u7C7B\u578B" : "" === t.secret_key.trim() ? "\u7F3A\u5C11 secret_key \u53C2\u6570" : 32 !== t.secret_key.length ? "secret_key \u53C2\u6570\u9700\u4E3A 32 \u4F4D\u5B57\u7B26\u4E32" : "string" != typeof t.appid ? "appid \u53C2\u6570\u9700\u4E3A string \u7C7B\u578B" : "" !== t.appid.trim() || "\u7F3A\u5C11 appid") : "\u521D\u59CB\u5316\u53C2\u6570\u9700\u4E3A object \u7C7B\u578B";
        };
      function ft(t) {
        return dt()[t];
      }
      function dt() {
        return O;
      }
      function gt(t, e) {
        return Object.prototype.hasOwnProperty.call(t, e);
      }
      var mt = function mt(t) {
          try {
            return t && "string" == typeof t ? -1 === (t = t.replace(/\s/g, "")).indexOf(".") ? t : t.split(".").slice(0, 2).join(".") : "";
          } catch (a) {
            return t;
          }
        },
        yt = function () {
          function t() {
            g(this, t);
          }
          return y(t, null, [{
            key: "error",
            value: function value(t) {
              for (var e, n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) i[r - 1] = arguments[r];
              (e = console).error.apply(e, ["".concat("[@dn-sdk/minigame v1.5.7]", ": ").concat(t)].concat(i));
            }
          }, {
            key: "info",
            value: function value(e) {
              for (var n, i = arguments.length, r = new Array(i > 1 ? i - 1 : 0), a = 1; a < i; a++) r[a - 1] = arguments[a];
              t.debug && (n = console).info.apply(n, ["".concat("[@dn-sdk/minigame v1.5.7]", ": ").concat(e)].concat(r));
            }
          }, {
            key: "log",
            value: function value(e) {
              for (var n, i = arguments.length, r = new Array(i > 1 ? i - 1 : 0), a = 1; a < i; a++) r[a - 1] = arguments[a];
              t.debug && (n = console).log.apply(n, ["".concat("[@dn-sdk/minigame v1.5.7]", ": ").concat(e)].concat(r));
            }
          }, {
            key: "warn",
            value: function value(t) {
              for (var e, n = arguments.length, i = new Array(n > 1 ? n - 1 : 0), r = 1; r < n; r++) i[r - 1] = arguments[r];
              (e = console).warn.apply(e, ["".concat("[@dn-sdk/minigame v1.5.7]", ": ").concat(t)].concat(i));
            }
          }, {
            key: "devLog",
            value: function value(e) {
              for (var n, i = arguments.length, r = new Array(i > 1 ? i - 1 : 0), a = 1; a < i; a++) r[a - 1] = arguments[a];
              t.isDev && (n = console).log.apply(n, ["".concat("[@dn-sdk/minigame v1.5.7]", ": ").concat(e)].concat(r));
            }
          }]), t;
        }();
      yt.debug = !1, yt.isDev = !1;
      var vt = y(function t() {
        g(this, t);
      });
      vt.hasDirectGameMask = !1, vt.activeDuration = 0;
      var _t = function () {
        var t;
        return function () {
          if (!t) try {
            var e = wx.getLaunchOptionsSync(),
              n = e.query.gdt_vid || "";
            n ? vt.hasDirectGameMask || q.setSync(w, n) : n = q.getSync(w) || "";
            var i = JSON.stringify(e);
            i.length > 1e4 && (i = JSON.stringify({
              cut: 1,
              scene: e.scene
            })), t = {
              source_scene: e.scene,
              pkg_channel_id: e.query.wxgamepro || "",
              ad_trace_id: n,
              launch_options: i,
              channel: K(e)
            };
          } catch (e) {
            t = {}, yt.log("\u83B7\u53D6\u573A\u666F\u503C\u548C\u6E20\u9053\u53F7\u5931\u8D25", e);
          }
          return t;
        };
      }();
      function bt(t, e, n) {
        var i = n.value;
        return n.value = function () {
          for (var n = arguments.length, r = new Array(n), a = 0; a < n; a++) r[a] = arguments[a];
          try {
            return i.apply(this, r);
          } catch (n) {
            try {
              yt.error.apply(yt, ["calling ".concat(t.constructor.name, ".").concat(e, " error with arguments")].concat(r)), yt.error(n);
              var o = {
                log_type: E.JS_RUN_ERROR,
                message: "[safeExcutable] ".concat(t.constructor.name, ".").concat(e, ": ").concat(null == n ? void 0 : n.message),
                err_stack: null == n ? void 0 : n.stack
              };
              rt(this.reportLog) ? this.reportLog(o) : z(o);
            } catch (o) {}
          }
        }, n;
      }
      var kt = Object.defineProperty,
        St = Object.getOwnPropertyDescriptor,
        wt = function wt(t, e, n, i) {
          for (var r, a = i > 1 ? void 0 : i ? St(e, n) : e, o = t.length - 1; o >= 0; o--) (r = t[o]) && (a = (i ? r(e, n, a) : r(a)) || a);
          return i && a && kt(e, n, a), a;
        },
        At = function () {
          function t(e) {
            var n = e.userActionSetId,
              i = e.maxLength,
              r = void 0 === i ? 500 : i;
            g(this, t), this.lostActionMaps = {}, this.stack = [], this.localStorageKey = "", this.localStorageKey = "".concat(S, "_").concat(null == n ? void 0 : n.toString()), this.maxLength = r, this.userActionSetId = n, this.setTimeStamp(), this.init();
          }
          return y(t, [{
            key: "getItems",
            value: function value() {
              return this.stack;
            }
          }, {
            key: "getStorage",
            value: function value() {
              var t,
                e = (null == (t = q) ? void 0 : t.getSync(this.localStorageKey)) || "[]";
              return JSON.parse(e);
            }
          }, {
            key: "reportLostNum",
            value: function value() {
              var t = this,
                e = Object.assign({}, this.lostActionMaps),
                n = [];
              for (var i in e) {
                var r = null == i ? void 0 : i.split("_");
                n.push({
                  queue_lost_session_id: r[0],
                  queue_lost_timestamp: r[1],
                  queue_lost_num: e[i]
                });
              }
              n.length && (this.setTimeStamp(), n.forEach(function (e) {
                var n = Object.assign({}, {
                    user_action_set_id: t.userActionSetId,
                    log_type: E.QUEUE_LOST_NUM
                  }, e),
                  i = null == e ? void 0 : e.queue_lost_session_id,
                  r = null == e ? void 0 : e.queue_lost_timestamp,
                  a = "".concat(i, "_").concat(r);
                z(n, function () {
                  gt(t.lostActionMaps, a) && (delete t.lostActionMaps[a], q.setSync(A, JSON.stringify(t.lostActionMaps)));
                });
              }));
            }
          }, {
            key: "getLostMaps",
            value: function value() {
              return this.lostActionMaps;
            }
          }, {
            key: "init",
            value: function value() {
              var t = this,
                e = this.getStorage(),
                n = null == e ? void 0 : e.map(function (t) {
                  var e, n;
                  return t.inner_status === (null == (e = T) ? void 0 : e.reporting) ? Object.assign({}, t, {
                    inner_status: null == (n = T) ? void 0 : n.fail,
                    is_retry: !0,
                    retry_count: t.retry_count + 1
                  }) : t;
                });
              this.stack = n, this.lostActionMaps = JSON.parse(q.getSync(A) || "{}"), setTimeout(function () {
                t.reportLostNum();
              }, 1e3);
            }
          }, {
            key: "addItem",
            value: function value(t) {
              var e;
              null == (e = null == this ? void 0 : this.stack) || e.push(t);
            }
          }, {
            key: "removeItems",
            value: function value(t) {
              var e,
                n = null == (e = null == this ? void 0 : this.stack) ? void 0 : e.filter(function (e) {
                  return !(null != t && t.includes(null == e ? void 0 : e.action_id));
                });
              this.stack = n;
            }
          }, {
            key: "updateForReportFail",
            value: function value(t) {
              var e;
              this.stack = null == (e = this.stack) ? void 0 : e.map(function (e) {
                var n;
                return null != t && t.includes(null == e ? void 0 : e.action_id) ? Object.assign({}, e, {
                  inner_status: null == (n = T) ? void 0 : n.fail,
                  retry_count: e.retry_count + 1,
                  is_retry: !0
                }) : e;
              });
            }
          }, {
            key: "updateForReporting",
            value: function value(t) {
              var e;
              this.stack = null == (e = this.stack) ? void 0 : e.map(function (e) {
                var n;
                return null != t && t.includes(null == e ? void 0 : e.action_id) ? Object.assign({}, e, {
                  inner_status: null == (n = T) ? void 0 : n.reporting
                }) : e;
              });
            }
          }, {
            key: "updateAllStack",
            value: function value(t) {
              this.stack = t;
            }
          }, {
            key: "updateToStorage",
            value: function value() {
              q.setSync(this.localStorageKey, JSON.stringify(this.stack));
            }
          }, {
            key: "updateLostAction",
            value: function value(t) {
              if (t) {
                var e = "".concat(t, "_").concat(this.timeStamp),
                  n = this.lostActionMaps[e] || 0;
                this.lostActionMaps[e] = n + 1, q.setSync(A, JSON.stringify(this.lostActionMaps));
              }
            }
          }, {
            key: "setTimeStamp",
            value: function value() {
              this.timeStamp = Date.now().toString();
            }
          }]), t;
        }();
      wt([bt], At.prototype, "getItems", 1), wt([bt], At.prototype, "getStorage", 1), wt([bt], At.prototype, "reportLostNum", 1), wt([bt], At.prototype, "getLostMaps", 1), wt([bt], At.prototype, "init", 1), wt([bt], At.prototype, "addItem", 1), wt([bt], At.prototype, "removeItems", 1), wt([bt], At.prototype, "updateForReportFail", 1), wt([bt], At.prototype, "updateForReporting", 1), wt([bt], At.prototype, "updateAllStack", 1), wt([bt], At.prototype, "updateToStorage", 1), wt([bt], At.prototype, "updateLostAction", 1);
      var It = Object.defineProperty,
        Pt = Object.getOwnPropertyDescriptor,
        Ct = function Ct(t, e, n, i) {
          for (var r, a = i > 1 ? void 0 : i ? Pt(e, n) : e, o = t.length - 1; o >= 0; o--) (r = t[o]) && (a = (i ? r(e, n, a) : r(a)) || a);
          return i && a && It(e, n, a), a;
        },
        Tt = function () {
          c(e, At);
          var t = l(e);
          function e(n) {
            var i,
              r = n.userActionSetId,
              a = n.maxLength,
              o = void 0 === a ? 500 : a,
              s = n.ogEvents,
              c = void 0 === s ? [] : s;
            return g(this, e), (i = t.call(this, {
              userActionSetId: r,
              maxLength: o
            })).ogEvents = c, i;
          }
          return y(e, [{
            key: "getReportableActions",
            value: function value() {
              var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
                e = this.getItems(),
                n = [];
              return null == e || e.forEach(function (e) {
                var i;
                (null == n ? void 0 : n.length) < t && (null == e ? void 0 : e.inner_status) !== (null == (i = T) ? void 0 : i.reporting) && (null == n || n.push(e));
              }), n;
            }
          }, {
            key: "addAction",
            value: function value(t) {
              var e = {
                  code: 0,
                  message: "\u6210\u529F",
                  actionId: t.action_id
                },
                n = this.getItems();
              if ((null == n ? void 0 : n.length) >= this.maxLength) {
                var i = "\u961F\u5217\u957F\u5EA6\u8D85\u8FC7\u6700\u5927\u9650\u5236".concat(this.maxLength, "\u6761\uFF0CSDK\u5C06\u6309\u7167\u884C\u4E3A\u4F18\u5148\u7EA7\u6392\u5E8F\uFF0C\u4E22\u5F03\u4F18\u5148\u7EA7\u6700\u4F4E\u7684\u884C\u4E3A\u4E8B\u4EF6");
                yt.warn(i), z({
                  user_action_set_id: this.userActionSetId,
                  log_type: E.JS_QUEUE_LOG,
                  message: "\u961F\u5217\u957F\u5EA6\u8D85\u8FC7\u9650\u5236"
                });
                var r = this.sortQueue(t, n);
                yt.debug && yt.info("\u8D85\u8FC7".concat(this.maxLength, "\u6761\u6309\u4F18\u5148\u7EA7\u6392\u5E8F\u7684\u961F\u5217\uFF1A"), r.concat([]));
                var a = r.pop();
                this.updateAllStack(r), this.updateLostAction((null == a ? void 0 : a.session_id) || ""), (null == a ? void 0 : a.action_id) === t.action_id && (e = {
                  code: 103,
                  message: "\u7F13\u5B58\u961F\u5217\u5DF2\u6EE1\uFF0C\u4E3B\u52A8\u4E22\u5F03\u884C\u4E3A"
                });
              } else this.addItem(t);
              return vt.hasDirectGameMask || this.updateToStorage(), e;
            }
          }, {
            key: "removeActions",
            value: function value(t) {
              this.removeItems(t), this.updateToStorage();
            }
          }, {
            key: "updateActionsForReportFail",
            value: function value(t) {
              this.updateForReportFail(t), this.updateToStorage();
            }
          }, {
            key: "updateActionsForReporting",
            value: function value(t) {
              this.updateForReporting(t), this.updateToStorage();
            }
          }, {
            key: "getReportableActionsLength",
            value: function value() {
              var t = this.getItems().filter(function (t) {
                var e;
                return (null == t ? void 0 : t.inner_status) !== (null == (e = T) ? void 0 : e.reporting);
              });
              return null == t ? void 0 : t.length;
            }
          }, {
            key: "sortQueue",
            value: function value(t, e) {
              var n = this,
                i = {},
                r = null == t ? void 0 : t.action_time,
                a = e.concat([t]),
                o = function o(t) {
                  return i[t.action_id] || (i[t.action_id] = n.caculateWeight(r, t)), i[t.action_id];
                };
              return a.sort(function (t, e) {
                return o(e) - o(t);
              });
            }
          }, {
            key: "caculateWeight",
            value: function value(t, e) {
              var n,
                i = 0,
                r = this.formatWeight(t, null == e ? void 0 : e.action_time),
                a = r.ogWeight,
                o = r.sdkWeight,
                s = r.userWeight;
              null != (n = this.ogEvents) && n.includes(null == e ? void 0 : e.action_type) && (i += a), null != e && e.is_sdk_auto_track ? i += o : i += s;
              var c = t - (null == e ? void 0 : e.action_time) + 1;
              return c > 0 ? i + 1 / c : i;
            }
          }, {
            key: "formatWeight",
            value: function value(t, e) {
              var n = 1e3,
                i = 10,
                r = 100;
              return t - e > 2592e6 && (n /= 100, i /= 100, r /= 100), {
                ogWeight: n,
                sdkWeight: i,
                userWeight: r
              };
            }
          }]), e;
        }();
      Ct([bt], Tt.prototype, "getReportableActions", 1), Ct([bt], Tt.prototype, "addAction", 1), Ct([bt], Tt.prototype, "removeActions", 1), Ct([bt], Tt.prototype, "updateActionsForReportFail", 1), Ct([bt], Tt.prototype, "updateActionsForReporting", 1), Ct([bt], Tt.prototype, "getReportableActionsLength", 1), Ct([bt], Tt.prototype, "sortQueue", 1), Ct([bt], Tt.prototype, "caculateWeight", 1), Ct([bt], Tt.prototype, "formatWeight", 1);
      var Ot = function () {
        function t() {
          g(this, t), this.events = {};
        }
        return y(t, [{
          key: "subscribe",
          value: function value(e, n) {
            t.checkCallback(n), it(this.events[e]) ? this.events[e].push(n) : this.events[e] = [n];
          }
        }, {
          key: "once",
          value: function value(e, n) {
            t.checkCallback(n), this.subscribe(this.onceEventName(e), n);
          }
        }, {
          key: "unsubscribe",
          value: function value(e, n) {
            t.checkCallback(n), it(this.events[e]) && (this.events[e] = this.events[e].filter(function (t) {
              return t !== n;
            })), it(this.events[this.onceEventName(e)]) && (this.events[this.onceEventName(e)] = this.events[this.onceEventName(e)].filter(function (t) {
              return t !== n;
            }));
          }
        }, {
          key: "publish",
          value: function value(t) {
            for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), i = 1; i < e; i++) n[i - 1] = arguments[i];
            var r = Date.now();
            it(this.events[t]) && this.events[t].forEach(function (t) {
              return t.apply(void 0, [r].concat(n));
            }), it(this.events[this.onceEventName(t)]) && (this.events[this.onceEventName(t)].forEach(function (t) {
              return t.apply(void 0, [r].concat(n));
            }), this.events[this.onceEventName(t)] = []);
          }
        }, {
          key: "onceEventName",
          value: function value(t) {
            return "once_event_prefix_".concat(t);
          }
        }], [{
          key: "checkCallback",
          value: function value(e) {
            rt(e) || yt.error(t.ERROR_CALLBACK_IS_NOT_A_FUNCTION);
          }
        }]), t;
      }();
      Ot.ERROR_CALLBACK_IS_NOT_A_FUNCTION = "callback \u4E0D\u662F\u51FD\u6570";
      var Et = new Ot(),
        Nt = ["REGISTER", "VIEW_CONTENT", "ADD_TO_CART", "PURCHASE", "COMPLETE_ORDER", "ADD_TO_WISHLIST", "START_APP", "CREATE_ROLE", "AUTHORIZE", "TUTORIAL_FINISH", "START_PAY", "FINISH_PAY"],
        xt = ["REGISTER", "START_APP", "RE_ACTIVE"],
        Rt = ["TICKET", "ENTER_FOREGROUND", "ENTER_BACKGROUND"],
        Dt = new (function () {
          function t() {
            g(this, t), this.channelClaimActionList = xt, this.noClaimActionList = Rt, this.realTimeActionList = O.realTimeActionList, this.ticketInterval = 60, this.requestTimeout = O.requestTimeout, this.loadConfig();
          }
          return y(t, [{
            key: "getChannelClaimActionList",
            value: function value() {
              return this.channelClaimActionList;
            }
          }, {
            key: "getNoClaimActionList",
            value: function value() {
              return this.noClaimActionList;
            }
          }, {
            key: "getRealTimeActionList",
            value: function value() {
              return this.realTimeActionList;
            }
          }, {
            key: "getTicketInterval",
            value: function value() {
              return this.ticketInterval;
            }
          }, {
            key: "getRequestTimeout",
            value: function value() {
              return this.requestTimeout;
            }
          }, {
            key: "loadConfig",
            value: function value() {
              var t = this;
              try {
                if ("undefined" == typeof wx) return;
                var e = q.getSync(P);
                e && this.updateConfig(e), $({
                  conf_name: "mini_game_sdk_common",
                  conf_key: "config"
                }).then(function (e) {
                  e && nt(e) && (t.updateConfig(e), q.setSync(P, e));
                });
              } catch (e) {
                console.error(e);
              }
            }
          }, {
            key: "updateConfig",
            value: function value(t) {
              t.channelClaimActionList && it(t.channelClaimActionList) && (this.channelClaimActionList = t.channelClaimActionList), t.noClaimActionList && it(t.noClaimActionList) && (this.noClaimActionList = t.noClaimActionList), t.realTimeActionList && it(t.realTimeActionList) && (this.realTimeActionList = t.realTimeActionList), t.ticketInterval && "number" == typeof t.ticketInterval && t.ticketInterval > 1 && t.ticketInterval !== this.ticketInterval && (this.ticketInterval = t.ticketInterval, Et.publish(B)), t.requestTimeout && "number" == typeof t.requestTimeout && t.requestTimeout > 5e3 && (this.requestTimeout = t.requestTimeout);
            }
          }]), t;
        }())(),
        Mt = function () {
          var t = !0,
            e = !0,
            n = !0,
            i = !0,
            r = !0,
            a = !1;
          return function () {
            if (!a) {
              a = !0;
              var o = q.getSync(I);
              if ((null == o ? void 0 : o.bg) === x ? t = !0 : (null == o ? void 0 : o.bg) === R && (t = !1), (null == o ? void 0 : o.fg) === x ? e = !0 : (null == o ? void 0 : o.fg) === R && (e = !1), (null == o ? void 0 : o.st) === x ? n = !0 : (null == o ? void 0 : o.st) === R && (n = !1), (null == o ? void 0 : o.ti) === x ? i = !0 : (null == o ? void 0 : o.ti) === R && (i = !1), yt.devLog("\u5F53\u524D\u7F13\u5B58\u5F00\u5173 bgOn\uFF0CfgOn\uFF0CstOn\uFF0CtiOn\uFF1A", t, e, n, i), n && Et.publish("START_APP"), i) {
                var s = function s() {
                    r && Et.publish("TICKET");
                  },
                  c = setInterval(s, 1e3 * Dt.getTicketInterval());
                Et.subscribe(B, function () {
                  c && clearInterval(c), c = setInterval(s, 1e3 * Dt.getTicketInterval());
                });
              }
              wx.onShow(function (t) {
                if (r = !0, e) {
                  var n = "";
                  try {
                    (n = JSON.stringify(t)).length > 1e4 && (n = JSON.stringify({
                      cut: 1,
                      scene: t.scene
                    }));
                  } catch (t) {}
                  Et.publish("ENTER_FOREGROUND", {
                    enter_options: n
                  });
                }
              }), wx.onHide(function () {
                if (r = !1, t) {
                  var e = 0;
                  0 !== vt.activeDuration && (e = Date.now() - vt.activeDuration, vt.activeDuration = 0), Et.publish("ENTER_BACKGROUND", {
                    duration: e > 0 ? e : 0
                  });
                }
              });
            }
          };
        }(),
        Lt = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : void 0 !== t ? t : "undefined" != typeof self ? self : {};
      function jt(t) {
        return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
      }
      var Ut,
        Ft = jt(function () {
          var _t6,
            e = null;
          function n(t) {
            return !!t && ("object" == d(t) || "function" == typeof t);
          }
          function i(t) {
            if (null !== t && !n(t)) throw new TypeError("Object prototype may only be an Object or null: " + t);
          }
          var r = Object,
            a = !(!r.create && {
              __proto__: null
            } instanceof r),
            o = r.create || (a ? function (t) {
              return i(t), {
                __proto__: t
              };
            } : function (t) {
              if (i(t), null === t) throw new SyntaxError("Native Object.create is required to create objects with null prototype");
              var e = function e() {};
              return e.prototype = t, new e();
            }),
            s = function s() {
              return null;
            },
            c = r.getPrototypeOf || ([].__proto__ === Array.prototype ? function (t) {
              var e = t.__proto__;
              return n(e) ? e : null;
            } : s);
          return (_t6 = function t(u, l) {
            if (void 0 === (this && this instanceof _t6 ? this.constructor : void 0)) throw new TypeError("Constructor Proxy requires 'new'");
            if (!n(u) || !n(l)) throw new TypeError("Cannot create proxy with a non-object as target or handler");
            var h = function h() {};
            e = function e() {
              u = null, h = function h(t) {
                throw new TypeError("Cannot perform '".concat(t, "' on a proxy that has been revoked"));
              };
            }, setTimeout(function () {
              e = null;
            }, 0);
            var p = l;
            for (var f in l = {
              get: null,
              set: null,
              apply: null,
              construct: null
            }, p) {
              if (!(f in l)) throw new TypeError("Proxy polyfill does not support trap '".concat(f, "'"));
              l[f] = p[f];
            }
            "function" == typeof p && (l.apply = p.apply.bind(p));
            var _d,
              g = c(u),
              m = !1,
              y = !1;
            "function" == typeof u ? (_d = function d() {
              var t = this && this.constructor === _d,
                e = Array.prototype.slice.call(arguments);
              return h(t ? "construct" : "apply"), t && l.construct ? l.construct.call(this, u, e) : !t && l.apply ? l.apply(u, this, e) : t ? (e.unshift(u), new (u.bind.apply(u, e))()) : u.apply(this, e);
            }, m = !0) : u instanceof Array ? (_d = [], y = !0) : _d = a || null !== g ? o(g) : {};
            var v = l.get ? function (t) {
                return h("get"), l.get(this, t, _d);
              } : function (t) {
                return h("get"), this[t];
              },
              _ = l.set ? function (t, e) {
                h("set"), l.set(this, t, e, _d);
              } : function (t, e) {
                h("set"), this[t] = e;
              },
              b = r.getOwnPropertyNames(u),
              k = {};
            b.forEach(function (t) {
              if (!m && !y || !(t in _d)) {
                var e = {
                  enumerable: !!r.getOwnPropertyDescriptor(u, t).enumerable,
                  get: v.bind(u, t),
                  set: _.bind(u, t)
                };
                r.defineProperty(_d, t, e), k[t] = !0;
              }
            });
            var S = !0;
            if (m || y) {
              var w = r.setPrototypeOf || ([].__proto__ === Array.prototype ? function (t, e) {
                return i(e), t.__proto__ = e, t;
              } : s);
              g && w(_d, g) || (S = !1);
            }
            if (l.get || !S) for (var A in u) k[A] || r.defineProperty(_d, A, {
              get: v.bind(u, A)
            });
            return r.seal(u), r.seal(_d), _d;
          }).revocable = function (n, i) {
            return {
              proxy: new _t6(n, i),
              revoke: e
            };
          }, _t6;
        }),
        Bt = {};
      try {
        Ut || (Ut = Ft());
      } catch (_) {
        Jt(_);
      }
      function qt(t, e, n, i) {
        try {
          if (!Ut || null == t || !t[e]) return;
          t[e] = new Ut(t[e], {
            apply: function apply(t, e, r) {
              var o, s;
              i && Vt(function () {
                return i.apply(void 0, a(r));
              });
              var c = !!(null != (o = r[0]) && o.success || null != (s = r[0]) && s.fail);
              c && ["success", "fail"].forEach(function (t) {
                if (r[0][t]) try {
                  r[0][t] = new Ut(r[0][t], {
                    apply: function apply(e, i, o) {
                      return Vt(function () {
                        return n.apply(void 0, [t, r[0]].concat(a(o)));
                      }), e.apply(i, o);
                    }
                  });
                } catch (t) {
                  Jt(t);
                }
              });
              var u = t.apply(e, r);
              return !c && u && "[object Promise]" === Object.prototype.toString.call(u) ? u.then(function (t) {
                return Vt(function () {
                  return n("success", r[0], t);
                }), t;
              }).catch(function (t) {
                throw Vt(function () {
                  return n("fail", r[0], t);
                }), t;
              }) : u;
            }
          });
        } catch (t) {
          Jt(t);
        }
      }
      function Ht(t, e, n) {
        try {
          if (!Ut || null == t || !t[e]) return;
          t[e] = new Ut(t[e], {
            apply: function apply(t, e, i) {
              var r = "function" == typeof i[0];
              if (r) try {
                i[0] = new Ut(i[0], {
                  apply: function apply(t, e, i) {
                    var r = t.call.apply(t, [e].concat(a(i)));
                    return Vt(function () {
                      return n(r);
                    }), r;
                  }
                });
              } catch (t) {
                Jt(t);
              }
              var o = t.call.apply(t, [e].concat(a(i)));
              return r || Vt(function () {
                return n(o);
              }), o;
            }
          });
        } catch (t) {
          Jt(t);
        }
      }
      function Gt(t) {
        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
          n = arguments.length > 2 ? arguments[2] : void 0,
          i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          r = arguments.length > 4 ? arguments[4] : void 0;
        try {
          if (!Ut || null == t || !t[e]) return;
          t[e] = new Ut(t[e], {
            apply: function apply(t, o, s) {
              var c = t.call.apply(t, [o].concat(a(s)));
              return (!n || !Bt[e]) && (Vt(function () {
                return null == r ? void 0 : r(c);
              }), i.forEach(function (t) {
                var e = t.eventName,
                  n = t.isAsync,
                  i = t.proxyEvent;
                n ? qt(c, e, i) : Ht(c, e, i);
              })), n && (Bt[e] = !0), c;
            }
          });
        } catch (t) {
          Jt(t);
        }
      }
      function Vt(t) {
        try {
          t();
        } catch (t) {
          Jt(t);
        }
      }
      function Jt(t) {
        z({
          log_type: E.PROXY_ERROR,
          message: null == t ? void 0 : t.message,
          err_stack: null == t ? void 0 : t.stack
        });
      }
      var Wt = "SHARE",
        Yt = "START_PAY",
        Kt = "FINISH_PAY",
        zt = function () {
          var t = !1;
          return function () {
            t || (t = !0, qt(wx, "login", function (t) {
              "success" === t && Et.publish("LOGIN");
            }), Ht(wx, "onAddToFavorites", function () {
              Et.publish("ADD_TO_WISHLIST");
            }), Ht(wx, "onShareTimeline", function () {
              Et.publish(Wt, {
                target: "TIME_LINE",
                trigger: "MENU"
              });
            }), Ht(wx, "onShareAppMessage", function () {
              Et.publish(Wt, {
                target: "APP_MESSAGE",
                trigger: "MENU"
              });
            }), Ht(wx, "shareAppMessage", function () {
              Et.publish(Wt, {
                target: "APP_MESSAGE",
                trigger: "BUTTON"
              });
            }), Gt(wx, "createGameClubButton", !1, [{
              isAsync: !1,
              eventName: "onTap",
              proxyEvent: function proxyEvent() {
                Et.publish("TAP_GAME_CLUB");
              }
            }], function () {
              Et.publish("CREATE_GAME_CLUB");
            }), Gt(wx, "getGameServerManager", !0, [{
              isAsync: !0,
              eventName: "createRoom",
              proxyEvent: function proxyEvent(t) {
                "success" === t && Et.publish("CREATE_GAME_ROOM");
              }
            }, {
              isAsync: !0,
              eventName: "joinRoom",
              proxyEvent: function proxyEvent(t) {
                "success" === t && Et.publish("JOIN_GAME_ROOM");
              }
            }]), qt(wx, "requestMidasPayment", function (t, e) {
              Et.publish(Kt, {
                status: "success" === t ? "SUCCESS" : "FAIL",
                quantity: (null == e ? void 0 : e.buyQuantity) || 0,
                mode: (null == e ? void 0 : e.mode) || "",
                platform: (null == e ? void 0 : e.platform) || "",
                no: (null == e ? void 0 : e.outTradeNo) || "",
                payType: "Midas"
              });
            }, function (t) {
              Et.publish(Yt, {
                quantity: (null == t ? void 0 : t.buyQuantity) || 0,
                mode: (null == t ? void 0 : t.mode) || "",
                platform: (null == t ? void 0 : t.platform) || "",
                no: (null == t ? void 0 : t.outTradeNo) || "",
                payType: "Midas"
              });
            }), qt(wx, "requestMidasPaymentGameItem", function (t, e) {
              var n = (e || {}).signData;
              Et.publish(Kt, {
                status: "success" === t ? "SUCCESS" : "FAIL",
                quantity: (null == n ? void 0 : n.buyQuantity) || 0,
                mode: (null == n ? void 0 : n.mode) || "",
                platform: (null == n ? void 0 : n.platform) || "",
                no: (null == n ? void 0 : n.outTradeNo) || "",
                p: (null == n ? void 0 : n.goodsPrice) || 0,
                productId: (null == n ? void 0 : n.productId) || "",
                payType: "MidasGameItem"
              });
            }, function (t) {
              var e = (t || {}).signData;
              Et.publish(Yt, {
                quantity: (null == e ? void 0 : e.buyQuantity) || 0,
                mode: (null == e ? void 0 : e.mode) || "",
                platform: (null == e ? void 0 : e.platform) || "",
                no: (null == e ? void 0 : e.outTradeNo) || "",
                p: (null == e ? void 0 : e.goodsPrice) || 0,
                productId: (null == e ? void 0 : e.productId) || "",
                payType: "MidasGameItem"
              });
            }));
          };
        }(),
        Qt = function () {
          function t() {
            g(this, t);
          }
          return y(t, null, [{
            key: "isEmpty",
            value: function value(t) {
              return null == t || "string" == typeof t && "" === t.trim();
            }
          }, {
            key: "format",
            value: function value(t) {
              for (var e = arguments.length, n = new Array(e > 1 ? e - 1 : 0), i = 1; i < e; i++) n[i - 1] = arguments[i];
              return t.replace(/\${(\d+)}/g, function (t, e) {
                return n[e];
              });
            }
          }, {
            key: "customStringify",
            value: function value(t) {
              var e = [];
              try {
                return JSON.stringify(t, function (t, n) {
                  if (void 0 === n) return "undefined";
                  if ("object" == d(n) && null !== n) {
                    if (-1 !== e.indexOf(n)) return "[Circular]";
                    e.push(n);
                  }
                  return "bigint" == typeof n ? n.toString() : n;
                });
              } catch (t) {
                return "[Param Error]";
              }
            }
          }]), t;
        }(),
        $t = /^([a-zA-Z][a-zA-Z\d_]{0,63})$/i,
        Xt = /^ams_reserved_(.*)/i,
        Zt = function () {
          function t() {
            g(this, t);
          }
          return y(t, null, [{
            key: "validateActionType",
            value: function value(e) {
              return Qt.isEmpty(e) ? (yt.error(t.ERROR_ACTION_TYPE_NULL), !1) : !!$t.test(e) || (yt.error(t.ERROR_ACTION_TYPE_INVALID), !1);
            }
          }, {
            key: "validateActionParam",
            value: function value(e) {
              if (!e) return !0;
              if (!nt(e)) return yt.error(t.ERROR_ACTION_PARAM_IS_NOT_OBJECT), !1;
              for (var n in e) {
                if (Qt.isEmpty(n)) return yt.error(t.ERROR_ACTION_PARAM_KEY_NULL), !1;
                if (!$t.test(n)) return yt.error(t.ERROR_ACTION_PARAM_KEY_INVALID), !1;
                Xt.test(n) && yt.warn(t.WARN_ACTION_PARAM_KEY_RESERVED);
                var i = e[n];
                if (!t.isValidValue(i)) return yt.error(Qt.format(t.ERROR_ACTION_PARAM_VALUE_INVALID, n, i)), !1;
                if (it(i)) {
                  if (!t.isValidArrayValue(i)) {
                    for (var r = 0; r < i.length; r++) yt.error(Qt.format(t.ERROR_ACTION_PARAM_VALUE_ARRAY_INVALID, n, Qt.customStringify(i), r, i[r]));
                    return !1;
                  }
                  if (!t.checkArrayElementTypes(i)) return yt.error(t.ERROR_ACTION_PARAM_VALUE_ARRAY_TYPE_UNUNIQUE), !1;
                }
              }
              return !0;
            }
          }, {
            key: "isValidValue",
            value: function value(t) {
              return null == t || "string" == typeof t || "number" == typeof t || "boolean" == typeof t || it(t);
            }
          }, {
            key: "isValidArrayValue",
            value: function value(t) {
              for (var e = 0; e < t.length; e++) {
                var n = t[e];
                if ("string" != typeof n && "number" != typeof n && "boolean" != typeof n) return !1;
              }
              return !0;
            }
          }, {
            key: "checkArrayElementTypes",
            value: function value(t) {
              if (!t || t.length <= 1) return !0;
              for (var e = d(t[0]), n = 1; n < t.length; n++) if (d(t[n]) !== e) return !1;
              return !0;
            }
          }]), t;
        }();
      Zt.ERROR_ACTION_TYPE_NULL = "\u5728track\u65B9\u6CD5\u4E2D\uFF0Caction_type\u53C2\u6570\u4E0D\u80FD\u4E3A\u7A7A\uFF01", Zt.ERROR_ACTION_TYPE_INVALID = "\u5728track\u65B9\u6CD5\u4E2D\uFF0Caction_type\u53C2\u6570\u53EA\u80FD\u5305\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u548C\u4E0B\u5212\u7EBF\uFF0C\u4E14\u53EA\u80FD\u4EE5\u5B57\u6BCD\u5F00\u5934\uFF0C\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC764\u4E2A\u5B57\u7B26\uFF01", Zt.ERROR_ACTION_PARAM_KEY_NULL = "\u5728track\u65B9\u6CD5\u4E2D\uFF0Caction_param\u53C2\u6570\u7684key\u4E0D\u80FD\u4E3A\u7A7A\uFF01", Zt.ERROR_ACTION_PARAM_KEY_INVALID = "\u5728track\u65B9\u6CD5\u4E2D\uFF0Caction_param\u53C2\u6570\u7684key\u53EA\u80FD\u5305\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u548C\u4E0B\u5212\u7EBF\uFF0C\u4E14\u4E0D\u80FD\u4EE5\u6570\u5B57\u5F00\u5934\uFF0C\u957F\u5EA6\u4E0D\u80FD\u8D85\u8FC764\u4E2A\u5B57\u7B26\uFF01", Zt.WARN_ACTION_PARAM_KEY_RESERVED = "SDK\u5185\u90E8\u9884\u7559\u53C2\u6570\u7684key\u5747\u4EE5'ams_reserved_'\u5F00\u5934\uFF0C\u8BE5\u53C2\u6570\u7684\u503C\u4F1A\u88ABSDK\u5185\u90E8\u8986\u76D6\uFF0C\u8BF7\u4E0D\u8981\u4F7F\u7528\uFF01", Zt.ERROR_ACTION_PARAM_VALUE_INVALID = "\u5728track\u65B9\u6CD5\u4E2D\uFF0Caction_param\u53C2\u6570\u7684value\u5FC5\u987B\u662FString/Number/Boolean/Array\u4E2D\u7684\u4E00\u79CD\uFF01[key=${0}, value=${1}]", Zt.ERROR_ACTION_PARAM_VALUE_ARRAY_INVALID = "\u5728track\u65B9\u6CD5\u4E2D\uFF0C\u5982\u679Caction_param\u53C2\u6570\u4E2D\u7684\u67D0\u4E2A\u5143\u7D20\u7684value\u662FArray\uFF0C\u90A3\u4E48\u8FD9\u4E2AArray\u4E2D\u7684\u6BCF\u4E2A\u5143\u7D20\u5FC5\u987B\u662FString/Number/Boolean\u4E2D\u7684\u4E00\u79CD\uFF01[key=${0}, value=${1}, \u6570\u7EC4\u7684\u7B2C${2}\u4E2A\u5143\u7D20\u4E3A${3}]", Zt.ERROR_ACTION_PARAM_VALUE_ARRAY_TYPE_UNUNIQUE = "\u5728track\u65B9\u6CD5\u4E2D\uFF0C\u5982\u679Caction_param\u53C2\u6570\u4E2D\u7684\u67D0\u4E2A\u5143\u7D20\u7684value\u662FArray\uFF0C\u90A3\u4E48\u8FD9\u4E2AArray\u4E2D\u6240\u6709\u5143\u7D20\u7684\u7C7B\u578B\u5FC5\u987B\u662F\u540C\u4E00\u79CD\uFF01", Zt.ERROR_ACTION_PARAM_IS_NOT_OBJECT = "action_param \u53C2\u6570\u4E0D\u662FObject";
      var te = {
        exports: {}
      };
      !function (t) {
        !function (e) {
          function n(t, e) {
            var n = (65535 & t) + (65535 & e);
            return (t >> 16) + (e >> 16) + (n >> 16) << 16 | 65535 & n;
          }
          function i(t, e, i, r, a, o) {
            return n(function (t) {
              return t << a | t >>> 32 - a;
            }(n(n(e, t), n(r, o))), i);
          }
          function r(t, e, n, r, a, o, s) {
            return i(e & n | ~e & r, t, e, a, o, s);
          }
          function a(t, e, n, r, a, o, s) {
            return i(e & r | n & ~r, t, e, a, o, s);
          }
          function o(t, e, n, r, a, o, s) {
            return i(e ^ n ^ r, t, e, a, o, s);
          }
          function s(t, e, n, r, a, o, s) {
            return i(n ^ (e | ~r), t, e, a, o, s);
          }
          function c(t, e) {
            t[e >> 5] |= 128 << e % 32, t[14 + (e + 64 >>> 9 << 4)] = e;
            var i,
              c,
              u,
              l,
              h,
              p = 1732584193,
              f = -271733879,
              d = -1732584194,
              g = 271733878;
            for (i = 0; i < t.length; i += 16) c = p, u = f, l = d, h = g, p = r(p, f, d, g, t[i], 7, -680876936), g = r(g, p, f, d, t[i + 1], 12, -389564586), d = r(d, g, p, f, t[i + 2], 17, 606105819), f = r(f, d, g, p, t[i + 3], 22, -1044525330), p = r(p, f, d, g, t[i + 4], 7, -176418897), g = r(g, p, f, d, t[i + 5], 12, 1200080426), d = r(d, g, p, f, t[i + 6], 17, -1473231341), f = r(f, d, g, p, t[i + 7], 22, -45705983), p = r(p, f, d, g, t[i + 8], 7, 1770035416), g = r(g, p, f, d, t[i + 9], 12, -1958414417), d = r(d, g, p, f, t[i + 10], 17, -42063), f = r(f, d, g, p, t[i + 11], 22, -1990404162), p = r(p, f, d, g, t[i + 12], 7, 1804603682), g = r(g, p, f, d, t[i + 13], 12, -40341101), d = r(d, g, p, f, t[i + 14], 17, -1502002290), p = a(p, f = r(f, d, g, p, t[i + 15], 22, 1236535329), d, g, t[i + 1], 5, -165796510), g = a(g, p, f, d, t[i + 6], 9, -1069501632), d = a(d, g, p, f, t[i + 11], 14, 643717713), f = a(f, d, g, p, t[i], 20, -373897302), p = a(p, f, d, g, t[i + 5], 5, -701558691), g = a(g, p, f, d, t[i + 10], 9, 38016083), d = a(d, g, p, f, t[i + 15], 14, -660478335), f = a(f, d, g, p, t[i + 4], 20, -405537848), p = a(p, f, d, g, t[i + 9], 5, 568446438), g = a(g, p, f, d, t[i + 14], 9, -1019803690), d = a(d, g, p, f, t[i + 3], 14, -187363961), f = a(f, d, g, p, t[i + 8], 20, 1163531501), p = a(p, f, d, g, t[i + 13], 5, -1444681467), g = a(g, p, f, d, t[i + 2], 9, -51403784), d = a(d, g, p, f, t[i + 7], 14, 1735328473), p = o(p, f = a(f, d, g, p, t[i + 12], 20, -1926607734), d, g, t[i + 5], 4, -378558), g = o(g, p, f, d, t[i + 8], 11, -2022574463), d = o(d, g, p, f, t[i + 11], 16, 1839030562), f = o(f, d, g, p, t[i + 14], 23, -35309556), p = o(p, f, d, g, t[i + 1], 4, -1530992060), g = o(g, p, f, d, t[i + 4], 11, 1272893353), d = o(d, g, p, f, t[i + 7], 16, -155497632), f = o(f, d, g, p, t[i + 10], 23, -1094730640), p = o(p, f, d, g, t[i + 13], 4, 681279174), g = o(g, p, f, d, t[i], 11, -358537222), d = o(d, g, p, f, t[i + 3], 16, -722521979), f = o(f, d, g, p, t[i + 6], 23, 76029189), p = o(p, f, d, g, t[i + 9], 4, -640364487), g = o(g, p, f, d, t[i + 12], 11, -421815835), d = o(d, g, p, f, t[i + 15], 16, 530742520), p = s(p, f = o(f, d, g, p, t[i + 2], 23, -995338651), d, g, t[i], 6, -198630844), g = s(g, p, f, d, t[i + 7], 10, 1126891415), d = s(d, g, p, f, t[i + 14], 15, -1416354905), f = s(f, d, g, p, t[i + 5], 21, -57434055), p = s(p, f, d, g, t[i + 12], 6, 1700485571), g = s(g, p, f, d, t[i + 3], 10, -1894986606), d = s(d, g, p, f, t[i + 10], 15, -1051523), f = s(f, d, g, p, t[i + 1], 21, -2054922799), p = s(p, f, d, g, t[i + 8], 6, 1873313359), g = s(g, p, f, d, t[i + 15], 10, -30611744), d = s(d, g, p, f, t[i + 6], 15, -1560198380), f = s(f, d, g, p, t[i + 13], 21, 1309151649), p = s(p, f, d, g, t[i + 4], 6, -145523070), g = s(g, p, f, d, t[i + 11], 10, -1120210379), d = s(d, g, p, f, t[i + 2], 15, 718787259), f = s(f, d, g, p, t[i + 9], 21, -343485551), p = n(p, c), f = n(f, u), d = n(d, l), g = n(g, h);
            return [p, f, d, g];
          }
          function u(t) {
            var e,
              n = "",
              i = 32 * t.length;
            for (e = 0; e < i; e += 8) n += String.fromCharCode(t[e >> 5] >>> e % 32 & 255);
            return n;
          }
          function l(t) {
            var e,
              n = [];
            for (n[(t.length >> 2) - 1] = void 0, e = 0; e < n.length; e += 1) n[e] = 0;
            var i = 8 * t.length;
            for (e = 0; e < i; e += 8) n[e >> 5] |= (255 & t.charCodeAt(e / 8)) << e % 32;
            return n;
          }
          function h(t) {
            var e,
              n,
              i = "0123456789abcdef",
              r = "";
            for (n = 0; n < t.length; n += 1) e = t.charCodeAt(n), r += i.charAt(e >>> 4 & 15) + i.charAt(15 & e);
            return r;
          }
          function p(t) {
            return unescape(encodeURIComponent(t));
          }
          function f(t) {
            return function (t) {
              return u(c(l(t), 8 * t.length));
            }(p(t));
          }
          function d(t, e) {
            return function (t, e) {
              var n,
                i,
                r = l(t),
                a = [],
                o = [];
              for (a[15] = o[15] = void 0, r.length > 16 && (r = c(r, 8 * t.length)), n = 0; n < 16; n += 1) a[n] = 909522486 ^ r[n], o[n] = 1549556828 ^ r[n];
              return i = c(a.concat(l(e)), 512 + 8 * e.length), u(c(o.concat(i), 640));
            }(p(t), p(e));
          }
          function g(t, e, n) {
            return e ? n ? d(e, t) : function (t, e) {
              return h(d(t, e));
            }(e, t) : n ? f(t) : function (t) {
              return h(f(t));
            }(t);
          }
          t.exports ? t.exports = g : e.md5 = g;
        }(Lt);
      }(te);
      var ee = jt(te.exports),
        ne = "function" == typeof btoa,
        ie = "function" == typeof i;
      "function" == typeof TextDecoder && new TextDecoder();
      var re,
        ae = "function" == typeof TextEncoder ? new TextEncoder() : void 0,
        oe = Array.prototype.slice.call("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=");
      re = {}, oe.forEach(function (t, e) {
        return re[t] = e;
      });
      var se = String.fromCharCode.bind(String);
      "function" == typeof Uint8Array.from && Uint8Array.from.bind(Uint8Array);
      var ce = ne ? function (t) {
          return btoa(t);
        } : ie ? function (t) {
          return i.from(t, "binary").toString("base64");
        } : function (t) {
          for (var e, n, i, r, a = "", o = t.length % 3, s = 0; s < t.length;) {
            if ((n = t.charCodeAt(s++)) > 255 || (i = t.charCodeAt(s++)) > 255 || (r = t.charCodeAt(s++)) > 255) throw new TypeError("invalid character found");
            a += oe[(e = n << 16 | i << 8 | r) >> 18 & 63] + oe[e >> 12 & 63] + oe[e >> 6 & 63] + oe[63 & e];
          }
          return o ? a.slice(0, o - 3) + "===".substring(o) : a;
        },
        ue = ie ? function (t) {
          return i.from(t).toString("base64");
        } : function (t) {
          for (var e = [], n = 0, i = t.length; n < i; n += 4096) e.push(se.apply(null, t.subarray(n, n + 4096)));
          return ce(e.join(""));
        },
        le = function le(t) {
          if (t.length < 2) return (e = t.charCodeAt(0)) < 128 ? t : e < 2048 ? se(192 | e >>> 6) + se(128 | 63 & e) : se(224 | e >>> 12 & 15) + se(128 | e >>> 6 & 63) + se(128 | 63 & e);
          var e = 65536 + 1024 * (t.charCodeAt(0) - 55296) + (t.charCodeAt(1) - 56320);
          return se(240 | e >>> 18 & 7) + se(128 | e >>> 12 & 63) + se(128 | e >>> 6 & 63) + se(128 | 63 & e);
        },
        he = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,
        pe = ie ? function (t) {
          return i.from(t, "utf8").toString("base64");
        } : ae ? function (t) {
          return ue(ae.encode(t));
        } : function (t) {
          return ce(function (t) {
            return t.replace(he, le);
          }(t));
        },
        fe = Object.defineProperty,
        de = Object.getOwnPropertyDescriptor,
        ge = function ge(t, e, n, i) {
          for (var r, a = i > 1 ? void 0 : i ? de(e, n) : e, o = t.length - 1; o >= 0; o--) (r = t[o]) && (a = (i ? r(e, n, a) : r(a)) || a);
          return i && a && fe(e, n, a), a;
        },
        me = function () {
          function t(e) {
            var n = this;
            g(this, t), this.cgiBatchSize = O.cgiBatchSize, this.reportThreshold = O.reportThreshold, this.reportDelay = O.reportDelay, this.triggerExecuteSend = function (t) {
              var e,
                n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                i = [];
              return function () {
                for (var r = arguments.length, a = new Array(r), o = 0; o < r; o++) a[o] = arguments[o];
                return clearTimeout(e), e = setTimeout(function () {
                  var e = t.apply(void 0, a);
                  i.forEach(function (t) {
                    return t(e);
                  }), i = [];
                }, n), new Promise(function (t) {
                  return i.push(t);
                });
              };
            }(function () {
              n.executeSend();
            }, 1e3 * this.reportDelay), this.inspectDelay = O.inspectDelay, this.inspectTimer = void 0, this.isNeedContinueSend = !1, this.getBaseInfo = e.getBaseInfo, this.reportLog = e.reportLog, this.queueManager = e.queueManager, this.configManager = e.configManager, this.onReportComplete = e.onReportComplete, this.onReportFail = e.onReportFail, this.flushSend(), this.startInspectTimer();
          }
          return y(t, [{
            key: "batchSend",
            value: function value() {
              var t,
                e = this.queueManager.getReportableActions(this.reportThreshold);
              if (e.length >= this.reportThreshold) this.executeSend();else {
                var n = (null == (t = this.configManager) ? void 0 : t.getRealTimeActionList()) || O.realTimeActionList;
                e.some(function (t) {
                  return n.indexOf(t.action_type) > -1 && !t.is_retry;
                }) ? this.executeSend() : this.triggerExecuteSend();
              }
              this.startInspectTimer();
            }
          }, {
            key: "flushSend",
            value: function value() {
              this.executeSend();
            }
          }, {
            key: "executeSend",
            value: function value() {
              var e = this;
              if (!vt.hasDirectGameMask) if (t.currentRequestCount >= t.requestConcurrency) this.isNeedContinueSend = !0;else {
                this.isNeedContinueSend = !1;
                var n = (t.requestConcurrency - t.currentRequestCount) * this.cgiBatchSize,
                  i = this.queueManager.getReportableActions(n),
                  r = this.getBaseInfo();
                if (!r.openid && !r.unionid && (yt.warn("\u8BF7\u5C3D\u5FEB\u8C03\u7528 setOpenId \u6216 setUnionId \u65B9\u6CD5\u8BBE\u7F6E\u7528\u6237ID\uFF01"), i = i.filter(function (t) {
                  return null == t ? void 0 : t.ad_trace_id;
                })), !(i.length <= 0)) {
                  n < this.queueManager.getReportableActionsLength() && (this.isNeedContinueSend = !0), t.currentRequestCount += Math.ceil(i.length / this.cgiBatchSize);
                  for (var a = [], o = 0; o < i.length; o += this.cgiBatchSize) {
                    var s = this.generateActionReportParams(i.slice(o, o + this.cgiBatchSize));
                    a.push(this.report(s));
                  }
                  Promise.all(a).then(function (t) {
                    var n = t.some(function (t) {
                      return t >= 0;
                    });
                    e.isNeedContinueSend && n && e.executeSend();
                  }).catch(function (t) {
                    yt.error(t), e.reportLog({
                      message: "executeSend catch: ".concat(t.message),
                      log_type: E.JS_RUN_ERROR,
                      err_stack: t.stack
                    });
                  });
                }
              }
            }
          }, {
            key: "generateActionReportParams",
            value: function value(t) {
              var e = [],
                n = [],
                i = this.getBaseInfo();
              return t.forEach(function (t) {
                n.push(t.action_id);
                var i = Object.assign({}, t);
                delete i.inner_status, e.push(i);
              }), {
                data: {
                  info: i,
                  actions: e
                },
                actionIdList: n
              };
            }
          }, {
            key: "dealSuccessData",
            value: function value(t, e, n) {
              [51001, 51003].indexOf(null == t ? void 0 : t.code) > -1 ? this.queueManager.updateActionsForReportFail(e) : this.queueManager.removeActions(e), 0 !== (null == t ? void 0 : t.code) && (this.reportLog({
                log_type: E.REQUEST_ERROR,
                code: null == t ? void 0 : t.code,
                message: "trace_id: ".concat(null == t ? void 0 : t.trace_id, "\uFF0Cmsg: ").concat(null == t ? void 0 : t.message)
              }), yt.error("\u4E0A\u62A5\u5931\u8D25\uFF1A", t)), this.doTrackCallbackFn(this.onReportComplete, t, n), -1 === [0, 51001, 51003].indexOf(null == t ? void 0 : t.code) && this.doTrackCallbackFn(this.onReportFail, t, n);
            }
          }, {
            key: "dealFailData",
            value: function value(t, e, n) {
              this.queueManager.updateActionsForReportFail(e), this.reportLog({
                log_type: E.REQUEST_ERROR,
                code: t.code,
                message: t.message
              }), yt.error("\u4E0A\u62A5\u5931\u8D25\uFF1A", t), this.doTrackCallbackFn(this.onReportComplete, t, n);
            }
          }, {
            key: "report",
            value: function value(e) {
              var n = this,
                i = e.data,
                r = e.actionIdList;
              return this.queueManager.updateActionsForReporting(r), yt.debug && (yt.info("\u4E0A\u62A5\u884C\u4E3A\u7C7B\u578B: ", "\u3010".concat(i.actions.map(function (t) {
                return t.action_type;
              }).join("\u3001"), "\u3011")), yt.info("\u4E0A\u62A5\u8BF7\u6C42\u53C2\u6570: ", i)), new Promise(function (e) {
                var a,
                  o,
                  s,
                  c,
                  u,
                  l,
                  h,
                  p,
                  f = Date.now();
                try {
                  var g = function (t) {
                      var e = "",
                        n = null == t ? void 0 : t.appid,
                        i = null == t ? void 0 : t.secret_key,
                        r = null == t ? void 0 : t.sdk_version,
                        a = null == t ? void 0 : t.timestamp;
                      if (!(n && i && r && a && 32 === i.length)) return e;
                      for (var o = ee(r + n + a), s = 0; s < 32; s++) e += s % 2 == 0 ? i[s] : o[s];
                      return e;
                    }({
                      appid: null == (a = null == i ? void 0 : i.info) ? void 0 : a.appid,
                      secret_key: null == (o = null == i ? void 0 : i.info) ? void 0 : o.secret_key,
                      sdk_version: null == (s = null == i ? void 0 : i.info) ? void 0 : s.sdk_version,
                      timestamp: f
                    }),
                    m = function (t) {
                      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? function (t) {
                        return t.replace(/=/g, "").replace(/[+\/]/g, function (t) {
                          return "+" == t ? "-" : "_";
                        });
                      }(pe(t)) : pe(t);
                    }(JSON.stringify(i));
                  h = {
                    "Client-Time": f,
                    "Sign-Value": ee(m + (null == (c = null == i ? void 0 : i.info) ? void 0 : c.user_action_set_id) + (null == (u = null == i ? void 0 : i.info) ? void 0 : u.secret_key) + g),
                    "Sign-Version": O.signVersion,
                    "content-type": "text/plain;charset=UTF-8"
                  }, p = m;
                } catch (g) {
                  h = {
                    "Client-Time": f
                  }, p = i, n.reportLog({
                    log_type: E.SIGN_ERROR,
                    message: "sign error msg: ".concat(null == g ? void 0 : g.message),
                    err_stack: null == g ? void 0 : g.stack
                  }), yt.error(g);
                }
                wx.request({
                  url: "https://api.datanexus.qq.com/data-nexus-cgi/miniprogram",
                  method: "POST",
                  timeout: (null == (l = n.configManager) ? void 0 : l.getRequestTimeout()) || O.requestTimeout,
                  header: h,
                  data: p,
                  success: function success(a) {
                    var o, s;
                    yt.devLog("\u4E0A\u62A5\u63A5\u53E3\u8FD4\u56DE\u7801:", null == (o = null == a ? void 0 : a.data) ? void 0 : o.code);
                    var c = (null == (s = null == a ? void 0 : a.header) ? void 0 : s["Server-Time"]) || -1;
                    if (Q.revise(c), t.currentRequestCount -= 1, 200 === (null == a ? void 0 : a.statusCode)) return n.dealSuccessData(null == a ? void 0 : a.data, r, i), void e((null == a ? void 0 : a.data).code);
                    var u = "";
                    try {
                      u = "object" == d(null == a ? void 0 : a.data) ? JSON.stringify(null == a ? void 0 : a.data) : null == a ? void 0 : a.data;
                    } catch (t) {
                      yt.error(t);
                    }
                    var l = {
                      code: "number" == typeof (null == a ? void 0 : a.statusCode) ? -1 * a.statusCode : -888,
                      message: "statusCode: ".concat(null == a ? void 0 : a.statusCode, ", data: ").concat(u)
                    };
                    n.dealFailData(l, r, i), e(l.code);
                  },
                  fail: function fail(a) {
                    yt.devLog("\u4E0A\u62A5\u5931\u8D25:", a), t.currentRequestCount -= 1;
                    var o = {
                      code: "number" == typeof (null == a ? void 0 : a.errno) ? -1 * a.errno : -999,
                      message: null == a ? void 0 : a.errMsg
                    };
                    n.dealFailData(o, r, i), e(o.code);
                  }
                });
              });
            }
          }, {
            key: "startInspectTimer",
            value: function value() {
              var e = this;
              clearTimeout(this.inspectTimer), this.inspectTimer = setTimeout(function () {
                t.currentRequestCount >= t.requestConcurrency && (t.currentRequestCount = t.requestConcurrency - 1), e.executeSend(), e.startInspectTimer();
              }, 1e3 * this.inspectDelay);
            }
          }, {
            key: "doTrackCallbackFn",
            value: function value(t, e, n) {
              if ("function" == typeof t) try {
                for (var i = [], r = 0; r < n.actions.length; r++) if (!n.actions[r].is_sdk_auto_track) {
                  var a = n.actions[r],
                    o = a.action_type,
                    s = a.action_param,
                    c = a.action_id,
                    u = a.action_time;
                  i.push({
                    action_type: o,
                    action_param: s,
                    action_id: c,
                    action_time: u
                  });
                }
                if (i.length) {
                  var l = n.info,
                    h = l.user_action_set_id,
                    p = l.appid,
                    f = l.openid,
                    d = l.unionid,
                    g = l.user_unique_id;
                  t({
                    code: null == e ? void 0 : e.code,
                    message: null == e ? void 0 : e.message,
                    data: {
                      actions: i,
                      info: {
                        user_action_set_id: h,
                        appid: p,
                        openid: f,
                        unionid: d,
                        user_unique_id: g
                      }
                    }
                  });
                }
              } catch (i) {
                yt.error("\u8FD4\u56DE\u4E0A\u62A5\u56DE\u8C03\u6570\u636E\u5F02\u5E38\uFF1A", i);
              }
            }
          }], [{
            key: "setRequestConcurrency",
            value: function value(e) {
              "number" == typeof e ? e < 1 ? yt.error("\u7F51\u7EDC\u8BF7\u6C42\u6700\u5927\u5E76\u53D1\u91CF\u4E0D\u80FD\u5C0F\u4E8E1") : e > 10 ? yt.error("\u7F51\u7EDC\u8BF7\u6C42\u6700\u5927\u5E76\u53D1\u91CF\u4E0D\u80FD\u5927\u4E8E10") : t.requestConcurrency = e : yt.error("\u7F51\u7EDC\u8BF7\u6C42\u6700\u5927\u5E76\u53D1\u91CF\u9700\u8BBE\u7F6E\u4E3A\u6570\u5B57");
            }
          }]), t;
        }();
      me.currentRequestCount = 0, me.requestConcurrency = O.requestConcurrency, ge([bt], me.prototype, "batchSend", 1), ge([bt], me.prototype, "flushSend", 1), ge([bt], me.prototype, "executeSend", 1);
      var ye = function () {
          function t() {
            g(this, t);
          }
          return y(t, [{
            key: "install",
            value: function value(t, e) {
              var n = function n(e) {
                Et.subscribe(e, function (e) {
                  var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                  return function (i) {
                    var a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                    vt.hasDirectGameMask || ("ENTER_FOREGROUND" === e && (vt.activeDuration = Date.now()), t.track(e, Object.assign(n || {}, a, r(r({}, Oe, !0), Ee, i))));
                  };
                }(e));
              };
              n("TICKET"), n("START_APP"), n("ENTER_FOREGROUND"), n("ENTER_BACKGROUND"), "all" === e && (n("LOGIN"), n("ADD_TO_WISHLIST"), n("SHARE"), n("CREATE_GAME_CLUB"), n("TAP_GAME_CLUB"), n("CREATE_GAME_ROOM"), n("JOIN_GAME_ROOM"), n("START_PAY"), n("FINISH_PAY"));
            }
          }]), t;
        }(),
        ve = function () {
          function t() {
            g(this, t), this.special_method_symbol = Symbol("special_method_symbol");
          }
          return y(t, [{
            key: "onPurchase",
            value: function value(t) {
              return "number" != typeof t && yt.warn("\u4ED8\u8D39\u91D1\u989D\u9700\u8981\u4E3A\u6570\u5B57"), t <= 0 && yt.warn("\u4ED8\u8D39\u91D1\u989D\u9700\u8981\u5927\u4E8E0"), this.wrapTrack("PURCHASE", {
                value: t
              });
            }
          }, {
            key: "onEnterForeground",
            value: function value() {
              return this.wrapTrack("ENTER_FOREGROUND");
            }
          }, {
            key: "onEnterBackground",
            value: function value() {
              return this.wrapTrack("ENTER_BACKGROUND");
            }
          }, {
            key: "onAppStart",
            value: function value() {
              return this.wrapTrack("START_APP");
            }
          }, {
            key: "onAppQuit",
            value: function value() {
              return this.wrapTrack("APP_QUIT");
            }
          }, {
            key: "onAddToWishlist",
            value: function value() {
              return this.wrapTrack("ADD_TO_WISHLIST");
            }
          }, {
            key: "wrapTrack",
            value: function value(t, e) {
              return this.track(t, Object.assign(e || {}, r({}, this.special_method_symbol, 1)));
            }
          }]), t;
        }(),
        _e = function () {
          c(e, ve);
          var t = l(e);
          function e() {
            return g(this, e), t.apply(this, arguments);
          }
          return y(e, [{
            key: "onRegister",
            value: function value() {
              return this.wrapTrack("REGISTER");
            }
          }, {
            key: "onCreateRole",
            value: function value(t) {
              return t && "string" != typeof t && yt.warn("\u89D2\u8272\u540D\u79F0\u9700\u8981\u4E3A\u5B57\u7B26\u4E32"), this.wrapTrack("CREATE_ROLE", t ? {
                name: t
              } : {});
            }
          }, {
            key: "onTutorialFinish",
            value: function value() {
              return this.wrapTrack("TUTORIAL_FINISH");
            }
          }]), e;
        }(),
        be = "\uFF08\u5982\u679C\u786E\u8BA4\u65E0\u8BEF\uFF0C\u8BF7\u5FFD\u7565\u8BE5\u63D0\u793A\uFF09",
        ke = function () {
          var t = [];
          return {
            requestActionList: function requestActionList() {
              try {
                $({
                  conf_name: "data_nexus_common",
                  conf_key: "action_types"
                }).then(function (e) {
                  it(e) && (t = e);
                });
              } catch (t) {
                yt.error(t);
              }
            },
            getActionList: function getActionList() {
              return t;
            }
          };
        }();
      function Se(t, e) {
        try {
          t.is_sdk_auto_track || (function (t) {
            try {
              var e = ke.getActionList();
              if (!e.includes(t)) {
                var n,
                  i = function (t) {
                    var e = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                    if (!e) {
                      if (Array.isArray(t) || (e = o(t))) {
                        e && (t = e);
                        var _n5 = 0,
                          i = function i() {};
                        return {
                          s: i,
                          n: function n() {
                            return _n5 >= t.length ? {
                              done: !0
                            } : {
                              done: !1,
                              value: t[_n5++]
                            };
                          },
                          e: function e(t) {
                            throw t;
                          },
                          f: i
                        };
                      }
                      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
                    }
                    var r,
                      a = !0,
                      s = !1;
                    return {
                      s: function s() {
                        e = e.call(t);
                      },
                      n: function n() {
                        var t = e.next();
                        return a = t.done, t;
                      },
                      e: function e(t) {
                        s = !0, r = t;
                      },
                      f: function f() {
                        try {
                          a || null == e.return || e.return();
                        } finally {
                          if (s) throw r;
                        }
                      }
                    };
                  }(e);
                try {
                  for (i.s(); !(n = i.n()).done;) {
                    var r = n.value;
                    if (we(r, t) <= parseInt((.3 * r.length).toString())) {
                      yt.warn("\u901A\u8FC7SDK\u4E0A\u62A5\u7684".concat(t, "\u884C\u4E3A\u540D\u79F0\u53EF\u80FD\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5\u8BE5\u884C\u4E3A\u7C7B\u578B\u662F\u5426\u4E3A\u817E\u8BAF\u5E7F\u544A\u63D0\u4F9B\u7684\u6807\u51C6\u884C\u4E3A\uFF01").concat(be));
                      break;
                    }
                  }
                } catch (t) {
                  i.e(t);
                } finally {
                  i.f();
                }
              }
            } catch (e) {
              yt.error(e);
            }
          }(t.action_type), "minigame" === e ? function (t, e) {
            var n, i, r;
            try {
              ["PURCHASE", "ADD_TO_CART"].includes(t.action_type) && t.action_param && gt(t.action_param, "value") && ("number" != typeof (null == (n = t.action_param) ? void 0 : n.value) ? yt.warn("\u901A\u8FC7SDK\u4E0A\u62A5\u7684".concat(t.action_type, "\u884C\u4E3A\u643A\u5E26\u7684\u91D1\u989D\u53C2\u6570\u9700\u8981\u4E3A\u6570\u5B57\uFF01")) : (null == (i = t.action_param) ? void 0 : i.value) <= 0 ? yt.warn("\u901A\u8FC7SDK\u4E0A\u62A5\u7684".concat(t.action_type, "\u884C\u4E3A\u643A\u5E26\u7684\u91D1\u989D\u53C2\u6570\u9700\u8981\u5927\u4E8E0\uFF01")) : "minigame" === e && (null == (r = t.action_param) ? void 0 : r.value) < 100 && yt.warn("\u901A\u8FC7SDK\u4E0A\u62A5\u7684".concat(t.action_type, "\u884C\u4E3A\u643A\u5E26\u7684\u91D1\u989D\u53C2\u6570\u53EF\u80FD\u6709\u8BEF\uFF0C\u91D1\u989D\u7684\u5355\u4F4D\u4E3A\u2018\u5206\u2019\uFF0C\u8BF7\u68C0\u67E5\u91D1\u989D\u662F\u5426\u6B63\u786E\uFF01").concat(be)));
            } catch (t) {
              yt.error(t);
            }
          }(t, e) : "miniprogram" === e && function (t) {
            try {
              var e = null == t ? void 0 : t.action_type,
                n = (null == t ? void 0 : t.action_param) || {};
              "PURCHASE" === e && gt(n, "value") && ("number" != typeof (null == n ? void 0 : n.value) ? yt.warn("\u901A\u8FC7SDK\u4E0A\u62A5\u7684".concat(e, "\u884C\u4E3A\u643A\u5E26\u7684\u91D1\u989D\u53C2\u6570\u9700\u8981\u4E3A\u6570\u5B57\uFF01")) : (null == n ? void 0 : n.value) <= 0 && yt.warn("\u901A\u8FC7SDK\u4E0A\u62A5\u7684".concat(e, "\u884C\u4E3A\u643A\u5E26\u7684\u91D1\u989D\u53C2\u6570\u9700\u8981\u5927\u4E8E0\uFF01")));
            } catch (e) {
              yt.error(e);
            }
          }(t));
        } catch (t) {
          yt.error(t);
        }
      }
      function we(t, e) {
        try {
          if (0 === t.length) return e.length;
          if (0 === e.length) return t.length;
          for (var n = [], i = 0; i <= e.length; i++) n[i] = [i];
          for (var r = 0; r <= t.length; r++) n[0][r] = r;
          for (var a = 1; a <= e.length; a++) for (var o = 1; o <= t.length; o++) e.charAt(a - 1) === t.charAt(o - 1) ? n[a][o] = n[a - 1][o - 1] : n[a][o] = Math.min(n[a - 1][o - 1] + 1, n[a][o - 1] + 1, n[a - 1][o] + 1);
          return n[e.length][t.length];
        } catch (n) {
          yt.error(n);
        }
      }
      function Ae(t) {
        try {
          t && !/^[a-zA-Z0-9_\-]+$/.test(t) && yt.warn("\u901A\u8FC7SDK\u4E0A\u62A5\u7684openid\uFF1A".concat(t, "\u53EF\u80FD\u6709\u8BEF\uFF0C\u8BF7\u68C0\u67E5openid\u662F\u5426\u6B63\u786E\uFF01").concat(be));
        } catch (t) {
          yt.error(t);
        }
      }
      var Ie = Object.defineProperty,
        Pe = Object.getOwnPropertyDescriptor,
        Ce = function Ce(t, e, n, i) {
          for (var r, a = i > 1 ? void 0 : i ? Pe(e, n) : e, o = t.length - 1; o >= 0; o--) (r = t[o]) && (a = (i ? r(e, n, a) : r(a)) || a);
          return i && a && Ie(e, n, a), a;
        },
        Te = Symbol("initializedInstance"),
        Oe = Symbol("autoTrack"),
        Ee = Symbol("actionTime"),
        Ne = function () {
          c(e, _e);
          var t = l(e);
          function e(n) {
            var i;
            if (g(this, e), (i = t.call(this)).env = "production", i.sdk_version = "1.5.7", i.sdk_name = "@dn-sdk/minigame", i.deviceInfo = {}, i.gameInfo = {}, i.session_id = "", i.log_id = 0, i.inited = !1, i.initErrMsg = "", null == wx || !wx.createCanvas) return i.initErrMsg = "\u4E0D\u652F\u6301\u975E\u5FAE\u4FE1\u5C0F\u6E38\u620F\u4E2D\u4F7F\u7528", yt.error(i.initErrMsg), h(i);
            var r = dt();
            if (e[Te].length >= r.maxSdkInstance) return i.initErrMsg = "\u521D\u59CB\u5316\u8D85\u8FC7\u4E0A\u9650", yt.error(i.initErrMsg), h(i);
            var a = pt(n),
              o = Y();
            if (!0 !== a) return i.initErrMsg = a, yt.error(a), h(i);
            var s = null == o ? void 0 : o.appId;
            if (s && s !== n.appid) return i.initErrMsg = "\u521D\u59CB\u5316\u4F20\u5165\u7684appid\u4E0E\u5F53\u524D\u5C0F\u6E38\u620Fappid\u4E0D\u4E00\u81F4", yt.error(i.initErrMsg), h(i);
            i.config = n, gt(n, "auto_track") || (i.config.auto_track = ft("autoTrack")), i.openid = n.openid, i.unionid = n.unionid, i.user_unique_id = n.user_unique_id, i.onReportComplete = n.on_report_complete, i.onReportFail = n.on_report_fail, i.saveValidOpenidToStorage();
            var c = n.user_action_set_id;
            return e[Te].includes(c) ? (i.initErrMsg = "\u540C\u4E2A\u6570\u636E\u6E90[".concat(c, "]\u53EA\u80FD\u521D\u59CB\u5316\u4E00\u6B21"), yt.error(i.initErrMsg), i.reportLog({
              log_type: E.JS_RUN_ERROR,
              message: i.initErrMsg
            }), h(i)) : (i.reportLog = i.reportLog.bind(p(i)), i.getTrackBaseInfo = i.getTrackBaseInfo.bind(p(i)), vt.activeDuration = Date.now(), i.initDirectGameConfig(), i.deviceInfo = G(), i.gameInfo = _t(), i.session_id = ot(), i.queueManage = new Tt({
              userActionSetId: c,
              maxLength: r.maxQueueLength,
              ogEvents: Nt
            }), i.actionReporter = new me({
              getBaseInfo: i.getTrackBaseInfo,
              reportLog: i.reportLog,
              queueManager: i.queueManage,
              configManager: Dt,
              onReportComplete: i.onReportComplete,
              onReportFail: i.onReportFail
            }), i.inited = !0, e[Te].push(c), i.useAutoTrack(), i.addDirectGameStatusListener(), i.doReportOnEnterBackground(), "release" === (null == o ? void 0 : o.envVersion) ? (yt.info("\u521D\u59CB\u5316\u6210\u529F"), h(i)) : (function (t) {
              var e = t.sdk_version,
                n = t.default_download_url,
                i = t.fail_handler;
              $({
                conf_name: t.conf_name,
                conf_key: t.conf_key
              }).then(function (t) {
                if (nt(t)) {
                  var r = null == t ? void 0 : t.blackVersions,
                    a = null == t ? void 0 : t.minVersion,
                    o = null == t ? void 0 : t.bestVersion,
                    s = null == t ? void 0 : t.downloadUrl,
                    c = n;
                  return s && /^https/.test(s) && (c = s), it(r) && (null == r ? void 0 : r.indexOf(e)) > -1 ? (null == i || i(), void yt.error("\u521D\u59CB\u5316\u5931\u8D25\uFF01\u5F53\u524DSDK\u7248\u672C\u5B58\u5728\u517C\u5BB9\u95EE\u9898\uFF0C\u8BF7\u5C3D\u5FEB\u5347\u7EA7\u81F3\u6700\u65B0\u7248\uFF01\u4E0B\u8F7D\u5730\u5740\uFF1A".concat(c))) : a && ht(e, a) < 0 ? (null == i || i(), void yt.error("\u521D\u59CB\u5316\u5931\u8D25\uFF01\u5F53\u524DSDK\u7248\u672C\u8FC7\u4F4E\uFF0C\u8BF7\u5C3D\u5FEB\u5347\u7EA7\u81F3\u6700\u65B0\u7248\uFF01\u4E0B\u8F7D\u5730\u5740\uFF1A".concat(c))) : (o && ht(e, o) < 0 && yt.warn("\u65B0\u7248\u672CSDK\u5DF2\u4E0A\u7EBF\uFF0C\u5F3A\u70C8\u5EFA\u8BAE\u60A8\u5347\u7EA7\u81F3\u6700\u65B0\u7248\uFF0C\u5C3D\u65E9\u4EAB\u53D7\u65B0\u7279\u6027\uFF01\u4E0B\u8F7D\u5730\u5740\uFF1A".concat(c)), void yt.info("\u521D\u59CB\u5316\u6210\u529F"));
                }
                yt.info("\u521D\u59CB\u5316\u6210\u529F");
              }).catch(function () {
                yt.info("\u521D\u59CB\u5316\u6210\u529F");
              });
            }({
              conf_name: "mini_game_sdk_common",
              conf_key: "version",
              sdk_version: i.sdk_version,
              default_download_url: "https://sr-home-1257214331.cos.ap-guangzhou.myqcloud.com/sdk/dn-sdk-minigame/dn-sdk-minigame.zip",
              fail_handler: function fail_handler() {
                i.inited = !1;
              }
            }), ke.requestActionList(), Ae(n.openid), h(i)));
          }
          return y(e, [{
            key: "getInitResult",
            value: function value() {
              return {
                inited: this.inited,
                initErrMsg: this.initErrMsg
              };
            }
          }, {
            key: "track",
            value: function value(t, e) {
              var n, i;
              if (!this.inited || !this.queueManage) return yt.error("\u4E0A\u62A5\u5931\u8D25\uFF0C\u8BF7\u5148\u5B8C\u6210\u521D\u59CB\u5316"), {
                code: 100,
                message: "\u672A\u5B8C\u6210\u521D\u59CB\u5316\u6216\u91CD\u590D\u521D\u59CB\u5316\u5BFC\u81F4\u521D\u59CB\u5316\u5931\u8D25\uFF0C\u8BF7\u5148\u5B8C\u6210\u521D\u59CB\u5316"
              };
              var r = Zt.validateActionType(t),
                a = Zt.validateActionParam(e);
              if (r && a) {
                !this.openid && !this.unionid && yt.warn("\u7F3A\u5C11 openid \u6216 unionid");
                var o = ft("actionParamMaxLength");
                if (JSON.stringify(e || {}).length > o) return yt.error("\u76D1\u6D4B\u5230\u8D85\u8FC7".concat(o, "\u7684\u4E0A\u62A5\u65E5\u5FD7\uFF1A").concat(t, " ").concat(e)), {
                  code: 102,
                  message: "action_param \u53C2\u6570\u8FC7\u5927\uFF0C\u4E0D\u80FD\u8D85\u8FC7 ".concat(o, " \u5B57\u7B26")
                };
                var s = !(null == e || !e[Oe]),
                  c = this.createAction(t, e || {}, s);
                "release" !== (null == (n = Y()) ? void 0 : n.envVersion) && Se(c, "minigame");
                var u = this.queueManage.addAction(c);
                return null == (i = this.actionReporter) || i.batchSend(), u;
              }
              return {
                code: 101,
                message: "action_type \u6216 action_param \u53C2\u6570\u9519\u8BEF"
              };
            }
          }, {
            key: "flush",
            value: function value() {
              var t;
              null == (t = this.actionReporter) || t.flushSend();
            }
          }, {
            key: "setOpenId",
            value: function value(t) {
              var e;
              if (t && "string" == typeof t) return this.openid = t, this.gameInfo.ad_trace_id && !q.getSync(C) && Et.publish("START_APP"), this.flush(), this.saveValidOpenidToStorage(), "release" !== (null == (e = Y()) ? void 0 : e.envVersion) && Ae(t), {
                code: 0,
                message: "\u6210\u529F"
              };
              var n = "openid \u683C\u5F0F\u9519\u8BEF";
              return yt.error(n), {
                code: 101,
                message: n
              };
            }
          }, {
            key: "setUnionId",
            value: function value(t) {
              if (t && "string" == typeof t) return this.unionid = t, this.flush(), {
                code: 0,
                message: "\u6210\u529F"
              };
              var e = "unionid \u683C\u5F0F\u9519\u8BEF";
              return yt.error(e), {
                code: 101,
                message: e
              };
            }
          }, {
            key: "setUserUniqueId",
            value: function value(t) {
              if (t && "string" == typeof t) return this.user_unique_id = t, {
                code: 0,
                message: "\u6210\u529F"
              };
              var e = "user_unique_id \u683C\u5F0F\u9519\u8BEF";
              return yt.error(e), {
                code: 101,
                message: e
              };
            }
          }, {
            key: "doReportOnEnterBackground",
            value: function value() {
              var t = this;
              wx.onHide(function () {
                var e, n;
                null == (e = t.actionReporter) || e.flushSend(), null == (n = t.queueManage) || n.reportLostNum();
              });
            }
          }, {
            key: "getTrackBaseInfo",
            value: function value() {
              var t = Y();
              return Object.assign({}, this.deviceInfo, function (t) {
                var e = {};
                return ["user_action_set_id", "appid", "openid", "secret_key", "user_unique_id", "unionid"].forEach(function (n) {
                  gt(t, n) && (e[n] = t[n]);
                }), e;
              }(this.config), {
                local_id: V(),
                sdk_name: this.sdk_name,
                sdk_version: this.sdk_version,
                openid: this.openid || W(),
                unionid: this.unionid,
                user_unique_id: this.user_unique_id,
                inner_param: {
                  app_env_version: t.envVersion,
                  app_version: t.version
                }
              });
            }
          }, {
            key: "createAction",
            value: function value(t, e) {
              var n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
              null != e && e[Oe] && delete e[Oe];
              var i = Date.now();
              null != e && e[Ee] && (i = null == e ? void 0 : e[Ee], delete e[Ee]);
              var r = {
                action_id: ot(),
                action_param: e,
                action_time: i,
                action_type: t,
                is_retry: !1,
                is_sdk_auto_track: n,
                retry_count: 0,
                revised_action_time: Q.getRevisedcurrentTimeMillis(),
                log_id: ++this.log_id,
                session_id: this.session_id,
                pkg_channel_id: this.gameInfo.pkg_channel_id,
                source_scene: this.gameInfo.source_scene,
                network_type: J(),
                ad_trace_id: this.gameInfo.ad_trace_id,
                channel: this.getChannelByActionType(t)
              };
              return null != e && e[this.special_method_symbol] && (this.addActionInnerParam(r, "is_special_method", !0), delete e[this.special_method_symbol]), Dt.getChannelClaimActionList().indexOf(t) > -1 && this.gameInfo.launch_options && this.addActionInnerParam(r, "launch_options", this.gameInfo.launch_options), r;
            }
          }, {
            key: "addActionInnerParam",
            value: function value(t, e, n) {
              t.inner_param && nt(t.inner_param) ? t.inner_param[e] = n : t.inner_param = r({}, e, n);
            }
          }, {
            key: "getChannelByActionType",
            value: function value(t) {
              var e = "";
              return Dt.getChannelClaimActionList().indexOf(t) > -1 ? e = this.gameInfo.channel || "" : Dt.getNoClaimActionList().indexOf(t) > -1 && (e = "UNKNOWN"), e;
            }
          }, {
            key: "reportLog",
            value: function value(t) {
              var e,
                n,
                i = {
                  user_action_set_id: null == (e = this.config) ? void 0 : e.user_action_set_id,
                  appid: null == (n = this.config) ? void 0 : n.appid,
                  session_id: this.session_id
                };
              z(Object.assign(i, t));
            }
          }, {
            key: "useAutoTrack",
            value: function value() {
              var t;
              if (null != (t = this.config) && t.auto_track) {
                var e = !0,
                  n = q.getSync(I);
                (null == n ? void 0 : n.ap) === x ? e = !0 : (null == n ? void 0 : n.ap) === R && (e = !1), "devtools" === G().wx_platform && (e = !0), new ye().install(this, e ? "all" : "lifecycle"), Mt(), e && zt(), this.getAutoProxyRemoteConfig();
              }
            }
          }, {
            key: "getAutoProxyRemoteConfig",
            value: function value() {
              var t,
                e,
                n = G();
              n.os && n.os_version && null != (t = this.config) && t.user_action_set_id && function (t) {
                return new Promise(function (e) {
                  wx.request({
                    method: "POST",
                    url: "https://api.datanexus.qq.com/data-nexus-config/v1/sdk/minigame/get",
                    data: t,
                    timeout: O.requestTimeout,
                    success: function success(t) {
                      X(t, e, "minigame/get"), tt(t);
                    },
                    fail: function fail(t) {
                      Z(t, "minigame/get");
                    }
                  });
                });
              }({
                conf_name: "MG",
                conf_param: {
                  user_action_set_id: null == (e = this.config) ? void 0 : e.user_action_set_id,
                  sdk_version: this.sdk_version,
                  os_type: (null == n ? void 0 : n.os) || "",
                  os_version: mt(n.os_version),
                  device_brand: (null == n ? void 0 : n.device_brand) || "",
                  weixin_lib_version: (null == n ? void 0 : n.wx_lib_version) || "",
                  weixin_version: (null == n ? void 0 : n.wx_version) || ""
                }
              }).then(function (t) {
                nt(t) && q.setSync(I, t);
              });
            }
          }, {
            key: "saveValidOpenidToStorage",
            value: function value() {
              this.openid && function (t) {
                return /^[a-zA-Z0-9_-]{28,30}$/.test(t);
              }(this.openid) && q.setSync(C, this.openid);
            }
          }, {
            key: "initDirectGameConfig",
            value: function value() {
              try {
                if (yt.log("wx.getDirectAdStatusSync\u65B9\u6CD5\u662F\u5426\u5B58\u5728\uFF1A", wx.getDirectAdStatusSync), wx.getDirectAdStatusSync) {
                  var t = wx.getDirectAdStatusSync();
                  yt.log("wx.getDirectAdStatusSync\u65B9\u6CD5\u8FD4\u56DE\u7684\u503Cinfo\uFF1A", t), t.isInMask && t.isInDirectGameAd && (vt.hasDirectGameMask = !0, yt.log("SDK\u521D\u59CB\u83B7\u53D6\u7684\u76F4\u73A9\u8499\u5C42\u72B6\u6001\u503C\uFF1A", vt.hasDirectGameMask));
                }
              } catch (t) {
                yt.log("\u83B7\u53D6\u76F4\u73A9\u72B6\u6001\u5F02\u5E38\uFF1A", t);
              }
            }
          }, {
            key: "addDirectGameStatusListener",
            value: function value() {
              var t = this;
              try {
                yt.log("wx.onDirectAdStatusChange\u65B9\u6CD5\u662F\u5426\u5B58\u5728\uFF1A", wx.onDirectAdStatusChange), wx.onDirectAdStatusChange && wx.onDirectAdStatusChange(function (e) {
                  var n = e.isInMask,
                    i = e.isEndByAbnormal;
                  yt.log("wx.onDirectAdStatusChange\u65B9\u6CD5\u8FD4\u56DE\u7684\u503Cres\uFF1A", e), yt.log("\u72B6\u6001\u5207\u6362\u524D\uFF0CSDK\u7684\u76F4\u73A9\u8499\u5C42\u72B6\u6001\u503C\uFF1A", vt.hasDirectGameMask), vt.hasDirectGameMask && !n && (vt.hasDirectGameMask = !1, yt.log("\u72B6\u6001\u5207\u6362\u540E\uFF0CSDK\u7684\u76F4\u73A9\u8499\u5C42\u72B6\u6001\u503C\uFF1A", vt.hasDirectGameMask), t.gameInfo.ad_trace_id && q.setSync(w, t.gameInfo.ad_trace_id), Et.publish("START_APP", {
                    isEndByAbnormal: !!i
                  }), Et.publish("ENTER_FOREGROUND"));
                });
              } catch (t) {
                yt.log("\u76D1\u542C\u76F4\u73A9\u72B6\u6001\u5F02\u5E38\uFF1A", t);
              }
            }
          }], [{
            key: "setRequestConcurrency",
            value: function value(t) {
              me.setRequestConcurrency(t);
            }
          }, {
            key: "setDebug",
            value: function value(t) {
              yt.debug = t;
            }
          }]), e;
        }();
      n.SDK = Ne, Ne[Te] = [], Ce([bt], Ne.prototype, "track", 1), Ce([bt, function (t, e, n) {
        var i = n.value;
        return n.value = function () {
          if (this.inited) {
            for (var t = arguments.length, e = new Array(t), n = 0; n < t; n++) e[n] = arguments[n];
            return i.apply(this, e);
          }
          yt.error("\u4E0A\u62A5\u5931\u8D25\uFF0C\u8BF7\u5148\u5B8C\u6210\u521D\u59CB\u5316");
        }, n;
      }], Ne.prototype, "flush", 1), Ce([bt], Ne.prototype, "setOpenId", 1), Ce([bt], Ne.prototype, "setUnionId", 1), Ce([bt], Ne.prototype, "setUserUniqueId", 1), Ce([bt], Ne.prototype, "doReportOnEnterBackground", 1), Ce([bt], Ne.prototype, "getTrackBaseInfo", 1), Ce([bt], Ne.prototype, "useAutoTrack", 1), Ce([bt], Ne.prototype, "initDirectGameConfig", 1), Ce([bt], Ne.prototype, "addDirectGameStatusListener", 1), cc._RF.pop();
    }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {}, t("buffer").Buffer);
  }, {
    buffer: 2
  }],
  "main-start": [function (t, e, n) {
    "use strict";

    cc._RF.push(e, "d2102QPKMNPRJKA+uAaghgL", "main-start");
    var i = this && this.__decorate || function (t, e, n, i) {
        var r,
          a = arguments.length,
          o = a < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, n) : i;
        if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, n, i);else for (var s = t.length - 1; s >= 0; s--) (r = t[s]) && (o = (a < 3 ? r(o) : a > 3 ? r(e, n, o) : r(e, n)) || o);
        return a > 3 && o && Object.defineProperty(e, n, o), o;
      },
      r = this && this.__awaiter || function (t, e, n, i) {
        return new (n || (n = Promise))(function (r, a) {
          function o(t) {
            try {
              c(i.next(t));
            } catch (e) {
              a(e);
            }
          }
          function s(t) {
            try {
              c(i.throw(t));
            } catch (e) {
              a(e);
            }
          }
          function c(t) {
            var e;
            t.done ? r(t.value) : (e = t.value, e instanceof n ? e : new n(function (t) {
              t(e);
            })).then(o, s);
          }
          c((i = i.apply(t, e || [])).next());
        });
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var a = t("./sdk/platform-utils"),
      o = t("crc-32"),
      s = t("query-string");
    e.exports = {
      MyCRC32: o,
      QS: s
    }, function () {
      if (!a.default.isPlatform(a.Platform.vivo) && !a.default.isPlatform(a.Platform.oppo)) return;
      var t = "undefined" == typeof window ? void 0 : window,
        e = null == t ? void 0 : t.DOMParser;
      if ("function" != typeof e) return;
      var n = cc;
      [n.saxParser, n.plistParser].forEach(function (t) {
        t && (t._isSupportDOMParser = !0, t._parser = new e());
      });
    }(), cc.macro.CLEANUP_IMAGE_CACHE = !1, cc.dynamicAtlasManager.enabled = !0;
    var _cc$_decorator4 = cc._decorator,
      c = _cc$_decorator4.ccclass,
      u = _cc$_decorator4.property;
    var l = /*#__PURE__*/function (_cc$Component4) {
      function l() {
        var _this3;
        _classCallCheck2(this, l);
        _this3 = _callSuper(this, l, arguments), _this3.container = null, _this3.loadProgressBar = null, _this3.descLabel = null, _this3.grass = null, _this3.loadErrorIndex = 0;
        return _this3;
      }
      _inherits2(l, _cc$Component4);
      return _createClass2(l, [{
        key: "start",
        value: function start() {
          this.startLoading(), cc.sys.localStorage.setItem("__start_time__", Date.now());
        }
      }, {
        key: "startLoading",
        value: function startLoading() {
          return r(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee() {
            return _regeneratorRuntime2().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  this.loadProgressBar.progress = 0;
                  this.descLabel.string = "load Bundle start";
                  _context.t0 = a.default.supportSubPackage();
                  if (!_context.t0) {
                    _context.next = 6;
                    break;
                  }
                  _context.next = 6;
                  return this.loadBundle("script-bundle");
                case 6:
                  this.loadProgressBar.progress = .5;
                  this.descLabel.string = "load loadPre start";
                  console.log(" --> loadBundle end  \u5F00\u59CB\u52A0\u8F7D\u767B\u9646\u8282\u70B9");
                  _context.next = 11;
                  return this.loadLoadPre();
                case 11:
                  this.loadProgressBar.progress = 1;
                  this.descLabel.string = "load loadPre end";
                  this.loadProgressBar.node.active = !1;
                  this.descLabel.node.active = !1;
                case 15:
                case "end":
                  return _context.stop();
              }
            }, _callee, this);
          }));
        }
      }, {
        key: "loadLoadPre",
        value: function loadLoadPre() {
          return r(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee2() {
            var t, _e5;
            return _regeneratorRuntime2().wrap(function _callee2$(_context2) {
              while (1) switch (_context2.prev = _context2.next) {
                case 0:
                  _context2.next = 2;
                  return this.loadResourcesAsset("load-prefab/loadLayer", cc.Prefab);
                case 2:
                  t = _context2.sent;
                  if (t) {
                    _e5 = cc.instantiate(t);
                    this.container.addChild(_e5), this.grass.active = !1, console.log(" --\x3e loadLoadPre end ");
                  } else console.log(" --\x3e loadLoadPre err ");
                case 4:
                case "end":
                  return _context2.stop();
              }
            }, _callee2, this);
          }));
        }
      }, {
        key: "loadBundle",
        value: function loadBundle(t) {
          return r(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee3() {
            var e;
            return _regeneratorRuntime2().wrap(function _callee3$(_context3) {
              while (1) switch (_context3.prev = _context3.next) {
                case 0:
                  this.loadErrorIndex = 0, console.log(" --\x3e loadBundle start bundleName=", t);
                  e = function e() {
                    return new Promise(function (e) {
                      cc.assetManager.loadBundle(t, function (n) {
                        n ? e(!1) : (console.log(" --\x3e loadBundle success bundleName=", t), e(!0));
                      });
                    });
                  };
                case 2:
                  _context3.next = 4;
                  return e();
                case 4:
                  if (!_context3.sent) {
                    _context3.next = 6;
                    break;
                  }
                  return _context3.abrupt("return", !0);
                case 6:
                  this.loadErrorIndex += 1;
                  this.descLabel.string = "LoadBundle error ".concat(this.loadErrorIndex);
                  console.log(" --\x3e LoadBundle fail while preloadLoad bundleName=", t);
                  _context3.next = 11;
                  return this.sleep(500);
                case 11:
                  _context3.next = 2;
                  break;
                case 13:
                case "end":
                  return _context3.stop();
              }
            }, _callee3, this);
          }));
        }
      }, {
        key: "sleep",
        value: function sleep(t) {
          return new Promise(function (e) {
            return setTimeout(e, t);
          });
        }
      }, {
        key: "loadResourcesAsset",
        value: function loadResourcesAsset(t, e) {
          return r(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee4() {
            var n, _e6;
            return _regeneratorRuntime2().wrap(function _callee4$(_context4) {
              while (1) switch (_context4.prev = _context4.next) {
                case 0:
                  this.loadErrorIndex = 0, console.log(" --\x3e loadResourcesAsset start path=", t);
                  n = function n() {
                    return new Promise(function (n) {
                      cc.resources.load(t, e, function (e, i) {
                        if (e) return console.error(" --\x3e loadResourcesAsset error:", e), void n(!1);
                        console.log(" --\x3e loadResourcesAsset success path=", t), n(i);
                      });
                    });
                  };
                case 2:
                  _context4.next = 4;
                  return n();
                case 4:
                  _e6 = _context4.sent;
                  if (!_e6) {
                    _context4.next = 7;
                    break;
                  }
                  return _context4.abrupt("return", _e6);
                case 7:
                  this.loadErrorIndex += 1;
                  this.descLabel.string = "loadResourcesAsset error ".concat(this.loadErrorIndex);
                  console.log(" --\x3e loadResourcesAsset fail while preload path=", t);
                  _context4.next = 12;
                  return this.sleep(500);
                case 12:
                  _context4.next = 2;
                  break;
                case 14:
                case "end":
                  return _context4.stop();
              }
            }, _callee4, this);
          }));
        }
      }]);
    }(cc.Component);
    i([u({
      type: cc.Node,
      tooltip: "\u5BB9\u5668"
    })], l.prototype, "container", void 0), i([u({
      type: cc.ProgressBar,
      tooltip: "\u8FDB\u5EA6\u6761"
    })], l.prototype, "loadProgressBar", void 0), i([u({
      type: cc.Label,
      tooltip: "\u63CF\u8FF0 label"
    })], l.prototype, "descLabel", void 0), i([u({
      type: cc.Node,
      tooltip: " load \u8349"
    })], l.prototype, "grass", void 0), l = i([c], l), n.default = l, cc._RF.pop();
  }, {
    "./sdk/platform-utils": "platform-utils",
    "crc-32": 5,
    "query-string": 8
  }],
  "mini-game-viewport": [function (t, e, n) {
    "use strict";

    cc._RF.push(e, "95467rM3WFNpJpNoe3GsEjI", "mini-game-viewport"), Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.attachMiniGameViewport = n.isMiniGameViewportChanging = n.getMiniGameWindowSize = n.MINI_GAME_VIEWPORT_CHANGED = void 0;
    var i = t("./sdk/platform-utils");
    function r(t) {
      if (i.default.isAlipayGame()) return "undefined" != typeof my ? my : void 0;
      switch (t) {
        case i.Platform.wx:
        case i.Platform.jd:
          return "undefined" != typeof wx ? wx : void 0;
        case i.Platform.tt:
          return "undefined" != typeof tt ? tt : void 0;
        case i.Platform.qq:
          return "undefined" != typeof qq ? qq : void 0;
        case i.Platform.ks:
          return "undefined" != typeof ks ? ks : void 0;
        case i.Platform.xhs:
          return "undefined" != typeof xhs ? xhs : void 0;
        case i.Platform.hw:
          return "undefined" != typeof hbs ? hbs : "undefined" != typeof qg ? qg : void 0;
        case i.Platform.oppo:
        case i.Platform.vivo:
          return "undefined" != typeof qg ? qg : void 0;
      }
    }
    function a(t) {
      return "number" == typeof t && Number.isFinite(t) && t > 0;
    }
    function o(t) {
      var e, n;
      if (!t || !a(t.windowWidth) || !a(t.windowHeight)) return;
      var i = null !== (n = null !== (e = t.pixelRatio) && void 0 !== e ? e : t.devicePixelRatio) && void 0 !== n ? n : window.devicePixelRatio,
        r = t.safeArea;
      return {
        width: t.windowWidth,
        height: t.windowHeight,
        pixelRatio: a(i) ? i : 1,
        safeArea: r && r.left >= 0 && r.right > r.left && r.right <= t.windowWidth && r.top >= 0 && r.bottom > r.top && r.bottom <= t.windowHeight ? r : void 0
      };
    }
    var s;
    function c(t, e) {
      var r, s, c, u, l, h, p;
      var f = cc.view,
        d = null === (r = cc.internal) || void 0 === r ? void 0 : r.inputManager;
      if (!(null == f ? void 0 : f._initFrameSize) || !(null == d ? void 0 : d.getTouchesByEvent) || !d.getGlobalTouches) return;
      var g = f._initFrameSize,
        m = d.getTouchesByEvent,
        y = e === i.Platform.oppo || e === i.Platform.vivo || e === i.Platform.hw;
      var v,
        _,
        b,
        k,
        S = !1,
        w = !0,
        A = !1,
        I = !1,
        P = 0,
        C = !1;
      if (e === i.Platform.wx) try {
        var _e7 = null === (u = null === (c = null === (s = t.getAccountInfoSync) || void 0 === s ? void 0 : s.call(t)) || void 0 === c ? void 0 : c.miniProgram) || void 0 === u ? void 0 : u.envVersion;
        C || (C = "develop" === _e7 || "trial" === _e7);
      } catch (L) {}
      f._initFrameSize = function () {
        if (!v) return g.call(this);
        this._frameSize.width = v.width, this._frameSize.height = v.height;
      };
      var T = window.__globalAdapter,
        O = null == T ? void 0 : T.getSafeArea;
      function E() {
        var t = d.getGlobalTouches(),
          e = f.getViewportRect(),
          n = f.getScaleX(),
          i = f.getScaleY(),
          r = cc.Touch,
          a = Object.values(t).map(function (t) {
            var a = t.getLocation(),
              o = a.x * n + e.x,
              s = a.y * i + e.y,
              c = new r(o, s, t.getID());
            return c._setPrevPoint(o, s), c;
          });
        a.length && d.handleTouchesCancel(a);
      }
      function N(t, e) {
        var i = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !1;
        var r = cc.Canvas.instance;
        if (!r || !w) return;
        var a = null == v ? void 0 : v.safeArea,
          o = t.safeArea,
          s = (null == a ? void 0 : a.left) === (null == o ? void 0 : o.left) && (null == a ? void 0 : a.top) === (null == o ? void 0 : o.top) && (null == a ? void 0 : a.right) === (null == o ? void 0 : o.right) && (null == a ? void 0 : a.bottom) === (null == o ? void 0 : o.bottom);
        if (!i && s && (null == v ? void 0 : v.width) === t.width && v.height === t.height && v.pixelRatio === t.pixelRatio) return;
        E(), v = t, S = !0, y || window.devicePixelRatio === t.pixelRatio || Reflect.set(window, "devicePixelRatio", t.pixelRatio);
        var c = r.designResolution,
          u = _ && _.canvas === r ? _.policy(t) : f.getResolutionPolicy();
        f.setDesignResolutionSize(c.width, c.height, u), f.emit("canvas-resize"), cc.director.once(cc.Director.EVENT_AFTER_DRAW, function () {
          v === t && (S = !1, cc.game.emit(n.MINI_GAME_VIEWPORT_CHANGED));
        }), C && console.log("[mini-game-viewport]", e, t, f.getViewportRect(), f.getDevicePixelRatio());
      }
      function x(n) {
        var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
        var a, s, c, u;
        if (!w) return;
        if (y) {
          var _t7 = o({
            windowWidth: window.innerWidth,
            windowHeight: window.innerHeight,
            pixelRatio: null !== (a = window.devicePixelRatio) && void 0 !== a ? a : 1
          });
          return void (_t7 && N(_t7, n, r));
        }
        var l;
        try {
          l = (e !== i.Platform.tt ? o(null === (s = t.getWindowInfo) || void 0 === s ? void 0 : s.call(t)) : void 0) || R(null === (c = t.getSystemInfoSync) || void 0 === c ? void 0 : c.call(t));
        } catch (L) {
          try {
            l = R(null === (u = t.getSystemInfoSync) || void 0 === u ? void 0 : u.call(t));
          } catch (L) {}
        }
        if (l) N(l, n, r);else if (t.getSystemInfo && !I) {
          var _e8 = P;
          I = !0;
          try {
            t.getSystemInfo({
              success: function success(t) {
                if (_e8 !== P) return;
                var i = R(t);
                i && N(i, n, r);
              },
              complete: function complete() {
                _e8 === P && (I = !1);
              }
            });
          } catch (L) {
            I = !1;
          }
        }
      }
      function R(t) {
        return e === i.Platform.tt && t && a(t.screenWidth) && a(t.screenHeight) ? o(Object.assign(Object.assign({}, t), {
          windowWidth: t.screenWidth,
          windowHeight: t.screenHeight
        })) : o(t);
      }
      function D(t) {
        w && (A || (C && console.log("[mini-game-viewport] signal", t), A = !0, setTimeout(function () {
          A = !1, x(t);
        }, 0)), void 0 !== b && clearTimeout(b), b = setTimeout(function () {
          b = void 0, x(t);
        }, 80));
      }
      function M() {
        void 0 === k && (k = setInterval(function () {
          return x("foreground");
        }, 750));
      }
      O && (T.getSafeArea = function () {
        return (null == v ? void 0 : v.safeArea) || O.call(this);
      }), d.getTouchesByEvent = function (t, n) {
        var r;
        if (S) return [];
        if (!v) return m.call(this, t, n);
        var a = null === (r = t) || void 0 === r ? void 0 : r.changedTouches;
        return e === i.Platform.tt && Array.isArray(a) && (t = Object.assign(Object.assign({}, t), {
          changedTouches: a.map(function (t) {
            return t && Number.isFinite(t.screenX) && Number.isFinite(t.screenY) ? Object.assign(Object.assign({}, t), {
              identifier: t.identifier,
              clientX: t.screenX,
              clientY: t.screenY,
              pageX: t.screenX,
              pageY: t.screenY
            }) : t;
          })
        })), m.call(this, t, {
          left: y ? n.left : 0,
          top: y ? n.top : 0,
          width: v.width,
          height: v.height
        });
      }, y && (f.setCanvasSize = function () {
        return D("runtime-resize");
      }), null === (l = f.resizeWithBrowserSize) || void 0 === l || l.call(f, !1), null === (h = window.addEventListener) || void 0 === h || h.call(window, "resize", function () {
        return D("window-resize");
      });
      try {
        null === (p = t.onWindowResize) || void 0 === p || p.call(t, function () {
          return D("window-resize");
        });
      } catch (L) {}
      return cc.game.on(cc.game.EVENT_SHOW, function () {
        w = !0, D("show"), M();
      }), cc.game.on(cc.game.EVENT_HIDE, function () {
        w = !1, P++, I = !1, void 0 !== k && clearInterval(k), k = void 0;
      }), M(), {
        getSize: function getSize() {
          return v && {
            width: v.width,
            height: v.height
          };
        },
        isChanging: function isChanging() {
          return S;
        },
        attach: function attach(t, e) {
          var n = _ = {
            canvas: t,
            policy: e
          };
          return x("scene", !0), function () {
            _ === n && (_ = void 0);
          };
        }
      };
    }
    n.MINI_GAME_VIEWPORT_CHANGED = "mini-game-viewport-changed", n.getMiniGameWindowSize = function () {
      return null == s ? void 0 : s.getSize();
    }, n.isMiniGameViewportChanging = function () {
      var t;
      return null !== (t = null == s ? void 0 : s.isChanging()) && void 0 !== t && t;
    }, n.attachMiniGameViewport = function (t, e) {
      if (!s) {
        var _t8 = [i.Platform.hw, i.Platform.oppo, i.Platform.vivo].find(function (t) {
            return i.default.isPlatform(t);
          }),
          _e9 = null != _t8 ? _t8 : i.default.getPlatform(),
          _n6 = r(_e9);
        if (!_n6 || !cc.game.canvas) return;
        if (!(s = c(_n6, _e9))) return;
      }
      return s.attach(t, e);
    }, cc._RF.pop();
  }, {
    "./sdk/platform-utils": "platform-utils"
  }],
  "platform-utils": [function (t, e, n) {
    "use strict";

    var _c$platformDetectors, _c$osDetectors;
    cc._RF.push(e, "e4d932XJzREM5AiK3jBlVry", "platform-utils"), Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.ALIPAY_APP_IDS = n.OperatingSystem = n.Platform = void 0;
    var i = t("../public/build-only");
    var r, a;
    (function (t) {
      t[t.invalid = -1] = "invalid", t[t.web = 0] = "web", t[t.android = 1] = "android", t[t.ios = 2] = "ios", t[t.wx = 3] = "wx", t[t.tt = 4] = "tt", t[t.oppo = 5] = "oppo", t[t.vivo = 6] = "vivo", t[t.qq = 7] = "qq", t[t.ks = 8] = "ks", t[t.hw = 9] = "hw", t[t.alipay = 10] = "alipay", t[t.xhs = 11] = "xhs", t[t.alipay_farm = 12] = "alipay_farm", t[t.jd = 14] = "jd", t[t.alipay_planet = 15] = "alipay_planet";
    })(r = n.Platform || (n.Platform = {})), function (t) {
      t[t.None = 0] = "None", t[t.Android = 1] = "Android", t[t.IOS = 2] = "IOS", t[t.Windows = 3] = "Windows", t[t.Mac = 4] = "Mac", t[t.Ohos = 5] = "Ohos";
    }(a = n.OperatingSystem || (n.OperatingSystem = {})), n.ALIPAY_APP_IDS = {
      alipay: "2021003177626128",
      alipay_farm: "2021004138691383",
      alipay_planet: "2021006179678136"
    };
    var o = _defineProperty2(_defineProperty2(_defineProperty2({}, n.ALIPAY_APP_IDS.alipay, r.alipay), n.ALIPAY_APP_IDS.alipay_farm, r.alipay_farm), n.ALIPAY_APP_IDS.alipay_planet, r.alipay_planet),
      s = {
        alipay: r.alipay,
        alipay_farm: r.alipay_farm,
        alipay_planet: r.alipay_planet
      };
    var c = /*#__PURE__*/function () {
      function c() {
        _classCallCheck2(this, c);
      }
      return _createClass2(c, null, [{
        key: "isKsEnv",
        get: function get() {
          return "undefined" != typeof KSGameGlobal;
        }
      }, {
        key: "isQQEnv",
        get: function get() {
          return "undefined" != typeof qq;
        }
      }, {
        key: "isXhsEnv",
        get: function get() {
          return "undefined" != typeof wx && "undefined" != typeof xhs;
        }
      }, {
        key: "isJdEnv",
        get: function get() {
          return "undefined" != typeof wx && "undefined" != typeof jd;
        }
      }, {
        key: "isPlatform",
        value: function isPlatform(t) {
          var e = this.platformDetectors[t];
          return !!e && e();
        }
      }, {
        key: "isAlipayGame",
        value: function isAlipayGame() {
          return cc.sys.platform === cc.sys.ALIPAY_GAME;
        }
      }, {
        key: "getAlipayAppId",
        value: function getAlipayAppId() {
          var t, e, n, i, r;
          if (this.isAlipayGame()) {
            try {
              var _i4 = "undefined" == typeof my ? void 0 : my,
                _r3 = null === (n = null === (e = null === (t = null == _i4 ? void 0 : _i4.getAccountInfoSync) || void 0 === t ? void 0 : t.call(_i4)) || void 0 === e ? void 0 : e.miniProgram) || void 0 === n ? void 0 : n.appId;
              if (_r3) return String(_r3);
            } catch (a) {
              console.warn("[PlatformUtils] getAccountInfoSync failed:", a);
            }
            try {
              var _t9 = "undefined" == typeof my ? void 0 : my,
                _e10 = null === (r = null === (i = null == _t9 ? void 0 : _t9.getAppIdSync) || void 0 === i ? void 0 : i.call(_t9)) || void 0 === r ? void 0 : r.appId;
              if (_e10) return String(_e10);
            } catch (a) {
              console.warn("[PlatformUtils] getAppIdSync failed:", a);
            }
          }
        }
      }, {
        key: "resolveAlipayPlatform",
        value: function resolveAlipayPlatform() {
          var t;
          if (!this.isAlipayGame()) return r.invalid;
          var e = this.getAlipayAppId(),
            n = i.getAlipayBuildChannel(),
            a = n ? s[n] : r.invalid;
          if (e) {
            var _n7 = null !== (t = o[e]) && void 0 !== t ? t : r.invalid;
            return _n7 === r.invalid ? (cc.error("[PlatformUtils] \u672A\u77E5\u652F\u4ED8\u5B9D AppID: ".concat(e)), r.invalid) : (a !== r.invalid && a !== _n7 && cc.warn("[PlatformUtils] \u652F\u4ED8\u5B9D\u8FD0\u884C\u65F6 AppID \u4E0E\u6784\u5EFA\u6E20\u9053\u4E0D\u4E00\u81F4\uFF0C\u4F7F\u7528\u8FD0\u884C\u65F6\u6E20\u9053: ".concat(e)), _n7);
          }
          return a !== r.invalid ? (cc.warn("[PlatformUtils] \u65E0\u6CD5\u8BFB\u53D6\u652F\u4ED8\u5B9D\u8FD0\u884C\u65F6 AppID\uFF0C\u4F7F\u7528\u6784\u5EFA\u6E20\u9053\u515C\u5E95: ".concat(n)), a) : (cc.error("[PlatformUtils] \u65E0\u6CD5\u8BC6\u522B\u652F\u4ED8\u5B9D\u6E20\u9053\uFF1A\u8FD0\u884C\u65F6 AppID \u548C\u6784\u5EFA\u6E20\u9053\u5747\u4E0D\u53EF\u7528"), r.invalid);
        }
      }, {
        key: "getPlatform",
        value: function getPlatform() {
          if (this.mPlatformResolved) return this.mCurrentPlatform;
          if (this.isAlipayGame()) return this.mCurrentPlatform = this.resolveAlipayPlatform(), this.mPlatformResolved = !0, this.mCurrentPlatform;
          var _iterator2 = _createForOfIteratorHelper2(this.platformPriority),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var _t10 = _step2.value;
              if (this.isPlatform(_t10)) return this.mCurrentPlatform = _t10, this.mPlatformResolved = !0, _t10;
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          return cc.error("\u83B7\u53D6\u4E0D\u5230\u6B63\u786E\u7684\u5E73\u53F0\u7C7B\u578B, \u5C06\u4F7F\u7528\u9ED8\u8BA4\u7684\u503C Platform.web !!!"), this.mCurrentPlatform = r.web, this.mPlatformResolved = !0, r.web;
        }
      }, {
        key: "resetPlatformCache",
        value: function resetPlatformCache() {
          this.mCurrentPlatform = r.invalid, this.mPlatformResolved = !1;
        }
      }, {
        key: "parseOS",
        value: function parseOS(t) {
          if (!t) return a.None;
          var e = t.toLowerCase();
          return "ios" === e || "iphone os" === e ? a.IOS : "android" === e ? a.Android : "windows" === e ? a.Windows : "mac" === e ? a.Mac : "ohos" === e || "harmony" === e || "harmonyos" === e || "openharmony" === e ? a.Ohos : a.None;
        }
      }, {
        key: "getOperatingSystem",
        value: function getOperatingSystem() {
          var t = this.getPlatform(),
            e = this.osDetectors[t];
          if (e) try {
            return e();
          } catch (n) {
            console.warn("[PlatformUtils] Failed to get OS for platform ".concat(t, ":"), n);
          }
          return a.None;
        }
      }, {
        key: "toLowerCase",
        value: function toLowerCase(t) {
          return t.toLowerCase();
        }
      }, {
        key: "canSavePngToAlbum",
        value: function canSavePngToAlbum() {
          return this.isPlatform(r.wx) || this.isPlatform(r.tt) || this.isPlatform(r.qq) || this.isPlatform(r.oppo) || this.isPlatform(r.jd);
        }
      }, {
        key: "canAlipayPlanetPay",
        value: function canAlipayPlanetPay() {
          var t;
          if (!this.isPlatform(r.alipay_planet)) return !1;
          var e = "undefined" == typeof my ? void 0 : my,
            n = this.getOperatingSystem();
          if (n === a.Android || n === a.Ohos) return "function" == typeof (null == e ? void 0 : e.requestGamePayment);
          if (n === a.IOS) {
            var _n8 = (null === (t = null == e ? void 0 : e.getSystemInfoSync) || void 0 === t ? void 0 : t.call(e)) || {};
            return !("".concat(_n8.model || "", " ").concat(_n8.deviceModel || "").toLowerCase().indexOf("ipad") >= 0) && "function" == typeof (null == e ? void 0 : e.requestGamePayCoinPayment);
          }
          return !1;
        }
      }, {
        key: "isPrivacyUser",
        value: function isPrivacyUser() {
          var _this4 = this;
          return [r.oppo, r.vivo, r.qq, r.android, r.ios, r.hw, r.web].some(function (t) {
            return _this4.isPlatform(t);
          });
        }
      }, {
        key: "isPrivacyUserSet",
        value: function isPrivacyUserSet() {
          return !0;
        }
      }, {
        key: "supportSubPackage",
        value: function supportSubPackage() {
          return this.isPlatform(r.wx) || this.isPlatform(r.vivo) || this.isPlatform(r.oppo) || this.isPlatform(r.tt) || this.isAlipayGame();
        }
      }]);
    }();
    n.default = c, c.platformDetectors = (_c$platformDetectors = {}, _defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_c$platformDetectors, r.invalid, function () {
      return !1;
    }), r.android, function () {
      return cc.sys.isNative && cc.sys.os === cc.sys.OS_ANDROID;
    }), r.ios, function () {
      return cc.sys.isNative && (cc.sys.platform === cc.sys.IPHONE || cc.sys.platform === cc.sys.IPAD);
    }), r.tt, function () {
      return cc.sys.platform === cc.sys.BYTEDANCE_GAME;
    }), r.oppo, function () {
      return cc.sys.platform === cc.sys.OPPO_GAME;
    }), r.vivo, function () {
      return cc.sys.platform === cc.sys.VIVO_GAME;
    }), r.hw, function () {
      return cc.sys.platform === cc.sys.HUAWEI_GAME;
    }), r.alipay, function () {
      return c.resolveAlipayPlatform() === r.alipay;
    }), r.alipay_farm, function () {
      return c.resolveAlipayPlatform() === r.alipay_farm;
    }), r.alipay_planet, function () {
      return c.resolveAlipayPlatform() === r.alipay_planet;
    }), _defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_c$platformDetectors, r.ks, function () {
      return c.isKsEnv;
    }), r.xhs, function () {
      return c.isXhsEnv;
    }), r.jd, function () {
      return c.isJdEnv;
    }), r.qq, function () {
      return cc.sys.platform === cc.sys.WECHAT_GAME && c.isQQEnv && !c.isKsEnv && !c.isXhsEnv;
    }), r.wx, function () {
      return !(cc.sys.platform !== cc.sys.WECHAT_GAME || c.isQQEnv || c.isKsEnv || c.isXhsEnv || c.isJdEnv);
    }), r.web, function () {
      return cc.sys.isBrowser;
    })), c.platformPriority = [r.android, r.ios, r.tt, r.oppo, r.vivo, r.hw, r.ks, r.xhs, r.jd, r.qq, r.wx, r.web], c.mCurrentPlatform = r.invalid, c.mPlatformResolved = !1, c.osDetectors = (_c$osDetectors = {}, _defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_c$osDetectors, r.hw, function () {
      return a.Android;
    }), r.oppo, function () {
      return a.Android;
    }), r.android, function () {
      return a.Android;
    }), r.ios, function () {
      return a.IOS;
    }), r.tt, function () {
      var t;
      return c.parseOS(null === (t = tt.getSystemInfoSync()) || void 0 === t ? void 0 : t.platform);
    }), r.wx, function () {
      var t, e, n, i;
      return c.parseOS((null === (e = null === (t = wx.getDeviceInfo) || void 0 === t ? void 0 : t.call(wx)) || void 0 === e ? void 0 : e.platform) || (null === (i = null === (n = wx.getSystemInfoSync) || void 0 === n ? void 0 : n.call(wx)) || void 0 === i ? void 0 : i.platform));
    }), r.qq, function () {
      var t;
      return c.parseOS(null === (t = qq.getSystemInfoSync()) || void 0 === t ? void 0 : t.platform);
    }), r.ks, function () {
      var t;
      return c.parseOS(null === (t = ks.getSystemInfoSync()) || void 0 === t ? void 0 : t.platform);
    }), r.vivo, function () {
      var t;
      return c.parseOS(null === (t = qg.getSystemInfoSync()) || void 0 === t ? void 0 : t.osType);
    }), r.alipay, function () {
      var t;
      return c.parseOS(null === (t = my.getSystemInfoSync()) || void 0 === t ? void 0 : t.platform);
    }), _defineProperty2(_defineProperty2(_defineProperty2(_defineProperty2(_c$osDetectors, r.alipay_farm, function () {
      var t;
      return c.parseOS(null === (t = my.getSystemInfoSync()) || void 0 === t ? void 0 : t.platform);
    }), r.alipay_planet, function () {
      var t;
      return c.parseOS(null === (t = my.getSystemInfoSync()) || void 0 === t ? void 0 : t.platform);
    }), r.xhs, function () {
      var t;
      return c.parseOS(null === (t = xhs.getSystemInfoSync()) || void 0 === t ? void 0 : t.platform);
    }), r.jd, function () {
      var t;
      return c.parseOS(null === (t = jd.getDeviceInfo()) || void 0 === t ? void 0 : t.platform);
    })), cc._RF.pop();
  }, {
    "../public/build-only": "build-only"
  }],
  "req-common": [function (t, e, n) {
    "use strict";

    cc._RF.push(e, "29508FPBXVGMb7su+C8wieZ", "req-common");
    var i = this && this.__awaiter || function (t, e, n, i) {
      return new (n || (n = Promise))(function (r, a) {
        function o(t) {
          try {
            c(i.next(t));
          } catch (e) {
            a(e);
          }
        }
        function s(t) {
          try {
            c(i.throw(t));
          } catch (e) {
            a(e);
          }
        }
        function c(t) {
          var e;
          t.done ? r(t.value) : (e = t.value, e instanceof n ? e : new n(function (t) {
            t(e);
          })).then(o, s);
        }
        c((i = i.apply(t, e || [])).next());
      });
    };
    Object.defineProperty(n, "__esModule", {
      value: !0
    }), n.ensureApiSuccess = void 0, n.ensureApiSuccess = function (t) {
      var e = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 3;
      var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1e3;
      return i(this, void 0, void 0, /*#__PURE__*/_regeneratorRuntime2().mark(function _callee5() {
        var i, r;
        return _regeneratorRuntime2().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              i = 0;
              r = -1 === e;
            case 2:
              if (!(r || i < e)) {
                _context5.next = 17;
                break;
              }
              _context5.prev = 3;
              _context5.next = 6;
              return t();
            case 6:
              return _context5.abrupt("return", _context5.sent);
            case 9:
              _context5.prev = 9;
              _context5.t0 = _context5["catch"](3);
              if (!(i++, !(r || i < e))) {
                _context5.next = 13;
                break;
              }
              throw new Error("API call failed after ".concat(e, " attempts. Error: ").concat(_context5.t0));
            case 13:
              _context5.next = 15;
              return new Promise(function (t) {
                return setTimeout(t, n);
              });
            case 15:
              _context5.next = 2;
              break;
            case 17:
              throw new Error("This line should never be reached.");
            case 18:
            case "end":
              return _context5.stop();
          }
        }, _callee5, null, [[3, 9]]);
      }));
    }, cc._RF.pop();
  }, {}],
  setBloackNumPrefab: [function (t, e, n) {
    "use strict";

    cc._RF.push(e, "adc65qZJIVBEbnAGo5PKVIz", "setBloackNumPrefab");
    var i = this && this.__decorate || function (t, e, n, i) {
      var r,
        a = arguments.length,
        o = a < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, n) : i;
      if ("object" == (typeof Reflect === "undefined" ? "undefined" : _typeof2(Reflect)) && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, n, i);else for (var s = t.length - 1; s >= 0; s--) (r = t[s]) && (o = (a < 3 ? r(o) : a > 3 ? r(e, n, o) : r(e, n)) || o);
      return a > 3 && o && Object.defineProperty(e, n, o), o;
    };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var _cc$_decorator5 = cc._decorator,
      r = _cc$_decorator5.ccclass,
      a = _cc$_decorator5.property;
    var o = /*#__PURE__*/function (_cc$Component5) {
      function o() {
        var _this5;
        _classCallCheck2(this, o);
        _this5 = _callSuper(this, o, arguments), _this5.blockImg = null, _this5.typeID = null, _this5.inputBlockNum = null, _this5.blockType = 0, _this5.parentCallbackFunc = null;
        return _this5;
      }
      _inherits2(o, _cc$Component5);
      return _createClass2(o, [{
        key: "start",
        value: function start() {}
      }, {
        key: "initBlockNumNode",
        value: function initBlockNumNode(t, e, n) {
          this.blockType = t, this.parentCallbackFunc = n;
          var i = e[t];
          i && (this.inputBlockNum.string = "" + i);
        }
      }, {
        key: "setBlockNumFun",
        value: function setBlockNumFun() {
          var t = Number(this.inputBlockNum.string);
          this.parentCallbackFunc(this.blockType, t);
        }
      }]);
    }(cc.Component);
    i([a(cc.Node)], o.prototype, "blockImg", void 0), i([a(cc.Label)], o.prototype, "typeID", void 0), i([a({
      type: cc.EditBox,
      tooltip: "\u5757\u7684\u4F7F\u7528\u7EC4\u6570"
    })], o.prototype, "inputBlockNum", void 0), o = i([r], o), n.default = o, cc._RF.pop();
  }, {}],
  "shared-index": [function (t, e) {
    "use strict";

    function n(t, e) {
      for (var n = 0; n < e.length; n++) {
        var i = e[n];
        i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(t, i.key, i);
      }
    }
    function i(t, e, i) {
      return e && n(t.prototype, e), i && n(t, i), Object.defineProperty(t, "prototype", {
        writable: !1
      }), t;
    }
    function r(t, e) {
      var n = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
      if (n) return (n = n.call(t)).next.bind(n);
      if (Array.isArray(t) || (n = a(t)) || e && t && "number" == typeof t.length) {
        n && (t = n);
        var i = 0;
        return function () {
          return i >= t.length ? {
            done: !0
          } : {
            done: !1,
            value: t[i++]
          };
        };
      }
      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function a(t, e) {
      if (t) {
        if ("string" == typeof t) return o(t, e);
        var n = Object.prototype.toString.call(t).slice(8, -1);
        return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? o(t, e) : void 0;
      }
    }
    function o(t, e) {
      (null == e || e > t.length) && (e = t.length);
      for (var n = 0, i = new Array(e); n < e; n++) i[n] = t[n];
      return i;
    }
    cc._RF.push(e, "6b344L68NpLcIxW+wXWqaqK", "shared-index");
    var s,
      c = Object.defineProperty,
      u = Object.getOwnPropertyDescriptor,
      l = Object.getOwnPropertyNames,
      h = Object.prototype.hasOwnProperty,
      p = {};
    (function (t, e) {
      for (var n in e) c(t, n, {
        get: e[n],
        enumerable: !0
      });
    })(p, {
      BlockCellDimension: function BlockCellDimension() {
        return R;
      },
      BlockCellDimension2d: function BlockCellDimension2d() {
        return D;
      },
      BlockCrushNum: function BlockCrushNum() {
        return E;
      },
      BlockTypeUnknown: function BlockTypeUnknown() {
        return I;
      },
      CrushGameStateOperate: function CrushGameStateOperate() {
        return H;
      },
      EBlockAreaType: function EBlockAreaType() {
        return _;
      },
      EBlockMetaType: function EBlockMetaType() {
        return g;
      },
      EBlockMoldType: function EBlockMoldType() {
        return k;
      },
      ECrushGamePhase: function ECrushGamePhase() {
        return q;
      },
      ECrushModeItemType: function ECrushModeItemType() {
        return w;
      },
      ECrushOperateResultType: function ECrushOperateResultType() {
        return j;
      },
      EEatGrassConfig: function EEatGrassConfig() {
        return G;
      },
      EGameType: function EGameType() {
        return d;
      },
      EUseItemResultType: function EUseItemResultType() {
        return F;
      },
      EatGrassData: function EatGrassData() {
        return V;
      },
      EmptyMoveOutAreaBlocks: function EmptyMoveOutAreaBlocks() {
        return b;
      },
      InvalidBlockId: function InvalidBlockId() {
        return T;
      },
      InvalidBlockSlotIndex: function InvalidBlockSlotIndex() {
        return O;
      },
      JsonToCrushOperateResult: function JsonToCrushOperateResult() {
        return U;
      },
      JsonToFirstGameStateSyncV0: function JsonToFirstGameStateSyncV0() {
        return P;
      },
      JsonToGameStateSyncV0: function JsonToGameStateSyncV0() {
        return C;
      },
      JsonToUseItemResult: function JsonToUseItemResult() {
        return B;
      },
      MaxBlockCanRemove: function MaxBlockCanRemove() {
        return M;
      },
      MaxCrushSlotNum: function MaxCrushSlotNum() {
        return N;
      },
      MaxRemovedSlotNum: function MaxRemovedSlotNum() {
        return x;
      },
      XorShift: function XorShift() {
        return f;
      },
      deepCopyBlockRuntimeData: function deepCopyBlockRuntimeData() {
        return S;
      },
      isValidItemType: function isValidItemType() {
        return A;
      }
    }), e.exports = (s = p, function (t, e, n, i) {
      if (e && "object" == _typeof2(e) || "function" == typeof e) for (var a, o = function o() {
          var r = a.value;
          h.call(t, r) || r === n || c(t, r, {
            get: function get() {
              return e[r];
            },
            enumerable: !(i = u(e, r)) || i.enumerable
          });
        }, s = r(l(e)); !(a = s()).done;) o();
      return t;
    }(c({}, "__esModule", {
      value: !0
    }), s));
    var f = function () {
        function t() {
          this._state0U = 589667220, this._state0L = 4047304004, this._state1U = 62666966, this._state1L = 3333988324;
        }
        var e = t.prototype;
        return e.setSeed = function (t) {
          if (!Array.isArray(t) || 4 !== t.length) throw new TypeError("seed must be an array with 4 numbers");
          this._state0U = 0 | t[0], this._state0L = 0 | t[1], this._state1U = 0 | t[2], this._state1L = 0 | t[3];
        }, e.getSeeds = function () {
          return [this._state0U, this._state0L, this._state1U, this._state1L];
        }, e.randomint = function () {
          var t = this._state0U,
            e = this._state0L,
            n = this._state1U,
            i = this._state1L,
            r = (i >>> 0) + (e >>> 0),
            a = n + t + (r / 2 >>> 31) >>> 0,
            o = r >>> 0;
          this._state0U = n, this._state0L = i;
          var s = 0,
            c = 0;
          return s = (t ^= s = t << 23 | (-512 & e) >>> 9) ^ n, c = (e ^= c = e << 23) ^ i, s ^= t >>> 18, c ^= e >>> 18 | (262143 & t) << 14, s ^= n >>> 5, c ^= i >>> 5 | (31 & n) << 27, this._state1U = s, this._state1L = c, [a, o];
        }, e.random = function () {
          var t = this.randomint();
          return 2.3283064365386963e-10 * t[0] + 2220446049250313e-31 * (t[1] >>> 12);
        }, t;
      }(),
      d = function (t) {
        return t[t.Invalid = -1] = "Invalid", t[t.GameDaily = 3] = "GameDaily", t[t.BigWorld = 6] = "BigWorld", t;
      }(d || {}),
      g = function (t) {
        return t[t.Normal = 0] = "Normal", t[t.ColorFixed = 1] = "ColorFixed", t[t.ColorChangedWhenCrush = 2] = "ColorChangedWhenCrush", t[t.Gold = 3] = "Gold", t;
      }(g || {});
    function m() {
      var t = ["2618562GCmDoA", "join", "612204bEwlbd", "pow", "index", "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$", "260OFrtuT", "102836YXNjBH", "prototype", "call", "145ChWHMv", "charAt", "213571qzRbzB", "7hhjSdQ", "278399iMeLyO", "position", "3047895pZPXgd", "3528102POPaJH", "8XKeWqM", "length", "hasOwnProperty", "push", "fromCharCode", "val", "4yRkYig", "240ADPMGb", "charCodeAt"];
      return (m = function m() {
        return t;
      })();
    }
    function y(t, e) {
      var n = m();
      return (y = function y(t) {
        return n[t -= 461];
      })(t, e);
    }
    (function () {
      for (var t = y, e = m();;) try {
        if (685845 == -parseInt(t(472)) / 1 * (-parseInt(t(484)) / 2) + -parseInt(t(487)) / 3 + parseInt(t(467)) / 4 * (-parseInt(t(470)) / 5) + parseInt(t(477)) / 6 * (parseInt(t(473)) / 7) + parseInt(t(478)) / 8 * (-parseInt(t(476)) / 9) + -parseInt(t(485)) / 10 * (-parseInt(t(474)) / 11) + -parseInt(t(462)) / 12 * (-parseInt(t(466)) / 13)) break;
        e.push(e.shift());
      } catch (n) {
        e.push(e.shift());
      }
    })();
    var v = function () {
        var t = y,
          e = String[t(482)];
        t(465);
        var n = {
          _0x5cc365: function _0x5cc365(t) {
            return null == t ? "" : n._compress(t, 15, function (t) {
              return e(t + 32);
            }) + " ";
          },
          _0x5cc366: function _0x5cc366(e, i) {
            return null == e ? "" : "" == e ? null : (i = i || e[t(479)], n._decompress(i, 16384, function (t) {
              return e.charCodeAt(t) - 32;
            }));
          },
          _compress: function _compress(e, n, i) {
            var r,
              a,
              o = t;
            if (null == e) return "";
            var s,
              c = {},
              u = {},
              l = "",
              h = "",
              p = "",
              f = 2,
              d = 3,
              g = 2,
              m = [],
              y = 0,
              v = 0;
            for (s = 0; s < e[o(479)]; s += 1) if (l = e[o(471)](s), !Object[o(468)].hasOwnProperty[o(469)](c, l) && (c[l] = d++, u[l] = !0), h = p + l, Object.prototype[o(480)].call(c, h)) p = h;else {
              if (Object[o(468)][o(480)].call(u, p)) {
                if (p[o(486)](0) < 256) {
                  for (r = 0; r < g; r++) y <<= 1, v == n - 1 ? (v = 0, m[o(481)](i(y)), y = 0) : v++;
                  for (a = p[o(486)](0), r = 0; r < 8; r++) y = y << 1 | 1 & a, v == n - 1 ? (v = 0, m[o(481)](i(y)), y = 0) : v++, a >>= 1;
                } else {
                  for (a = 1, r = 0; r < g; r++) y = y << 1 | a, v == n - 1 ? (v = 0, m[o(481)](i(y)), y = 0) : v++, a = 0;
                  for (a = p[o(486)](0), r = 0; r < 16; r++) y = y << 1 | 1 & a, v == n - 1 ? (v = 0, m[o(481)](i(y)), y = 0) : v++, a >>= 1;
                }
                0 == --f && (f = Math.pow(2, g), g++), delete u[p];
              } else for (a = c[p], r = 0; r < g; r++) y = y << 1 | 1 & a, v == n - 1 ? (v = 0, m[o(481)](i(y)), y = 0) : v++, a >>= 1;
              0 == --f && (f = Math[o(463)](2, g), g++), c[h] = d++, p = String(l);
            }
            if ("" !== p) {
              if (Object.prototype[o(480)][o(469)](u, p)) {
                if (p[o(486)](0) < 256) {
                  for (r = 0; r < g; r++) y <<= 1, v == n - 1 ? (v = 0, m[o(481)](i(y)), y = 0) : v++;
                  for (a = p[o(486)](0), r = 0; r < 8; r++) y = y << 1 | 1 & a, v == n - 1 ? (v = 0, m[o(481)](i(y)), y = 0) : v++, a >>= 1;
                } else {
                  for (a = 1, r = 0; r < g; r++) y = y << 1 | a, v == n - 1 ? (v = 0, m[o(481)](i(y)), y = 0) : v++, a = 0;
                  for (a = p.charCodeAt(0), r = 0; r < 16; r++) y = y << 1 | 1 & a, v == n - 1 ? (v = 0, m.push(i(y)), y = 0) : v++, a >>= 1;
                }
                0 == --f && (f = Math[o(463)](2, g), g++), delete u[p];
              } else for (a = c[p], r = 0; r < g; r++) y = y << 1 | 1 & a, v == n - 1 ? (v = 0, m.push(i(y)), y = 0) : v++, a >>= 1;
              0 == --f && (f = Math[o(463)](2, g), g++);
            }
            for (a = 2, r = 0; r < g; r++) y = y << 1 | 1 & a, v == n - 1 ? (v = 0, m.push(i(y)), y = 0) : v++, a >>= 1;
            for (;;) {
              if (y <<= 1, v == n - 1) {
                m[o(481)](i(y));
                break;
              }
              v++;
            }
            return m[o(461)]("");
          },
          _decompress: function _decompress(n, i, r) {
            var a,
              o,
              s,
              c,
              u,
              l,
              h,
              p = t,
              f = [],
              d = 4,
              g = 4,
              m = 3,
              y = "",
              v = [],
              _ = {
                val: r(0),
                position: i,
                index: 1
              };
            for (a = 0; a < 3; a += 1) f[a] = String(a);
            for (s = 0, u = Math[p(463)](2, 2), l = 1; l != u;) c = _[p(483)] & _[p(475)], _[p(475)] >>= 1, 0 == _[p(475)] && (_[p(475)] = i, _[p(483)] = r(_.index++)), s |= (c > 0 ? 1 : 0) * l, l <<= 1;
            switch (s) {
              case 0:
                for (s = 0, u = Math[p(463)](2, 8), l = 1; l != u;) c = _.val & _[p(475)], _[p(475)] >>= 1, 0 == _[p(475)] && (_[p(475)] = i, _[p(483)] = r(_[p(464)]++)), s |= (c > 0 ? 1 : 0) * l, l <<= 1;
                h = e(s);
                break;
              case 1:
                for (s = 0, u = Math[p(463)](2, 16), l = 1; l != u;) c = _[p(483)] & _.position, _[p(475)] >>= 1, 0 == _[p(475)] && (_[p(475)] = i, _[p(483)] = r(_[p(464)]++)), s |= (c > 0 ? 1 : 0) * l, l <<= 1;
                h = e(s);
                break;
              case 2:
                return "";
            }
            for (f[3] = String(h), o = String(h), v[p(481)](String(h));;) {
              if (_[p(464)] > n) return "";
              for (s = 0, u = Math[p(463)](2, m), l = 1; l != u;) c = _.val & _[p(475)], _[p(475)] >>= 1, 0 == _[p(475)] && (_[p(475)] = i, _[p(483)] = r(_[p(464)]++)), s |= (c > 0 ? 1 : 0) * l, l <<= 1;
              switch (h = s) {
                case 0:
                  for (s = 0, u = Math[p(463)](2, 8), l = 1; l != u;) c = _[p(483)] & _.position, _[p(475)] >>= 1, 0 == _[p(475)] && (_[p(475)] = i, _[p(483)] = r(_.index++)), s |= (c > 0 ? 1 : 0) * l, l <<= 1;
                  f[g++] = e(s), h = g - 1, d--;
                  break;
                case 1:
                  for (s = 0, u = Math[p(463)](2, 16), l = 1; l != u;) c = _[p(483)] & _.position, _.position >>= 1, 0 == _.position && (_.position = i, _[p(483)] = r(_[p(464)]++)), s |= (c > 0 ? 1 : 0) * l, l <<= 1;
                  f[g++] = e(s), h = g - 1, d--;
                  break;
                case 2:
                  return v[p(461)]("");
              }
              if (0 == d && (d = Math[p(463)](2, m), m++), f[h]) y = String(f[h]);else {
                if (h !== g) return null;
                y = o + o[p(471)](0);
              }
              v[p(481)](y), f[g++] = o + y.charAt(0), o = y, 0 == --d && (d = Math[p(463)](2, m), m++);
            }
          }
        };
        return n;
      }(),
      _ = function (t) {
        return t[t.Invalid = -1] = "Invalid", t[t.Chessboard = 0] = "Chessboard", t[t.CrushArea = 1] = "CrushArea", t[t.RemoveArea = 2] = "RemoveArea", t[t.Crushed = 3] = "Crushed", t;
      }(_ || {}),
      b = [[], [], []],
      k = function (t) {
        return t[t.normal = 1] = "normal", t[t.randomTypeShow = 2] = "randomTypeShow", t;
      }(k || {});
    function S(t) {
      return {
        type: t.type,
        colNum: t.colNum,
        rowNum: t.rowNum,
        layerNum: t.layerNum,
        blockId: t.blockId,
        metaType: t.metaData,
        metaData: t.metaData,
        AreaType: t.AreaType,
        moldType: t.moldType
      };
    }
    var w = function (t) {
      return t[t.RemoveBlock = -1] = "RemoveBlock", t[t.CancelBlock = -2] = "CancelBlock", t[t.RandomBlocks = -3] = "RandomBlocks", t[t.Relive = -4] = "Relive", t[t.Alien = -5] = "Alien", t;
    }(w || {});
    function A(t) {
      return void 0 !== w[t];
    }
    var I = -1;
    function P(t) {
      return JSON.parse(v._0x5cc366(t));
    }
    function C(t) {
      return JSON.parse(v._0x5cc366(t));
    }
    var T = -1,
      O = -1,
      E = 3,
      N = 7,
      x = 6,
      R = 8,
      D = R * R,
      M = 3,
      L = function () {
        function t() {}
        return t.shuffle = function (t, e, n) {
          void 0 === n && (n = void 0);
          for (var i = t.length - 1; i >= 0; i--) {
            if (void 0 !== n && n-- <= 0) return t;
            var r = e.random(),
              a = Math.floor(r * (i + 1)),
              o = t[a];
            t[a] = t[i], t[i] = o;
          }
          return t;
        }, t.rnd = function (t, e, n) {
          return void 0 === n && (n = e, e = 0), e + Math.floor(t.random() * (n - e + 1));
        }, t;
      }(),
      j = function (t) {
        return t[t.Invalid = -1] = "Invalid", t[t.GamePassed = 1] = "GamePassed", t[t.GameFailed = 2] = "GameFailed", t[t.Relive = 3] = "Relive", t[t.BlockCrushed = 4] = "BlockCrushed", t[t.BlockPlacedInCrushArea = 5] = "BlockPlacedInCrushArea", t[t.NeedFullSync = 6] = "NeedFullSync", t[t.TimeOut = 7] = "TimeOut", t[t.InvalidBlockId = 8] = "InvalidBlockId", t;
      }(j || {});
    function U(t) {
      return JSON.parse(v._0x5cc366(t, t.length - 1));
    }
    var F = function (t) {
      return t[t.Success = 1] = "Success", t[t.InvalidItemType = 2] = "InvalidItemType", t[t.InvalidItemCount = 3] = "InvalidItemCount", t[t.NoBlockCanCanceled = 4] = "NoBlockCanCanceled", t[t.NoBlockCanRemove = 5] = "NoBlockCanRemove", t[t.GameEnded = 10] = "GameEnded", t;
    }(F || {});
    function B(t) {
      return JSON.parse(v._0x5cc366(t));
    }
    var q = function (t) {
        return t[t.InMatching = 0] = "InMatching", t[t.GamePassed = 1] = "GamePassed", t[t.GameFailed = 2] = "GameFailed", t[t.Relive = 3] = "Relive", t;
      }(q || {}),
      H = function () {
        var t = e.prototype;
        function e(t) {
          this.gameState = t;
        }
        return t.getGameState = function () {
          return this.gameState;
        }, t.crushBlock = function (t) {
          var e = {
              resultType: 6
            },
            n = this.allBlockRuntimeData[t];
          if (0 !== n.AreaType && 2 !== n.AreaType) return (void 0).LogError("\u8981\u6D88\u9664\u7684\u7816\u5757(Id: " + t + ") \u533A\u57DF\u4E0D\u5408\u6CD5(" + n.AreaType + ")"), e;
          this.clearLatestInsertBlockInfo();
          var i = this.crushAreaBlocks.length - 1,
            r = !1;
          if (2 === n.AreaType) {
            for (var a = 0; a < this.moveOutAreaBlocks.length; a++) {
              var o = this.moveOutAreaBlocks[a].indexOf(t);
              if (o >= 0) {
                this.latestInsertCardComeFromPos = a, this.moveOutAreaBlocks[a].splice(o, 1);
                break;
              }
            }
            -1 == this.latestInsertCardComeFromPos && (void 0).LogError("\u6D88\u9664\u7816\u5757(" + t + ")\u65F6, \u5B83\u4F4D\u4E8E\u79FB\u9664\u533A\u57DF, \u4F46\u5728\u79FB\u9664\u533A\u57DF\u627E\u4E0D\u5230\u5B83, \u8FD9\u662F\u4E2A\u5927 Bug!!!");
          }
          for (; i >= 0; i--) {
            var s = this.crushAreaBlocks[i],
              c = this.allBlockRuntimeData[s];
            if (c.type === n.type) {
              var u = void 0;
              i - 1 >= 0 && null != (u = this.crushAreaBlocks[i - 1]) && this.allBlockRuntimeData[u].type === n.type ? (n.AreaType = 3, c.AreaType = 3, this.allBlockRuntimeData[u].AreaType = 3, this.crushAreaBlocks.splice(i - 1, 2), e.resultType = 4, e.crushedBlockList = [u, s, t], this.crushedBlockCount = this.crushedBlockCount || 0, this.crushedBlockCount += 3, r = !0) : i++;
              break;
            }
          }
          if (r) this.latestInsertCardComeFromPos = -1;else {
            var l = T;
            -1 == i ? (i = this.crushAreaBlocks.length, this.crushAreaBlocks.length > 0 && (l = this.crushAreaBlocks[i - 1])) : l = this.crushAreaBlocks[i - 1], this.crushAreaBlocks.splice(i, 0, t), this.latestInsertBlockSlotIndex = i, this.latestInsertCardComeFromArea = n.AreaType, n.AreaType = 1, e.resultType = 5, e.crushedBlockList = [l, t];
          }
          return this.crushedBlockCount >= this.allBlockRuntimeData.length ? e.resultType = 1 : this.crushAreaBlocks.length >= N && (this.reliveCount > 0 ? e.resultType = 3 : e.resultType = 2), e;
        }, t.cancelBlock = function () {
          var t = this.gameState,
            e = t.crushAreaBlocks.splice(t.latestInsertBlockSlotIndex, 1)[0],
            n = t.allBlockRuntimeData[e];
          return n.AreaType = t.latestInsertBlockComeFrom.comeFromArea, 2 === n.AreaType && t.moveOutAreaBlocks[t.latestInsertBlockComeFrom.moveOutAreaPos].push(e), this.clearLatestInsertBlockInfo(), e;
        }, t.clearLatestInsertBlockInfo = function () {
          var t = this.gameState;
          t.latestInsertBlockSlotIndex = O, t.latestInsertBlockComeFrom.comeFromArea = -1, t.latestInsertBlockComeFrom.moveOutAreaPos = -1;
        }, t.useRandomItem = function (t, e, n) {
          for (var i = new Array(), r = this.allBlockRuntimeData, a = 0; a < e.length; a++) {
            var o = r[e[a]];
            if (o.type === I) return;
            this.isShuffleBlock(o) && i.push(o.type);
          }
          if (i.length < 1) return new Map();
          L.shuffle(i, t);
          for (var s = new Map(), c = i.length - 1, u = 0; u < e.length; u++) {
            var l = e[u],
              h = r[l];
            if (this.isShuffleBlock(h)) {
              var p = i[c--];
              n && (void 0).LogInformation(l + "[" + p + "]"), h.type !== p && (h.type = p, s.set(l, p));
            }
          }
          return s;
        }, t.isShuffleBlock = function (t) {
          return 0 === t.AreaType && (0 === t.metaType || 1 === t.metaType);
        }, t.getGamePhase = function () {
          return this.crushedBlockCount >= this.allBlockRuntimeData.length ? 1 : this.isCrushAreaFull() ? this.reliveCount > 0 ? 3 : 2 : 0;
        }, t.isGameEnded = function () {
          var t = this.getGamePhase();
          return 2 === t || 1 == t;
        }, t.isCrushAreaFull = function () {
          return this.crushAreaBlocks.length >= N;
        }, i(e, [{
          key: "allBlockRuntimeData",
          get: function get() {
            return this.gameState.allBlockRuntimeData;
          }
        }, {
          key: "moveOutAreaBlocks",
          get: function get() {
            return this.gameState.moveOutAreaBlocks;
          }
        }, {
          key: "crushAreaBlocks",
          get: function get() {
            return this.gameState.crushAreaBlocks;
          }
        }, {
          key: "latestInsertCardComeFromArea",
          get: function get() {
            return this.gameState.latestInsertBlockComeFrom.comeFromArea;
          },
          set: function set(t) {
            this.gameState.latestInsertBlockComeFrom.comeFromArea = t;
          }
        }, {
          key: "latestInsertCardComeFromPos",
          get: function get() {
            return this.gameState.latestInsertBlockComeFrom.moveOutAreaPos;
          },
          set: function set(t) {
            this.gameState.latestInsertBlockComeFrom.moveOutAreaPos = t;
          }
        }, {
          key: "latestInsertBlockSlotIndex",
          get: function get() {
            return this.gameState.latestInsertBlockSlotIndex;
          },
          set: function set(t) {
            this.gameState.latestInsertBlockSlotIndex = t;
          }
        }, {
          key: "crushedBlockCount",
          get: function get() {
            return this.gameState.crushedBlockCount;
          },
          set: function set(t) {
            this.gameState.crushedBlockCount = t;
          }
        }, {
          key: "reliveCount",
          get: function get() {
            return this.gameState.itemsCount[4];
          },
          set: function set(t) {
            this.gameState.itemsCount[4] = t;
          }
        }, {
          key: "removeItemCount",
          get: function get() {
            return this.gameState.itemsCount[1];
          },
          set: function set(t) {
            this.gameState.itemsCount[1] = t;
          }
        }, {
          key: "cancelItemCount",
          get: function get() {
            return this.gameState.itemsCount[2];
          },
          set: function set(t) {
            this.gameState.itemsCount[2] = t;
          }
        }, {
          key: "randomItemCount",
          get: function get() {
            return this.gameState.itemsCount[3];
          },
          set: function set(t) {
            this.gameState.itemsCount[3] = t;
          }
        }, {
          key: "alienItemCount",
          get: function get() {
            return this.gameState.itemsCount[5];
          },
          set: function set(t) {
            this.gameState.itemsCount[5] = t;
          }
        }]), e;
      }(),
      G = function (t) {
        return t[t.ElementTypeCount = 9] = "ElementTypeCount", t[t.RowMax = 16] = "RowMax", t[t.ColMax = 10] = "ColMax", t[t.SameMin = 9] = "SameMin", t[t.SameMax = 25] = "SameMax", t[t.StepSum = 10] = "StepSum", t;
      }(G || {}),
      V = function () {
        function t(t, e, n) {
          this._rowMax = 0, this._colMax = 0, this._xorShift = new f(), this._xorShift.setSeed(t), this._xorShift.random(), this._rowMax = e, this._colMax = n, this.createBoard();
        }
        var e = t.prototype;
        return e.createBoard = function () {
          for (var t = {}, e = [], n = 1; n <= 9; n++) {
            for (var i = 0; i < 9; i++) e.push(n);
            t[n] = 9;
          }
          for (var r = 81; r < this.rowMax * this.colMax; r++) for (var a = 0;;) if (t[a = L.rnd(this._xorShift, 1, 9)] < 25) {
            e.push(a), t[a]++;
            break;
          }
          L.shuffle(e, this._xorShift), this._boardData = [];
          for (var o = 0; o < this._rowMax; o++) this.boardData.push(e.slice(o * this.colMax, (o + 1) * this.colMax));
        }, e.calcAreaScore = function (t) {
          for (var e = 0, n = [], i = t.startRow; i <= t.endRow; i++) for (var r = t.startCol; r <= t.endCol; r++) this._boardData[i][r] > 0 && (e += this._boardData[i][r], n.push({
            row: i,
            col: r
          }));
          return {
            sum: e,
            gridList: n
          };
        }, e.clearGrids = function (t) {
          var e = this;
          t.forEach(function (t) {
            e._boardData[t.row][t.col] = 0;
          });
        }, e.clear = function () {
          this._xorShift = void 0, this._boardData = void 0;
        }, t.stringToGameInfo = function (t) {
          return JSON.parse(v._0x5cc366(t));
        }, i(t, [{
          key: "boardData",
          get: function get() {
            return this._boardData;
          }
        }, {
          key: "colMax",
          get: function get() {
            return this._colMax;
          }
        }, {
          key: "rowMax",
          get: function get() {
            return this._rowMax;
          }
        }]), t;
      }();
    cc._RF.pop();
  }, {}],
  "tdanalytics.mg.cocoscreator.min": [function (t, e) {
    (function (n) {
      "use strict";

      function i(t) {
        return (i = "function" == typeof Symbol && "symbol" == _typeof2(Symbol.iterator) ? function (t) {
          return _typeof2(t);
        } : function (t) {
          return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : _typeof2(t);
        })(t);
      }
      function r(t, e, n, i, r, a, o) {
        try {
          var s = t[a](o),
            c = s.value;
        } catch (t) {
          return void n(t);
        }
        s.done ? e(c) : Promise.resolve(c).then(i, r);
      }
      function a(t, e) {
        if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
      }
      function o(t, e) {
        for (var n = 0; n < e.length; n++) {
          var i = e[n];
          i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(t, i.key, i);
        }
      }
      function s(t, e, n) {
        return e && o(t.prototype, e), n && o(t, n), t;
      }
      cc._RF.push(e, "fbf447LqBVM/L1k+A3DRayi", "tdanalytics.mg.cocoscreator.min");
      var c = {},
        u = Array.prototype,
        l = Object.prototype,
        h = u.slice,
        p = l.toString,
        f = Object.prototype.hasOwnProperty,
        d = u.forEach,
        g = Array.isArray,
        m = {},
        y = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
      c.each = function (t, e, n) {
        if (null == t) return !1;
        if (d && t.forEach === d) t.forEach(e, n);else if (t.length === +t.length) {
          for (var i = 0, r = t.length; i < r; i++) if (i in t && e.call(n, t[i], i, t) === m) return !1;
        } else for (var a in t) if (f.call(t, a) && e.call(n, t[a], a, t) === m) return !1;
      }, c.extend = function (t) {
        return c.each(h.call(arguments, 1), function (e) {
          for (var n in e) void 0 !== e[n] && (t[n] = e[n]);
        }), t;
      }, c.extend2Layers = function (t) {
        return c.each(h.call(arguments, 1), function (e) {
          for (var n in e) void 0 !== e[n] && (c.isObject(e[n]) && c.isObject(t[n]) ? c.extend(t[n], e[n]) : t[n] = e[n]);
        }), t;
      }, c.isArray = g || function (t) {
        return "[object Array]" === p.call(t);
      }, c.isFunction = function (t) {
        try {
          return "function" == typeof t;
        } catch (t) {
          return !1;
        }
      }, c.isPromise = function (t) {
        return "[object Promise]" === p.call(t) && null != t;
      }, c.isObject = function (t) {
        return "[object Object]" === p.call(t) && null != t;
      }, c.isEmptyObject = function (t) {
        if (c.isObject(t)) {
          for (var e in t) if (f.call(t, e)) return !1;
          return !0;
        }
        return !1;
      }, c.isUndefined = function (t) {
        return void 0 === t;
      }, c.isString = function (t) {
        return "[object String]" === p.call(t);
      }, c.isDate = function (t) {
        return "[object Date]" === p.call(t);
      }, c.isBoolean = function (t) {
        return "[object Boolean]" === p.call(t);
      }, c.isNumber = function (t) {
        return "[object Number]" === p.call(t) && /[\d\.]+/.test(String(t));
      }, c.isJSONString = function (t) {
        try {
          JSON.parse(t);
        } catch (t) {
          return !1;
        }
        return !0;
      }, c.decodeURIComponent = function (t) {
        var e = "";
        try {
          e = decodeURIComponent(t);
        } catch (n) {
          e = t;
        }
        return e;
      }, c.encodeURIComponent = function (t) {
        var e = "";
        try {
          e = encodeURIComponent(t);
        } catch (n) {
          e = t;
        }
        return e;
      }, c.utf8Encode = function (t) {
        for (var e, n = "", i = e = 0, r = (t = (t + "").replace(/\r\n/g, "\n").replace(/\r/g, "\n")).length, a = 0; a < r; a++) {
          var o = t.charCodeAt(a),
            s = null;
          o < 128 ? e++ : s = 127 < o && o < 2048 ? String.fromCharCode(o >> 6 | 192, 63 & o | 128) : String.fromCharCode(o >> 12 | 224, o >> 6 & 63 | 128, 63 & o | 128), null !== s && (i < e && (n += t.substring(i, e)), n += s, i = e = a + 1);
        }
        return i < e && (n += t.substring(i, t.length)), n;
      }, c.base64Encode = function (t) {
        var e,
          n,
          i,
          r,
          a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
          o = 0,
          s = 0,
          u = "",
          l = [];
        if (!t) return t;
        for (t = c.utf8Encode(t); e = (r = t.charCodeAt(o++) << 16 | t.charCodeAt(o++) << 8 | t.charCodeAt(o++)) >> 18 & 63, n = r >> 12 & 63, i = r >> 6 & 63, r &= 63, l[s++] = a.charAt(e) + a.charAt(n) + a.charAt(i) + a.charAt(r), o < t.length;);
        switch (u = l.join(""), t.length % 3) {
          case 1:
            u = u.slice(0, -2) + "==";
            break;
          case 2:
            u = u.slice(0, -1) + "=";
        }
        return u;
      }, c.encodeDates = function (t) {
        return c.each(t, function (e, n) {
          if (c.isDate(e)) t[n] = c.formatDate(e);else if (c.isObject(e)) t[n] = c.encodeDates(e);else if (c.isArray(e)) for (var i = 0; i < e.length; i++) c.isDate(e[i]) && (t[n][i] = c.formatDate(e[i]));
        }), t;
      }, c.formatDate = function (t) {
        function e(t) {
          return t < 10 ? "0" + t : t;
        }
        return t.getFullYear() + "-" + e(t.getMonth() + 1) + "-" + e(t.getDate()) + " " + e(t.getHours()) + ":" + e(t.getMinutes()) + ":" + e(t.getSeconds()) + "." + ((n = t.getMilliseconds()) < 100 && 9 < n ? "0" + n : n < 10 ? "00" + n : n);
        var n;
      }, c.formatTimeZone = function (t, e) {
        if ("number" != typeof e) return t;
        var n = t.getTime();
        return t = 6e4 * t.getTimezoneOffset(), new Date(n + t + 36e5 * e);
      }, c.getTimeZone = function (t, e) {
        return "number" == typeof e ? e : 0 - t.getTimezoneOffset() / 60;
      }, c.searchObjDate = function (t, e) {
        try {
          (c.isObject(t) || c.isArray(t)) && c.each(t, function (n, i) {
            c.isObject(n) || c.isArray(n) ? c.searchObjDate(t[i], e) : c.isDate(n) && (t[i] = c.formatDate(c.formatTimeZone(n, e)));
          });
        } catch (n) {
          v.warn(n);
        }
      }, c.UUID = function () {
        var t = new Date().getTime();
        return String(Math.random()).replace(".", "").slice(1, 11) + "-" + t;
      }, c.UUIDv4 = function () {
        return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (t) {
          var e = 16 * Math.random() | 0;
          return ("x" === t ? e : 3 & e | 8).toString(16);
        });
      }, c.setMpPlatform = function (t) {
        c.mpPlatform = t;
      }, c.getMpPlatform = function () {
        return c.mpPlatform;
      }, c.createExtraHeaders = function () {
        return {
          "TA-Integration-Type": "MG",
          "TA-Integration-Version": "3.3.2",
          "TA-Integration-Count": "1",
          "TA-Integration-Extra": c.getMpPlatform()
        };
      }, c.checkAppId = function (t) {
        if (t) return t.replace(/\s+/g, "");
      }, c.checkUrl = function (t) {
        if (t) return t = t.replace(/\s+/g, ""), c.url("basic", t);
      }, c.url = function () {
        function t() {
          return new RegExp(/(.*?)\.?([^.]*?)\.(com|net|org|biz|ws|in|me|co\.uk|co|org\.uk|ltd\.uk|plc\.uk|me\.uk|edu|mil|br\.com|cn\.com|eu\.com|hu\.com|no\.com|qc\.com|sa\.com|se\.com|se\.net|us\.com|uy\.com|ac|co\.ac|gv\.ac|or\.ac|ac\.ac|af|am|as|at|ac\.at|co\.at|gv\.at|or\.at|asn\.au|com\.au|edu\.au|org\.au|net\.au|id\.au|be|ac\.be|adm\.br|adv\.br|am\.br|arq\.br|art\.br|bio\.br|cng\.br|cnt\.br|com\.br|ecn\.br|eng\.br|esp\.br|etc\.br|eti\.br|fm\.br|fot\.br|fst\.br|g12\.br|gov\.br|ind\.br|inf\.br|jor\.br|lel\.br|med\.br|mil\.br|net\.br|nom\.br|ntr\.br|odo\.br|org\.br|ppg\.br|pro\.br|psc\.br|psi\.br|rec\.br|slg\.br|tmp\.br|tur\.br|tv\.br|vet\.br|zlg\.br|br|ab\.ca|bc\.ca|mb\.ca|nb\.ca|nf\.ca|ns\.ca|nt\.ca|on\.ca|pe\.ca|qc\.ca|sk\.ca|yk\.ca|ca|cc|ac\.cn|net\.cn|com\.cn|edu\.cn|gov\.cn|org\.cn|bj\.cn|sh\.cn|tj\.cn|cq\.cn|he\.cn|nm\.cn|ln\.cn|jl\.cn|hl\.cn|js\.cn|zj\.cn|ah\.cn|gd\.cn|gx\.cn|hi\.cn|sc\.cn|gz\.cn|yn\.cn|xz\.cn|sn\.cn|gs\.cn|qh\.cn|nx\.cn|xj\.cn|tw\.cn|hk\.cn|mo\.cn|cn|cx|cz|de|dk|fo|com\.ec|tm\.fr|com\.fr|asso\.fr|presse\.fr|fr|gf|gs|co\.il|net\.il|ac\.il|k12\.il|gov\.il|muni\.il|ac\.in|co\.in|org\.in|ernet\.in|gov\.in|net\.in|res\.in|is|it|ac\.jp|co\.jp|go\.jp|or\.jp|ne\.jp|ac\.kr|co\.kr|go\.kr|ne\.kr|nm\.kr|or\.kr|li|lt|lu|asso\.mc|tm\.mc|com\.mm|org\.mm|net\.mm|edu\.mm|gov\.mm|ms|nl|no|nu|pl|ro|org\.ro|store\.ro|tm\.ro|firm\.ro|www\.ro|arts\.ro|rec\.ro|info\.ro|nom\.ro|nt\.ro|se|si|com\.sg|org\.sg|net\.sg|gov\.sg|sk|st|tf|ac\.th|co\.th|go\.th|mi\.th|net\.th|or\.th|tm|to|com\.tr|edu\.tr|gov\.tr|k12\.tr|net\.tr|org\.tr|com\.tw|org\.tw|net\.tw|ac\.uk|uk\.com|uk\.net|gb\.com|gb\.net|vg|sh|kz|ch|info|ua|gov|name|pro|ie|hk|com\.hk|org\.hk|net\.hk|edu\.hk|us|tk|cd|by|ad|lv|eu\.lv|bz|es|jp|cl|ag|mobi|eu|co\.nz|org\.nz|net\.nz|maori\.nz|iwi\.nz|io|la|md|sc|sg|vc|tw|travel|my|se|tv|pt|com\.pt|edu\.pt|asia|fi|com\.ve|net\.ve|fi|org\.ve|web\.ve|info\.ve|co\.ve|tel|im|gr|ru|net\.ru|org\.ru|hr|com\.hr|ly|xyz)$/);
        }
        function e(t, e) {
          var n = t.charAt(0);
          return e = e.split(n), n === t ? e : e[(t = parseInt(t.substring(1), 10)) < 0 ? e.length + t : t - 1];
        }
        function n(t, e) {
          for (var n, i, r = t.charAt(0), a = e.split("&"), o = [], s = {}, u = t.substring(1), l = 0, h = a.length; l < h; l++) if ("" !== (o = (o = a[l].match(/(.*?)=(.*)/)) || [a[l], a[l], ""])[1].replace(/\s/g, "")) {
            if (o[2] = (i = o[2] || "", c.decodeURIComponent(i.replace(/\+/g, " "))), u === o[1]) return o[2];
            (n = o[1].match(/(.*)\[([0-9]+)\]/)) ? (s[n[1]] = s[n[1]] || [], s[n[1]][n[2]] = o[2]) : s[o[1]] = o[2];
          }
          return r === t ? s : s[u];
        }
        return function (i, r) {
          var a = {};
          if ("tld?" === i) return t();
          if (r = r || window.location.toString(), !i) return r;
          if (i = i.toString(), r.match(/^mailto:([^/].+)/)) o = r.match(/^mailto:([^/].+)/), a.protocol = "mailto", a.email = o[1];else {
            if (r.match(/(.*?)\/#!(.*)/) && (r = (o = r.match(/(.*?)\/#!(.*)/))[1] + o[2]), r.match(/(.*?)#(.*)/) && (o = r.match(/(.*?)#(.*)/), a.hash = o[2], r = o[1]), a.hash && i.match(/^#/)) return n(i, a.hash);
            if (r.match(/(.*?)\?(.*)/) && (o = r.match(/(.*?)\?(.*)/), a.query = o[2], r = o[1]), a.query && i.match(/^\?/)) return n(i, a.query);
            if (r.match(/(.*?):?\/\/(.*)/) && (o = r.match(/(.*?):?\/\/(.*)/), a.protocol = o[1].toLowerCase(), r = o[2]), r.match(/(.*?)(\/.*)/) && (o = r.match(/(.*?)(\/.*)/), a.path = o[2], r = o[1]), a.path = (a.path || "").replace(/^([^/])/, "/$1").replace(/\/$/, ""), i.match(/^[-0-9]+$/) && (i = i.replace(/^([^/])/, "/$1")), i.match(/^\//)) return e(i, a.path.substring(1));
            if ((o = (o = e("/-1", a.path.substring(1))) && o.match(/(.*?)\.(.*)/)) && (a.file = o[0], a.filename = o[1], a.fileext = o[2]), r.match(/(.*):([0-9]+)$/) && (o = r.match(/(.*):([0-9]+)$/), a.port = o[2], r = o[1]), r.match(/(.*?)@(.*)/) && (o = r.match(/(.*?)@(.*)/), a.auth = o[1], r = o[2]), a.auth && (o = a.auth.match(/(.*):(.*)/), a.user = o ? o[1] : a.auth, a.pass = o ? o[2] : void 0), a.hostname = r.toLowerCase(), "." === i.charAt(0)) return e(i, a.hostname);
            t() && (o = a.hostname.match(t())) && (a.tld = o[3], a.domain = o[2] ? o[2] + "." + o[3] : void 0, a.sub = o[1] || void 0);
            var o = a.port ? ":" + a.port : "";
            a.protocol = a.protocol || window.location.protocol.replace(":", ""), a.port = a.port || ("https" === a.protocol ? "443" : "80"), a.protocol = a.protocol || ("443" === a.port ? "https" : "http"), a.basic = a.protocol + "://" + a.hostname + o;
          }
          return i in a ? a[i] : "{}" === i ? a : "";
        };
      }(), c.createString = function (t) {
        for (var e = t, n = Math.random().toString(36).substr(2); n.length < e;) n += Math.random().toString(36).substr(2);
        return n.substr(0, t);
      }, c.createAesKey = function () {
        return c.createString(16);
      }, c.generateEncryptyData = function (t, e) {
        if (void 0 === e) return t;
        var n = e.publicKey,
          i = e.version;
        if (void 0 === n || void 0 === i) return t;
        if ("undefined" == typeof CryptoJS || "undefined" == typeof JSEncrypt) return t;
        var r = c.createAesKey();
        try {
          var a = CryptoJS.enc.Utf8.parse(r),
            o = CryptoJS.enc.Utf8.parse(JSON.stringify(t)),
            s = c.isUndefined(CryptoJS.pad.Pkcs7) ? CryptoJS.pad.PKCS7 : CryptoJS.pad.Pkcs7;
          return a = CryptoJS.AES.encrypt(o, a, {
            mode: CryptoJS.mode.ECB,
            padding: s
          }).toString(), (s = new JSEncrypt()).setPublicKey(n), !1 === (s = s.encrypt(r)) ? (v.warn("Encryption failed, return the original data"), t) : {
            pkv: i,
            ekey: s,
            payload: a
          };
        } catch (t) {
          v.warn("Encryption failed, return the original data: " + t);
        }
        return t;
      }, c.getUtm = function () {
        var t = {};
        return c.each(y, function (e) {
          try {
            var n = c.getQueryParam(location.href, e);
            n.length && (t[e] = n);
          } catch (e) {
            v.warn("get utm fail: " + e);
          }
        }), JSON.stringify(t);
      }, c.getQueryParam = function (t, e) {
        return e = e.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]"), t = c.decodeURIComponent(t), null === (t = new RegExp("[\\?&]" + e + "=([^&#]*)").exec(t)) || t && "string" != typeof t[1] && t[1].length ? "" : c.decodeURIComponent(t[1]);
      }, c.getUtmFromQuery = function (t) {
        var e = {};
        return c.each(y, function (n) {
          t[n] && (e[n] = t[n]);
        }), JSON.stringify(e);
      }, c.indexOf = function (t, e) {
        var n = t.indexOf;
        if (n) return n.call(t, e);
        for (var i = 0; i < t.length; i++) if (e === t[i]) return i;
        return -1;
      }, c.checkCalibration = function (t) {
        return t;
      }, c.isClickType = function (t) {
        return {
          tap: 1,
          longpress: 1,
          longtap: 1
        }[t];
      }, c.getCurrentTimeStamp = function () {
        return Date.now();
      }, c.getCurrentDate = function () {
        return new Date(Date.now());
      };
      var v = "object" === i(v) ? v : {};
      v.info = function () {
        if ("object" === ("undefined" == typeof console ? "undefined" : i(console)) && console.log && v.enabled) try {
          return arguments[0] = "[ThinkingData] Info: " + arguments[0], v.listener && v.listener(arguments[0]), console.log.apply(console, arguments);
        } catch (t) {
          v.listener && v.listener(arguments[0]), console.log("[ThinkingData] Info: " + arguments[0]);
        }
      }, v.warn = function () {
        if ("object" === ("undefined" == typeof console ? "undefined" : i(console)) && console.log && v.enabled) try {
          return arguments[0] = "[ThinkingData] Warning: " + arguments[0], console.warn.apply(console, arguments);
        } catch (t) {
          console.warn("[ThinkingData] Warning: " + arguments[0]);
        }
      };
      var _ = function () {
          function t() {
            a(this, t), this.config = {
              persistenceName: "thinkingdata",
              persistenceNameOld: "thinkingdata_mg"
            };
          }
          return s(t, [{
            key: "getConfig",
            value: function value() {
              return this.config;
            }
          }, {
            key: "initSdkConfig",
            value: function value() {}
          }, {
            key: "getStorage",
            value: function value(t, e, n) {
              if (t = localStorage.getItem(t), !e) return c.isJSONString(t) ? JSON.parse(t) : {};
              c.isJSONString(t) ? n(JSON.parse(t)) : n({});
            }
          }, {
            key: "setStorage",
            value: function value(t, e) {
              localStorage.setItem(t, e);
            }
          }, {
            key: "removeStorage",
            value: function value(t) {
              localStorage.removeItem(t);
            }
          }, {
            key: "_setSystemProxy",
            value: function value(t) {
              this._sysCallback = t;
            }
          }, {
            key: "getSystemInfo",
            value: function value(t) {
              var e = {
                mp_platform: "web",
                system: this._getOs(),
                screenWidth: window.screen.width,
                screenHeight: window.screen.height,
                systemLanguage: navigator.language
              };
              this._sysCallback && (e = c.extend(e, this._sysCallback(t))), t.success(e), t.complete();
            }
          }, {
            key: "_getOs",
            value: function value() {
              var t = navigator.userAgent;
              return /Windows/i.test(t) ? /Phone/.test(t) || /WPDesktop/.test(t) ? "Windows Phone" : "Windows" : /(iPhone|iPad|iPod)/.test(t) ? "iOS" : /Android/.test(t) ? "Android" : /(BlackBerry|PlayBook|BB10)/i.test(t) ? "BlackBerry" : /Mac/i.test(t) ? "MacOS" : /Linux/.test(t) ? "Linux" : /CrOS/.test(t) ? "ChromeOS" : "";
            }
          }, {
            key: "getNetworkType",
            value: function value(t) {
              t.complete();
            }
          }, {
            key: "onNetworkStatusChange",
            value: function value() {}
          }, {
            key: "request",
            value: function value(t) {
              var e = {},
                n = new XMLHttpRequest();
              if (n.open(t.method, t.url), t.header) for (var i in t.header) n.setRequestHeader(i, t.header[i]);
              return n.onreadystatechange = function () {
                4 === n.readyState && 200 === n.status ? (e.statusCode = 200, c.isJSONString(n.responseText) && (e.data = JSON.parse(n.responseText)), t.success(e)) : 200 !== n.status && (e.errMsg = "network error", t.fail(e));
              }, n.ontimeout = function () {
                e.errMsg = "timeout", t.fail(e);
              }, n.send(t.data), n;
            }
          }, {
            key: "initAutoTrackInstance",
            value: function value(t, e) {
              this.instance = t, this.autoTrack = e.autoTrack;
              var n = this;
              n.onPageShow(), n.autoTrack.appHide && n.instance.timeEvent("ta_page_hide"), "onvisibilitychange" in document && (document.onvisibilitychange = function () {
                document.hidden ? n.onPageHide(!0) : (n.onPageShow(), n.autoTrack.appHide && n.instance.timeEvent("ta_page_hide"));
              });
            }
          }, {
            key: "setGlobal",
            value: function value(t, e) {
              window[e] = t;
            }
          }, {
            key: "getAppOptions",
            value: function value() {}
          }, {
            key: "showToast",
            value: function value() {}
          }, {
            key: "onPageShow",
            value: function value() {
              var t;
              this.autoTrack.appShow && (t = {}, c.extend(t, this.autoTrack.properties), c.isFunction(this.autoTrack.callback) && c.extend(t, this.autoTrack.callback("appShow")), this.instance._internalTrack("ta_page_show", t));
            }
          }, {
            key: "onPageHide",
            value: function value(t) {
              var e;
              this.autoTrack.appHide && (e = {}, c.extend(e, this.autoTrack.properties), c.isFunction(this.autoTrack.callback) && c.extend(e, this.autoTrack.callback("appHide")), this.instance._internalTrack("ta_page_hide", e, new Date(), null, t));
            }
          }, {
            key: "setGlobalData",
            value: function value() {}
          }], [{
            key: "createInstance",
            value: function value() {
              return new t();
            }
          }]), t;
        }(),
        b = {
          data: 1,
          onLoad: 1,
          onShow: 1,
          onReady: 1,
          onPullDownRefresh: 1,
          onShareAppMessage: 1,
          onShareTimeline: 1,
          onReachBottom: 1,
          onPageScroll: 1,
          onResize: 1,
          onTabItemTap: 1,
          onHide: 1,
          onUnload: 1,
          onAddToFavorites: 1
        },
        k = function () {
          function t(e, n) {
            a(this, t), this.taInstance = e, this.config = n.autoTrack || {}, this.disablePresetList = n.disablePresetProperties || [], this.referrer = "Directly open", this.config.isPlugin ? (e.App = function () {
              App.apply(this, arguments);
            }, inension(e.Page)) : (e = App, App = this._initAppExtention(e), e = Page, Page = this._initPageExtension(e));
          }
          return s(t, [{
            key: "_initPageExtension",
            value: function value(t) {
              var e = this;
              return function (n) {
                var i = n.onShow,
                  r = n.onShareAppMessage,
                  a = n.onUnload,
                  o = n.onAddToFavorites;
                return n.onShow = function (t) {
                  e.onPageShow(), "function" == typeof i && i.call(this, t);
                }, "function" == typeof r && (n.onShareAppMessage = function (t) {
                  return t = r.call(this, t), e.onPageShare(t);
                }), n.onUnload = function () {
                  e.onPageUnload(), "function" == typeof a && a.call(this);
                }, n.onAddToFavorites = function () {
                  e.onPageAddToFavorites(), "function" == typeof o && o.call(this);
                }, e._handleClickProxy(n), t(n);
              };
            }
          }, {
            key: "_handleClickProxy",
            value: function value(t) {
              if (this.config.mpClick) {
                var e,
                  n = [];
                for (e in t) "function" != typeof t[e] || b[e] || n.push(e);
                for (var i = 0; i < n.length; i++) this.clickMethodProxy(t, n[i]);
              }
            }
          }, {
            key: "clickMethodProxy",
            value: function value(t, e) {
              var n = this,
                i = t[e];
              t[e] = function () {
                var t = i.call(this, arguments),
                  e = arguments[0];
                return c.isObject(e) && n._trackClickEvent(e), t;
              };
            }
          }, {
            key: "_trackClickEvent",
            value: function value(t) {
              var e = t.currentTarget || {},
                n = t.target || {};
              n.id && e.id && n.id !== e.id || (n = {}, (t = t.type) && c.isClickType(t) && (t = e.dataset || {}, this.disablePresetList.includes("#element_id") || (n["#element_id"] = e.id), this.disablePresetList.includes("#element_type") || (n["#element_type"] = t.type), this.disablePresetList.includes("#element_content") || (n["#element_content"] = t.content), this.disablePresetList.includes("#element_name") || (n["#element_name"] = t.name), this.disablePresetList.includes("#url_path") || (n.$url_path = this._getCurrentPath()), c.extend(n, this.config.properties), c.isFunction(this.config.callback) && c.extend(n, this.config.callback("mpClick")), this.taInstance._internalTrack("ta_mp_click", n)));
            }
          }, {
            key: "_initAppExtention",
            value: function value(t) {
              var e = this;
              return function (n) {
                var i = n.onLaunch,
                  r = n.onShow,
                  a = n.onHide;
                return n.onLaunch = function (t) {
                  e.onAppLaunch(t, this), "function" == typeof i && i.call(this, t);
                }, n.onShow = function (t) {
                  e.onAppShow(t), "function" == typeof r && r.call(this, t);
                }, n.onHide = function () {
                  e.onAppHide(), "function" == typeof a && a.call(this);
                }, t(n);
              };
            }
          }, {
            key: "onAppLaunch",
            value: function value(t, e) {
              this._setAutoTrackProperties(t), c.isUndefined(e) || (e[this.taInstance.name] = this.taInstance), this.config.appLaunch && (e = {}, this.disablePresetList.includes("#url_path") || t && t.path && (e["#url_path"] = this._getPath(t.path)), t && (this.disablePresetList.includes("#utm") || t.query && (e["#utm"] = c.getUtmFromQuery(t.query)), this.disablePresetList.includes("#start_reason") || (e["#start_reason"] = JSON.stringify(t))), c.extend(e, this.config.properties), c.isFunction(this.config.callback) && c.extend(e, this.config.callback("appLaunch")), this.taInstance._internalTrack("ta_mp_launch", e));
            }
          }, {
            key: "onAppShow",
            value: function value(t) {
              var e;
              this.config.appHide && this.taInstance.timeEvent("ta_mp_hide"), this._setAutoTrackProperties(t), this.config.appShow && (e = {}, this.disablePresetList.includes("#url_path") || t && t.path && (e["#url_path"] = this._getPath(t.path)), t && (this.disablePresetList.includes("#utm") || t.query && (e["#utm"] = c.getUtmFromQuery(t.query)), this.disablePresetList.includes("#start_reason") || (e["#start_reason"] = JSON.stringify(t))), c.extend(e, this.config.properties), c.isFunction(this.config.callback) && c.extend(e, this.config.callback("appShow")), this.taInstance._internalTrack("ta_mp_show", e));
            }
          }, {
            key: "onAppHide",
            value: function value() {
              var t;
              this.config.appHide && (t = {}, this.disablePresetList.includes("#url_path") || (t["#url_path"] = this._getCurrentPath()), c.extend(t, this.config.properties), c.isFunction(this.config.callback) && c.extend(t, this.config.callback("appHide")), this.taInstance._internalTrack("ta_mp_hide", t), this.taInstance.flush());
            }
          }, {
            key: "_getCurrentPath",
            value: function value() {
              var t = "Not to get";
              try {
                var e = getCurrentPages();
                t = e[e.length - 1].route;
              } catch (t) {
                v.info(t);
              }
              return t;
            }
          }, {
            key: "_setAutoTrackProperties",
            value: function value(t) {
              var e = {};
              this.disablePresetList.includes("#scene") || (e["#scene"] = t.scene), this.taInstance._setAutoTrackProperties(e);
            }
          }, {
            key: "_getPath",
            value: function value(t) {
              return "string" == typeof t ? t.replace(/^\//, "") : "Abnormal values";
            }
          }, {
            key: "_generateShareInfo",
            value: function value() {
              return JSON.stringify({
                distinctId: this.taInstance.getDistinctId()
              });
            }
          }, {
            key: "onPageShare",
            value: function value(t) {
              var e = c.isObject(t) ? t : {};
              return this.config.pageShare && (t = {}, this.disablePresetList.includes("#url_path") || (t["#url_path"] = this._getCurrentPath()), c.extend(t, this.config.properties), c.isFunction(this.config.callback) && c.extend(t, this.config.callback("pageShare")), this.taInstance._internalTrack("ta_mp_share", t), !c.isUndefined(e.path) && "" !== e.path || (e.path = this._getCurrentPath()), c.isString(e.path) && (-1 === e.path.indexOf("?") ? e.path = e.path + "?" : "&" !== e.path.slice(-1) && (e.path = e.path + "&"), e.path = e.path + "tdshare=" + encodeURIComponent(this._generateShareInfo()))), e;
            }
          }, {
            key: "onPageShow",
            value: function value() {
              var t, e;
              this.config.pageLeave && this.taInstance.timeEvent("ta_page_leave"), this.config.pageShow && (t = this._getCurrentPath(), e = {}, this.disablePresetList.includes("#url_path") || (e["#url_path"] = t || "The system did not get a value"), this.disablePresetList.includes("#referrer") || (e["#referrer"] = this.referrer), c.extend(e, this.config.properties), c.isFunction(this.config.callback) && c.extend(e, this.config.callback("pageShow")), this.referrer = t, this.taInstance._internalTrack("ta_mp_view", e));
            }
          }, {
            key: "onPageUnload",
            value: function value() {
              var t, e;
              this.config.pageLeave && (t = this._getCurrentPath(), e = {}, this.disablePresetList.includes("#url_path") || (e["#url_path"] = t || "The system did not get a value"), c.extend(e, this.config.properties), c.isFunction(this.config.callback) && c.extend(e, this.config.callback("pageLeave")), this.taInstance._internalTrack("ta_page_leave", e));
            }
          }, {
            key: "onPageAddToFavorites",
            value: function value() {
              var t, e;
              this.config.mpFavorite && (t = this._getCurrentPath(), e = {}, this.disablePresetList.includes("#url_path") || (e["#url_path"] = t || "The system did not get a value"), c.extend(e, this.config.properties), c.isFunction(this.config.callback) && c.extend(e, this.config.callback("mpFavorite")), this.taInstance._internalTrack("ta_add_favorite", e));
            }
          }]), t;
        }(),
        S = function () {
          function t(e, n, i) {
            var r = this;
            a(this, t), this.taInstance = e, this.config = n.autoTrack || {}, this.disablePresetList = n.disablePresetProperties || [], n = i.getLaunchOptionsSync(), this._onLaunch(n), this._onShow(n), this.startTracked = !0, i.onShow(function (t) {
              r._onShow(t);
            }), i.onHide(function () {
              var t;
              r.startTracked = !1, r.config.appHide && (t = {}, c.extend(t, r.config.properties), c.isFunction(r.config.callback) && c.extend(t, r.config.callback("appHide")), r.taInstance._internalTrack("ta_mg_hide", t), r.taInstance.flush());
            });
          }
          return s(t, [{
            key: "_onLaunch",
            value: function value(t) {
              var e;
              this.disablePresetList.includes("#scene") || t && t.scene && this.taInstance._setAutoTrackProperties({
                "#scene": t.scene
              }), this.config.appLaunch && (e = {}, c.extend(e, this.config.properties), c.isFunction(this.config.callback) && c.extend(e, this.config.callback("appLaunch")), this.disablePresetList.includes("#start_reason") || t && (e["#start_reason"] = JSON.stringify(t)), this.taInstance._internalTrack("ta_mg_launch", e));
            }
          }, {
            key: "_onShow",
            value: function value(t) {
              var e;
              this.startTracked || (this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), this.config.appShow && (e = {}, c.extend(e, this.config.properties), c.isFunction(this.config.callback) && c.extend(e, this.config.callback("appShow")), this.disablePresetList.includes("#start_reason") || t && (e["#start_reason"] = JSON.stringify(t)), this.taInstance._internalTrack("ta_mg_show", e)));
            }
          }]), t;
        }(),
        w = function () {
          function t(e, n, i) {
            a(this, t), this.api = e, this.config = n, this._config = i;
          }
          return s(t, [{
            key: "getConfig",
            value: function value() {
              return this.config;
            }
          }, {
            key: "initSdkConfig",
            value: function value() {}
          }, {
            key: "getStorage",
            value: function value(t, e, n) {
              if (e) this.api.getStorage({
                key: t,
                success: function success(t) {
                  t = c.isJSONString(t.data) ? JSON.parse(t.data) : {}, n(t);
                },
                fail: function fail() {
                  v.warn("getStorage faild"), n({});
                }
              });else try {
                if ("dd_mp" === this._config.platform || "ali_mp" === this._config.platform || "ali_mg" === this._config.platform) {
                  var i = this.api.getStorageSync({
                    key: t
                  });
                  return c.isJSONString(i.data) ? JSON.parse(i.data) : {};
                }
                return i = this.api.getStorageSync(t), c.isJSONString(i) ? JSON.parse(i) : {};
              } catch (t) {
                return {};
              }
            }
          }, {
            key: "setStorage",
            value: function value(t, e) {
              try {
                "ali_mp" === this._config.platform || "tb_mp" === this._config.platform || "dd_mp" === this._config.platform || "ali_mg" === this._config.platform ? this.api.setStorageSync({
                  key: t,
                  data: e
                }) : this.api.setStorageSync(t, e);
              } catch (t) {}
            }
          }, {
            key: "removeStorage",
            value: function value(t) {
              try {
                c.isFunction(this.api.removeStorage) ? this.api.removeStorage({
                  key: t
                }) : c.isFunction(this.api.deleteStorage) && this.api.deleteStorage({
                  key: t
                });
              } catch (t) {}
            }
          }, {
            key: "_getPlatform",
            value: function value() {
              return "";
            }
          }, {
            key: "getSystemInfo",
            value: function value(t) {
              var e = this._config.mpPlatform,
                n = this;
              this.api.getSystemInfo({
                success: function success(i) {
                  var r;
                  c.isFunction(e) ? i.mp_platform = e(i) : i.mp_platform = e, "ali_mp" !== n._config.platform && "ali_mg" !== n._config.platform && "kuaishou_mp" !== n._config.platform && "kuaishou_mg" !== n._config.platform || (i.system = i.platform + " " + i.system), "wechat_mp" === n._config.platform || "wechat_mg" === n._config.platform ? (r = n.api.getAccountInfoSync(), i.appVersion = r.miniProgram.version) : "tt_mg" !== n._config.platform && "tt_mg" !== n._config.platform || (i.appVersion = n.api.getEnvInfoSync().microapp.mpVersion), t.success(i), "wechat" === e && t.complete();
                },
                complete: function complete() {
                  t.complete();
                }
              });
            }
          }, {
            key: "getNetworkType",
            value: function value(t) {
              c.isFunction(this.api.getNetworkType) ? this.api.getNetworkType({
                success: function success(e) {
                  t.success(e);
                },
                complete: function complete() {
                  t.complete();
                }
              }) : (t.success({}), t.complete());
            }
          }, {
            key: "onNetworkStatusChange",
            value: function value(t) {
              c.isFunction(this.api.onNetworkStatusChange) ? this.api.onNetworkStatusChange(t) : t({});
            }
          }, {
            key: "request",
            value: function value(t) {
              if ("ali_mp" !== this._config.platform && "dd_mp" !== this._config.platform && "ali_mg" !== this._config.platform) return this.api.request(t);
              var e = c.extend({}, t);
              return e.headers = t.header, e.header = void 0, e.success = function (e) {
                e.statusCode = e.status, t.success(e);
              }, e.fail = function (e) {
                e.errMsg = e.errorMessage, t.fail(e);
              }, "dd_mp" === this._config.platform ? this.api.httpRequest(e) : this.api.request(e);
            }
          }, {
            key: "initAutoTrackInstance",
            value: function value(t, e) {
              return c.isObject(e.autoTrack) && (e.autoTrack.isPlugin = e.is_plugin), new (this._config.mp ? k : S)(t, e, this.api);
            }
          }, {
            key: "setGlobal",
            value: function value(t, e) {
              this._config.mp ? v.warn("ThinkingAnalytics: we do not set global name for TA instance when you do not enable auto track.") : "ali_mg" !== this._config.platform && (GameGlobal[e] = t);
            }
          }, {
            key: "getAppOptions",
            value: function value(t) {
              var e = {};
              try {
                e = this.api.getLaunchOptionsSync();
              } catch (t) {
                v.warn("Cannot get launch options.");
              }
              if (c.isFunction(t)) try {
                this._config.mp ? this.api.onAppShow(t) : this.api.onShow(t);
              } catch (t) {
                v.warn("Cannot register onShow callback.");
              }
              return e;
            }
          }, {
            key: "showToast",
            value: function value(t) {
              var e;
              c.isFunction(this.api.showToast) && (e = {
                title: t
              }, "dd_mp" !== this._config.platform && "ali_mp" !== this._config.platform || (e.content = t), this.api.showToast(e));
            }
          }, {
            key: "setGlobalData",
            value: function value(t) {
              "wechat_mg" === this._config.platform ? GameGlobal && (GameGlobal.tdanalytics2024 = t) : "ali_mp" === this._config.platform ? n.tdanalytics2024 = t : "tt_mp" === this._config.platform || "kuaishou_mp" === this._config.platform ? this.api.tdanalytics2024 = t : globalThis.tdanalytics2024 = t;
            }
          }], [{
            key: "createInstance",
            value: function value() {
              return this._createInstance("R_CURRENT_PLATFORM");
            }
          }, {
            key: "_createInstance",
            value: function value(e) {
              switch (e) {
                case "wechat_mp":
                  return new t(wx, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_wechat",
                    plat: "wx"
                  }, {
                    mpPlatform: "wechat",
                    mp: !0,
                    platform: e
                  });
                case "wechat_mg":
                  return new t(wx, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_wechat_game",
                    plat: "wx"
                  }, {
                    mpPlatform: "wechat",
                    platform: e
                  });
                case "qq_mp":
                  return new t(qq, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qq"
                  }, {
                    mpPlatform: "qq",
                    mp: !0,
                    platform: e
                  });
                case "qq_mg":
                  return new t(qq, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qq_game"
                  }, {
                    mpPlatform: "qq",
                    platform: e
                  });
                case "baidu_mp":
                  return new t(swan, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_swan"
                  }, {
                    mpPlatform: function mpPlatform(t) {
                      return t.host;
                    },
                    mp: !0,
                    platform: e
                  });
                case "baidu_mg":
                  return new t(swan, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_swan_game"
                  }, {
                    mpPlatform: function mpPlatform(t) {
                      return t.host;
                    },
                    platform: e
                  });
                case "tt_mg":
                  return new t(tt, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_tt_game"
                  }, {
                    mpPlatform: function mpPlatform(t) {
                      return t.appName;
                    },
                    platform: e
                  });
                case "tt_mp":
                  return new t(tt, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_tt"
                  }, {
                    mpPlatform: function mpPlatform(t) {
                      return t.appName;
                    },
                    mp: !0,
                    platform: e
                  });
                case "ali_mp":
                  return new t(my, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_ali"
                  }, {
                    mpPlatform: function mpPlatform(t) {
                      return t.app;
                    },
                    mp: !0,
                    platform: e
                  });
                case "ali_mg":
                  return new t(my, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_ali_game"
                  }, {
                    mpPlatform: function mpPlatform(t) {
                      return t.app;
                    },
                    platform: e
                  });
                case "dd_mp":
                  return new t(dd, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_dd"
                  }, {
                    mpPlatform: "dingding",
                    mp: !0,
                    platform: e
                  });
                case "bl_mg":
                  return new t(bl, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_mg"
                  }, {
                    mpPlatform: "bilibili",
                    platform: e
                  });
                case "kuaishou_mp":
                  return new t(ks, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_kuaishou"
                  }, {
                    mpPlatform: "kuaishou",
                    mp: !0,
                    platform: e
                  });
                case "kuaishou_mg":
                  return new t(ks, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_kuaishou"
                  }, {
                    mpPlatform: "kuaishou",
                    platform: e
                  });
                case "qh360_mg":
                  return new t(qh, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qh360"
                  }, {
                    mpPlatform: "qh360",
                    platform: e
                  });
                case "tb_mp":
                  return new t(my, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_tb"
                  }, {
                    mpPlatform: "tb",
                    mp: !0,
                    platform: e
                  });
                case "jd_mp":
                  return new t(jd, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_jd"
                  }, {
                    mpPlatform: "jd",
                    mp: !0,
                    platform: e
                  });
                case "qh360_mp":
                  return new t(qh, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qh360"
                  }, {
                    mpPlatform: "qh360",
                    mp: !0,
                    platform: e
                  });
                case "WEB":
                  return new _.createInstance();
              }
            }
          }]), t;
        }(),
        A = function t(e, n) {
          var i = this;
          a(this, t), this.taInstance = e, this.config = n || {}, this.config.appShow && this.taInstance._internalTrack("ta_mg_show"), this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), qg.onShow(function () {
            var t;
            i.config.appHide && i.taInstance.timeEvent("ta_mg_hide"), i.config.appShow && (t = {}, c.extend(t, i.config.properties), c.isFunction(i.config.callback) && c.extend(t, i.config.callback("appShow")), i.taInstance._internalTrack("ta_mg_show"));
          }), qg.onHide(function () {
            var t;
            i.config.appHide && (t = {}, c.extend(t, i.config.properties), c.isFunction(i.config.callback) && c.extend(t, i.config.callback("appHide")), i.taInstance._internalTrack("ta_mg_hide"));
          });
        },
        I = function () {
          function t() {
            a(this, t), this.config = {
              persistenceName: "thinkingdata",
              persistenceNameOld: "thinkingdata_qg_vivo_game",
              asyncPersistence: !0
            };
          }
          return s(t, [{
            key: "getConfig",
            value: function value() {
              return this.config || {};
            }
          }, {
            key: "initSdkConfig",
            value: function value() {}
          }, {
            key: "getStorage",
            value: function value(t, e, n) {
              if (!e) return e = qg.getStorageSync({
                key: t
              }), c.isJSONString(e) ? JSON.parse(e) : {};
              qg.getStorage({
                key: t,
                success: function success(t) {
                  t = c.isJSONString(t) ? JSON.parse(t) : {}, n(t);
                },
                fail: function fail() {
                  n({});
                }
              });
            }
          }, {
            key: "setStorage",
            value: function value(t, e) {
              qg.setStorage({
                key: t,
                value: e
              });
            }
          }, {
            key: "removeStorage",
            value: function value(t) {
              qg.deleteStorage({
                key: t
              });
            }
          }, {
            key: "getSystemInfo",
            value: function value(t) {
              qg.getSystemInfo({
                success: function success(e) {
                  var n = e,
                    i = [e.osType, e.osVersionName].join(" ");
                  n.brand = e.manufacturer, n.system = i, n.mp_platform = "vivo_qg", t.success(n);
                },
                complete: function complete() {
                  t.complete();
                }
              });
            }
          }, {
            key: "getNetworkType",
            value: function value(t) {
              qg.getNetworkType({
                success: function success(e) {
                  var n = e;
                  n.networkType = e.type, t.success(n);
                },
                complete: function complete() {
                  t.complete();
                }
              });
            }
          }, {
            key: "onNetworkStatusChange",
            value: function value(t) {
              qg.subscribeNetworkStatus({
                callback: function callback(e) {
                  var n = e;
                  n.networkType = e.type, t(n);
                }
              });
            }
          }, {
            key: "request",
            value: function value(t) {
              return qg.request({
                url: t.url,
                data: t.data,
                method: t.method,
                header: t.header,
                success: function success(e) {
                  t.success(e);
                },
                fail: function fail(e) {
                  t.fail(e);
                }
              });
            }
          }, {
            key: "initAutoTrackInstance",
            value: function value(t, e) {
              return new A(t, e.autoTrack);
            }
          }, {
            key: "setGlobal",
            value: function value(t, e) {
              globalThis[e] = t;
            }
          }, {
            key: "getAppOptions",
            value: function value() {
              return {};
            }
          }, {
            key: "showToast",
            value: function value(t) {
              qg.showToast({
                message: t,
                duration: 0
              });
            }
          }, {
            key: "setGlobalData",
            value: function value() {}
          }], [{
            key: "createInstance",
            value: function value() {
              return new t();
            }
          }]), t;
        }(),
        P = function t(e, n, i) {
          var r = this;
          a(this, t), this.taInstance = e, this.config = n || {}, this.config.appShow && (n = {}, c.extend(n, this.config.properties), c.isFunction(this.config.callback) && c.extend(n, this.config.callback("appShow")), this.taInstance._internalTrack("ta_mg_show", n)), this.config.appHide && this.taInstance.timeEvent("ta_mg_hide"), i.onShow(function () {
            var t;
            r.config.appHide && r.taInstance.timeEvent("ta_mg_hide"), r.config.appShow && (t = {}, c.extend(t, r.config.properties), c.isFunction(r.config.callback) && c.extend(t, r.config.callback("appShow")), r.taInstance._internalTrack("ta_mg_show", t));
          }), i.onHide(function () {
            var t;
            r.config.appHide && (t = {}, c.extend(t, r.config.properties), c.isFunction(r.config.callback) && c.extend(t, r.config.callback("appHide")), r.taInstance._internalTrack("ta_mg_hide", t));
          });
        },
        C = function () {
          function t(e, n, i) {
            a(this, t), this.api = e, this.config = n, this._config = i;
          }
          return s(t, [{
            key: "getConfig",
            value: function value() {
              return this.config || {};
            }
          }, {
            key: "initSdkConfig",
            value: function value() {}
          }, {
            key: "getStorage",
            value: function value(t, e, n) {
              if (t = localStorage.getItem(t), !e) return c.isJSONString(t) ? JSON.parse(t) : {};
              c.isJSONString(t) ? n(JSON.parse(t)) : n({});
            }
          }, {
            key: "setStorage",
            value: function value(t, e) {
              localStorage.setItem(t, e);
            }
          }, {
            key: "removeStorage",
            value: function value(t) {
              localStorage.removeItem(t);
            }
          }, {
            key: "getSystemInfo",
            value: function value(t) {
              var e = this._config.mpPlatform;
              this.api.getSystemInfo({
                success: function success(n) {
                  n.mp_platform = e, t.success(n);
                },
                complete: function complete() {
                  t.complete();
                }
              });
            }
          }, {
            key: "getNetworkType",
            value: function value(t) {
              this.api.getNetworkType({
                success: function success(e) {
                  t.success(e);
                },
                complete: function complete() {
                  t.complete();
                }
              });
            }
          }, {
            key: "onNetworkStatusChange",
            value: function value(t) {
              this.api.onNetworkStatusChange({
                callback: function callback(e) {
                  t(e);
                }
              });
            }
          }, {
            key: "request",
            value: function value(t) {
              var e = {},
                n = new XMLHttpRequest();
              if (n.open(t.method, t.url), t.header) for (var i in t.header) n.setRequestHeader(i, t.header[i]);
              return n.onreadystatechange = function () {
                4 === n.readyState && 200 === n.status ? (e.statusCode = 200, c.isJSONString(n.responseText) && (e.data = JSON.parse(n.responseText)), t.success(e)) : 200 !== n.status && (e.errMsg = "network error", t.fail(e));
              }, n.ontimeout = function () {
                e.errMsg = "timeout", t.fail(e);
              }, n.send(t.data), n;
            }
          }, {
            key: "initAutoTrackInstance",
            value: function value(t, e) {
              return new P(t, e.autoTrack, this.api);
            }
          }, {
            key: "setGlobal",
            value: function value(t, e) {
              globalThis[e] = t;
            }
          }, {
            key: "getAppOptions",
            value: function value() {
              return this.api.getLaunchOptionsSync();
            }
          }, {
            key: "showToast",
            value: function value(t) {
              this.api.showToast({
                title: t,
                icon: "none",
                duration: 2e3
              });
            }
          }, {
            key: "setGlobalData",
            value: function value() {}
          }], [{
            key: "createInstance",
            value: function value() {
              return this._createInstance("R_CURRENT_PLATFORM");
            }
          }, {
            key: "_createInstance",
            value: function value(e) {
              switch (e) {
                case "oppo":
                  return new t(qg, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qg_oppo_game"
                  }, {
                    mpPlatform: "oppo_qg"
                  });
                case "huawei":
                  return new t(hbs, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qg_huawei_game"
                  }, {
                    mpPlatform: "huawei_qg"
                  });
                case "mz":
                  return new t(qg, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qg_mz_game"
                  }, {
                    mpPlatform: "mz"
                  });
                case "xiaomi":
                  return new t(qg, {
                    persistenceName: "thinkingdata",
                    persistenceNameOld: "thinkingdata_qg"
                  }, {
                    mpPlatform: "xiaomi"
                  });
              }
            }
          }]), t;
        }(),
        T = function (t) {
          var e,
            n = Object.prototype,
            i = n.hasOwnProperty,
            r = Object.defineProperty || function (t, e, n) {
              t[e] = n.value;
            },
            a = "function" == typeof Symbol ? Symbol : {},
            o = a.iterator || "@@iterator",
            s = a.asyncIterator || "@@asyncIterator",
            c = a.toStringTag || "@@toStringTag";
          function u(t, e, n) {
            return Object.defineProperty(t, e, {
              value: n,
              enumerable: !0,
              configurable: !0,
              writable: !0
            }), t[e];
          }
          try {
            u({}, "");
          } catch (n) {
            u = function u(t, e, n) {
              return t[e] = n;
            };
          }
          function l(t, n, i, a) {
            var o, s, c, u;
            return n = n && n.prototype instanceof y ? n : y, n = Object.create(n.prototype), a = new P(a || []), r(n, "_invoke", {
              value: (o = t, s = i, c = a, u = p, function (t, n) {
                if (u === d) throw new Error("Generator is already running");
                if (u === g) {
                  if ("throw" === t) throw n;
                  return {
                    value: e,
                    done: !0
                  };
                }
                for (c.method = t, c.arg = n;;) {
                  var i = c.delegate;
                  if (i) {
                    var r = function t(n, i) {
                      var r,
                        a = i.method;
                      return (r = n.iterator[a]) === e ? (i.delegate = null, "throw" === a && n.iterator.return && (i.method = "return", i.arg = e, t(n, i), "throw" === i.method) || "return" !== a && (i.method = "throw", i.arg = new TypeError("The iterator does not provide a '" + a + "' method")), m) : "throw" === (r = h(r, n.iterator, i.arg)).type ? (i.method = "throw", i.arg = r.arg, i.delegate = null, m) : (r = r.arg) ? r.done ? (i[n.resultName] = r.value, i.next = n.nextLoc, "return" !== i.method && (i.method = "next", i.arg = e), i.delegate = null, m) : r : (i.method = "throw", i.arg = new TypeError("iterator result is not an object"), i.delegate = null, m);
                    }(i, c);
                    if (r) {
                      if (r === m) continue;
                      return r;
                    }
                  }
                  if ("next" === c.method) c.sent = c._sent = c.arg;else if ("throw" === c.method) {
                    if (u === p) throw u = g, c.arg;
                    c.dispatchException(c.arg);
                  } else "return" === c.method && c.abrupt("return", c.arg);
                  if (u = d, "normal" === (r = h(o, s, c)).type) {
                    if (u = c.done ? g : f, r.arg !== m) return {
                      value: r.arg,
                      done: c.done
                    };
                  } else "throw" === r.type && (u = g, c.method = "throw", c.arg = r.arg);
                }
              })
            }), n;
          }
          function h(t, e, n) {
            try {
              return {
                type: "normal",
                arg: t.call(e, n)
              };
            } catch (t) {
              return {
                type: "throw",
                arg: t
              };
            }
          }
          t.wrap = l;
          var p = "suspendedStart",
            f = "suspendedYield",
            d = "executing",
            g = "completed",
            m = {};
          function y() {}
          function v() {}
          function _() {}
          var b = {};
          u(b, o, function () {
            return this;
          }), (a = (a = Object.getPrototypeOf) && a(a(C([])))) && a !== n && i.call(a, o) && (b = a);
          var k = _.prototype = y.prototype = Object.create(b);
          function S(t) {
            ["next", "throw", "return"].forEach(function (e) {
              u(t, e, function (t) {
                return this._invoke(e, t);
              });
            });
          }
          function w(t, e) {
            var n;
            r(this, "_invoke", {
              value: function value(r, a) {
                function o() {
                  return new e(function (n, o) {
                    !function n(r, a, o, s) {
                      if ("throw" !== (r = h(t[r], t, a)).type) {
                        var c = r.arg;
                        return (a = c.value) && "object" == _typeof2(a) && i.call(a, "__await") ? e.resolve(a.__await).then(function (t) {
                          n("next", t, o, s);
                        }, function (t) {
                          n("throw", t, o, s);
                        }) : e.resolve(a).then(function (t) {
                          c.value = t, o(c);
                        }, function (t) {
                          return n("throw", t, o, s);
                        });
                      }
                      s(r.arg);
                    }(r, a, n, o);
                  });
                }
                return n = n ? n.then(o, o) : o();
              }
            });
          }
          function A(t) {
            var e = {
              tryLoc: t[0]
            };
            1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e);
          }
          function I(t) {
            var e = t.completion || {};
            e.type = "normal", delete e.arg, t.completion = e;
          }
          function P(t) {
            this.tryEntries = [{
              tryLoc: "root"
            }], t.forEach(A, this), this.reset(!0);
          }
          function C(t) {
            if (null != t) {
              if (n = t[o]) return n.call(t);
              if ("function" == typeof t.next) return t;
              if (!isNaN(t.length)) {
                var n,
                  r = -1;
                return (n = function n() {
                  for (; ++r < t.length;) if (i.call(t, r)) return n.value = t[r], n.done = !1, n;
                  return n.value = e, n.done = !0, n;
                }).next = n;
              }
            }
            throw new TypeError(_typeof2(t) + " is not iterable");
          }
          return r(k, "constructor", {
            value: v.prototype = _,
            configurable: !0
          }), r(_, "constructor", {
            value: v,
            configurable: !0
          }), v.displayName = u(_, c, "GeneratorFunction"), t.isGeneratorFunction = function (t) {
            return !!(t = "function" == typeof t && t.constructor) && (t === v || "GeneratorFunction" === (t.displayName || t.name));
          }, t.mark = function (t) {
            return Object.setPrototypeOf ? Object.setPrototypeOf(t, _) : (t.__proto__ = _, u(t, c, "GeneratorFunction")), t.prototype = Object.create(k), t;
          }, t.awrap = function (t) {
            return {
              __await: t
            };
          }, S(w.prototype), u(w.prototype, s, function () {
            return this;
          }), t.AsyncIterator = w, t.async = function (e, n, i, r, a) {
            void 0 === a && (a = Promise);
            var o = new w(l(e, n, i, r), a);
            return t.isGeneratorFunction(n) ? o : o.next().then(function (t) {
              return t.done ? t.value : o.next();
            });
          }, S(k), u(k, c, "Generator"), u(k, o, function () {
            return this;
          }), u(k, "toString", function () {
            return "[object Generator]";
          }), t.keys = function (t) {
            var e,
              n = Object(t),
              i = [];
            for (e in n) i.push(e);
            return i.reverse(), function t() {
              for (; i.length;) {
                var e = i.pop();
                if (e in n) return t.value = e, t.done = !1, t;
              }
              return t.done = !0, t;
            };
          }, t.values = C, P.prototype = {
            constructor: P,
            reset: function reset(t) {
              if (this.prev = 0, this.next = 0, this.sent = this._sent = e, this.done = !1, this.delegate = null, this.method = "next", this.arg = e, this.tryEntries.forEach(I), !t) for (var n in this) "t" === n.charAt(0) && i.call(this, n) && !isNaN(+n.slice(1)) && (this[n] = e);
            },
            stop: function stop() {
              this.done = !0;
              var t = this.tryEntries[0].completion;
              if ("throw" === t.type) throw t.arg;
              return this.rval;
            },
            dispatchException: function dispatchException(t) {
              if (this.done) throw t;
              var n = this;
              function r(i, r) {
                return s.type = "throw", s.arg = t, n.next = i, r && (n.method = "next", n.arg = e), !!r;
              }
              for (var a = this.tryEntries.length - 1; 0 <= a; --a) {
                var o = this.tryEntries[a],
                  s = o.completion;
                if ("root" === o.tryLoc) return r("end");
                if (o.tryLoc <= this.prev) {
                  var c = i.call(o, "catchLoc"),
                    u = i.call(o, "finallyLoc");
                  if (c && u) {
                    if (this.prev < o.catchLoc) return r(o.catchLoc, !0);
                    if (this.prev < o.finallyLoc) return r(o.finallyLoc);
                  } else if (c) {
                    if (this.prev < o.catchLoc) return r(o.catchLoc, !0);
                  } else {
                    if (!u) throw new Error("try statement without catch or finally");
                    if (this.prev < o.finallyLoc) return r(o.finallyLoc);
                  }
                }
              }
            },
            abrupt: function abrupt(t, e) {
              for (var n = this.tryEntries.length - 1; 0 <= n; --n) {
                var r = this.tryEntries[n];
                if (r.tryLoc <= this.prev && i.call(r, "finallyLoc") && this.prev < r.finallyLoc) {
                  var a = r;
                  break;
                }
              }
              a && ("break" === t || "continue" === t) && a.tryLoc <= e && e <= a.finallyLoc && (a = null);
              var o = a ? a.completion : {};
              return o.type = t, o.arg = e, a ? (this.method = "next", this.next = a.finallyLoc, m) : this.complete(o);
            },
            complete: function complete(t, e) {
              if ("throw" === t.type) throw t.arg;
              return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), m;
            },
            finish: function finish(t) {
              for (var e = this.tryEntries.length - 1; 0 <= e; --e) {
                var n = this.tryEntries[e];
                if (n.finallyLoc === t) return this.complete(n.completion, n.afterLoc), I(n), m;
              }
            },
            catch: function _catch(t) {
              for (var e = this.tryEntries.length - 1; 0 <= e; --e) {
                var n = this.tryEntries[e];
                if (n.tryLoc === t) {
                  var i,
                    r = n.completion;
                  return "throw" === r.type && (i = r.arg, I(n)), i;
                }
              }
              throw new Error("illegal catch attempt");
            },
            delegateYield: function delegateYield(t, n, i) {
              return this.delegate = {
                iterator: C(t),
                resultName: n,
                nextLoc: i
              }, "next" === this.method && (this.arg = e), m;
            }
          }, t;
        }("object" == _typeof2(e) ? e.exports : {});
      try {
        regeneratorRuntime = T;
      } catch (Y) {
        "object" == (typeof globalThis === "undefined" ? "undefined" : _typeof2(globalThis)) && (globalThis.regeneratorRuntime = T);
      }
      var O = function () {
          function e() {
            a(this, e), this.config = {
              persistenceName: "thinkingdata",
              persistenceNameOld: "thinkingdata_tt_game"
            };
            var n = t("@tbmp/mp-cloud-sdk");
            this.cloud = new n.Cloud();
          }
          var n, i;
          return s(e, [{
            key: "initSdkConfig",
            value: function value(t) {
              this.initConfig = t, this.cloud.init({
                env: this.initConfig.cloudEnv
              });
            }
          }, {
            key: "getConfig",
            value: function value() {
              return this.config || {};
            }
          }, {
            key: "getStorage",
            value: function value(t, e, n) {
              if (!e) return e = my.getStorageSync({
                key: t
              }), c.isObject(e) && e.data ? JSON.parse(e.data) : {};
              my.getStorage({
                key: t,
                success: function success(t) {
                  t = c.isJSONString(t) ? JSON.parse(t) : {}, n(t);
                },
                fail: function fail() {
                  n({});
                }
              });
            }
          }, {
            key: "setStorage",
            value: function value(t, e) {
              try {
                my.setStorageSync({
                  key: t,
                  data: e
                });
              } catch (t) {}
            }
          }, {
            key: "removeStorage",
            value: function value(t) {
              try {
                my.removeStorage({
                  key: t
                });
              } catch (t) {}
            }
          }, {
            key: "getSystemInfo",
            value: function value(t) {
              my.getSystemInfo({
                success: function success(e) {
                  e.system = e.system + " " + e.version, e.systemLanguage = e.language, e.mp_platform = "tb", t.success(e);
                },
                complete: function complete() {
                  t.complete();
                }
              });
            }
          }, {
            key: "getNetworkType",
            value: function value(t) {
              my.getNetworkType({
                success: function success(e) {
                  t.success(e);
                },
                complete: function complete() {
                  t.complete();
                }
              });
            }
          }, {
            key: "onNetworkStatusChange",
            value: function value(t) {
              my.onNetworkStatusChange(t);
            }
          }, {
            key: "request",
            value: (i = _regeneratorRuntime2().mark(function t(e) {
              var n;
              return _regeneratorRuntime2().wrap(function (t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return t.prev = 0, (n = {}).path = this.getUrlPath(e.url), n.method = e.method, n.headers = e.header, n.exts = {
                      cloudAppId: this.initConfig.cloudAppId,
                      domain: this.initConfig.serverUrl
                    }, "GET" === e.method ? n.params = {
                      appid: this.initConfig.appId
                    } : "POST" === e.method && (n.body = e.data), t.next = 9, this.cloud.application.httpRequest(n);
                  case 9:
                    (n = t.sent) ? e.success(JSON.parse(n)) : e.fail({
                      errMsg: "error"
                    }), t.next = 16;
                    break;
                  case 13:
                    t.prev = 13, t.t0 = t.catch(0), e.fail({
                      errMsg: t.t0
                    });
                  case 16:
                  case "end":
                    return t.stop();
                }
              }, t, this, [[0, 13]]);
            }), n = function n() {
              var t = this,
                e = arguments;
              return new Promise(function (n, a) {
                var o = i.apply(t, e);
                function s(t) {
                  r(o, n, a, s, c, "next", t);
                }
                function c(t) {
                  r(o, n, a, s, c, "throw", t);
                }
                s(void 0);
              });
            }, function (t) {
              return n.apply(this, arguments);
            })
          }, {
            key: "getUrlPath",
            value: function value(t) {
              return t.includes("sync_xcx") ? "/sync_xcx" : t.includes("data_debug") ? "/data_debug" : t.includes("config") ? "/config" : void 0;
            }
          }, {
            key: "initAutoTrackInstance",
            value: function value() {}
          }, {
            key: "setGlobal",
            value: function value() {}
          }, {
            key: "getAppOptions",
            value: function value() {
              return {};
            }
          }, {
            key: "showToast",
            value: function value(t) {
              my.showToast({
                content: t,
                duration: 3e3
              });
            }
          }, {
            key: "setGlobalData",
            value: function value() {}
          }], [{
            key: "createInstance",
            value: function value() {
              return new e();
            }
          }]), e;
        }(),
        E = function () {
          function t() {
            a(this, t);
          }
          return s(t, null, [{
            key: "createInstance",
            value: function value() {
              var t = Object.freeze({
                WECHAT_GAME: 104,
                QQ_PLAY: 105,
                BAIDU_GAME: 107,
                VIVO_GAME: 108,
                OPPO_GAME: 109,
                HUAWEI_GAME: 110,
                XIAOMI_GAME: 111,
                BYTEDANCE_GAME: 117,
                QTT_GAME: 116,
                LINKSURE: 119,
                ALI_GAME: 113,
                WECHAT_MINI_GAME: "WECHAT_GAME",
                BAIDU_MINI_GAME: "BAIDU_MINI_GAME",
                XIAOMI_QUICK_GAME: "XIAOMI_QUICK_GAME",
                OPPO_MINI_GAME: "OPPO_MINI_GAME",
                VIVO_MINI_GAME: "VIVO_MINI_GAME",
                HUAWEI_QUICK_GAME: "HUAWEI_QUICK_GAME",
                BYTEDANCE_MINI_GAME: "BYTEDANCE_MINI_GAME",
                QTT_MINI_GAME: "QTT_MINI_GAME",
                LINKSURE_MINI_GAME: "LINKSURE_MINI_GAME",
                ALIPAY_MINI_GAME: "ALIPAY_MINI_GAME",
                TAOBAO_MINI_GAME: "TAOBAO_MINI_GAME"
              });
              if (cc.sys.platform === t.WECHAT_GAME || cc.sys.platform === t.WECHAT_MINI_GAME) return w._createInstance("wechat_mg");
              if (cc.sys.platform === t.BAIDU_GAME || cc.sys.platform === t.BAIDU_MIN_GAME) return w._createInstance("baidu_mg");
              if (cc.sys.platform === t.VIVO_GAME || cc.sys.platform === t.VIVO_MINI_GAME) return I.createInstance();
              if (cc.sys.platform === t.QQ_PLAY) return w._createInstance("qq_mg");
              if (cc.sys.platform === t.OPPO_GAME || cc.sys.platform === t.OPPO_MINI_GAME) return C._createInstance("oppo");
              if (cc.sys.platform === t.HUAWEI_GAME || cc.sys.platform === t.HUAWEI_QUICK_GAME) return C._createInstance("huawei");
              if (cc.sys.platform === t.XIAOMI_GAME || cc.sys.platform === t.XIAOMI_QUICK_GAME) return C._createInstance("xiaomi");
              if (cc.sys.platform === t.BYTEDANCE_GAME || cc.sys.platform === t.BYTEDANCE_MINI_GAME) return w._createInstance("tt_mg");
              if (cc.sys.platform === t.ALI_GAME || cc.sys.platform === t.ALIPAY_MINI_GAME) return w._createInstance("ali_mg");
              if (cc.sys.platform === t.TAOBAO_MINI_GAME) return O.createInstance();
              var e = _.createInstance();
              return e._sysCallback = function () {
                return {
                  system: cc.sys.os.replace(" ", "") + " " + cc.sys.osVersion
                };
              }, e.getNetworkType = function (t) {
                var e = {};
                switch (cc.sys.getNetworkType()) {
                  case cc.sys.NetworkType.LAN:
                    e.networkType = "WIFI";
                    break;
                  case cc.sys.NetworkType.WWAN:
                    e.networkType = "WWAN";
                    break;
                  default:
                    e.networkType = "NONE";
                }
                t.success(e), t.complete();
              }, e.getSystemInfo = function (t) {
                var n = {
                  mp_platform: cc.sys.platform.toString(),
                  system: e._getOs(),
                  screenWidth: window.screen.width,
                  screenHeight: window.screen.height
                };
                e._sysCallback && (n = c.extend(n, e._sysCallback(t))), t.success(n), t.complete();
              }, e;
            }
          }]), t;
        }(),
        N = function () {
          function t() {
            a(this, t);
          }
          return s(t, null, [{
            key: "_getCurrentPlatform",
            value: function value() {
              return this.currentPlatform || (this.currentPlatform = E.createInstance());
            }
          }, {
            key: "getConfig",
            value: function value() {
              return this._getCurrentPlatform().getConfig();
            }
          }, {
            key: "initConfig",
            value: function value(t) {
              this._getCurrentPlatform().initSdkConfig(t);
            }
          }, {
            key: "isWxPlat",
            value: function value() {
              return "wx" === this.getConfig().plat;
            }
          }, {
            key: "getStorage",
            value: function value(t, e, n) {
              return this._getCurrentPlatform().getStorage(t, e, n);
            }
          }, {
            key: "setStorage",
            value: function value(t, e) {
              return this._getCurrentPlatform().setStorage(t, e);
            }
          }, {
            key: "removeStorage",
            value: function value(t) {
              return this._getCurrentPlatform().removeStorage(t);
            }
          }, {
            key: "getSystemInfo",
            value: function value(t) {
              return this._getCurrentPlatform().getSystemInfo(t);
            }
          }, {
            key: "getNetworkType",
            value: function value(t) {
              return this._getCurrentPlatform().getNetworkType(t);
            }
          }, {
            key: "onNetworkStatusChange",
            value: function value(t) {
              this._getCurrentPlatform().onNetworkStatusChange(t);
            }
          }, {
            key: "request",
            value: function value(t) {
              return this._getCurrentPlatform().request(t);
            }
          }, {
            key: "initAutoTrackInstance",
            value: function value(t, e) {
              return this._getCurrentPlatform().initAutoTrackInstance(t, e);
            }
          }, {
            key: "setGlobal",
            value: function value(t, e) {
              t && e && this._getCurrentPlatform().setGlobal(t, e);
            }
          }, {
            key: "getAppOptions",
            value: function value(t) {
              return this._getCurrentPlatform().getAppOptions(t);
            }
          }, {
            key: "showDebugToast",
            value: function value(t) {
              this._getCurrentPlatform().showToast(t);
            }
          }, {
            key: "setGlobalData",
            value: function value(t) {
              this._getCurrentPlatform().setGlobalData(t);
            }
          }]), t;
        }(),
        x = /^[a-zA-Z][a-zA-Z0-9_]{0,49}$/,
        R = function () {
          function t() {
            a(this, t);
          }
          return s(t, null, [{
            key: "stripProperties",
            value: function value(t) {
              return c.isObject(t) && c.each(t, function (t, e) {
                c.isString(t) || c.isNumber(t) || c.isDate(t) || c.isBoolean(t) || c.isArray(t) || c.isObject(t) || v.warn("Your data -", e, t, "- format does not meet requirements and may not be stored correctly. Attribute values only support String, Number, Date, Boolean, Array, Object");
              }), t;
            }
          }, {
            key: "_checkPropertiesKey",
            value: function value(t) {
              var e = !0;
              return c.each(t, function (t, n) {
                x.test(n) || (v.warn("Invalid KEY: " + n), e = !1);
              }), e;
            }
          }, {
            key: "event",
            value: function value(t) {
              return !(!c.isString(t) || !x.test(t)) || (v.warn("Check the parameter format. The eventName must start with an English letter and contain no more than 50 characters including letters, digits, and underscores: " + t), !1);
            }
          }, {
            key: "propertyName",
            value: function value(t) {
              return !(!c.isString(t) || !x.test(t)) || (v.warn("Check the parameter format. PropertyName must start with a letter and contain letters, digits, and underscores (_). The value is a string of no more than 50 characters: " + t), !1);
            }
          }, {
            key: "properties",
            value: function value(t) {
              return this.stripProperties(t), !(t && (c.isObject(t) ? !this._checkPropertiesKey(t) && (v.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), 1) : (v.warn("properties can be none, but it must be an object"), 1)));
            }
          }, {
            key: "propertiesMust",
            value: function value(t) {
              return this.stripProperties(t), void 0 === t || !c.isObject(t) || c.isEmptyObject(t) ? (v.warn("properties must be an object with a value"), !1) : !!this._checkPropertiesKey(t) || (v.warn("Check the parameter format. The properties key must start with a letter, contain digits, letters, and underscores (_), and contain a maximum of 50 characters"), !1);
            }
          }, {
            key: "userId",
            value: function value(t) {
              return !(!c.isString(t) || !/^.{1,64}$/.test(t)) || (v.warn("The user ID must be a string of less than 64 characters and cannot be null"), !1);
            }
          }, {
            key: "userAddProperties",
            value: function value(t) {
              if (!this.propertiesMust(t)) return !1;
              for (var e in t) if (!c.isNumber(t[e])) return v.warn("The attributes of userAdd need to be Number"), !1;
              return !0;
            }
          }, {
            key: "userAppendProperties",
            value: function value(t) {
              if (!this.propertiesMust(t)) return !1;
              for (var e in t) if (!c.isArray(t[e])) return v.warn("The attribute of userAppend must be Array"), !1;
              return !0;
            }
          }]), t;
        }(),
        D = function () {
          function t(e, n, i, r, o) {
            a(this, t), this.data = e, this.serverUrl = n, this.callback = o, this.tryCount = c.isNumber(i) ? i : 1, this.timeout = c.isNumber(r) ? r : 3e3, this.taClassName = "HttpTask";
          }
          return s(t, [{
            key: "run",
            value: function value() {
              var t = this,
                e = c.createExtraHeaders();
              e["content-type"] = "application/json", this.runTime = c.getCurrentTimeStamp(), N.request({
                url: this.serverUrl,
                method: "POST",
                data: this.data,
                header: e,
                success: function success(e) {
                  t.onSuccess(e);
                },
                fail: function fail(e) {
                  t.onFailed(e);
                }
              });
            }
          }, {
            key: "onSuccess",
            value: function value(t) {
              if (!this.sendTimeout()) if (c.isObject(t) && 200 === t.statusCode) {
                var e;
                switch ((c.isUndefined(t.data) || c.isUndefined(t.data.code)) && (t.data = {
                  code: 0
                }), t.data.code) {
                  case 0:
                    e = "success";
                    break;
                  case -1:
                    e = "invalid data";
                    break;
                  case -2:
                    e = "invalid APP ID";
                    break;
                  default:
                    e = "Unknown return code";
                }
                this.callback({
                  code: t.data.code,
                  msg: e
                });
              } else this.callback({
                code: -3,
                msg: c.isObject(t) ? t.statusCode : "Unknown error"
              });
            }
          }, {
            key: "onFailed",
            value: function value(t) {
              this.sendTimeout() || (0 < --this.tryCount ? this.run() : this.callback({
                code: -3,
                msg: c.isObject(t) ? t.errMsg : "Unknown error"
              }));
            }
          }, {
            key: "sendTimeout",
            value: function value() {
              return c.getCurrentTimeStamp() - this.runTime > this.timeout;
            }
          }]), t;
        }(),
        M = function () {
          function t(e, n, i, r, o, s, u) {
            a(this, t), this.data = e, this.serverDebugUrl = n, this.callback = u, this.tryCount = c.isNumber(i) ? i : 1, this.timeout = c.isNumber(r) ? r : 3e3, this.dryrun = o, this.deviceId = s, this.taClassName = "HttpTaskDebug";
          }
          return s(t, [{
            key: "run",
            value: function value() {
              var t = this,
                e = "appid=" + this.data["#app_id"] + "&source=client&dryRun=" + this.dryrun + "&deviceId=" + this.deviceId + "&data=" + encodeURIComponent(JSON.stringify(this.data.data[0])),
                n = c.createExtraHeaders();
              n["content-type"] = "application/x-www-form-urlencoded";
              var i = N.request({
                  url: this.serverDebugUrl,
                  method: "POST",
                  data: e,
                  header: n,
                  success: function success(e) {
                    t.onSuccess(e), clearTimeout(r);
                  },
                  fail: function fail(e) {
                    t.onFailed(e), clearTimeout(r);
                  }
                }),
                r = setTimeout(function () {
                  (c.isObject(i) || c.isPromise(i)) && c.isFunction(i.abort) && i.abort();
                }, this.timeout);
            }
          }, {
            key: "onSuccess",
            value: function value(t) {
              if (c.isObject(t) && 200 === t.statusCode) {
                var e;
                if ((c.isUndefined(t.data) || c.isUndefined(t.data.errorLevel)) && (t.data = {
                  errorLevel: 0
                }), 0 === t.data.errorLevel) e = "Verify data success.";else if (1 === t.data.errorLevel) {
                  for (var n = t.data.errorProperties, i = "", r = 0; r < n.length; r++) {
                    var a = n[r].errorReason;
                    i = i + " propertyName:" + n[r].propertyName + " errorReasons:" + a + "\n";
                  }
                  e = "Debug data error. errorLevel:" + t.data.errorLevel + " reason:" + i;
                } else 2 !== t.data.errorLevel && -1 !== t.data.errorLevel || (e = "Debug data error. errorLevel:" + t.data.errorLevel + " reason:" + t.data.errorReasons);
                v.info(e), this.callback({
                  code: t.data.errorLevel,
                  msg: e
                });
              } else this.callback({
                code: -3,
                msg: c.isObject(t) ? t.statusCode : "Unknown error"
              });
            }
          }, {
            key: "onFailed",
            value: function value(t) {
              0 < --this.tryCount ? this.run() : this.callback({
                code: -3,
                msg: c.isObject(t) ? t.errMsg : "Unknown error"
              });
            }
          }]), t;
        }(),
        L = new (function () {
          function t() {
            a(this, t), this.items = [], this.isRunning = !1, this.showDebug = !1;
          }
          return s(t, [{
            key: "enqueue",
            value: function value(t, e, n, i) {
              var r = this,
                a = (i = !(3 < arguments.length && void 0 !== i) || i, this);
              e = "debug" === n.debugMode ? new M(t, e, n.maxRetries, n.sendTimeout, 0, n.deviceId, function (t) {
                a.isRunning = !1, delete r.runTime, c.isFunction(n.callback) && n.callback(t), a._runNext(), !1 === a.showDebug && (0 !== t.code && 1 !== t.code && 2 !== t.code || (a.showDebug = !0, c.isFunction(N.showDebugToast) && N.showDebugToast("The current mode is Debug")));
              }) : "debugOnly" === n.debugMode ? new M(t, e, n.maxRetries, n.sendTimeout, 1, n.deviceId, function (t) {
                a.isRunning = !1, delete r.runTime, c.isFunction(n.callback) && n.callback(t), a._runNext(), !1 === a.showDebug && (0 !== t.code && 1 !== t.code && 2 !== t.code || (a.showDebug = !0, c.isFunction(N.showDebugToast) && N.showDebugToast("The current mode is debugOnly")));
              }) : new D(JSON.stringify(t), e, n.maxRetries, n.sendTimeout, function (t) {
                a.isRunning = !1, delete r.runTime, c.isFunction(n.callback) && n.callback(t), a._runNext();
              }), !0 === i ? (this.items.push(e), this._runNext()) : e.run();
            }
          }, {
            key: "_dequeue",
            value: function value() {
              return this.items.shift();
            }
          }, {
            key: "_runNext",
            value: function value() {
              if (0 < this.items.length && !this.isRunning) if (this.isRunning = !0, this.runTime = c.getCurrentDate(), "HttpTask" !== this.items[0].taClassName) this._dequeue().run();else {
                var t = this.items.splice(0, this.items.length),
                  e = t[0],
                  n = JSON.parse(e.data),
                  i = n["#app_id"],
                  r = [];
                r.push(e.callback);
                for (var a = 1; a < t.length; a++) {
                  var o = t[a],
                    s = JSON.parse(o.data);
                  s["#app_id"] === i && e.serverUrl === o.serverUrl ? (n.data = n.data.concat(s.data), r.push(o.callback)) : this.items.push(o);
                }
                var u = c.getCurrentTimeStamp();
                n["#flush_time"] = u, new D(JSON.stringify(n), e.serverUrl, e.tryCount, e.timeout, function (t) {
                  for (var e in r) Object.hasOwnProperty.call(r, e) && (0, r[e])(t);
                }).run();
              }
            }
          }, {
            key: "runTimeout",
            value: function value(t) {
              return !!(c.isDate(this.runTime) && c.getCurrentDate().getTime() - this.runTime.getTime() > t);
            }
          }, {
            key: "resetTimeout",
            value: function value() {
              this.isRunning = !1, delete this.runTime;
            }
          }]), t;
        }())(),
        j = {
          name: "thinkingdata",
          is_plugin: !1,
          maxRetries: 3,
          sendTimeout: 3e3,
          enablePersistence: !0,
          asyncPersistence: !1,
          enableLog: !0,
          strict: !1,
          debugMode: "none",
          enableCalibrationTime: !1,
          enableBatch: !1,
          disablePresetProperties: [],
          cloudEnv: "online",
          reportingToTencentSdk: 3
        },
        U = {
          properties: {},
          disableList: [],
          initDisableList: function initDisableList(t) {
            this.disableList = t, this.disableList.includes("#lib") || (this.properties["#lib"] = "MG"), this.disableList.includes("#lib_version") || (this.properties["#lib_version"] = "3.3.2");
          },
          initDeviceId: function initDeviceId(t) {
            c.isString(t) && (this.disableList.includes("#device_id") || (this.properties["#device_id"] = t));
          },
          getSystemInfo: function getSystemInfo(t) {
            var e = this;
            N.onNetworkStatusChange(function (t) {
              e.disableList.includes("#network_type") || (e.properties["#network_type"] = t.networkType);
            }), N.getNetworkType({
              success: function success(t) {
                e.disableList.includes("#network_type") || (e.properties["#network_type"] = t.networkType);
              },
              complete: function complete() {
                N.getSystemInfo({
                  success: function success(t) {
                    var n = t.system ? t.system.replace(/\s+/g, " ").split(" ") : [],
                      i = {};
                    e.disableList.includes("#manufacturer") || (i["#manufacturer"] = t.brand), e.disableList.includes("#device_model") || (i["#device_model"] = t.model), e.disableList.includes("#screen_width") || (i["#screen_width"] = Number(t.screenWidth)), e.disableList.includes("#screen_height") || (i["#screen_height"] = Number(t.screenHeight)), e.disableList.includes("#os") || (i["#os"] = n[0]), e.disableList.includes("#os_version") || (i["#os_version"] = n[1]), e.disableList.includes("#mp_platform") || (i["#mp_platform"] = t.mp_platform), e.disableList.includes("#system_language") || (i["#system_language"] = t.systemLanguage), e.disableList.includes("#app_version") || (i["#app_version"] = t.appVersion), c.extend(e.properties, i), c.setMpPlatform(t.mp_platform);
                  },
                  complete: function complete() {
                    t();
                  }
                });
              }
            });
          }
        },
        F = function () {
          function t(e, n) {
            var i = this;
            a(this, t), this.enabled = e.enablePersistence, this.enabled ? (e.isChildInstance ? (this.name = e.persistenceName + "_" + e.name, this.nameOld = e.persistenceNameOld + "_" + e.name) : (this.name = e.persistenceName, this.nameOld = e.persistenceNameOld), e.asyncPersistence ? (this._state = {}, N.getStorage(this.name, !0, function (t) {
              c.isEmptyObject(t) ? N.getStorage(i.nameOld, !0, function (t) {
                i._state = c.extend2Layers({}, t, i._state), i._init(e, n), i._save();
              }) : (i._state = c.extend2Layers({}, t, i._state), i._init(e, n), i._save());
            })) : (this._state = N.getStorage(this.name) || {}, c.isEmptyObject(this._state) && (this._state = N.getStorage(this.nameOld) || {}), this._init(e, n))) : (this._state = {}, this._init(e, n));
          }
          return s(t, [{
            key: "_init",
            value: function value(t, e) {
              this.getDistinctId() || this.setDistinctId(c.UUID()), t.isChildInstance || (this.getDeviceId() || this._setDeviceId(c.UUID()), U.initDeviceId(this.getDeviceId())), this.initComplete = !0, "function" == typeof e && e(), this._save();
            }
          }, {
            key: "_save",
            value: function value() {
              this.enabled && this.initComplete && N.setStorage(this.name, JSON.stringify(this._state));
            }
          }, {
            key: "_set",
            value: function value(t, e) {
              var n,
                r = this;
              "string" == typeof t ? (n = {})[t] = e : "object" === i(t) && (n = t), c.each(n, function (t, e) {
                r._state[e] = t;
              }), this._save();
            }
          }, {
            key: "_get",
            value: function value(t) {
              return this._state[t];
            }
          }, {
            key: "setEventTimer",
            value: function value(t, e) {
              var n = this._state.event_timers || {};
              n[t] = e, this._set("event_timers", n);
            }
          }, {
            key: "removeEventTimer",
            value: function value(t) {
              var e = (this._state.event_timers || {})[t];
              return c.isUndefined(e) || (delete this._state.event_timers[t], this._save()), e;
            }
          }, {
            key: "getDeviceId",
            value: function value() {
              return this._state.device_id;
            }
          }, {
            key: "_setDeviceId",
            value: function value(t) {
              this.getDeviceId() ? v.warn("cannot modify the device id.") : this._set("device_id", t);
            }
          }, {
            key: "getDistinctId",
            value: function value() {
              return this._state.distinct_id;
            }
          }, {
            key: "setDistinctId",
            value: function value(t) {
              this._set("distinct_id", t);
            }
          }, {
            key: "getAccountId",
            value: function value() {
              return this._state.account_id;
            }
          }, {
            key: "setAccountId",
            value: function value(t) {
              this._set("account_id", t);
            }
          }, {
            key: "getSuperProperties",
            value: function value() {
              return this._state.props || {};
            }
          }, {
            key: "setSuperProperties",
            value: function value(t, e) {
              t = e ? t : c.extend(this.getSuperProperties(), t), this._set("props", t);
            }
          }]), t;
        }(),
        B = "ta_mpsdk_",
        q = "tab_tampsdk_",
        H = function () {
          function t(e, n) {
            a(this, t), this.config = e, this.ta = n, this.timer = null, this.batchConfig = c.extend({
              size: 6,
              interval: 6e3,
              maxLimit: 500
            }, this.config.batchConfig), this.batchConfig.size < 1 && (this.batchConfig.size = 1), 30 < this.batchConfig.size && (this.batchConfig.size = 30), this.storageKey = B + this.config.appId, this.maxLimit = this.batchConfig.maxLimit, this.batchList = [], n = N.getStorage(this.storageKey), c.isArray(n) && (this.batchList = n), n = q + this.config.appId;
            var i = N.getStorage(n);
            if (c.isArray(i)) {
              for (var r = 0; r < i.length; r++) {
                var o = N.getStorage(i[r]);
                this.batchList.push(o), N.removeStorage(i[r]);
              }
              N.removeStorage(n);
            }
            this.dataHasChange = !1, this.dataSendTimeStamp = 0;
          }
          return s(t, [{
            key: "batchInterval",
            value: function value() {
              this.loopWrite(), this.loopSend();
            }
          }, {
            key: "loopWrite",
            value: function value() {
              var t = this;
              setTimeout(function () {
                t.batchWrite(), t.loopWrite();
              }, 500);
            }
          }, {
            key: "batchWrite",
            value: function value() {
              this.dataHasChange && (this.dataHasChange = !1, N.setStorage(this.storageKey, JSON.stringify(this.batchList)));
            }
          }, {
            key: "loopSend",
            value: function value() {
              var t = this;
              t.timer = setTimeout(function () {
                t.batchSend(), clearTimeout(t.timer), t.loopSend();
              }, this.batchConfig.interval);
            }
          }, {
            key: "add",
            value: function value(t) {
              this.batchList.length > this.maxLimit && this.batchList.shift(), this.batchList.push(t), this.dataHasChange = !0, this.batchList.length > this.batchConfig.size && this.batchSend();
            }
          }, {
            key: "flush",
            value: function value() {
              clearTimeout(this.timer), this.batchSend(), this.loopSend();
            }
          }, {
            key: "batchSend",
            value: function value() {
              var t,
                e,
                n,
                i = c.getCurrentTimeStamp();
              0 !== this.dataSendTimeStamp && i - this.dataSendTimeStamp < this.config.sendTimeout + 500 || (this.dataSendTimeStamp = c.getCurrentTimeStamp(), 0 < (t = (i = 30 < this.batchList.length ? this.batchList.slice(0, 30) : this.batchList).length) && ((e = {}).data = i, e["#app_id"] = this.config.appId, e["#flush_time"] = c.getCurrentTimeStamp(), n = this, L.enqueue(e, this.ta.serverUrl, {
                maxRetries: 1,
                sendTimeout: this.config.sendTimeout,
                callback: function callback(i) {
                  0 === i.code && (v.info("Flush success: " + JSON.stringify(e, null, 4)), n.batchRemove(t));
                },
                debugMode: this.config.debugMode,
                deviceId: this.ta.getDeviceId()
              }, !1)));
            }
          }, {
            key: "batchRemove",
            value: function value(t) {
              this.dataSendTimeStamp = 0, this.batchList.splice(0, t), this.dataHasChange = !0, this.batchWrite();
            }
          }]), t;
        }(),
        G = function () {
          function t(e) {
            if (a(this, t), e) {
              if (!N.isWxPlat() || 1 !== e.reportingToTencentSdk && 2 !== e.reportingToTencentSdk || (n = e.tgaInitParams.tgaSDK, e.tgaInitParams && n && ("debug" !== e.debugMode && "debugOnly" !== e.debugMode || n.setDebug(!0), this.wxSdk = new n({
                user_action_set_id: e.tgaInitParams.user_action_set_id,
                secret_key: e.tgaInitParams.secret_key,
                appid: e.tgaInitParams.appid
              }), e.tgaInitParams.openId ? this.wxSdk.setOpenId(e.tgaInitParams.openId) : e.tgaInitParams.unionId && this.wxSdk.setUnionId(e.tgaInitParams.unionId))), this.isTADisable = 1 === e.reportingToTencentSdk, e.appId = e.appId ? c.checkAppId(e.appId) : c.checkAppId(e.appid), e.serverUrl = e.serverUrl ? c.checkUrl(e.serverUrl) : c.checkUrl(e.server_url), !e.appId || !e.serverUrl) throw new Error("appId or serverUrl can not be empty");
              var n = c.extend({}, j, N.getConfig());
              c.isObject(e) ? this.config = c.extend(n, e) : this.config = n, this._init(this.config);
            }
          }
          return s(t, [{
            key: "_init",
            value: function value(t) {
              var e = this;
              this.name = t.name, this.appId = t.appId || t.appid;
              var n = t.serverUrl || t.server_url;
              this.serverUrl = n + "/sync_xcx", this.serverDebugUrl = n + "/data_debug", this.configUrl = n + "/config", this.autoTrackProperties = {}, N.initConfig(t), this._queue = [], this.observers = [], this.updateConfig(this.configUrl, this.appId), t.isChildInstance ? this._state = {} : (v.enabled = t.enableLog, this.instances = [], this._state = {
                getSystemInfo: !1,
                initComplete: !1
              }, N.setGlobal(this, this.name)), U.initDisableList(this.config.disablePresetProperties), this.store = new F(t, function () {
                e.config.asyncPersistence && c.isFunction(e.config.persistenceComplete) && e.config.persistenceComplete(e), e._updateState();
              }), this.enabled = !c.isBoolean(this.store._get("ta_enabled")) || this.store._get("ta_enabled"), this.isOptOut = !!c.isBoolean(this.store._get("ta_isOptOut")) && this.store._get("ta_isOptOut"), !t.isChildInstance && t.autoTrack && (this.autoTrack = N.initAutoTrackInstance(this, t)), void 0 !== this.config.enableBatch && !1 !== this.config.enableBatch && (this.batchConsumer = new H(this.config, this), this.batchConsumer.batchInterval());
            }
          }, {
            key: "initSystemInfo",
            value: function value() {
              var t = this;
              this.config.isChildInstance || U.getSystemInfo(function () {
                t._updateState({
                  getSystemInfo: !0
                });
              });
            }
          }, {
            key: "updateConfig",
            value: function value(t, e) {
              var n = this,
                i = c.createExtraHeaders();
              i["content-type"] = "application/json";
              var r = N.request({
                url: t + "?appid=" + e,
                method: "GET",
                header: i,
                success: function success(t) {
                  c.isUndefined(t) || c.isUndefined(t.data) || (v.info("Get remote config success(" + e + ") :" + JSON.stringify(t.data)), c.isUndefined(t.data.data) || (n.config.syncBatchSize = t.data.data.sync_batch_size, n.config.syncInterval = t.data.data.sync_interval, n.config.disableEventList = t.data.data.disable_event_list, c.isUndefined(t.data.data.secret_key) || (t = t.data.data.secret_key, n.config.secretKey = {
                    publicKey: t.key,
                    version: t.version
                  })));
                },
                fail: function fail(t) {
                  v.info("Get remote config fail(" + e + ") :" + t.errMsg);
                }
              });
              setTimeout(function () {
                (c.isObject(r) || c.isPromise(r)) && c.isFunction(r.abort) && r.abort();
              }, 3e3);
            }
          }, {
            key: "initInstance",
            value: function value(e, n) {
              if (!N.isWxPlat() || !this.isTADisable) if (this.config.isChildInstance) v.warn("initInstance() cannot be called on child instance");else {
                if (c.isString(e) && e !== this.name && c.isUndefined(this[e])) return n = new t(c.extend({}, this.config, {
                  enablePersistence: !1,
                  isChildInstance: !0,
                  name: e
                }, n)), this[e] = n, this.instances.push(e), this[e]._state = this._state, n;
                v.warn("initInstance() failed due to the name is invalid: " + e);
              }
            }
          }, {
            key: "lightInstance",
            value: function value(t) {
              if (!N.isWxPlat() || !this.isTADisable) return this[t];
            }
          }, {
            key: "_setAutoTrackProperties",
            value: function value(t) {
              c.extend(this.autoTrackProperties, t);
            }
          }, {
            key: "init",
            value: function value() {
              if (!N.isWxPlat() || !this.isTADisable) {
                if (this.initSystemInfo(), this._state.initComplete) return !1;
                this._updateState({
                  initComplete: !0
                }), v.info("TDAnalytics SDK initialize success, AppId = " + this.config.appId + ", ServerUrl = " + this.config.serverUrl + ", Mode = " + this.config.model + ", DeviceId = " + this.getDeviceId() + ", Lib = MG, LibVersion = 3.3.2");
              }
            }
          }, {
            key: "_isReady",
            value: function value() {
              return this._state.getSystemInfo && this._state.initComplete && this.store.initComplete;
            }
          }, {
            key: "_updateState",
            value: function value(t) {
              var e = this;
              c.isObject(t) && c.extend(this._state, t), this._onStateChange(), c.each(this.instances, function (t) {
                e[t]._onStateChange();
              });
            }
          }, {
            key: "_onStateChange",
            value: function value() {
              var t = this;
              this._isReady() && this._queue && 0 < this._queue.length && (c.each(this._queue, function (e) {
                t[e[0]].apply(t, h.call(e[1]));
              }), this._queue = []);
            }
          }, {
            key: "_hasDisabled",
            value: function value() {
              var t = !this.enabled || this.isOptOut;
              return t && v.info("SDK is Pause or Stop!"), t;
            }
          }, {
            key: "_sendRequest",
            value: function value(t, e, n) {
              if (!this._hasDisabled()) if (c.isUndefined(this.config.disableEventList) || !this.config.disableEventList.includes(t.eventName)) {
                e = c.isDate(e) ? e : c.getCurrentDate();
                var i = {
                  data: [{
                    "#type": t.type,
                    "#time": c.formatDate(c.formatTimeZone(e, this.config.zoneOffset)),
                    "#distinct_id": this.store.getDistinctId()
                  }]
                };
                if (this.store.getAccountId() && (i.data[0]["#account_id"] = this.store.getAccountId()), "track" === t.type || "track_update" === t.type || "track_overwrite" === t.type ? (i.data[0]["#event_name"] = t.eventName, "track_update" === t.type || "track_overwrite" === t.type ? i.data[0]["#event_id"] = t.extraId : t.firstCheckId && (i.data[0]["#first_check_id"] = t.firstCheckId), i.data[0].properties = c.extend({
                  "#zone_offset": c.getTimeZone(e, this.config.zoneOffset)
                }, U.properties, this.autoTrackProperties, this.store.getSuperProperties(), this.dynamicProperties ? this.dynamicProperties() : {}), e = this.store.removeEventTimer(t.eventName), c.isUndefined(e) || (r = c.getCurrentTimeStamp() - e, 86400 < (r = parseFloat((r / 1e3).toFixed(3))) ? r = 86400 : r < 0 && (r = 0), i.data[0].properties["#duration"] = r)) : i.data[0].properties = {}, c.isObject(t.properties) && !c.isEmptyObject(t.properties) && c.extend(i.data[0].properties, t.properties), c.searchObjDate(i.data[0], this.config.zoneOffset), 1 < this.config.maxRetries && (i.data[0]["#uuid"] = c.UUIDv4()), i["#app_id"] = this.appId, this.notifyAllObserver("onDataEnqueue", {
                  appId: this.appId,
                  event: i.data[0]
                }), v.info("Enqueue data, " + JSON.stringify(i, null, 4)), "debug" === t.debugMode || "debugOnly" === t.debugMode) return L.runTimeout(this.config.sendTimeout) && L.resetTimeout(), void L.enqueue(i, this.serverDebugUrl, {
                  maxRetries: this.config.maxRetries,
                  sendTimeout: this.config.sendTimeout,
                  callback: t.onComplete,
                  debugMode: t.debugMode,
                  deviceId: this.getDeviceId()
                });
                var r = "debug" === this.config.debugMode || "debugOnly" === this.config.debugMode ? this.serverDebugUrl : this.serverUrl;
                if (c.isBoolean(this.config.enableEncrypt) && !0 === this.config.enableEncrypt && (i.data[0] = c.generateEncryptyData(i.data[0], this.config.secretKey)), this.batchConsumer && "none" === this.config.debugMode && !n) return this.batchConsumer.add(i.data[0]), void (c.isFunction(t.onComplete) && t.onComplete({
                  code: 0,
                  msg: "success"
                }));
                n ? (n = new FormData(), "debug" === this.config.debugMode || "debugOnly" === this.config.debugMode ? (n.append("source", "client"), n.append("appid", this.appId), n.append("dryRun", "debugOnly" === this.config.debugMode ? 1 : 0), n.append("deviceId", this.getDeviceId()), n.append("data", JSON.stringify(i.data[0])), navigator.sendBeacon(r, n)) : (n = c.getCurrentTimeStamp(), i["#flush_time"] = n, navigator.sendBeacon(r, JSON.stringify(i))), c.isFunction(t.onComplete) && t.onComplete({
                  statusCode: 200
                })) : (L.runTimeout(this.config.sendTimeout) && L.resetTimeout(), L.enqueue(i, r, {
                  maxRetries: this.config.maxRetries,
                  sendTimeout: this.config.sendTimeout,
                  callback: t.onComplete,
                  debugMode: this.config.debugMode,
                  deviceId: this.getDeviceId()
                }));
              } else v.info("Disabled Event : " + t.eventName);
            }
          }, {
            key: "_isObjectParams",
            value: function value(t) {
              return c.isObject(t) && c.isFunction(t.onComplete);
            }
          }, {
            key: "track",
            value: function value(t, e, n, i) {
              var r;
              N.isWxPlat() && (this.wxSdk && (e = e || {}, this.wxSdk.track(t, e)), this.isTADisable) || this._hasDisabled() || (this._isObjectParams(t) && (t = (r = t).eventName, e = r.properties, n = r.time, i = r.onComplete), R.event(t) && R.properties(e) || !this.config.strict ? this._internalTrack(t, e, n, i, !1, !0) : c.isFunction(i) && i({
                code: -1,
                msg: "invalid parameters"
              }));
            }
          }, {
            key: "trackInternal",
            value: function value(t) {
              this._hasDisabled() || this._internalTrack(t.eventName, t.properties, t.time, t.onComplete, !1, !0, t.debugMode);
            }
          }, {
            key: "trackUpdate",
            value: function value(t) {
              var e, n;
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || (t && t.eventId && (R.event(t.eventName) && R.properties(t.properties) || !this.config.strict) ? this._isReady() ? (e = c.checkCalibration(t.properties, t.time, this.config.enableCalibrationTime), n = c.isDate(t.time) ? t.time : c.getCurrentDate(), this._sendRequest({
                type: "track_update",
                eventName: t.eventName,
                properties: e,
                onComplete: t.onComplete,
                extraId: t.eventId
              }, n)) : this._queue.push(["trackUpdate", [t]]) : (v.warn("Invalide parameter for trackUpdate: you should pass an object contains eventId to trackUpdate()"), c.isFunction(t.onComplete) && t.onComplete({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "trackOverwrite",
            value: function value(t) {
              var e, n;
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || (t && t.eventId && (R.event(t.eventName) && R.properties(t.properties) || !this.config.strict) ? this._isReady() ? (e = c.checkCalibration(t.properties, t.time, this.config.enableCalibrationTime), n = c.isDate(t.time) ? t.time : c.getCurrentDate(), this._sendRequest({
                type: "track_overwrite",
                eventName: t.eventName,
                properties: e,
                onComplete: t.onComplete,
                extraId: t.eventId
              }, n)) : this._queue.push(["trackOverwrite", [t]]) : (v.warn("Invalide parameter for trackOverwrite: you should pass an object contains eventId to trackOverwrite()"), c.isFunction(t.onComplete) && t.onComplete({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "trackFirstEvent",
            value: function value(t) {
              var e, n;
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || (t && t.eventName && (R.event(t.eventName) && R.properties(t.properties) || !this.config.strict) ? this._isReady() ? (e = c.checkCalibration(t.properties, t.time, this.config.enableCalibrationTime), n = c.isDate(t.time) ? t.time : c.getCurrentDate(), this._sendRequest({
                type: "track",
                eventName: t.eventName,
                properties: e,
                onComplete: t.onComplete,
                firstCheckId: t.firstCheckId || this.getDeviceId()
              }, n)) : this._queue.push(["trackFirstEvent", [t]]) : (v.warn("Invalide parameter for trackFirstEvent: you should pass an object contains eventName to trackFirstEvent()"), c.isFunction(t.onComplete) && t.onComplete({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "_internalTrack",
            value: function value(t, e, n, i, r, a, o) {
              !a && (this.wxSdk && ((e = e || {}).trackBy = "ThinkingData", this.wxSdk.track(t, e)), this.isTADisable) || this._hasDisabled() || (a = c.checkCalibration(e, n, this.config.enableCalibrationTime), n = c.isDate(n) ? n : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "track",
                eventName: t,
                debugMode: o,
                properties: a,
                onComplete: i
              }, n, r) : this._queue.push(["_internalTrack", [t, e, n, i, r, !0]]));
            }
          }, {
            key: "userSet",
            value: function value(t, e, n) {
              var i;
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(t) && (t = (i = t).properties, e = i.time, n = i.onComplete), R.propertiesMust(t) || !this.config.strict ? (e = c.isDate(e) ? e : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "user_set",
                properties: t,
                onComplete: n
              }, e) : this._queue.push(["userSet", [t, e, n]])) : (v.warn("calling userSet failed due to invalid arguments"), c.isFunction(n) && n({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "userSetOnce",
            value: function value(t, e, n) {
              var i;
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(t) && (t = (i = t).properties, e = i.time, n = i.onComplete), R.propertiesMust(t) || !this.config.strict ? (e = c.isDate(e) ? e : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "user_setOnce",
                properties: t,
                onComplete: n
              }, e) : this._queue.push(["userSetOnce", [t, e, n]])) : (v.warn("calling userSetOnce failed due to invalid arguments"), c.isFunction(n) && n({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "userUnset",
            value: function value(t, e, n) {
              var i;
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(i) && (t = i.property, e = i.time, n = i.onComplete), R.propertyName(t) || !this.config.strict ? (e = c.isDate(e) ? e : c.getCurrentDate(), this._isReady() ? ((i = {})[t] = 0, this._sendRequest({
                type: "user_unset",
                properties: i,
                onComplete: n
              }, e)) : this._queue.push(["userUnset", [t, n, e]])) : (v.warn("calling userUnset failed due to invalid arguments"), c.isFunction(n) && n({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "userDel",
            value: function value(t, e) {
              var n;
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(t) && (t = (n = t).time, e = n.onComplete), t = c.isDate(t) ? t : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "user_del",
                onComplete: e
              }, t) : this._queue.push(["userDel", [t, e]]));
            }
          }, {
            key: "userAdd",
            value: function value(t, e, n) {
              var i;
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(t) && (t = (i = t).properties, e = i.time, n = i.onComplete), R.userAddProperties(t) || !this.config.strict ? (e = c.isDate(e) ? e : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "user_add",
                properties: t,
                onComplete: n
              }, e) : this._queue.push(["userAdd", [t, e, n]])) : (v.warn("calling userAdd failed due to invalid arguments"), c.isFunction(n) && n({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "userAppend",
            value: function value(t, e, n) {
              var i;
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(t) && (t = (i = t).properties, e = i.time, n = i.onComplete), R.userAppendProperties(t) || !this.config.strict ? (e = c.isDate(e) ? e : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "user_append",
                properties: t,
                onComplete: n
              }, e) : this._queue.push(["userAppend", [t, e, n]])) : (v.warn("calling userAppend failed due to invalid arguments"), c.isFunction(n) && n({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "userUniqAppend",
            value: function value(t, e, n) {
              var i;
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || (this._isObjectParams(t) && (t = (i = t).properties, e = i.time, n = i.onComplete), R.userAppendProperties(t) || !this.config.strict ? (e = c.isDate(e) ? e : c.getCurrentDate(), this._isReady() ? this._sendRequest({
                type: "user_uniq_append",
                properties: t,
                onComplete: n
              }, e) : this._queue.push(["userUniqAppend", [t, e, n]])) : (v.warn("calling userAppend failed due to invalid arguments"), c.isFunction(n) && n({
                code: -1,
                msg: "invalid parameters"
              })));
            }
          }, {
            key: "flush",
            value: function value() {
              N.isWxPlat() && this.isTADisable || this.batchConsumer && "none" === this.config.debugMode && this.batchConsumer.flush();
            }
          }, {
            key: "authorizeOpenID",
            value: function value(t) {
              this.identify(t);
            }
          }, {
            key: "identify",
            value: function value(t) {
              if (!(N.isWxPlat() && this.isTADisable || this._hasDisabled() || void 0 === t || "" === t.trim())) {
                if ("number" == typeof t) t = String(t);else if ("string" != typeof t) return !1;
                this.store.setDistinctId(t), v.info("Setting distinct ID, DistinctId = " + t), this.notifyAllObserver("onAccountChanged", {
                  accountId: this.getAccountId(),
                  distinctId: t
                });
              }
            }
          }, {
            key: "getDistinctId",
            value: function value() {
              return N.isWxPlat() && this.isTADisable ? "" : this.store.getDistinctId();
            }
          }, {
            key: "login",
            value: function value(t) {
              if (!(N.isWxPlat() && this.isTADisable || this._hasDisabled() || void 0 === t || "" === t.trim())) {
                if ("number" == typeof t) t = String(t);else if ("string" != typeof t) return !1;
                this.store.setAccountId(t), v.info("Login SDK, AccountId = " + t), this.notifyAllObserver("onAccountChanged", {
                  accountId: t,
                  distinctId: this.getDistinctId()
                });
              }
            }
          }, {
            key: "getAccountId",
            value: function value() {
              return N.isWxPlat() && this.isTADisable ? "" : this.store.getAccountId();
            }
          }, {
            key: "logout",
            value: function value() {
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || (this.store.setAccountId(null), v.info("Logout SDK"), this.notifyAllObserver("onAccountChanged", {
                accountId: "",
                distinctId: this.getDistinctId()
              }));
            }
          }, {
            key: "notifyAllObserver",
            value: function value(t, e) {
              for (var n = 0; n < this.observers.length; n++) this.observers[n](t, e);
            }
          }, {
            key: "setSuperProperties",
            value: function value(t) {
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || (R.propertiesMust(t) || !this.config.strict ? this.store.setSuperProperties(t) : v.warn("setSuperProperties parameter must be a valid property value"));
            }
          }, {
            key: "clearSuperProperties",
            value: function value() {
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || this.store.setSuperProperties({}, !0);
            }
          }, {
            key: "unsetSuperProperty",
            value: function value(t) {
              var e;
              N.isWxPlat() && this.isTADisable || this._hasDisabled() || c.isString(t) && (delete (e = this.getSuperProperties())[t], this.store.setSuperProperties(e, !0));
            }
          }, {
            key: "getSuperProperties",
            value: function value() {
              return N.isWxPlat() && this.isTADisable ? {} : this.store.getSuperProperties();
            }
          }, {
            key: "getPresetProperties",
            value: function value() {
              if (N.isWxPlat() && this.isTADisable) return {};
              var t,
                e,
                n,
                i = U.properties,
                r = {};
              this.config.disablePresetProperties.includes("#os") || (t = i["#os"], r.os = c.isUndefined(t) ? "" : t), this.config.disablePresetProperties.includes("#screen_width") || (t = i["#screen_width"], r.screenWidth = c.isUndefined(t) ? 0 : t), this.config.disablePresetProperties.includes("#screen_height") || (e = i["#screen_height"], r.screenHeight = c.isUndefined(e) ? 0 : e), this.config.disablePresetProperties.includes("#network_type") || (e = i["#network_type"], r.networkType = c.isUndefined(e) ? "" : e), this.config.disablePresetProperties.includes("#device_model") || (n = i["#device_model"], r.deviceModel = c.isUndefined(n) ? "" : n), this.config.disablePresetProperties.includes("#os_version") || (n = i["#os_version"], r.osVersion = c.isUndefined(n) ? "" : n), this.config.disablePresetProperties.includes("#device_id") || (r.deviceId = this.getDeviceId());
              var a = c.getTimeZone(c.getCurrentDate(), this.config.zoneOffset);
              return r.zoneOffset = a, this.config.disablePresetProperties.includes("#manufacturer") || (i = i["#manufacturer"], r.manufacturer = c.isUndefined(i) ? "" : i), r.toEventPresetProperties = function () {
                var t = {};
                return r.deviceModel && (t["#device_model"] = r.deviceModel), r.deviceId && (t["#device_id"] = r.deviceId), r.screenWidth && (t["#screen_width"] = r.screenWidth), r.screenHeight && (t["#screen_height"] = r.screenHeight), r.os && (t["#os"] = r.os), r.osVersion && (t["#os_version"] = r.osVersion), r.networkType && (t["#network_type"] = r.networkType), t["#zone_offset"] = a, r.manufacturer && (t["#manufacturer"] = r.manufacturer), t;
              }, r;
            }
          }, {
            key: "setDynamicSuperProperties",
            value: function value(t) {
              if (N.isWxPlat() && this.isTADisable) return {};
              this._hasDisabled() || ("function" == typeof t ? R.properties(t()) || !this.config.strict ? this.dynamicProperties = t : v.warn("A dynamic public property must return a valid property value") : v.warn("setDynamicSuperProperties parameter must be a function type"));
            }
          }, {
            key: "registerAnalyticsObserver",
            value: function value(t) {
              this._hasDisabled() || ("function" == typeof t ? this.observers.push(t) : v.warn("registerAnalyticsObserver parameter must be a function type"));
            }
          }, {
            key: "timeEvent",
            value: function value(t, e) {
              if (N.isWxPlat() && this.isTADisable) return {};
              this._hasDisabled() || (e = c.isDate(e) ? e : c.getCurrentDate(), this._isReady() ? R.event(t) || !this.config.strict ? this.store.setEventTimer(t, e.getTime()) : v.warn("calling timeEvent failed due to invalid eventName: " + t) : this._queue.push(["timeEvent", [t, e]]));
            }
          }, {
            key: "getDeviceId",
            value: function value() {
              return N.isWxPlat() && this.isTADisable ? "" : U.properties["#device_id"];
            }
          }, {
            key: "enableTracking",
            value: function value(t) {
              N.isWxPlat() && this.isTADisable || (this.enabled = t, this.store._set("ta_enabled", t));
            }
          }, {
            key: "optOutTracking",
            value: function value() {
              N.isWxPlat() && this.isTADisable || (this.store.setSuperProperties({}, !0), this.store.setDistinctId(c.UUID()), this.store.setAccountId(null), this._queue.splice(0, this._queue.length), this.isOptOut = !0, this.store._set("ta_isOptOut", !0));
            }
          }, {
            key: "optOutTrackingAndDeleteUser",
            value: function value() {
              var t;
              N.isWxPlat() && this.isTADisable || (t = c.getCurrentDate(), this._sendRequest({
                type: "user_del"
              }, t), this.optOutTracking());
            }
          }, {
            key: "optInTracking",
            value: function value() {
              N.isWxPlat() && this.isTADisable || (this.isOptOut = !1, this.store._set("ta_isOptOut", !1));
            }
          }, {
            key: "setTrackStatus",
            value: function value(t) {
              if (!N.isWxPlat() || !this.isTADisable) {
                switch (t) {
                  case "PAUSE":
                    this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!1);
                    break;
                  case "STOP":
                    this.eventSaveOnly = !1, this.optOutTracking(!0);
                    break;
                  case "SAVE_ONLY":
                    break;
                  case "NORMAL":
                  default:
                    this.eventSaveOnly = !1, this.optInTracking(), this.enableTracking(!0);
                }
                v.info("Change Status to " + t);
              }
            }
          }]), t;
        }(),
        V = {
          name: "thinkingdata",
          enableLog: !0,
          enableNative: !1
        },
        J = function () {
          function t(e) {
            a(this, t), e.appId = e.appId ? c.checkAppId(e.appId) : c.checkAppId(e.appid), e.serverUrl = e.serverUrl ? c.checkUrl(e.serverUrl) : c.checkUrl(e.server_url);
            var n = c.extend({}, V, N.getConfig());
            c.isObject(e) ? this.config = c.extend(n, e) : this.config = n, this._init(this.config);
          }
          return s(t, [{
            key: "_isNativePlatform",
            value: function value() {
              return !(!(this._isIOS() || this._isAndroid() || this._isOpenHarmony()) || !this.config.enableNative);
            }
          }, {
            key: "_isIOS",
            value: function value() {
              return !(!cc.sys.isNative || "iOS" !== cc.sys.os);
            }
          }, {
            key: "_isAndroid",
            value: function value() {
              return !(!cc.sys.isNative || "Android" !== cc.sys.os);
            }
          }, {
            key: "_isOpenHarmony",
            value: function value() {
              return !(!cc.sys.isNative || "OpenHarmony" !== cc.sys.os);
            }
          }, {
            key: "_init",
            value: function value(t) {
              this.name = t.name, this.appId = t.appId || t.appid, this._isNativePlatform() ? (this.initInstanceForNative(t), this._readStorage(t)) : this.taJs = new G(t);
            }
          }, {
            key: "_readStorage",
            value: function value(t) {
              var e = this,
                n = t.persistenceName,
                i = t.persistenceNameOld;
              t.isChildInstance && (n = t.persistenceName + "_" + t.name, i = t.persistenceNameOld + "_" + t.name), this._state = N.getStorage(n) || {}, c.isEmptyObject(this._state) && (this._state = N.getStorage(i) || {}), c.isEmptyObject(this._state) ? N.getStorage(n, !0, function (t) {
                c.isEmptyObject(t) ? N.getStorage(i, !0, function (t) {
                  e._state = c.extend2Layers({}, t, e._state);
                }) : e._state = c.extend2Layers({}, t, e._state), e._state.distinct_id && e.identifyForNative(e._state.distinct_id), e._state.account_id && e.loginForNative(e._state.account_id);
              }) : (this._state.distinct_id && this.identifyForNative(this._state.distinct_id), this._state.account_id && this.loginForNative(this._state.account_id));
            }
          }, {
            key: "initInstance",
            value: function value(t, e) {
              return this._isNativePlatform() ? c.isUndefined(e) ? this[t] = new ThinkingAnalyticsAPI(this.config) : this[t] = new ThinkingAnalyticsAPI(e) : this[t] = this.taJs.initInstance(t, e), this[t];
            }
          }, {
            key: "lightInstance",
            value: function value() {
              return this._isNativePlatform() ? this.lightInstanceForNative(this.appId) : this;
            }
          }, {
            key: "init",
            value: function value() {
              if (this._isNativePlatform()) {
                var t = window,
                  e = this;
                return t.__autoTrackCallback = function (t) {
                  return c.isFunction(e.config.autoTrack.callback) ? (t = e.config.autoTrack.callback(t), JSON.stringify(t)) : "{}";
                }, void this.startThinkingAnalyticsForNative(this.appId);
              }
              this.taJs.init();
            }
          }, {
            key: "track",
            value: function value(t, e, n, i) {
              this._isNativePlatform() ? this.trackForNative(t, e, n, this.appId) : this.taJs.track(t, e, n, i);
            }
          }, {
            key: "trackUpdate",
            value: function value(t) {
              this._isNativePlatform() ? this.trackUpdateForNative(t, this.appId) : this.taJs.trackUpdate(t);
            }
          }, {
            key: "trackOverwrite",
            value: function value(t) {
              this._isNativePlatform() ? this.trackOverwriteForNative(t, this.appId) : this.taJs.trackOverwrite(t);
            }
          }, {
            key: "trackFirstEvent",
            value: function value(t) {
              this._isNativePlatform() ? this.trackFirstEventForNative(t, this.appId) : this.taJs.trackFirstEvent(t);
            }
          }, {
            key: "userSet",
            value: function value(t, e, n) {
              this._isNativePlatform() ? this.userSetForNative(t, this.appId) : this.taJs.userSet(t, e, n);
            }
          }, {
            key: "userSetOnce",
            value: function value(t, e, n) {
              this._isNativePlatform() ? this.userSetOnceForNative(t, this.appId) : this.taJs.userSetOnce(t, e, n);
            }
          }, {
            key: "userUnset",
            value: function value(t, e, n) {
              this._isNativePlatform() ? this.userUnsetForNative(t, this.appId) : this.taJs.userUnset(t, e, n);
            }
          }, {
            key: "userDel",
            value: function value(t, e) {
              this._isNativePlatform() ? this.userDelForNative(this.appId) : this.taJs.userDel(t, e);
            }
          }, {
            key: "userAdd",
            value: function value(t, e, n) {
              this._isNativePlatform() ? this.userAddForNative(t, this.appId) : this.taJs.userAdd(t, e, n);
            }
          }, {
            key: "userAppend",
            value: function value(t, e, n) {
              this._isNativePlatform() ? this.userAppendForNative(t, this.appId) : this.taJs.userAppend(t, e, n);
            }
          }, {
            key: "userUniqAppend",
            value: function value(t, e, n) {
              this._isNativePlatform() ? this.userUniqAppendForNative(t, this.appId) : this.taJs.userUniqAppend(t, e, n);
            }
          }, {
            key: "flush",
            value: function value() {
              this._isNativePlatform() ? this.flushForNative(this.appId) : this.taJs.flush();
            }
          }, {
            key: "authorizeOpenID",
            value: function value(t) {
              this.identify(t);
            }
          }, {
            key: "identify",
            value: function value(t) {
              this._isNativePlatform() ? this.identifyForNative(t, this.appId) : this.taJs.identify(t);
            }
          }, {
            key: "getDistinctId",
            value: function value() {
              return this._isNativePlatform() ? this.getDistinctIdForNative(this.appId) : this.taJs.getDistinctId();
            }
          }, {
            key: "login",
            value: function value(t) {
              this._isNativePlatform() ? this.loginForNative(t, this.appId) : this.taJs.login(t);
            }
          }, {
            key: "getAccountId",
            value: function value() {
              return this._isNativePlatform() ? this.getAccountIdForNative(this.appId) : this.taJs.getAccountId();
            }
          }, {
            key: "logout",
            value: function value() {
              this._isNativePlatform() ? this.logoutForNative(this.appId) : this.taJs.logout();
            }
          }, {
            key: "setSuperProperties",
            value: function value(t) {
              this._isNativePlatform() ? this.setSuperPropertiesForNative(t, this.appId) : this.taJs.setSuperProperties(t);
            }
          }, {
            key: "clearSuperProperties",
            value: function value() {
              this._isNativePlatform() ? this.clearSuperPropertiesForNative(this.appId) : this.taJs.clearSuperProperties();
            }
          }, {
            key: "unsetSuperProperty",
            value: function value(t) {
              this._isNativePlatform() ? this.unsetSuperPropertyForNative(t, this.appId) : this.taJs.unsetSuperProperty(t);
            }
          }, {
            key: "getSuperProperties",
            value: function value() {
              return this._isNativePlatform() ? this.getSuperPropertiesForNative(this.appId) : this.taJs.getSuperProperties();
            }
          }, {
            key: "getPresetProperties",
            value: function value() {
              if (this._isNativePlatform()) {
                var t = this.getPresetPropertiesForNative(this.appId),
                  e = {},
                  n = t["#os"];
                e.os = c.isUndefined(n) ? "" : n, n = t["#screen_width"], e.screenWidth = c.isUndefined(n) ? 0 : n, n = t["#screen_height"], e.screenHeight = c.isUndefined(n) ? 0 : n, n = t["#network_type"], e.networkType = c.isUndefined(n) ? "" : n, n = t["#device_model"], e.deviceModel = c.isUndefined(n) ? "" : n, n = t["#os_version"], e.osVersion = c.isUndefined(n) ? "" : n, e.deviceId = this.getDeviceId();
                var i = 0 - new Date().getTimezoneOffset() / 60;
                return e.zoneOffset = i, t = t["#manufacturer"], e.manufacturer = c.isUndefined(t) ? "" : t, e.toEventPresetProperties = function () {
                  return {
                    "#device_model": e.deviceModel,
                    "#device_id": e.deviceId,
                    "#screen_width": e.screenWidth,
                    "#screen_height": e.screenHeight,
                    "#os": e.os,
                    "#os_version": e.osVersion,
                    "#network_type": e.networkType,
                    "#zone_offset": i,
                    "#manufacturer": e.manufacturer
                  };
                }, e;
              }
              return this.taJs.getPresetProperties();
            }
          }, {
            key: "setDynamicSuperProperties",
            value: function value(t) {
              this._isNativePlatform() ? "function" == typeof t ? (this.dynamicProperties = t, window.__dynamicPropertiesForNative = function (e) {
                return console.log("__dynamicPropertiesForNative: native msg: ", e), e = t(), e = c.encodeDates(e), JSON.stringify(e);
              }, this.setDynamicSuperPropertiesForNative("__dynamicPropertiesForNative")) : logger.warn("setDynamicSuperProperties parameter must be a function type") : this.taJs.setDynamicSuperProperties(t);
            }
          }, {
            key: "timeEvent",
            value: function value(t, e) {
              return this._isNativePlatform() ? this.timeEventForNative(t, this.appId) : this.taJs.timeEvent(t, e);
            }
          }, {
            key: "getDeviceId",
            value: function value() {
              return this._isNativePlatform() ? this.getDeviceIdForNative(this.appId) : this.taJs.getDeviceId();
            }
          }, {
            key: "enableTracking",
            value: function value(t) {
              this._isNativePlatform() ? this.enableTrackingForNative(t, this.appId) : this.taJs.enableTracking(t);
            }
          }, {
            key: "optOutTracking",
            value: function value() {
              this._isNativePlatform() ? this.optOutTrackingForNative(this.appId) : this.taJs.optOutTracking();
            }
          }, {
            key: "optOutTrackingAndDeleteUser",
            value: function value() {
              this._isNativePlatform() ? this.optOutTrackingAndDeleteUserForNative(this.appId) : this.taJs.optOutTrackingAndDeleteUser();
            }
          }, {
            key: "optInTracking",
            value: function value() {
              this._isNativePlatform() ? this.optInTrackingForNative(this.appId) : this.taJs.optInTracking();
            }
          }, {
            key: "setTrackStatus",
            value: function value(t) {
              this._isNativePlatform() ? this.setTrackStatusForNative(t, this.appId) : this.taJs.setTrackStatus(t);
            }
          }, {
            key: "trackForNative",
            value: function value(t, e, n, i) {
              n = c.isDate(n) ? c.formatDate(n) : "", c.isUndefined(e) && (e = {}), e = c.extend(e, this.dynamicProperties ? this.dynamicProperties() : {}), e = c.encodeDates(e), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "track", "(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V", t, JSON.stringify(e), n, i) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "track:properties:time:appId:", t, JSON.stringify(e), n, i) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "track", JSON.stringify({
                eventName: t,
                properties: e,
                appId: i
              }), !0);
            }
          }, {
            key: "trackUpdateForNative",
            value: function value(t, e) {
              t.properties = c.extend(c.isUndefined(t.properties) ? {} : t.properties, this.dynamicProperties ? this.dynamicProperties() : {}), t = c.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackUpdate", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t), e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackUpdate:appId:", JSON.stringify(t), e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "trackUpdate", JSON.stringify({
                event: t,
                appId: e
              }), !0);
            }
          }, {
            key: "trackFirstEventForNative",
            value: function value(t, e) {
              t.properties = c.extend(c.isUndefined(t.properties) ? {} : t.properties, this.dynamicProperties ? this.dynamicProperties() : {}), t = c.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackFirstEvent", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t), e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackFirstEvent:appId:", JSON.stringify(t), e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "trackFirst", JSON.stringify({
                event: t,
                appId: e
              }), !0);
            }
          }, {
            key: "trackOverwriteForNative",
            value: function value(t, e) {
              t.properties = c.extend(c.isUndefined(t.properties) ? {} : t.properties, this.dynamicProperties ? this.dynamicProperties() : {}), t = c.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "trackOverwrite", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t), e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "trackOverwrite:appId:", JSON.stringify(t), e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "trackOverwrite", JSON.stringify({
                event: t,
                appId: e
              }), !0);
            }
          }, {
            key: "timeEventForNative",
            value: function value(t, e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "timeEvent", "(Ljava/lang/String;Ljava/lang/String;)V", t, e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "timeEvent:appId:", t, e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "timeEvent", JSON.stringify({
                eventName: t,
                appId: e
              }), !0);
            }
          }, {
            key: "loginForNative",
            value: function value(t, e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "login", "(Ljava/lang/String;Ljava/lang/String;)V", t, e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "login:appId:", t, e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "login", JSON.stringify({
                accountId: t,
                appId: e
              }), !0);
            }
          }, {
            key: "logoutForNative",
            value: function value(t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "logout", "(Ljava/lang/String;)V", t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "logout:", t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "logout", t, !0);
            }
          }, {
            key: "setSuperPropertiesForNative",
            value: function value(t, e) {
              t = c.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setSuperProperties", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t), e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setSuperProperties:appId:", JSON.stringify(t), e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "setSuperProperties", JSON.stringify({
                properties: t,
                appId: e
              }), !0);
            }
          }, {
            key: "getSuperPropertiesForNative",
            value: function value(t) {
              var e = "{}";
              return this._isAndroid() ? e = jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getSuperProperties", "(Ljava/lang/String;)Ljava/lang/String;", t) : this._isIOS() ? e = jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getSuperProperties:", t) : this._isOpenHarmony() && (e = jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getSuperProperties", t, !0)), JSON.parse(e);
            }
          }, {
            key: "unsetSuperPropertyForNative",
            value: function value(t, e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "unsetSuperProperty", "(Ljava/lang/String;Ljava/lang/String;)V", t, e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "unsetSuperProperty:appId:", t, e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "unsetSuperProperty", JSON.stringify({
                property: t,
                appId: e
              }), !0);
            }
          }, {
            key: "clearSuperPropertiesForNative",
            value: function value(t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "clearSuperProperties", "(Ljava/lang/String;)V", t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "clearSuperProperties:", t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "clearSuperProperties", t, !0);
            }
          }, {
            key: "userSetForNative",
            value: function value(t, e) {
              t = c.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userSet", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t), e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userSet:appId:", JSON.stringify(t), e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userSet", JSON.stringify({
                properties: t,
                appId: e
              }), !0);
            }
          }, {
            key: "userSetOnceForNative",
            value: function value(t, e) {
              t = c.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userSetOnce", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t), e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userSetOnce:appId:", JSON.stringify(t), e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userSetOnce", JSON.stringify({
                properties: t,
                appId: e
              }), !0);
            }
          }, {
            key: "userAppendForNative",
            value: function value(t, e) {
              t = c.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userAppend", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t), e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userAppend:appId:", JSON.stringify(t), e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userAppend", JSON.stringify({
                properties: t,
                appId: e
              }), !0);
            }
          }, {
            key: "userUniqAppendForNative",
            value: function value(t, e) {
              t = c.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userUniqAppend", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t), e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userUniqAppend:appId:", JSON.stringify(t), e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userUniqAppend", JSON.stringify({
                properties: t,
                appId: e
              }), !0);
            }
          }, {
            key: "userAddForNative",
            value: function value(t, e) {
              t = c.encodeDates(t), this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userAdd", "(Ljava/lang/String;Ljava/lang/String;)V", JSON.stringify(t), e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userAdd:appId:", JSON.stringify(t), e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userAdd", JSON.stringify({
                properties: t,
                appId: e
              }), !0);
            }
          }, {
            key: "userUnsetForNative",
            value: function value(t, e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userUnset", "(Ljava/lang/String;Ljava/lang/String;)V", t, e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userUnset:appId:", t, e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userUnset", JSON.stringify({
                property: t,
                appId: e
              }), !0);
            }
          }, {
            key: "userDelForNative",
            value: function value(t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "userDel", "(Ljava/lang/String;)V", t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "userDel:", t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "userDel", t, !0);
            }
          }, {
            key: "flushForNative",
            value: function value(t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "flush", "(Ljava/lang/String;)V", t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "flush:", t) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "flush", t, !0);
            }
          }, {
            key: "authorizeOpenIDForNative",
            value: function value(t, e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "authorizeOpenID", "(Ljava/lang/String;Ljava/lang/String;)V", t, e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "authorizeOpenID:appId:", t, e);
            }
          }, {
            key: "identifyForNative",
            value: function value(t, e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "identify", "(Ljava/lang/String;Ljava/lang/String;)V", t, e) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "identify:appId:", t, e) : this._isOpenHarmony() && jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "setDistinctId", JSON.stringify({
                distinctId: t,
                appId: e
              }), !0);
            }
          }, {
            key: "initInstanceForNative",
            value: function value(t) {
              this._isAndroid() ? (jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setCustomerLibInfo", "(Ljava/lang/String;Ljava/lang/String;)V", "MG", "3.3.2"), jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "initWithConfig", "(Ljava/lang/String;)V", JSON.stringify(t))) : this._isIOS() ? (jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setCustomerLibInfoWithLibName:libVersion:", "MG", "3.3.2"), jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "initWithConfig:", JSON.stringify(t))) : this._isOpenHarmony() && (jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "setCustomerLibInfo", JSON.stringify({
                lib: "MG",
                version: "3.3.2"
              }), !0), jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "initWithConfig", JSON.stringify(t), !0));
            }
          }, {
            key: "lightInstanceForNative",
            value: function value(t) {
              return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "lightInstance", "(Ljava/lang/String;)Ljava/lang/String;", t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "lightInstance:", t) : void 0;
            }
          }, {
            key: "startThinkingAnalyticsForNative",
            value: function value(t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "startThinkingAnalytics", "(Ljava/lang/String;)V", t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "startThinkingAnalytics:", t);
            }
          }, {
            key: "setDynamicSuperPropertiesForNative",
            value: function value(t, e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setDynamicSuperProperties", "(Ljava/lang/String;Ljava/lang/String;)V", t, e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setDynamicSuperProperties:appId:", t, e);
            }
          }, {
            key: "getDeviceIdForNative",
            value: function value(t) {
              return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getDeviceId", "(Ljava/lang/String;)Ljava/lang/String;", t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getDeviceId:", t) : this._isOpenHarmony() ? jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getDeviceId", t, !0) : void 0;
            }
          }, {
            key: "getDistinctIdForNative",
            value: function value(t) {
              return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getDistinctId", "(Ljava/lang/String;)Ljava/lang/String;", t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getDistinctId:", t) : this._isOpenHarmony() ? jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getDistinctId", t, !0) : void 0;
            }
          }, {
            key: "getAccountIdForNative",
            value: function value(t) {
              return this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getAccountId", "(Ljava/lang/String;)Ljava/lang/String;", t) : this._isIOS() ? jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getAccountId:", t) : this._isOpenHarmony() ? jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getAccountId", t, !0) : void 0;
            }
          }, {
            key: "getPresetPropertiesForNative",
            value: function value(t) {
              var e = "{}";
              return this._isAndroid() ? e = jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "getPresetProperties", "(Ljava/lang/String;)Ljava/lang/String;", t) : this._isIOS() ? e = jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "getPresetProperties:", t) : this._isOpenHarmony() && (e = jsb.reflection.callStaticMethod("entry/src/main/ets/CocosCreatorProxyApi", "getPresetProperties", t, !0)), JSON.parse(e);
            }
          }, {
            key: "enableTrackingForNative",
            value: function value(t, e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "enableTracking", "(Ljava/lang/String;Ljava/lang/String;)V", t.toString(), e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "enableTracking:appId:", t.toString(), e);
            }
          }, {
            key: "optOutTrackingForNative",
            value: function value(t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optOutTracking", "(Ljava/lang/String;)V", t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optOutTracking:", t);
            }
          }, {
            key: "optOutTrackingAndDeleteUserForNative",
            value: function value(t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optOutTrackingAndDeleteUser", "(Ljava/lang/String;)V", t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optOutTrackingAndDeleteUser:", t);
            }
          }, {
            key: "optInTrackingForNative",
            value: function value(t) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "optInTracking", "(Ljava/lang/String;)V", t) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "optInTracking:", t);
            }
          }, {
            key: "setTrackStatusForNative",
            value: function value(t, e) {
              this._isAndroid() ? jsb.reflection.callStaticMethod("com/cocos/game/CocosCreatorProxyApi", "setTrackStatus", "(Ljava/lang/String;Ljava/lang/String;)V", t, e) : this._isIOS() && jsb.reflection.callStaticMethod("CocosCreatorProxyApi", "setTrackStatus:appId:", t, e);
            }
          }]), t;
        }();
      window.ThinkingAnalyticsAPI = J;
      var W = function () {
        function t() {
          a(this, t);
        }
        return s(t, null, [{
          key: "_shareInstance",
          value: function value(t) {
            return void 0 !== this._instanceMaps[t] ? this._instanceMaps[t] : void 0 !== this._defaultInstance ? this._defaultInstance : void 0;
          }
        }, {
          key: "init",
          value: function value(t) {
            var e = new J(t);
            e.init(), void 0 !== e && (void 0 === this._defaultInstance && (this._defaultInstance = e, this._instanceMaps = {}), this._instanceMaps[t.appId] = e);
          }
        }, {
          key: "lightInstance",
          value: function value(t) {
            return this._shareInstance(t).lightInstance();
          }
        }, {
          key: "track",
          value: function value(t, e) {
            t = 0 < arguments.length && void 0 !== t ? t : {}, e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).track(t.eventName, t.properties, t.time, t.onComplete);
          }
        }, {
          key: "trackFirst",
          value: function value(t, e) {
            t = 0 < arguments.length && void 0 !== t ? t : {}, e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).trackFirstEvent(t);
          }
        }, {
          key: "trackUpdate",
          value: function value(t, e) {
            t = 0 < arguments.length && void 0 !== t ? t : {}, e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).trackUpdate(t);
          }
        }, {
          key: "trackOverwrite",
          value: function value(t, e) {
            t = 0 < arguments.length && void 0 !== t ? t : {}, e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).trackOverwrite(t);
          }
        }, {
          key: "timeEvent",
          value: function value(t, e) {
            t = 0 < arguments.length && void 0 !== t ? t : {}, e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).timeEvent(t.eventName, t.time);
          }
        }, {
          key: "userSet",
          value: function value(t, e) {
            t = 0 < arguments.length && void 0 !== t ? t : {}, e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).userSet(t.properties, t.time, t.onComplete);
          }
        }, {
          key: "userSetOnce",
          value: function value(t, e) {
            t = 0 < arguments.length && void 0 !== t ? t : {}, e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).userSetOnce(t.properties, t.time, t.onComplete);
          }
        }, {
          key: "userUnset",
          value: function value(t, e) {
            t = 0 < arguments.length && void 0 !== t ? t : {}, e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).userUnset(t.property, t.time, t.onComplete);
          }
        }, {
          key: "userAdd",
          value: function value(t, e) {
            t = 0 < arguments.length && void 0 !== t ? t : {}, e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).userAdd(t.properties, t.time, t.onComplete);
          }
        }, {
          key: "userAppend",
          value: function value(t, e) {
            t = 0 < arguments.length && void 0 !== t ? t : {}, e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).userAppend(t.properties, t.time, t.onComplete);
          }
        }, {
          key: "userUniqAppend",
          value: function value(t, e) {
            t = 0 < arguments.length && void 0 !== t ? t : {}, e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).userUniqAppend(t.properties, t.time, t.onComplete);
          }
        }, {
          key: "userDelete",
          value: function value(t, e) {
            t = 0 < arguments.length && void 0 !== t ? t : {}, e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).userDel(t.time, t.onComplete);
          }
        }, {
          key: "setSuperProperties",
          value: function value(t, e) {
            e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).setSuperProperties(t);
          }
        }, {
          key: "unsetSuperProperty",
          value: function value(t, e) {
            e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).unsetSuperProperty(t);
          }
        }, {
          key: "clearSuperProperties",
          value: function value(t) {
            this._shareInstance(t).clearSuperProperties();
          }
        }, {
          key: "getSuperProperties",
          value: function value(t) {
            return this._shareInstance(t).getSuperProperties();
          }
        }, {
          key: "setDynamicSuperProperties",
          value: function value(t, e) {
            e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).setDynamicSuperProperties(t);
          }
        }, {
          key: "getPresetProperties",
          value: function value(t) {
            return this._shareInstance(t).getPresetProperties();
          }
        }, {
          key: "login",
          value: function value(t, e) {
            e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).login(t);
          }
        }, {
          key: "logout",
          value: function value(t) {
            this._shareInstance(t).logout();
          }
        }, {
          key: "setDistinctId",
          value: function value(t, e) {
            e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).identify(t);
          }
        }, {
          key: "getDistinctId",
          value: function value(t) {
            return this._shareInstance(t).getDistinctId();
          }
        }, {
          key: "getAccountId",
          value: function value(t) {
            return this._shareInstance(t).getAccountId();
          }
        }, {
          key: "getSDKVersion",
          value: function value() {
            return "1.0.0";
          }
        }, {
          key: "getDeviceId",
          value: function value(t) {
            return this._shareInstance(t).getDeviceId();
          }
        }, {
          key: "flush",
          value: function value(t) {
            this._shareInstance(t).flush();
          }
        }, {
          key: "setTrackStatus",
          value: function value(t, e) {
            e = 1 < arguments.length && void 0 !== e ? e : "", this._shareInstance(e).setTrackStatus(t);
          }
        }, {
          key: "ThinkingDataAPI",
          value: function value() {
            return J;
          }
        }]), t;
      }();
      window.TDAnalytics = W, e.exports = W, cc._RF.pop();
    }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
  }, {
    "@tbmp/mp-cloud-sdk": void 0
  }]
}, {}, ["SpinePreviewMode", "blockEditorPrefab", "setBloackNumPrefab", "shared-index", "AdapterComponent", "main-start", "mini-game-viewport", "build-only", "client-event-key", "data-env", "data-type", "index", "tdanalytics.mg.cocoscreator.min", "req-common", "platform-utils"]);
//# sourceMappingURL=index.js.map 
 			});
 		define("ccRequire.js", function(require, module, exports){ 			
"use strict";

var moduleMap = {
  'src/assets/script-bundle/tools/lib/audio_extend.js': function src_assets_scriptBundle_tools_lib_audio_extendJs() {
    return require('src/assets/script-bundle/tools/lib/audio_extend.js');
  },
  'src/assets/script-bundle/tools/lib/runtime.js': function src_assets_scriptBundle_tools_lib_runtimeJs() {
    return require('src/assets/script-bundle/tools/lib/runtime.js');
  },
  'assets/internal/index.js': function assets_internal_indexJs() {
    return require('assets/internal/index.js');
  },
  'src/scripts/resources/index.js': function src_scripts_resources_indexJs() {
    return require('src/scripts/resources/index.js');
  },
  'src/scripts/eat-grass-bundle/index.js': function src_scripts_eatGrassBundle_indexJs() {
    return require('src/scripts/eat-grass-bundle/index.js');
  },
  'src/scripts/fill-blank-bundle/index.js': function src_scripts_fillBlankBundle_indexJs() {
    return require('src/scripts/fill-blank-bundle/index.js');
  },
  'src/scripts/game-effects-bundle/index.js': function src_scripts_gameEffectsBundle_indexJs() {
    return require('src/scripts/game-effects-bundle/index.js');
  },
  'src/scripts/mahjong-bundle/index.js': function src_scripts_mahjongBundle_indexJs() {
    return require('src/scripts/mahjong-bundle/index.js');
  },
  'src/scripts/merge-cake-bundle/index.js': function src_scripts_mergeCakeBundle_indexJs() {
    return require('src/scripts/merge-cake-bundle/index.js');
  },
  'src/scripts/move-block-bundle/index.js': function src_scripts_moveBlockBundle_indexJs() {
    return require('src/scripts/move-block-bundle/index.js');
  },
  'src/scripts/old-friend-return-bundle/index.js': function src_scripts_oldFriendReturnBundle_indexJs() {
    return require('src/scripts/old-friend-return-bundle/index.js');
  },
  'src/scripts/pass-count-guess-bundle/index.js': function src_scripts_passCountGuessBundle_indexJs() {
    return require('src/scripts/pass-count-guess-bundle/index.js');
  },
  'src/scripts/postcard-bundle/index.js': function src_scripts_postcardBundle_indexJs() {
    return require('src/scripts/postcard-bundle/index.js');
  },
  'src/scripts/shared-effects-bundle/index.js': function src_scripts_sharedEffectsBundle_indexJs() {
    return require('src/scripts/shared-effects-bundle/index.js');
  },
  'src/scripts/spokesperson-bundle/index.js': function src_scripts_spokespersonBundle_indexJs() {
    return require('src/scripts/spokesperson-bundle/index.js');
  },
  'src/scripts/stack-card-bundle/index.js': function src_scripts_stackCardBundle_indexJs() {
    return require('src/scripts/stack-card-bundle/index.js');
  },
  'src/scripts/world-bundle/index.js': function src_scripts_worldBundle_indexJs() {
    return require('src/scripts/world-bundle/index.js');
  },
  'src/scripts/level-theme-10/index.js': function src_scripts_levelTheme10_indexJs() {
    return require('src/scripts/level-theme-10/index.js');
  },
  'src/scripts/level-theme-11/index.js': function src_scripts_levelTheme11_indexJs() {
    return require('src/scripts/level-theme-11/index.js');
  },
  'src/scripts/level-theme-2/index.js': function src_scripts_levelTheme2_indexJs() {
    return require('src/scripts/level-theme-2/index.js');
  },
  'src/scripts/level-theme-3/index.js': function src_scripts_levelTheme3_indexJs() {
    return require('src/scripts/level-theme-3/index.js');
  },
  'src/scripts/level-theme-4/index.js': function src_scripts_levelTheme4_indexJs() {
    return require('src/scripts/level-theme-4/index.js');
  },
  'src/scripts/level-theme-5/index.js': function src_scripts_levelTheme5_indexJs() {
    return require('src/scripts/level-theme-5/index.js');
  },
  'src/scripts/level-theme-6/index.js': function src_scripts_levelTheme6_indexJs() {
    return require('src/scripts/level-theme-6/index.js');
  },
  'src/scripts/level-theme-7/index.js': function src_scripts_levelTheme7_indexJs() {
    return require('src/scripts/level-theme-7/index.js');
  },
  'src/scripts/level-theme-8/index.js': function src_scripts_levelTheme8_indexJs() {
    return require('src/scripts/level-theme-8/index.js');
  },
  'src/scripts/level-theme-9/index.js': function src_scripts_levelTheme9_indexJs() {
    return require('src/scripts/level-theme-9/index.js');
  },
  'src/scripts/level-theme-preview/index.js': function src_scripts_levelThemePreview_indexJs() {
    return require('src/scripts/level-theme-preview/index.js');
  },
  'assets/start-scene/index.js': function assets_startScene_indexJs() {
    return require('assets/start-scene/index.js');
  },
  'src/scripts/main/index.js': function src_scripts_main_indexJs() {
    return require('src/scripts/main/index.js');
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
 		define("long.js", function(require, module, exports){ 			
"use strict"; 
 			});
 		define("main.js", function(require, module, exports){ 			
"use strict";

window.boot = function () {
  var settings = window._CCSettings;
  window._CCSettings = undefined;
  var onStart = function onStart() {
    cc.view.enableRetina(true);
    cc.view.resizeWithBrowserSize(true);
    var launchScene = settings.launchScene; // load scene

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
  } // load plugins

  cc.assetManager.loadScript(settings.jsList.map(function (x) {
    return 'src/' + x;
  }), cb); // load bundles

  for (var i = 0; i < bundleRoot.length; i++) {
    cc.assetManager.loadBundle(bundleRoot[i], cb);
  }
}; 
 			});
 		define("src/assets/script-bundle/tools/lib/audio_extend.js", function(require, module, exports){ 			
"use strict";

(function () {
  if (cc.sys.platform !== cc.sys.ALIPAY_GAME) return;
  console.warn("alipay run audio_extend.js");
  var n = cc.audioEngine.play;
  cc.audioEngine.play = function (i, c, d) {
    var o = n(i, c, d);
    return null != o && cc.audioEngine._id2audio && cc.audioEngine._id2audio[o] && (cc.audioEngine._id2audio[o]._shouldRecycleOnEnded = !1), o;
  };
})(); 
 			});
 		define("src/assets/script-bundle/tools/lib/runtime.js", function(require, module, exports){ 			
"use strict";

var _typeof2 = require("../../../../../@babel/runtime/helpers/typeof");
(function () {
  if (cc.sys.platform === cc.sys.ALIPAY_GAME) {
    console.warn("alipay run runtime.js");
    var t = function (t) {
      "use strict";

      var r,
        e = Object.prototype,
        n = e.hasOwnProperty,
        o = Object.defineProperty || function (t, r, e) {
          t[r] = e.value;
        },
        i = "function" == typeof Symbol ? Symbol : {},
        a = i.iterator || "@@iterator",
        c = i.asyncIterator || "@@asyncIterator",
        u = i.toStringTag || "@@toStringTag";
      function h(t, r, e) {
        return Object.defineProperty(t, r, {
          value: e,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }), t[r];
      }
      try {
        h({}, "");
      } catch (S) {
        h = function h(t, r, e) {
          return t[r] = e;
        };
      }
      function l(t, r, e, n) {
        var i = r && r.prototype instanceof d ? r : d,
          a = Object.create(i.prototype),
          c = new P(n || []);
        return o(a, "_invoke", {
          value: O(t, e, c)
        }), a;
      }
      function f(t, r, e) {
        try {
          return {
            type: "normal",
            arg: t.call(r, e)
          };
        } catch (S) {
          return {
            type: "throw",
            arg: S
          };
        }
      }
      t.wrap = l;
      var s = "suspendedStart",
        p = "suspendedYield",
        y = "executing",
        v = "completed",
        g = {};
      function d() {}
      function m() {}
      function w() {}
      var b = {};
      h(b, a, function () {
        return this;
      });
      var L = Object.getPrototypeOf,
        x = L && L(L(T([])));
      x && x !== e && n.call(x, a) && (b = x);
      var E = w.prototype = d.prototype = Object.create(b);
      function j(t) {
        ["next", "throw", "return"].forEach(function (r) {
          h(t, r, function (t) {
            return this._invoke(r, t);
          });
        });
      }
      function _(t, r) {
        function e(o, i, a, c) {
          var u = f(t[o], t, i);
          if ("throw" !== u.type) {
            var h = u.arg,
              l = h.value;
            return l && "object" == _typeof2(l) && n.call(l, "__await") ? r.resolve(l.__await).then(function (t) {
              e("next", t, a, c);
            }, function (t) {
              e("throw", t, a, c);
            }) : r.resolve(l).then(function (t) {
              h.value = t, a(h);
            }, function (t) {
              return e("throw", t, a, c);
            });
          }
          c(u.arg);
        }
        var i;
        o(this, "_invoke", {
          value: function value(t, n) {
            function o() {
              return new r(function (r, o) {
                e(t, n, r, o);
              });
            }
            return i = i ? i.then(o, o) : o();
          }
        });
      }
      function O(t, r, e) {
        var n = s;
        return function (o, i) {
          if (n === y) throw new Error("Generator is already running");
          if (n === v) {
            if ("throw" === o) throw i;
            return F();
          }
          for (e.method = o, e.arg = i;;) {
            var a = e.delegate;
            if (a) {
              var c = G(a, e);
              if (c) {
                if (c === g) continue;
                return c;
              }
            }
            if ("next" === e.method) e.sent = e._sent = e.arg;else if ("throw" === e.method) {
              if (n === s) throw n = v, e.arg;
              e.dispatchException(e.arg);
            } else "return" === e.method && e.abrupt("return", e.arg);
            n = y;
            var u = f(t, r, e);
            if ("normal" === u.type) {
              if (n = e.done ? v : p, u.arg === g) continue;
              return {
                value: u.arg,
                done: e.done
              };
            }
            "throw" === u.type && (n = v, e.method = "throw", e.arg = u.arg);
          }
        };
      }
      function G(t, e) {
        var n = e.method,
          o = t.iterator[n];
        if (o === r) return e.delegate = null, "throw" === n && t.iterator.return && (e.method = "return", e.arg = r, G(t, e), "throw" === e.method) ? g : ("return" !== n && (e.method = "throw", e.arg = new TypeError("The iterator does not provide a '" + n + "' method")), g);
        var i = f(o, t.iterator, e.arg);
        if ("throw" === i.type) return e.method = "throw", e.arg = i.arg, e.delegate = null, g;
        var a = i.arg;
        return a ? a.done ? (e[t.resultName] = a.value, e.next = t.nextLoc, "return" !== e.method && (e.method = "next", e.arg = r), e.delegate = null, g) : a : (e.method = "throw", e.arg = new TypeError("iterator result is not an object"), e.delegate = null, g);
      }
      function k(t) {
        var r = {
          tryLoc: t[0]
        };
        1 in t && (r.catchLoc = t[1]), 2 in t && (r.finallyLoc = t[2], r.afterLoc = t[3]), this.tryEntries.push(r);
      }
      function N(t) {
        var r = t.completion || {};
        r.type = "normal", delete r.arg, t.completion = r;
      }
      function P(t) {
        this.tryEntries = [{
          tryLoc: "root"
        }], t.forEach(k, this), this.reset(!0);
      }
      function T(t) {
        if (t) {
          var e = t[a];
          if (e) return e.call(t);
          if ("function" == typeof t.next) return t;
          if (!isNaN(t.length)) {
            var o = -1,
              i = function e() {
                for (; ++o < t.length;) if (n.call(t, o)) return e.value = t[o], e.done = !1, e;
                return e.value = r, e.done = !0, e;
              };
            return i.next = i;
          }
        }
        return {
          next: F
        };
      }
      function F() {
        return {
          value: r,
          done: !0
        };
      }
      return m.prototype = w, o(E, "constructor", {
        value: w,
        configurable: !0
      }), o(w, "constructor", {
        value: m,
        configurable: !0
      }), m.displayName = h(w, u, "GeneratorFunction"), t.isGeneratorFunction = function (t) {
        var r = "function" == typeof t && t.constructor;
        return !!r && (r === m || "GeneratorFunction" === (r.displayName || r.name));
      }, t.mark = function (t) {
        return Object.setPrototypeOf ? Object.setPrototypeOf(t, w) : (t.__proto__ = w, h(t, u, "GeneratorFunction")), t.prototype = Object.create(E), t;
      }, t.awrap = function (t) {
        return {
          __await: t
        };
      }, j(_.prototype), h(_.prototype, c, function () {
        return this;
      }), t.AsyncIterator = _, t.async = function (r, e, n, o, i) {
        void 0 === i && (i = Promise);
        var a = new _(l(r, e, n, o), i);
        return t.isGeneratorFunction(e) ? a : a.next().then(function (t) {
          return t.done ? t.value : a.next();
        });
      }, j(E), h(E, u, "Generator"), h(E, a, function () {
        return this;
      }), h(E, "toString", function () {
        return "[object Generator]";
      }), t.keys = function (t) {
        var r = Object(t),
          e = [];
        for (var n in r) e.push(n);
        return e.reverse(), function t() {
          for (; e.length;) {
            var n = e.pop();
            if (n in r) return t.value = n, t.done = !1, t;
          }
          return t.done = !0, t;
        };
      }, t.values = T, P.prototype = {
        constructor: P,
        reset: function reset(t) {
          if (this.prev = 0, this.next = 0, this.sent = this._sent = r, this.done = !1, this.delegate = null, this.method = "next", this.arg = r, this.tryEntries.forEach(N), !t) for (var e in this) "t" === e.charAt(0) && n.call(this, e) && !isNaN(+e.slice(1)) && (this[e] = r);
        },
        stop: function stop() {
          this.done = !0;
          var t = this.tryEntries[0].completion;
          if ("throw" === t.type) throw t.arg;
          return this.rval;
        },
        dispatchException: function dispatchException(t) {
          if (this.done) throw t;
          var e = this;
          function o(n, o) {
            return c.type = "throw", c.arg = t, e.next = n, o && (e.method = "next", e.arg = r), !!o;
          }
          for (var i = this.tryEntries.length - 1; i >= 0; --i) {
            var a = this.tryEntries[i],
              c = a.completion;
            if ("root" === a.tryLoc) return o("end");
            if (a.tryLoc <= this.prev) {
              var u = n.call(a, "catchLoc"),
                h = n.call(a, "finallyLoc");
              if (u && h) {
                if (this.prev < a.catchLoc) return o(a.catchLoc, !0);
                if (this.prev < a.finallyLoc) return o(a.finallyLoc);
              } else if (u) {
                if (this.prev < a.catchLoc) return o(a.catchLoc, !0);
              } else {
                if (!h) throw new Error("try statement without catch or finally");
                if (this.prev < a.finallyLoc) return o(a.finallyLoc);
              }
            }
          }
        },
        abrupt: function abrupt(t, r) {
          for (var e = this.tryEntries.length - 1; e >= 0; --e) {
            var o = this.tryEntries[e];
            if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
              var i = o;
              break;
            }
          }
          i && ("break" === t || "continue" === t) && i.tryLoc <= r && r <= i.finallyLoc && (i = null);
          var a = i ? i.completion : {};
          return a.type = t, a.arg = r, i ? (this.method = "next", this.next = i.finallyLoc, g) : this.complete(a);
        },
        complete: function complete(t, r) {
          if ("throw" === t.type) throw t.arg;
          return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && r && (this.next = r), g;
        },
        finish: function finish(t) {
          for (var r = this.tryEntries.length - 1; r >= 0; --r) {
            var e = this.tryEntries[r];
            if (e.finallyLoc === t) return this.complete(e.completion, e.afterLoc), N(e), g;
          }
        },
        catch: function _catch(t) {
          for (var r = this.tryEntries.length - 1; r >= 0; --r) {
            var e = this.tryEntries[r];
            if (e.tryLoc === t) {
              var n = e.completion;
              if ("throw" === n.type) {
                var o = n.arg;
                N(e);
              }
              return o;
            }
          }
          throw new Error("illegal catch attempt");
        },
        delegateYield: function delegateYield(t, e, n) {
          return this.delegate = {
            iterator: T(t),
            resultName: e,
            nextLoc: n
          }, "next" === this.method && (this.arg = r), g;
        }
      }, t;
    }("object" == (typeof module === "undefined" ? "undefined" : _typeof2(module)) ? module.exports : {});
    try {
      regeneratorRuntime = t;
    } catch (r) {
      "object" == (typeof globalThis === "undefined" ? "undefined" : _typeof2(globalThis)) ? globalThis.regeneratorRuntime = t : Function("n", "regeneratorRuntime=n")(t);
    }
  }
})(); 
 			});
 		define("src/scripts/eat-grass-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/fill-blank-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/game-effects-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/level-theme-10/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/level-theme-11/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/level-theme-2/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/level-theme-3/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/level-theme-4/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/level-theme-5/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/level-theme-6/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/level-theme-7/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/level-theme-8/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/level-theme-9/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/level-theme-preview/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/mahjong-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/main/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/merge-cake-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/move-block-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/old-friend-return-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/pass-count-guess-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/postcard-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/shared-effects-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/spokesperson-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/stack-card-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/scripts/world-bundle/index.js", function(require, module, exports){ 			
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
//# sourceMappingURL=index.js.map 
 			});
 		define("src/settings.js", function(require, module, exports){ 			
"use strict";

window._CCSettings = {
  platform: "wechatgame",
  groupList: ["default", "groupRender", "activity"],
  collisionMatrix: [[true], [false, false], [false, false, false]],
  hasResourcesBundle: true,
  hasStartSceneBundle: true,
  remoteBundles: ["resources", "eat-grass-bundle", "fill-blank-bundle", "game-effects-bundle", "mahjong-bundle", "merge-cake-bundle", "move-block-bundle", "old-friend-return-bundle", "pass-count-guess-bundle", "postcard-bundle", "shared-effects-bundle", "spokesperson-bundle", "stack-card-bundle", "world-bundle", "level-theme-10", "level-theme-11", "level-theme-2", "level-theme-3", "level-theme-4", "level-theme-5", "level-theme-6", "level-theme-7", "level-theme-8", "level-theme-9", "level-theme-preview", "main"],
  subpackages: ["script-bundle", "eat-grass-code-bundle", "fill-blank-code-bundle", "game-effects-code-bundle", "mahjong-code-bundle", "merge-cake-code-bundle", "move-block-code-bundle", "old-friend-return-code-bundle", "pass-count-guess-code-bundle", "shared-effects-code-bundle", "spokesperson-code-bundle", "stack-card-code-bundle", "world-code-bundle"],
  launchScene: "db://assets/scene/main.fire",
  orientation: "portrait",
  server: "https://cat-match-static.easygame2021.com/catMatch/sheep_wx/",
  jsList: ["assets/script-bundle/tools/lib/audio_extend.js", "assets/script-bundle/tools/lib/runtime.js"],
  bundleVers: {
    internal: "e6604",
    resources: "f057c",
    "script-bundle": "4001c",
    "eat-grass-bundle": "65ad4",
    "eat-grass-code-bundle": "23c68",
    "fill-blank-bundle": "3a05b",
    "fill-blank-code-bundle": "3f7a3",
    "game-effects-bundle": "f8f96",
    "game-effects-code-bundle": "5b600",
    "mahjong-bundle": "404da",
    "mahjong-code-bundle": "ec143",
    "merge-cake-bundle": "6884c",
    "merge-cake-code-bundle": "7922f",
    "move-block-bundle": "8df1a",
    "move-block-code-bundle": "c68d1",
    "old-friend-return-bundle": "9952a",
    "old-friend-return-code-bundle": "8d980",
    "pass-count-guess-bundle": "d99bc",
    "pass-count-guess-code-bundle": "1e4eb",
    "postcard-bundle": "45a3d",
    "shared-effects-bundle": "e06e1",
    "shared-effects-code-bundle": "80e3a",
    "spokesperson-bundle": "ba5a6",
    "spokesperson-code-bundle": "c0f69",
    "stack-card-bundle": "c1622",
    "stack-card-code-bundle": "1637c",
    "world-bundle": "f6da1",
    "world-code-bundle": "b1143",
    "level-theme-10": "0259f",
    "level-theme-11": "248dc",
    "level-theme-2": "3d4cd",
    "level-theme-3": "de676",
    "level-theme-4": "75dd2",
    "level-theme-5": "a47e1",
    "level-theme-6": "d7a61",
    "level-theme-7": "e2fd6",
    "level-theme-8": "bef23",
    "level-theme-9": "df5c2",
    "level-theme-preview": "e89c7",
    "start-scene": "0bb46",
    main: "49493"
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
require('./src/settings'); // Introduce Cocos Service here

require('./main'); // TODO: move to common
// Adjust devicePixelRatio

cc.view._maxPixelRatio = 4;
if (cc.sys.platform !== cc.sys.WECHAT_GAME_SUB) {
  // Release Image objects after uploaded gl texture
  cc.macro.CLEANUP_IMAGE_CACHE = true;
}
window.boot(); 
 			}); 	require("game.js");
 	
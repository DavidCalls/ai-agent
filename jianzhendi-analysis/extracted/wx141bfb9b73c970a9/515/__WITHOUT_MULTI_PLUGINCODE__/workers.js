
	define("spokesperson-workers/@babel/runtime/helpers/typeof.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
function _typeof(o){return module.exports=_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(o){return typeof o}:function(o){return o&&"function"==typeof Symbol&&o.constructor===Symbol&&o!==Symbol.prototype?"symbol":typeof o},_typeof(o)}module.exports=_typeof; 
 			});
 		define("spokesperson-workers/codec.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";

var _typeof2 = require("../spokesperson-workers/@babel/runtime/helpers/typeof");
var PhotoCodec = function (_document$currentScri) {
  var _scriptName = typeof document != 'undefined' ? (_document$currentScri = document.currentScript) === null || _document$currentScri === void 0 ? void 0 : _document$currentScri.src : undefined;
  if (typeof __filename != 'undefined') _scriptName || (_scriptName = __filename);
  return function () {
    var moduleArg = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var moduleRtn;
    var Module = moduleArg;
    if (typeof globalThis.fetch == "undefined") {
      globalThis.fetch = function (url, options) {
        options = options || {};
        return new Promise(function (resolve, reject) {
          var request = new XMLHttpRequest();
          var _keys = [];
          var headers = {};
          request.responseType = "arraybuffer";
          var _response = function response() {
            return {
              ok: (request.status / 100 | 0) == 2,
              statusText: request.statusText,
              status: request.status,
              url: request.responseURL,
              text: function text() {
                return Promise.resolve(request.responseText);
              },
              json: function json() {
                return Promise.resolve(request.responseText).then(JSON.parse);
              },
              blob: function blob() {
                return Promise.resolve(new Blob([request.response]));
              },
              arrayBuffer: function arrayBuffer() {
                return Promise.resolve(request.response);
              },
              clone: _response,
              headers: {
                keys: function keys() {
                  return _keys;
                },
                entries: function entries() {
                  return _keys.map(function (n) {
                    return [n, request.getResponseHeader(n)];
                  });
                },
                get: function get(n) {
                  return request.getResponseHeader(n);
                },
                has: function has(n) {
                  return request.getResponseHeader(n) != null;
                }
              }
            };
          };
          request.open(options.method || "get", url, true);
          request.onload = function () {
            request.getAllResponseHeaders().toLowerCase().replace(/^(.+?):/gm, function (m, key) {
              headers[key] || _keys.push(headers[key] = key);
            });
            resolve(_response());
          };
          request.onerror = reject;
          request.withCredentials = options.credentials == "include";
          for (var i in options.headers) {
            request.setRequestHeader(i, options.headers[i]);
          }
          request.send(options.body || null);
        });
      };
    }
    var readyPromiseResolve, readyPromiseReject;
    var readyPromise = new Promise(function (resolve, reject) {
      readyPromiseResolve = resolve;
      readyPromiseReject = reject;
    });
    var ENVIRONMENT_IS_WEB = (typeof window === "undefined" ? "undefined" : _typeof2(window)) == "object";
    var ENVIRONMENT_IS_WORKER = typeof importScripts == "function";
    var ENVIRONMENT_IS_NODE = (typeof process === "undefined" ? "undefined" : _typeof2(process)) == "object" && _typeof2(process.versions) == "object" && typeof process.versions.node == "string";
    if (ENVIRONMENT_IS_NODE) {}
    var moduleOverrides = Object.assign({}, Module);
    var arguments_ = [];
    var thisProgram = "./this.program";
    var quit_ = function quit_(status, toThrow) {
      throw toThrow;
    };
    var scriptDirectory = "";
    function locateFile(path) {
      if (Module["locateFile"]) {
        return Module["locateFile"](path, scriptDirectory);
      }
      return scriptDirectory + path;
    }
    var readAsync, readBinary;
    if (ENVIRONMENT_IS_NODE) {
      var fs = require("fs");
      var nodePath = require("path");
      scriptDirectory = __dirname + "/";
      readBinary = function readBinary(filename) {
        filename = isFileURI(filename) ? new URL(filename) : nodePath.normalize(filename);
        var ret = fs.readFileSync(filename);
        return ret;
      };
      readAsync = function readAsync(filename) {
        var binary = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
        filename = isFileURI(filename) ? new URL(filename) : nodePath.normalize(filename);
        return new Promise(function (resolve, reject) {
          fs.readFile(filename, binary ? undefined : "utf8", function (err, data) {
            if (err) reject(err);else resolve(binary ? data.buffer : data);
          });
        });
      };
      if (!Module["thisProgram"] && process.argv.length > 1) {
        thisProgram = process.argv[1].replace(/\\/g, "/");
      }
      arguments_ = process.argv.slice(2);
      quit_ = function quit_(status, toThrow) {
        process.exitCode = status;
        throw toThrow;
      };
    } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
      if (ENVIRONMENT_IS_WORKER) {
        scriptDirectory = self.location.href;
      } else if (typeof document != "undefined" && document.currentScript) {
        scriptDirectory = document.currentScript.src;
      }
      if (_scriptName) {
        scriptDirectory = _scriptName;
      }
      if (scriptDirectory.startsWith("blob:")) {
        scriptDirectory = "";
      } else {
        scriptDirectory = scriptDirectory.substr(0, scriptDirectory.replace(/[?#].*/, "").lastIndexOf("/") + 1);
      }
      {
        if (ENVIRONMENT_IS_WORKER) {
          readBinary = function readBinary(url) {
            var xhr = new XMLHttpRequest();
            xhr.open("GET", url, false);
            xhr.responseType = "arraybuffer";
            xhr.send(null);
            return new Uint8Array(xhr.response);
          };
        }
        readAsync = function readAsync(url) {
          return fetch(url, {
            credentials: "same-origin"
          }).then(function (response) {
            if (response.ok) {
              return response.arrayBuffer();
            }
            return Promise.reject(new Error(response.status + " : " + response.url));
          });
        };
      }
    } else {}
    var out = Module["print"] || console.log.bind(console);
    var err = Module["printErr"] || console.error.bind(console);
    Object.assign(Module, moduleOverrides);
    moduleOverrides = null;
    if (Module["arguments"]) arguments_ = Module["arguments"];
    if (Module["thisProgram"]) thisProgram = Module["thisProgram"];
    if (Module["quit"]) quit_ = Module["quit"];
    var wasmBinary;
    if (Module["wasmBinary"]) wasmBinary = Module["wasmBinary"];
    var wasmMemory;
    var ABORT = false;
    var EXITSTATUS;
    var HEAP8, HEAPU8, HEAP16, HEAPU16, HEAP32, HEAPU32, HEAPF32, HEAPF64;
    function updateMemoryViews() {
      var b = wasmMemory.buffer;
      Module["HEAP8"] = HEAP8 = new Int8Array(b);
      Module["HEAP16"] = HEAP16 = new Int16Array(b);
      Module["HEAPU8"] = HEAPU8 = new Uint8Array(b);
      Module["HEAPU16"] = HEAPU16 = new Uint16Array(b);
      Module["HEAP32"] = HEAP32 = new Int32Array(b);
      Module["HEAPU32"] = HEAPU32 = new Uint32Array(b);
      Module["HEAPF32"] = HEAPF32 = new Float32Array(b);
      Module["HEAPF64"] = HEAPF64 = new Float64Array(b);
    }
    var __ATPRERUN__ = [];
    var __ATINIT__ = [];
    var __ATPOSTRUN__ = [];
    var runtimeInitialized = false;
    function preRun() {
      if (Module["preRun"]) {
        if (typeof Module["preRun"] == "function") Module["preRun"] = [Module["preRun"]];
        while (Module["preRun"].length) {
          addOnPreRun(Module["preRun"].shift());
        }
      }
      callRuntimeCallbacks(__ATPRERUN__);
    }
    function initRuntime() {
      runtimeInitialized = true;
      callRuntimeCallbacks(__ATINIT__);
    }
    function postRun() {
      if (Module["postRun"]) {
        if (typeof Module["postRun"] == "function") Module["postRun"] = [Module["postRun"]];
        while (Module["postRun"].length) {
          addOnPostRun(Module["postRun"].shift());
        }
      }
      callRuntimeCallbacks(__ATPOSTRUN__);
    }
    function addOnPreRun(cb) {
      __ATPRERUN__.unshift(cb);
    }
    function addOnInit(cb) {
      __ATINIT__.unshift(cb);
    }
    function addOnPostRun(cb) {
      __ATPOSTRUN__.unshift(cb);
    }
    var runDependencies = 0;
    var runDependencyWatcher = null;
    var dependenciesFulfilled = null;
    function addRunDependency(id) {
      var _Module$monitorRunDep;
      runDependencies++;
      (_Module$monitorRunDep = Module["monitorRunDependencies"]) === null || _Module$monitorRunDep === void 0 || _Module$monitorRunDep.call(Module, runDependencies);
    }
    function removeRunDependency(id) {
      var _Module$monitorRunDep2;
      runDependencies--;
      (_Module$monitorRunDep2 = Module["monitorRunDependencies"]) === null || _Module$monitorRunDep2 === void 0 || _Module$monitorRunDep2.call(Module, runDependencies);
      if (runDependencies == 0) {
        if (runDependencyWatcher !== null) {
          clearInterval(runDependencyWatcher);
          runDependencyWatcher = null;
        }
        if (dependenciesFulfilled) {
          var callback = dependenciesFulfilled;
          dependenciesFulfilled = null;
          callback();
        }
      }
    }
    function abort(what) {
      var _Module$onAbort;
      (_Module$onAbort = Module["onAbort"]) === null || _Module$onAbort === void 0 || _Module$onAbort.call(Module, what);
      what = "Aborted(" + what + ")";
      err(what);
      ABORT = true;
      EXITSTATUS = 1;
      what += ". Build with -sASSERTIONS for more info.";
      var e = new WebAssembly.RuntimeError(what);
      readyPromiseReject(e);
      throw e;
    }
    var dataURIPrefix = "data:application/octet-stream;base64,";
    var isDataURI = function isDataURI(filename) {
      return filename.startsWith(dataURIPrefix);
    };
    var isFileURI = function isFileURI(filename) {
      return filename.startsWith("file://");
    };
    function findWasmBinary() {
      var f = "codec.wasm";
      if (!isDataURI(f)) {
        return locateFile(f);
      }
      return f;
    }
    var wasmBinaryFile;
    function getBinarySync(file) {
      if (file == wasmBinaryFile && wasmBinary) {
        return new Uint8Array(wasmBinary);
      }
      if (readBinary) {
        return readBinary(file);
      }
      throw "both async and sync fetching of the wasm failed";
    }
    function getBinaryPromise(binaryFile) {
      if (!wasmBinary) {
        return readAsync(binaryFile).then(function (response) {
          return new Uint8Array(response);
        }, function () {
          return getBinarySync(binaryFile);
        });
      }
      return Promise.resolve().then(function () {
        return getBinarySync(binaryFile);
      });
    }
    function instantiateArrayBuffer(binaryFile, imports, receiver) {
      return getBinaryPromise(binaryFile).then(function (binary) {
        return WebAssembly.instantiate(binary, imports);
      }).then(receiver, function (reason) {
        err("failed to asynchronously prepare wasm: ".concat(reason));
        abort(reason);
      });
    }
    function instantiateAsync(binary, binaryFile, imports, callback) {
      if (!binary && typeof WebAssembly.instantiateStreaming == "function" && !isDataURI(binaryFile) && !ENVIRONMENT_IS_NODE && typeof fetch == "function") {
        return fetch(binaryFile, {
          credentials: "same-origin"
        }).then(function (response) {
          var result = WebAssembly.instantiateStreaming(response, imports);
          return result.then(callback, function (reason) {
            err("wasm streaming compile failed: ".concat(reason));
            err("falling back to ArrayBuffer instantiation");
            return instantiateArrayBuffer(binaryFile, imports, callback);
          });
        });
      }
      return instantiateArrayBuffer(binaryFile, imports, callback);
    }
    function getWasmImports() {
      return {
        env: wasmImports,
        wasi_snapshot_preview1: wasmImports
      };
    }
    function createWasm() {
      var info = getWasmImports();
      function receiveInstance(instance, module) {
        wasmExports = instance.exports;
        wasmMemory = wasmExports["memory"];
        updateMemoryViews();
        wasmTable = wasmExports["__indirect_function_table"];
        addOnInit(wasmExports["__wasm_call_ctors"]);
        removeRunDependency("wasm-instantiate");
        return wasmExports;
      }
      addRunDependency("wasm-instantiate");
      function receiveInstantiationResult(result) {
        receiveInstance(result["instance"]);
      }
      if (Module["instantiateWasm"]) {
        try {
          return Module["instantiateWasm"](info, receiveInstance);
        } catch (e) {
          err("Module.instantiateWasm callback failed with error: ".concat(e));
          readyPromiseReject(e);
        }
      }
      if (!wasmBinaryFile) wasmBinaryFile = findWasmBinary();
      instantiateAsync(wasmBinary, wasmBinaryFile, info, receiveInstantiationResult).catch(readyPromiseReject);
      return {};
    }
    function ExitStatus(status) {
      this.name = "ExitStatus";
      this.message = "Program terminated with exit(".concat(status, ")");
      this.status = status;
    }
    var callRuntimeCallbacks = function callRuntimeCallbacks(callbacks) {
      while (callbacks.length > 0) {
        callbacks.shift()(Module);
      }
    };
    var noExitRuntime = Module["noExitRuntime"] || true;
    var stackRestore = function stackRestore(val) {
      return _emscripten_stack_restore(val);
    };
    var stackSave = function stackSave() {
      return _emscripten_stack_get_current2();
    };
    var __emscripten_memcpy_js = Uint8Array.prototype.copyWithin ? function (dest, src, num) {
      return HEAPU8.copyWithin(dest, src, src + num);
    } : function (dest, src, num) {
      return HEAPU8.set(HEAPU8.subarray(src, src + num), dest);
    };
    var __emscripten_throw_longjmp = function __emscripten_throw_longjmp() {
      throw Infinity;
    };
    var _emscripten_resize_heap = function _emscripten_resize_heap(requestedSize) {
      var oldSize = HEAPU8.length;
      requestedSize >>>= 0;
      return false;
    };
    var ENV = {};
    var getExecutableName = function getExecutableName() {
      return thisProgram || "./this.program";
    };
    var _getEnvStrings = function getEnvStrings() {
      if (!_getEnvStrings.strings) {
        var lang = ((typeof navigator === "undefined" ? "undefined" : _typeof2(navigator)) == "object" && navigator.languages && navigator.languages[0] || "C").replace("-", "_") + ".UTF-8";
        var env = {
          USER: "web_user",
          LOGNAME: "web_user",
          PATH: "/",
          PWD: "/",
          HOME: "/home/web_user",
          LANG: lang,
          _: getExecutableName()
        };
        for (var x in ENV) {
          if (ENV[x] === undefined) delete env[x];else env[x] = ENV[x];
        }
        var strings = [];
        for (var x in env) {
          strings.push("".concat(x, "=").concat(env[x]));
        }
        _getEnvStrings.strings = strings;
      }
      return _getEnvStrings.strings;
    };
    var stringToAscii = function stringToAscii(str, buffer) {
      for (var i = 0; i < str.length; ++i) {
        HEAP8[buffer++] = str.charCodeAt(i);
      }
      HEAP8[buffer] = 0;
    };
    var _environ_get = function _environ_get(__environ, environ_buf) {
      var bufSize = 0;
      _getEnvStrings().forEach(function (string, i) {
        var ptr = environ_buf + bufSize;
        HEAPU32[__environ + i * 4 >> 2] = ptr;
        stringToAscii(string, ptr);
        bufSize += string.length + 1;
      });
      return 0;
    };
    var _environ_sizes_get = function _environ_sizes_get(penviron_count, penviron_buf_size) {
      var strings = _getEnvStrings();
      HEAPU32[penviron_count >> 2] = strings.length;
      var bufSize = 0;
      strings.forEach(function (string) {
        return bufSize += string.length + 1;
      });
      HEAPU32[penviron_buf_size >> 2] = bufSize;
      return 0;
    };
    var runtimeKeepaliveCounter = 0;
    var keepRuntimeAlive = function keepRuntimeAlive() {
      return noExitRuntime || runtimeKeepaliveCounter > 0;
    };
    var _proc_exit = function _proc_exit(code) {
      EXITSTATUS = code;
      if (!keepRuntimeAlive()) {
        var _Module$onExit;
        (_Module$onExit = Module["onExit"]) === null || _Module$onExit === void 0 || _Module$onExit.call(Module, code);
        ABORT = true;
      }
      quit_(code, new ExitStatus(code));
    };
    var exitJS = function exitJS(status, implicit) {
      EXITSTATUS = status;
      _proc_exit(status);
    };
    var _exit = exitJS;
    var _fd_close = function _fd_close(fd) {
      return 52;
    };
    var convertI32PairToI53Checked = function convertI32PairToI53Checked(lo, hi) {
      return hi + 2097152 >>> 0 < 4194305 - !!lo ? (lo >>> 0) + hi * 4294967296 : NaN;
    };
    function _fd_seek(fd, offset_low, offset_high, whence, newOffset) {
      var offset = convertI32PairToI53Checked(offset_low, offset_high);
      return 70;
    }
    var printCharBuffers = [null, [], []];
    var UTF8Decoder = typeof TextDecoder != "undefined" ? new TextDecoder() : undefined;
    var UTF8ArrayToString = function UTF8ArrayToString(heapOrArray, idx, maxBytesToRead) {
      var endIdx = idx + maxBytesToRead;
      var endPtr = idx;
      while (heapOrArray[endPtr] && !(endPtr >= endIdx)) ++endPtr;
      if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) {
        return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
      }
      var str = "";
      while (idx < endPtr) {
        var u0 = heapOrArray[idx++];
        if (!(u0 & 128)) {
          str += String.fromCharCode(u0);
          continue;
        }
        var u1 = heapOrArray[idx++] & 63;
        if ((u0 & 224) == 192) {
          str += String.fromCharCode((u0 & 31) << 6 | u1);
          continue;
        }
        var u2 = heapOrArray[idx++] & 63;
        if ((u0 & 240) == 224) {
          u0 = (u0 & 15) << 12 | u1 << 6 | u2;
        } else {
          u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
        }
        if (u0 < 65536) {
          str += String.fromCharCode(u0);
        } else {
          var ch = u0 - 65536;
          str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
        }
      }
      return str;
    };
    var printChar = function printChar(stream, curr) {
      var buffer = printCharBuffers[stream];
      if (curr === 0 || curr === 10) {
        (stream === 1 ? out : err)(UTF8ArrayToString(buffer, 0));
        buffer.length = 0;
      } else {
        buffer.push(curr);
      }
    };
    var UTF8ToString = function UTF8ToString(ptr, maxBytesToRead) {
      return ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead) : "";
    };
    var _fd_write = function _fd_write(fd, iov, iovcnt, pnum) {
      var num = 0;
      for (var i = 0; i < iovcnt; i++) {
        var ptr = HEAPU32[iov >> 2];
        var len = HEAPU32[iov + 4 >> 2];
        iov += 8;
        for (var j = 0; j < len; j++) {
          printChar(fd, HEAPU8[ptr + j]);
        }
        num += len;
      }
      HEAPU32[pnum >> 2] = num;
      return 0;
    };
    var wasmTableMirror = [];
    var wasmTable;
    var getWasmTableEntry = function getWasmTableEntry(funcPtr) {
      var func = wasmTableMirror[funcPtr];
      if (!func) {
        if (funcPtr >= wasmTableMirror.length) wasmTableMirror.length = funcPtr + 1;
        wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
      }
      return func;
    };
    var wasmImports = {
      _emscripten_memcpy_js: __emscripten_memcpy_js,
      _emscripten_throw_longjmp: __emscripten_throw_longjmp,
      emscripten_resize_heap: _emscripten_resize_heap,
      environ_get: _environ_get,
      environ_sizes_get: _environ_sizes_get,
      exit: _exit,
      fd_close: _fd_close,
      fd_seek: _fd_seek,
      fd_write: _fd_write,
      invoke_ii: invoke_ii,
      invoke_iii: invoke_iii,
      invoke_iiii: invoke_iiii,
      invoke_iiiii: invoke_iiiii,
      invoke_vi: invoke_vi,
      invoke_vii: invoke_vii,
      invoke_viii: invoke_viii
    };
    var wasmExports = createWasm();
    var _wasm_call_ctors = function ___wasm_call_ctors() {
      return (_wasm_call_ctors = wasmExports["__wasm_call_ctors"])();
    };
    var _photo_error = Module["_photo_error"] = function () {
      return (_photo_error = Module["_photo_error"] = wasmExports["photo_error"])();
    };
    var _photo_clear_output = Module["_photo_clear_output"] = function () {
      return (_photo_clear_output = Module["_photo_clear_output"] = wasmExports["photo_clear_output"])();
    };
    var _free = Module["_free"] = function (a0) {
      return (_free = Module["_free"] = wasmExports["free"])(a0);
    };
    var _photo_clear = Module["_photo_clear"] = function () {
      return (_photo_clear = Module["_photo_clear"] = wasmExports["photo_clear"])();
    };
    var _photo_load = Module["_photo_load"] = function (a0, a1, a2) {
      return (_photo_load = Module["_photo_load"] = wasmExports["photo_load"])(a0, a1, a2);
    };
    var _malloc = Module["_malloc"] = function (a0) {
      return (_malloc = Module["_malloc"] = wasmExports["malloc"])(a0);
    };
    var _photo_encode_thumb = Module["_photo_encode_thumb"] = function () {
      return (_photo_encode_thumb = Module["_photo_encode_thumb"] = wasmExports["photo_encode_thumb"])();
    };
    var _photo_crop = Module["_photo_crop"] = function (a0, a1, a2, a3, a4, a5, a6) {
      return (_photo_crop = Module["_photo_crop"] = wasmExports["photo_crop"])(a0, a1, a2, a3, a4, a5, a6);
    };
    var _photo_work = Module["_photo_work"] = function () {
      return (_photo_work = Module["_photo_work"] = wasmExports["photo_work"])();
    };
    var _photo_width = Module["_photo_width"] = function () {
      return (_photo_width = Module["_photo_width"] = wasmExports["photo_width"])();
    };
    var _photo_height = Module["_photo_height"] = function () {
      return (_photo_height = Module["_photo_height"] = wasmExports["photo_height"])();
    };
    var _photo_thumb = Module["_photo_thumb"] = function () {
      return (_photo_thumb = Module["_photo_thumb"] = wasmExports["photo_thumb"])();
    };
    var _photo_thumb_width = Module["_photo_thumb_width"] = function () {
      return (_photo_thumb_width = Module["_photo_thumb_width"] = wasmExports["photo_thumb_width"])();
    };
    var _photo_thumb_height = Module["_photo_thumb_height"] = function () {
      return (_photo_thumb_height = Module["_photo_thumb_height"] = wasmExports["photo_thumb_height"])();
    };
    var _photo_jpeg = Module["_photo_jpeg"] = function () {
      return (_photo_jpeg = Module["_photo_jpeg"] = wasmExports["photo_jpeg"])();
    };
    var _photo_jpeg_size = Module["_photo_jpeg_size"] = function () {
      return (_photo_jpeg_size = Module["_photo_jpeg_size"] = wasmExports["photo_jpeg_size"])();
    };
    var _setThrew2 = function _setThrew(a0, a1) {
      return (_setThrew2 = wasmExports["setThrew"])(a0, a1);
    };
    var _emscripten_stack_restore = function __emscripten_stack_restore(a0) {
      return (_emscripten_stack_restore = wasmExports["_emscripten_stack_restore"])(a0);
    };
    var _emscripten_stack_alloc = function __emscripten_stack_alloc(a0) {
      return (_emscripten_stack_alloc = wasmExports["_emscripten_stack_alloc"])(a0);
    };
    var _emscripten_stack_get_current2 = function _emscripten_stack_get_current() {
      return (_emscripten_stack_get_current2 = wasmExports["emscripten_stack_get_current"])();
    };
    var dynCall_jiji = Module["dynCall_jiji"] = function (a0, a1, a2, a3, a4) {
      return (dynCall_jiji = Module["dynCall_jiji"] = wasmExports["dynCall_jiji"])(a0, a1, a2, a3, a4);
    };
    function invoke_ii(index, a1) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew2(1, 0);
      }
    }
    function invoke_vi(index, a1) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew2(1, 0);
      }
    }
    function invoke_viii(index, a1, a2, a3) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew2(1, 0);
      }
    }
    function invoke_iii(index, a1, a2) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew2(1, 0);
      }
    }
    function invoke_iiiii(index, a1, a2, a3, a4) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3, a4);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew2(1, 0);
      }
    }
    function invoke_iiii(index, a1, a2, a3) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew2(1, 0);
      }
    }
    function invoke_vii(index, a1, a2) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2);
      } catch (e) {
        stackRestore(sp);
        if (e !== e + 0) throw e;
        _setThrew2(1, 0);
      }
    }
    Module["UTF8ToString"] = UTF8ToString;
    var calledRun;
    dependenciesFulfilled = function runCaller() {
      if (!calledRun) run();
      if (!calledRun) dependenciesFulfilled = runCaller;
    };
    function run() {
      if (runDependencies > 0) {
        return;
      }
      preRun();
      if (runDependencies > 0) {
        return;
      }
      function doRun() {
        var _Module$onRuntimeInit;
        if (calledRun) return;
        calledRun = true;
        Module["calledRun"] = true;
        if (ABORT) return;
        initRuntime();
        readyPromiseResolve(Module);
        (_Module$onRuntimeInit = Module["onRuntimeInitialized"]) === null || _Module$onRuntimeInit === void 0 || _Module$onRuntimeInit.call(Module);
        postRun();
      }
      if (Module["setStatus"]) {
        Module["setStatus"]("Running...");
        setTimeout(function () {
          setTimeout(function () {
            Module["setStatus"]("");
          }, 1);
          doRun();
        }, 1);
      } else {
        doRun();
      }
    }
    if (Module["preInit"]) {
      if (typeof Module["preInit"] == "function") Module["preInit"] = [Module["preInit"]];
      while (Module["preInit"].length > 0) {
        Module["preInit"].pop()();
      }
    }
    run();
    moduleRtn = readyPromise;
    return moduleRtn;
  };
}();
if ((typeof exports === "undefined" ? "undefined" : _typeof2(exports)) === 'object' && (typeof module === "undefined" ? "undefined" : _typeof2(module)) === 'object') module.exports = PhotoCodec;else if (typeof define === 'function' && define['amd']) define([], function () {
  return PhotoCodec;
}); 
 			});
 		define("spokesperson-workers/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
'use strict';

var createCodec = require('./runtime');
var codec;
worker.onMessage(function (message) {
  function reply(result) {
    worker.postMessage({
      id: message.id,
      result: result
    });
  }
  function fail(error) {
    worker.postMessage({
      id: message.id,
      error: String(error && (error.message || error.errMsg) || error)
    });
  }
  try {
    if (message.op === 'init') {
      var wasm = typeof WXWebAssembly === 'undefined' ? null : WXWebAssembly;
      createCodec(wasm).then(function (run) {
        codec = run;
        reply({});
      }).catch(fail);
      return;
    }
    if (!codec) throw Error('照片组件尚未就绪');
    reply(codec(message));
  } catch (error) {
    fail(error);
  }
}); 
 			});
 		define("spokesperson-workers/protocol.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
'use strict';

var maxJpegBytes = 8 * 1024 * 1024;
var maxSourcePixels = 64000000;
var maxSourceEdge = 2047 * 8;
function bytesOf(buffer) {
  if (ArrayBuffer.isView(buffer)) return new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  if (Object.prototype.toString.call(buffer) !== '[object ArrayBuffer]') throw Error('照片二进制消息无效');
  return new Uint8Array(buffer);
}

// Shared by the WeChat and Douyin main threads.
function jpegInfo(buffer) {
  var b = bytesOf(buffer),
    d = new DataView(b.buffer, b.byteOffset, b.byteLength);
  var p = 2,
    orientation = 1,
    orientationFallback = false,
    dimensions = null;
  if (!b.length || b.length > maxJpegBytes) throw Error('文件必须 ≤8MiB');
  if (b[0] !== 255 || b[1] !== 216) throw Error('首版仅支持普通 JPEG，PNG/HEIC 暂不支持');
  while (p + 4 <= b.length) {
    if (b[p++] !== 255) throw Error('损坏的JPEG段');
    while (b[p] === 255) p++;
    var marker = b[p++];
    if (marker === 0xda || marker === 0xd9) break;
    if (marker === 0x01 || marker >= 0xd0 && marker <= 0xd7) continue;
    if (p + 2 > b.length) throw Error('JPEG截断');
    var len = d.getUint16(p),
      end = p + len;
    if (len < 2 || end > b.length) throw Error('JPEG截断');
    if (marker === 0xe1 && len >= 16 && d.getUint32(p + 2) === 0x45786966 && d.getUint16(p + 6) === 0) {
      var t = p + 8,
        order = d.getUint16(t),
        le = order === 0x4949;
      if (order !== 0x4949 && order !== 0x4d4d) throw Error('无效EXIF字节序');
      if (d.getUint16(t + 2, le) !== 42) throw Error('无效EXIF');
      var ifd = t + d.getUint32(t + 4, le);
      if (ifd < t || ifd + 2 > end) throw Error('EXIF越界');
      var n = d.getUint16(ifd, le);
      if (n > 2048 || ifd + 2 + n * 12 > end) throw Error('EXIF目录越界');
      for (var i = 0; i < n; i++) {
        var q = ifd + 2 + i * 12;
        if (d.getUint16(q, le) === 0x112) {
          var type = d.getUint16(q + 2, le),
            count = d.getUint32(q + 4, le);
          var value = count === 1 && type === 3 ? d.getUint16(q + 8, le) : count === 1 && type === 4 ? d.getUint32(q + 8, le) : 0;
          orientationFallback = !(value >= 1 && value <= 8);
          orientation = orientationFallback ? 1 : value;
        }
      }
    }
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      if (marker !== 0xc0) throw Error('首版不支持渐进或特殊JPEG，请选择普通JPEG');
      if (len < 8 || b[p + 2] !== 8) throw Error('仅支持8-bit JPEG');
      var h = d.getUint16(p + 3),
        w = d.getUint16(p + 5);
      if (!w || !h) throw Error('缺少JPEG尺寸');
      if (w > maxSourceEdge || h > maxSourceEdge || w * h > maxSourcePixels) {
        throw Error('照片分辨率过高，请换一张');
      }
      dimensions = {
        width: w,
        height: h
      };
    }
    p = end;
  }
  if (!dimensions) throw Error('缺少JPEG尺寸');
  dimensions.orientation = orientation;
  dimensions.orientationFallback = orientationFallback;
  return dimensions;
}
function createProtocol(m) {
  function check(ok) {
    if (!ok) throw Error(m.UTF8ToString(m._photo_error()));
  }
  function copy(ptr, bytes) {
    return m.HEAPU8.slice(ptr, ptr + bytes).buffer;
  }
  return function (message) {
    var result = {};
    if (message.op === 'load') {
      m._photo_clear();
      var input = bytesOf(message.buffer);
      var info = jpegInfo(input);
      if (message.forEditor) {
        var w = info.width,
          h = info.height;
        if (Math.max(w, h) > Math.min(w, h) * 3) throw Error('照片过长，请换一张');
        var overBudget = w > 2048 || h > 2048 || w * h > 2000000;
      }
      var ptr = m._malloc(input.length);
      if (!ptr) throw Error('32MiB编解码内存不足');
      try {
        m.HEAPU8.set(input, ptr);
        check(m._photo_load(ptr, input.length, info.orientation));
      } finally {
        m._free(ptr);
      }
      result = {
        width: m._photo_width(),
        height: m._photo_height()
      };
      if (message.forEditor) {
        var maxEdge = overBudget ? 2047 : 2048;
        if (result.width > maxEdge || result.height > maxEdge || result.width * result.height > 2000000) {
          m._photo_clear();
          throw Error('解码后照片仍超过编辑像素预算');
        }
        if (Math.min(result.height, result.width * 1024 / 675) < 512) {
          m._photo_clear();
          throw Error('可裁高度不足512像素，请换图');
        }
      }
      var rgbaBytes = result.width * result.height * 4;
      result.rgba = copy(m._photo_work(), rgbaBytes);
    } else if (message.op === 'crop') {
      var r = message.rect,
        width = message.width,
        height = message.height;
      if (!r || ![r.x, r.y, r.w, r.h, width, height].every(Number.isFinite)) throw Error('无效裁剪参数');
      if (!Number.isInteger(height) || height < 512 || height > 1024 || width !== Math.round(height * 675 / 1024)) throw Error('无效成品尺寸');
      if (r.w < 1 || r.h < 1 || Math.abs(r.w / r.h - 675 / 1024) > 0.000001) throw Error('裁剪区域必须符合675:1024，禁止拉伸变形');
      var qualities = [80, 65, 50, 40],
        accepted = false;
      for (var i = 0; i < qualities.length; i++) {
        check(m._photo_crop(r.x, r.y, r.w, r.h, width, height, qualities[i]));
        if (m._photo_jpeg_size() <= 512 * 1024) {
          accepted = true;
          break;
        }
      }
      if (!accepted) {
        m._photo_clear_output();
        throw Error('成品超过512KiB，固定尺寸下无法满足质量预算');
      }
      result.width = width;
      result.height = height;
      result.jpeg = copy(m._photo_jpeg(), m._photo_jpeg_size());
      if (message.includeThumbnail !== false) {
        result.thumbWidth = m._photo_thumb_width();
        result.thumbHeight = m._photo_thumb_height();
        check(m._photo_encode_thumb());
        result.thumbJpeg = copy(m._photo_jpeg(), m._photo_jpeg_size());
        result.thumb = copy(m._photo_thumb(), result.thumbWidth * result.thumbHeight * 4);
      }
      m._photo_clear_output();
    } else if (message.op === 'clear') {
      m._photo_clear();
    } else throw Error('Unknown operation');
    return result;
  };
}
module.exports = {
  jpegInfo: jpegInfo,
  createProtocol: createProtocol
}; 
 			});
 		define("spokesperson-workers/runtime.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
'use strict';

var createModule = require('./codec');
var createProtocol = require('./protocol').createProtocol;
var wasmPath = 'subpackages/spokesperson-photo-codec/codec.wasm';
module.exports = function createCodec(wasm, timeoutMs) {
  if (!wasm || typeof wasm.instantiate !== 'function') throw Error('当前客户端不支持 WASM 照片投稿');
  return new Promise(function (resolve, reject) {
    var pending = true;
    var timer = timeoutMs ? setTimeout(function () {
      pending = false;
      reject(Error('照片组件初始化超时，请重新选图'));
    }, timeoutMs) : null;
    function stop() {
      pending = false;
      if (timer !== null) clearTimeout(timer);
    }
    function fail(error) {
      if (!pending) return;
      stop();
      reject(Error('照片组件加载失败，请重试：' + String(error && (error.message || error.errMsg) || error)));
    }
    Promise.resolve().then(function () {
      return createModule({
        instantiateWasm: function instantiateWasm(imports, done) {
          Promise.resolve().then(function () {
            return wasm.instantiate(wasmPath, imports);
          }).then(function (result) {
            if (pending) done(result.instance, result.module);
          }).catch(fail);
          return {};
        }
      });
    }).then(function (module) {
      if (!pending) return;
      stop();
      resolve(createProtocol(module));
    }).catch(fail);
  });
}; 
 			});
 	
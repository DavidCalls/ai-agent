var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx23 || [];
__WXML_GLOBAL__.ops_set.$gwx23=z;
__WXML_GLOBAL__.ops_init.$gwx23=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx23();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./package-voice-record/sub-common/1cccd86f06835b9e63d805a0554e49a7.wxss'))__COMMON_STYLESHEETS__['./package-voice-record/sub-common/1cccd86f06835b9e63d805a0554e49a7.wxss']=["@-webkit-keyframes styles-module__rotation___t6ixm{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n50%{-webkit-transform:rotate(180deg);transform:rotate(180deg)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes styles-module__rotation___t6ixm{0%{-webkit-transform:rotate(0);transform:rotate(0)}\n50%{-webkit-transform:rotate(180deg);transform:rotate(180deg)}\n100%{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}.",[1],"styles-module__play-sample-ctn____kQOq{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;display:-webkit-flex;display:-ms-flexbox;display:flex;-webkit-flex-direction:row;-ms-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__image-wrapper___bJj96{height:",[0,96],";position:relative;right:",[0,-24],";width:",[0,96],";z-index:1}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__image-wrapper___bJj96 .",[1],"styles-module__disk-ring___E2BwY{left:0;position:absolute;top:0}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__image-wrapper___bJj96 .",[1],"styles-module__disk___wvxYK{height:",[0,96],";width:",[0,96],"}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__image-wrapper___bJj96 .",[1],"styles-module__disk___wvxYK.",[1],"styles-module__isPaused___YCOez{-webkit-animation-play-state:paused;animation-play-state:paused}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__image-wrapper___bJj96 .",[1],"styles-module__disk___wvxYK.",[1],"styles-module__running___QKMOX{-webkit-animation:styles-module__rotation___t6ixm 3s linear 0s infinite normal forwards;animation:styles-module__rotation___t6ixm 3s linear 0s infinite normal forwards}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__image-wrapper___bJj96 .",[1],"styles-module__controller___ca0NM{height:",[0,36],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);-ms-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,36],";z-index:1}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__desc___ZalQs{background:rgba(0,0,0,.15);border-radius:",[0,0]," ",[0,36]," ",[0,36]," ",[0,0],";color:#fff;font-size:",[0,36],";left:",[0,-23],";line-height:",[0,48],";overflow:hidden;padding:",[0,12]," 0 ",[0,12]," ",[0,88],";position:relative;text-align:left;-webkit-transition:width .2s ease-in-out;transition:width .2s ease-in-out;white-space:nowrap;width:",[0,348],"}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__desc___ZalQs.",[1],"styles-module__small-font___TH_9p{font-size:",[0,28],"}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__desc___ZalQs.",[1],"styles-module__fixed-width-wide___cLZl2{-webkit-transition:all .2s ease-in-out;transition:all .2s ease-in-out;width:",[0,384],"}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__desc___ZalQs.",[1],"styles-module__fixed-width-narrow___qZwcP{-webkit-transition:all .2s ease-in-out;transition:all .2s ease-in-out;width:",[0,244],"}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__card-desc___GGzaQ{color:#151617;font-size:",[0,32],";font-weight:700;left:",[0,28],";line-height:",[0,44],";position:absolute;top:",[0,-80],"}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__play-controller___aGem8{-ms-flex-pack:justify;-ms-flex-align:center;-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.15);border-radius:",[0,0]," ",[0,36]," ",[0,36]," ",[0,0],";color:#fff;display:-webkit-flex;display:-ms-flexbox;display:flex;font-size:",[0,24],";height:",[0,72],";-webkit-justify-content:space-between;justify-content:space-between;left:",[0,46],";line-height:",[0,48],";overflow:hidden;padding:",[0,36]," ",[0,24]," ",[0,36]," ",[0,48],";text-align:left;-webkit-transition:width .2s ease-in-out;transition:width .2s ease-in-out;white-space:nowrap;width:",[0,428],"}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__play-controller___aGem8 .",[1],"styles-module__process-bar___KFHyc{border-radius:",[0,4],";-webkit-flex:1;-ms-flex:1;flex:1;height:",[0,6],";margin:0 ",[0,24],";position:relative;width:100%}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__play-controller___aGem8 .",[1],"styles-module__process-bar___KFHyc .",[1],"styles-module__process-bg___OZQHB{background:rgba(0,0,0,.25);border-radius:",[0,6],";bottom:0;height:",[0,6],";opacity:.2;position:absolute;width:100%}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__play-controller___aGem8 .",[1],"styles-module__process-bar___KFHyc .",[1],"styles-module__process-playing___WNafd{border-radius:",[0,6],";bottom:0;height:",[0,6],";position:absolute}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__play-controller___aGem8 .",[1],"styles-module__process-bar___KFHyc .",[1],"styles-module__process-playing___WNafd.",[1],"styles-module__red___PPGnE{background:#ff6248}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__play-controller___aGem8 .",[1],"styles-module__process-bar___KFHyc .",[1],"styles-module__process-playing___WNafd .",[1],"styles-module__cursor-wrapper___I8vAv{padding:",[0,20],";position:absolute;right:",[0,-30],";top:",[0,-30],"}\n.",[1],"styles-module__play-sample-ctn____kQOq .",[1],"styles-module__play-controller___aGem8 .",[1],"styles-module__process-bar___KFHyc .",[1],"styles-module__process-playing___WNafd .",[1],"styles-module__cursor___Sviya{background-color:#fff;border-radius:50%;-webkit-box-shadow:0 ",[0,2]," ",[0,8]," 0 #e9e9e9;box-shadow:0 ",[0,2]," ",[0,8]," 0 #e9e9e9;color:#505050;font-weight:600;height:",[0,24],";width:",[0,24],"}\n.",[1],"styles-module__play-controller-card___DkNlU{-ms-flex-pack:center;-ms-flex-align:center;-webkit-align-items:center;align-items:center;color:#909399;display:-webkit-flex;display:-ms-flexbox;display:flex;font-size:",[0,24],";font-weight:700;height:",[0,24],";-webkit-justify-content:center;justify-content:center;left:",[0,-146],";line-height:",[0,24],";overflow:hidden;position:absolute;text-align:left;top:",[0,-60],";-webkit-transition:width .2s ease-in-out;transition:width .2s ease-in-out;white-space:nowrap;width:",[0,440],"}\n.",[1],"styles-module__play-controller-card-split___TMKxH{margin:0 ",[0,6],"}\n.",[1],"styles-module__play-controller-card___DkNlU .",[1],"styles-module__process-bar___KFHyc{border-radius:",[0,4],";-webkit-flex:1;-ms-flex:1;flex:1;height:",[0,6],";margin:0 ",[0,24],";position:relative;width:100%}\n.",[1],"styles-module__play-controller-card___DkNlU .",[1],"styles-module__process-bar___KFHyc .",[1],"styles-module__process-bg___OZQHB{background:#909399;border-radius:",[0,4],";bottom:0;height:",[0,6],";opacity:.2;position:absolute;width:100%}\n.",[1],"styles-module__play-controller-card___DkNlU .",[1],"styles-module__process-bar___KFHyc .",[1],"styles-module__process-playing___WNafd{background:#151617;border-radius:",[0,4],";bottom:0;height:",[0,6],";position:absolute}\n.",[1],"styles-module__play-controller-card___DkNlU .",[1],"styles-module__process-bar___KFHyc .",[1],"styles-module__process-playing___WNafd .",[1],"styles-module__cursor-wrapper___I8vAv{padding:",[0,20],";position:absolute;right:",[0,-30],";top:",[0,-30],"}\n.",[1],"styles-module__play-controller-card___DkNlU .",[1],"styles-module__process-bar___KFHyc .",[1],"styles-module__process-playing___WNafd .",[1],"styles-module__cursor___Sviya{-webkit-backdrop-filter:blur(",[0,0],");backdrop-filter:blur(",[0,0],");background:#151617;border-radius:",[0,12],";-webkit-box-shadow:",[0,0]," ",[0,0]," ",[0,8]," ",[0,0]," #e9e9e9;box-shadow:",[0,0]," ",[0,0]," ",[0,8]," ",[0,0]," #e9e9e9;color:#151617;font-weight:600;height:",[0,24],";width:",[0,24],"}\n",];
var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead([])();setCssToHead([],undefined,{path:"./package-voice-record/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/package-voice-record/');
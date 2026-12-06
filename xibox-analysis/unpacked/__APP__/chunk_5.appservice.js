$gwx_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_6 || [];
function gz$gwx_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_6=true;
var x=['./pages/launch/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_6_1()
var oTD=e_[x[0]].i
_ai(oTD,x[1],e_,x[0],1,1)
var xUD=_v()
_(r,xUD)
var oVD=_oz(z,1,e,s,gg)
var fWD=_gd(x[0],oVD,e_,d_)
if(fWD){
var cXD=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xUD.wxXCkey=3
fWD(cXD,cXD,xUD,gg)
gg.f=cur_globalf
}
else _w(oVD,x[0],2,14)
oTD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_6";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/launch/index.wxml'] = [$gwx_XC_6, './pages/launch/index.wxml'];else __wxAppCode__['pages/launch/index.wxml'] = $gwx_XC_6( './pages/launch/index.wxml' );
	;__wxRoute = "pages/launch/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/launch/index.js";define("pages/launch/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[32],{29042:function(e,n,a){var c=a(85501),t=a(22155),u=a(74730),i=a(71515),o=a(1095),r=a(94283),s=a(84081),l={launchPage:"index-module__launchPage___oXh3Q",launchImage:"index-module__launchImage___tMo6e"},h=a(65723),g="https://imagev2.xibocdn.com/huaweicloud/fa5a-audiofreehighqps/6D/CF/IArQiDwOilFNAACetwQco6WB.jpg";function d(){var e=(0,t.useRef)(!1);return(0,i.useDidShow)(function(){if(!e.current){e.current=!0;var n=(0,i.getLaunchOptionsSync)(),a=n.path;(0,r.l)(a)?(0,o.W5)()?(0,r.Q)(!0):setTimeout(function(){s.Wb.redirect()},400):s.EF.redirect()}}),(0,h.jsx)(u.Ss,{className:l.launchPage,children:(0,h.jsx)(u._V,{className:l.launchImage,src:g,mode:"aspectFill"})})}var f={navigationStyle:"custom"};Page((0,c.createPageConfig)(d,"pages/launch/index",{root:{cn:[]}},f||{}))}},function(e){var n=function(n){return e(e.s=n)};e.O(0,[6907,8096,2076],function(){return n(29042)});e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/launch/index.js'});require("pages/launch/index.js");
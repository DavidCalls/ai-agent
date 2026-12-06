$gwx_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
function gz$gwx_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'h']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'container-popup']],[1,'data-v-fb09cbb6']],[[7],[3,'e']]],[[7],[3,'f']]],[[7],[3,'virtualHostClass']]]])
Z([[2,'||'],[[7],[3,'virtualHostHidden']],[1,false]])
Z([[7],[3,'i']])
Z([[2,'+'],[[2,'+'],[[7],[3,'g']],[1,';']],[[2,'||'],[[7],[3,'virtualHostStyle']],[1,'']]])
Z([[7],[3,'d']])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'popup-content']],[1,'popup-class']],[1,'data-v-fb09cbb6']],[[7],[3,'b']]],[[7],[3,'c']]]])
Z([[7],[3,'a']])
Z([3,'data-v-fb09cbb6'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_2=true;
var x=['./components/original/Popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_2_1()
var fS=_mz(z,'view',['bindtouchmove',0,'class',1,'hidden',1,'id',2,'style',3],[],e,s,gg)
var cT=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var hU=_mz(z,'view',['catchtap',7,'class',1],[],e,s,gg)
var oV=_n('slot')
_(hU,oV)
_(cT,hU)
_(fS,cT)
_(r,fS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/original/Popup.wxml'] = [$gwx_XC_2, './components/original/Popup.wxml'];else __wxAppCode__['components/original/Popup.wxml'] = $gwx_XC_2( './components/original/Popup.wxml' );
	;__wxRoute = "components/original/Popup";__wxRouteBegin = true;__wxAppCurrentFile__="components/original/Popup.js";define("components/original/Popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../common/vendor.js"),e={externalClasses:["popup-class"]},o=Object.assign(e,{__name:"Popup",props:{show:{type:Boolean,default:!1},zIndex:{type:Number,default:99},animation:{type:String,default:"show"},contentAlign:{type:String,default:""},locked:{type:Boolean,default:!1}},emits:["update:show","lintap"],setup:function(e,o){var t=o.emit,p=function(n){},a=function(n){},c=function(){!0!==props.locked&&t("update:show",!props.show),t("lintap",!0,{bubbles:!0,composed:!0})};return function(o,t){return{a:n.o(a,"32"),b:n.n(e.show?e.contentAlign:""),c:n.n("popup-fade-".concat(e.show?e.contentAlign:"","-active-").concat(e.animation)),d:n.o(c,"0c"),e:n.n(e.show?"popup-show":""),f:n.n("l-popup-"+e.contentAlign),g:n.s("z-index:".concat(e.zIndex,";")),h:n.o(p,"79"),i:n.gei(o,"")}}}}),t=n._export_sfc(o,[["__scopeId","data-v-fb09cbb6"]]);wx.createComponent(t);
},{isPage:false,isComponent:true,currentFile:'components/original/Popup.js'});require("components/original/Popup.js");
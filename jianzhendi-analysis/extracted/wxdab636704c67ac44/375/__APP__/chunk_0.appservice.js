$gwx_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
function gz$gwx_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[1,'data-v-4730cc9b']],[[7],[3,'virtualHostClass']]]])
Z([[2,'||'],[[7],[3,'virtualHostHidden']],[1,false]])
Z([[7],[3,'d']])
Z([[7],[3,'virtualHostStyle']])
Z([[7],[3,'a']])
Z([3,'__l'])
Z([3,'data-v-4730cc9b'])
Z([3,'4730cc9b-0'])
Z(z[4])
Z(z[6])
Z([[7],[3,'c']])
Z(z[5])
Z(z[6])
Z([3,'4730cc9b-1'])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_0=true;
var x=['./components/base/BaseFooterWrap.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_0_1()
var lK=_mz(z,'view',['class',0,'hidden',1,'id',1,'style',2],[],e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,4,e,s,gg)){aL.wxVkey=1
var eN=_mz(z,'u-gap',['bind:__l',5,'class',1,'uI',2,'uP',3,'virtualHostClass',4],[],e,s,gg)
_(aL,eN)
}
var bO=_n('slot')
_(lK,bO)
var tM=_v()
_(lK,tM)
if(_oz(z,10,e,s,gg)){tM.wxVkey=1
var oP=_mz(z,'u-safe-bottom',['bind:__l',11,'class',1,'uI',2,'virtualHostClass',3],[],e,s,gg)
_(tM,oP)
}
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
tM.wxXCkey=3
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/base/BaseFooterWrap.wxml'] = [$gwx_XC_0, './components/base/BaseFooterWrap.wxml'];else __wxAppCode__['components/base/BaseFooterWrap.wxml'] = $gwx_XC_0( './components/base/BaseFooterWrap.wxml' );
	;__wxRoute = "components/base/BaseFooterWrap";__wxRouteBegin = true;__wxAppCurrentFile__="components/base/BaseFooterWrap.js";define("components/base/BaseFooterWrap.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../common/vendor.js"),t={name:"base-footer-wrap",props:{height:{type:String,default:"100rpx"},isSpare:{type:Boolean,default:!0}},data:function(){return{}}};Array||(e.resolveComponent("u-gap")+e.resolveComponent("u-safe-bottom"))();Math||(function(){return"../../uni_modules/uview-plus/components/u-gap/u-gap.js"}+function(){return"../../uni_modules/uview-plus/components/u-safe-bottom/u-safe-bottom.js"})();var o=e._export_sfc(t,[["render",function(t,o,r,n,a,u){return e.e({a:e.p({height:r.height}),b:e.n(r.isSpare?"footer-wrap-buttom":""),c:r.isSpare},(r.isSpare,{}),{d:e.gei(t,"")})}],["__scopeId","data-v-4730cc9b"]]);wx.createComponent(o);
},{isPage:false,isComponent:true,currentFile:'components/base/BaseFooterWrap.js'});require("components/base/BaseFooterWrap.js");
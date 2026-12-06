$gwx_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_31 || [];
function gz$gwx_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'b']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_31=true;
var x=['./components/form/UploadImgs.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_31_1()
var f9T=_v()
_(r,f9T)
if(_oz(z,0,e,s,gg)){f9T.wxVkey=1
}
f9T.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/form/UploadImgs.wxml'] = [$gwx_XC_31, './components/form/UploadImgs.wxml'];else __wxAppCode__['components/form/UploadImgs.wxml'] = $gwx_XC_31( './components/form/UploadImgs.wxml' );
	;__wxRoute = "components/form/UploadImgs";__wxRouteBegin = true;__wxAppCurrentFile__="components/form/UploadImgs.js";define("components/form/UploadImgs.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/toConsumableArray"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../common/vendor.js"),a=require("../../api/upload.js"),u={__name:"UploadImgs",props:{modelValue:{type:Array,default:[]},max:{type:Number,default:9}},emits:["update:modelValue"],setup:function(u,o){var i=o.emit,c=u,l=i,s=function(){var u=t(e().mark((function u(){var o;return e().wrap((function(u){for(;;)switch(u.prev=u.next){case 0:o=c.modelValue.length,r.index.chooseImage({count:c.max-o,success:function(u){return t(e().mark((function t(){var o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r.index.showLoading({title:"上传中"}),o=u.tempFilePaths.map((function(e){return a.uploadApi(e)})),Promise.all(o).then((function(e){r.index.hideLoading();var t=e.map((function(e){return e.path}));l("update:modelValue",[].concat(n(c.modelValue),n(t)))})).catch((function(e){r.index.hideLoading(),r.index.showToast({title:"上传失败",icon:"none"})}));case 3:case"end":return e.stop()}}),t)})))()}});case 2:case"end":return u.stop()}}),u)})));return function(){return u.apply(this,arguments)}}(),d=function(){var r=t(e().mark((function t(r){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:l("update:modelValue",[].concat(n(c.modelValue.slice(0,r)),n(c.modelValue.slice(r+1))));case 1:case"end":return e.stop()}}),t)})));return function(e){return r.apply(this,arguments)}}();return function(e,n){return r.e({a:r.f(c.modelValue,(function(e,n,t){return{a:e,b:r.o((function(e){return d(n)}),e),c:e}})),b:u.modelValue.length<u.max},u.modelValue.length<u.max?{c:r.o(s,"dc")}:{},{d:r.gei(e,"")})}}},o=r._export_sfc(u,[["__scopeId","data-v-1fbbb8e9"]]);wx.createComponent(o);
},{isPage:false,isComponent:true,currentFile:'components/form/UploadImgs.js'});require("components/form/UploadImgs.js");
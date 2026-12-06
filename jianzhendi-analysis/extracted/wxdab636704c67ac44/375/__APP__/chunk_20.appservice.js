$gwx_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_13 || [];
function gz$gwx_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'d']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_13=true;
var x=['./pages/payment/payment.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_13_1()
var cEE=_v()
_(r,cEE)
if(_oz(z,0,e,s,gg)){cEE.wxVkey=1
}
cEE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/payment/payment.wxml'] = [$gwx_XC_13, './pages/payment/payment.wxml'];else __wxAppCode__['pages/payment/payment.wxml'] = $gwx_XC_13( './pages/payment/payment.wxml' );
	;__wxRoute = "pages/payment/payment";__wxRouteBegin = true;__wxAppCurrentFile__="pages/payment/payment.js";define("pages/payment/payment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../common/vendor.js"),a=require("../../api/common.js"),r={__name:"payment",setup:function(r){var o=t.ref(""),s=t.ref(""),u={},c=function(){var r=n(e().mark((function r(){var s,c,i;return e().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:c=(s=u).checkoutId,i=s.paymentSource,t.wx$1.showLoading({title:"努力加载中...",mask:!0}),t.wx$1.login({success:function(r){return n(e().mark((function s(){var u,p,l,d,v;return e().wrap((function(s){for(;;)switch(s.prev=s.next){case 0:return s.next=2,a.paymentApi({channel:"weixin",channelType:2,checkoutId:c,paymentSource:i,type:"UP_PAY",code:r.code,payChannelType:2});case 2:l=s.sent,t.wx$1.hideLoading(),0==(null==(u=null==l?void 0:l.baseOutput)?void 0:u.code)?(d=JSON.parse(l.data),v=JSON.parse(d.miniPayRequest),t.wx$1.requestPayment({timeStamp:v.timeStamp,nonceStr:v.nonceStr,package:v.package,signType:v.signType,paySign:v.paySign,success:function(r){return n(e().mark((function n(){var s,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if("requestPayment:ok"!=r.errMsg){e.next=9;break}return console.log("调起支付成功"),e.next=4,a.skipAfterUnionPay({checkoutId:c,status:2});case 4:u=e.sent,console.log("更新状态",JSON.stringify(u)),0==(null==(s=null==u?void 0:u.baseOutput)?void 0:s.code)?(o.value="success",t.wx$1.showToast({title:"支付成功",icon:"none"})):t.wx$1.showToast({title:"支付失败",icon:"none"}),e.next=10;break;case 9:t.wx$1.showToast({title:"支付失败",icon:"none"});case 10:case"end":return e.stop()}}),n)})))()}})):t.wx$1.showToast({title:(null==(p=null==l?void 0:l.baseOutput)?void 0:p.message)||"服务异常",icon:"none"});case 5:case"end":return s.stop()}}),s)})))()}});case 3:case"end":return r.stop()}}),r)})));return function(){return r.apply(this,arguments)}}();return t.onLoad((function(e){u=e,s.value=e.price,c()})),function(e,n){return t.e({a:""==o.value},""==o.value?{b:t.t(s.value)}:{c:t.t(s.value)},{d:""==o.value},(o.value,{}),{e:t.gei(e,"")})}}},o=t._export_sfc(r,[["__scopeId","data-v-eade9ab2"]]);wx.createPage(o);
},{isPage:true,isComponent:true,currentFile:'pages/payment/payment.js'});require("pages/payment/payment.js");
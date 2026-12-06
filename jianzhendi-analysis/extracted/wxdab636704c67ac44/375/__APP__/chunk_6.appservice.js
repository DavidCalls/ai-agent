$gwx_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_30 || [];
function gz$gwx_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'accredit-main data-v-c75c855e'])
Z([[7],[3,'a']])
Z([[7],[3,'c']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_30=true;
var x=['./components/form/AccreditPhone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_30_1()
var b5T=_n('view')
_rz(z,b5T,'class',0,e,s,gg)
var o6T=_v()
_(b5T,o6T)
if(_oz(z,1,e,s,gg)){o6T.wxVkey=1
}
var x7T=_v()
_(b5T,x7T)
if(_oz(z,2,e,s,gg)){x7T.wxVkey=1
}
o6T.wxXCkey=1
x7T.wxXCkey=1
_(r,b5T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/form/AccreditPhone.wxml'] = [$gwx_XC_30, './components/form/AccreditPhone.wxml'];else __wxAppCode__['components/form/AccreditPhone.wxml'] = $gwx_XC_30( './components/form/AccreditPhone.wxml' );
	;__wxRoute = "components/form/AccreditPhone";__wxRouteBegin = true;__wxAppCurrentFile__="components/form/AccreditPhone.js";define("components/form/AccreditPhone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../common/vendor.js"),r=require("../../utils/common.js"),o=require("../../api/index.js"),i=require("../../api/common.js"),a=require("../../store/index.js"),s=require("../../utils/hook/tools.js"),u={__name:"AccreditPhone",props:{formVisible:Boolean,title:{type:String,default:"需要验证您的身份"},subTitle:{type:String,default:"业主您好,为保护您的隐私,需要验证身份,请一键授权后验证报名手机号或验证已绑定的亲情号查看更多内容！"},placeholderText:{type:String,default:""},appPhone:{type:String,default:""},needInfo:{type:Boolean,default:!1},hasInfo:{type:String,default:!1},isFamily:Function,onAccreditError:Function},emits:["accreditSuccess","accreditError","success","needCheckInput","infoSuccess","infoError","update:formVisible","update:hasInfo","update:isOthersPay"],setup:function(u,c){var l=c.emit,f=u,p=l,d=a.useUserStore(),m=getApp(),h=t.ref(""),v=t.ref(""),b=s.useCountDown(),x=b.seconds,w=b.timerFlag,y=b.setTimer,g=b.clearTimer,I=function(){var i=n(e().mark((function n(i){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return(a={phone:i}).sign=r.common.makeSign(a),e.next=4,o.sendMobileCode(a);case 4:t.index.showToast({title:"验证码发送成功",icon:"success",duration:1e3}),y();case 6:case"end":return e.stop()}}),n)})));return function(e){return i.apply(this,arguments)}}(),k=function(){var o=n(e().mark((function n(){var o,a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!w.value){e.next=2;break}return e.abrupt("return");case 2:if(r.common.checkPhone(h.value)){e.next=4;break}return e.abrupt("return",!1);case 4:return e.next=6,r.common.phoneJMhandle(h.value);case 6:return o=e.sent,e.next=9,i.isOnlineJob({mobile:o});case 9:a=e.sent,o===f.appPhone||f.isFamily(o)||(null==a?void 0:a.data)?I(o):t.wx$1.showModal({title:"一起装修网提示",content:"您输入的手机号和系统绑定手机号不符合，请重新输入",showCancel:!1});case 11:case"end":return e.stop()}}),n)})));return function(){return o.apply(this,arguments)}}(),S=function(){var i=n(e().mark((function n(i){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r.common.formIdCollect(i.detail.formId),v.value){e.next=4;break}return t.wx$1.showModal({title:"一起装修网提示",content:"请输入短信验证码",showCancel:!1}),e.abrupt("return",!1);case 4:return e.next=6,r.common.phoneJMhandle(h.value);case 6:return a=e.sent,e.next=9,o.checkMobileCode({phone:a,code:v.value});case 9:0===e.sent.code?(g(),p("success",a)):t.wx$1.showModal({title:"一起装修网提示",content:"验证码错误",showCancel:!1});case 11:case"end":return e.stop()}}),n)})));return function(e){return i.apply(this,arguments)}}(),T=function(o){r.common.accreditPhone(o,function(){var t=n(e().mark((function n(t){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(d.setPhone(t),p("accreditSuccess",t),"function"!=typeof f.isFamily){e.next=7;break}return e.next=5,i.isOnlineJob({mobile:t});case 5:r=e.sent,t===f.appPhone||"function"==typeof f.isFamily&&f.isFamily(t)||r.data||p("update:isOthersPay",!0),p("success",t);case 7:case"end":return e.stop()}}),n)})));return function(e){return t.apply(this,arguments)}}(),(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if("function"==typeof f.onAccreditError)return f.onAccreditError(e);201==(null==e?void 0:e.code)?t.wx$1.showModal({title:"温馨提示",content:e.msg,showCancel:!1}):t.wx$1.showToast({title:"手机号授权失败",icon:"none"}),p("update:formVisible",!0),p("accreditError",!0)}))},C=function(){var r;t.index.getUserProfile({desc:"一起装修网",success:(r=n(e().mark((function n(t){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,d.saveUserinfo(t.userInfo);case 2:m.globalData.userInfo=t.userInfo,m.globalData.globalWxUserInfo=t.userInfo,p("update:hasInfo",!0),p("infoSuccess",t.userInfo);case 6:case"end":return e.stop()}}),n)}))),function(e){return r.apply(this,arguments)}),fail:function(e){console.log(e),p("infoError",e)}})};return t.onUnmounted((function(){g()})),function(e,n){return t.e({a:u.title},u.title?{b:t.t(u.title)}:{},{c:u.subTitle},u.subTitle?{d:t.t(u.subTitle)}:{},{e:!u.formVisible},u.formVisible?{j:u.placeholderText||"请输入完整的手机号码",k:h.value,l:t.o((function(e){return h.value=e.detail.value}),"77"),m:v.value,n:t.o((function(e){return v.value=e.detail.value}),"5e"),o:t.t(t.unref(w)?t.unref(x)+"秒":"发送验证码"),p:t.o(k,"b5"),q:t.unref(w),r:t.o(S,"cd")}:t.e({f:u.needInfo&&!u.hasInfo},u.needInfo&&!u.hasInfo?{g:t.o(C,"42")}:{h:t.o(T,"f3")},{i:t.o((function(){var e;return t.unref(r.common).hideSubmit&&(e=t.unref(r.common)).hideSubmit.apply(e,arguments)}),"fd")}),{s:t.gei(e,"")})}}},c=t._export_sfc(u,[["__scopeId","data-v-c75c855e"]]);wx.createComponent(c);
},{isPage:false,isComponent:true,currentFile:'components/form/AccreditPhone.js'});require("components/form/AccreditPhone.js");
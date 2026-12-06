$gwx_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_25 || [];
function gz$gwx_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'u-textarea']],[1,'data-v-b6c174a6']],[[7],[3,'F']]],[[7],[3,'virtualHostClass']]]])
Z([[2,'||'],[[7],[3,'virtualHostHidden']],[1,false]])
Z([[7],[3,'H']])
Z([[2,'+'],[[2,'+'],[[7],[3,'G']],[1,';']],[[2,'||'],[[7],[3,'virtualHostStyle']],[1,'']]])
Z([[7],[3,'r0']])
Z([[7],[3,'B']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_25=true;
var x=['./uni_modules/uview-plus/components/u-textarea/u-textarea.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_25_1()
var x5O=_mz(z,'view',['class',0,'hidden',1,'id',1,'style',2],[],e,s,gg)
var o6O=_v()
_(x5O,o6O)
if(_oz(z,4,e,s,gg)){o6O.wxVkey=1
}
var f7O=_v()
_(x5O,f7O)
if(_oz(z,5,e,s,gg)){f7O.wxVkey=1
}
o6O.wxXCkey=1
f7O.wxXCkey=1
_(r,x5O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['uni_modules/uview-plus/components/u-textarea/u-textarea.wxml'] = [$gwx_XC_25, './uni_modules/uview-plus/components/u-textarea/u-textarea.wxml'];else __wxAppCode__['uni_modules/uview-plus/components/u-textarea/u-textarea.wxml'] = $gwx_XC_25( './uni_modules/uview-plus/components/u-textarea/u-textarea.wxml' );
	;__wxRoute = "uni_modules/uview-plus/components/u-textarea/u-textarea";__wxRouteBegin = true;__wxAppCurrentFile__="uni_modules/uview-plus/components/u-textarea/u-textarea.js";define("uni_modules/uview-plus/components/u-textarea/u-textarea.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./props.js"),n=require("../../libs/mixin/mpMixin.js"),t=require("../../libs/mixin/mixin.js"),i=require("../../libs/function/index.js"),r=require("../../../../common/vendor.js"),o={name:"u-textarea",mixins:[n.mpMixin,t.mixin,e.props],data:function(){return{innerValue:"",focused:!1,firstChange:!0,changeFromInner:!1,innerFormatter:function(e){return e}}},created:function(){},watch:{modelValue:{immediate:!0,handler:function(e,n){this.innerValue=e,this.firstChange=!1,this.changeFromInner=!1}}},computed:{fieldStyle:function(){var e={};return e.height=i.addUnit(this.height),this.autoHeight&&(e.height="auto",e.minHeight=i.addUnit(this.height)),e},textareaClass:function(){var e=[],n=this.border,t=this.disabled;return"surround"===n&&(e=e.concat(["u-border","u-textarea--radius"])),"bottom"===n&&(e=e.concat(["u-border-bottom","u-textarea--no-radius"])),t&&e.push("u-textarea--disabled"),e.join(" ")},textareaStyle:function(){return i.deepMerge({},i.addStyle(this.customStyle))}},emits:["update:modelValue","linechange","focus","blur","change","confirm","keyboardheightchange"],methods:{addStyle:i.addStyle,addUnit:i.addUnit,setFormatter:function(e){this.innerFormatter=e},onFocus:function(e){this.$emit("focus",e)},onBlur:function(e){this.$emit("blur",e),i.formValidate(this,"blur")},onLinechange:function(e){this.$emit("linechange",e)},onInput:function(e){var n=this,t=(e.detail||{}).value,i=void 0===t?"":t,r=(this.formatter||this.innerFormatter)(i);this.innerValue=i,this.$nextTick((function(){n.innerValue=r,n.valueChange()}))},valueChange:function(){var e=this,n=this.innerValue;this.$nextTick((function(){e.$emit("update:modelValue",n),e.changeFromInner=!0,e.$emit("change",n),i.formValidate(e,"change")}))},onConfirm:function(e){this.$emit("confirm",e)},onKeyboardheightchange:function(e){this.$emit("keyboardheightchange",e)}}};var a=r._export_sfc(o,[["render",function(e,n,t,i,o,a){return r.e({a:o.innerValue,b:r.s(a.fieldStyle),c:e.placeholder,d:a.addStyle(e.placeholderStyle,"string"==typeof e.placeholderStyle?"string":"object"),e:e.placeholderClass,f:e.disabled,g:e.focus,h:e.autoHeight,i:e.fixed,j:e.cursorSpacing,k:e.cursor,l:e.showConfirmBar,m:e.selectionStart,n:e.selectionEnd,o:e.adjustPosition,p:e.disableDefaultPadding,q:e.holdKeyboard,r:e.maxlength,s:e.confirmType,t:e.ignoreCompositionEvent,v:r.o((function(){return a.onFocus&&a.onFocus.apply(a,arguments)}),"d0"),w:r.o((function(){return a.onBlur&&a.onBlur.apply(a,arguments)}),"65"),x:r.o((function(){return a.onLinechange&&a.onLinechange.apply(a,arguments)}),"50"),y:r.o((function(){return a.onInput&&a.onInput.apply(a,arguments)}),"aa"),z:r.o((function(){return a.onConfirm&&a.onConfirm.apply(a,arguments)}),"b4"),A:r.o((function(){return a.onKeyboardheightchange&&a.onKeyboardheightchange.apply(a,arguments)}),"18"),B:e.count},e.count?{C:r.t(o.innerValue.length),D:r.t(e.maxlength),E:e.disabled?"transparent":"#fff"}:{},{F:r.n(a.textareaClass),G:r.s(a.textareaStyle),H:r.gei(e,"")})}],["__scopeId","data-v-b6c174a6"]]);wx.createComponent(a);
},{isPage:false,isComponent:true,currentFile:'uni_modules/uview-plus/components/u-textarea/u-textarea.js'});require("uni_modules/uview-plus/components/u-textarea/u-textarea.js");
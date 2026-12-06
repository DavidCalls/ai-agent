$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[1,'picturesWall']],[1,'data-v-5089f628']],[[7],[3,'virtualHostClass']]]])
Z([[2,'||'],[[7],[3,'virtualHostHidden']],[1,false]])
Z([[7],[3,'e']])
Z([[7],[3,'virtualHostStyle']])
Z([3,'item'])
Z([[7],[3,'a']])
Z([3,'d'])
Z([[7],[3,'b']])
Z([[7],[3,'c']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/original/upload-image.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var oX=_mz(z,'view',['class',0,'hidden',1,'id',1,'style',2],[],e,s,gg)
var aZ=_v()
_(oX,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_v()
_(o4,o6)
if(_oz(z,7,b3,e2,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
return o4
}
aZ.wxXCkey=2
_2z(z,5,t1,e,s,gg,aZ,'item','index','d')
var lY=_v()
_(oX,lY)
if(_oz(z,8,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
_(r,oX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/original/upload-image.wxml'] = [$gwx_XC_3, './components/original/upload-image.wxml'];else __wxAppCode__['components/original/upload-image.wxml'] = $gwx_XC_3( './components/original/upload-image.wxml' );
	;__wxRoute = "components/original/upload-image";__wxRouteBegin = true;__wxAppCurrentFile__="components/original/upload-image.js";define("components/original/upload-image.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../@babel/runtime/helpers/toConsumableArray"),e=require("../../common/vendor.js"),n=require("../../api/upload.js"),t={__name:"upload-image",props:{mydata:Array,mymaxcount:Number,uploadFlag:{type:Boolean,default:!0}},emits:["mychange"],setup:function(t,u){var o=u.emit,r=t,i=o,c=e.computed((function(){return(r.mymaxcount||3)-r.mydata.length})),l=function(){e.wx$1.chooseMedia({count:c.value,mediaType:["image"],success:function(t){e.wx$1.showLoading();var u=[];Promise.all(t.tempFiles.map((function(a){return n.uploadApi(a.tempFilePath)}))).then((function(e){u=e.map((function(a){return{url:a.path}})),i("mychange",[].concat(a(r.mydata),a(u)))})).finally((function(){e.wx$1.hideLoading()}))}})};return function(n,u){return e.e({a:e.f(t.mydata,(function(n,u,o){return e.e({a:n.filePath||n.url,b:e.o((function(a){return u=n.url,o=t.mydata,r=o.map((function(a){return a.url})),void e.index.previewImage({current:u,urls:r});var u,o,r}),u)},t.uploadFlag?{c:e.o((function(e){return function(e){i("mychange",[].concat(a(r.mydata.slice(0,e)),a(r.mydata.slice(e+1))))}(u)}),u)}:{},{d:u})})),b:t.uploadFlag,c:c.value>0&&t.uploadFlag},c.value>0&&t.uploadFlag?{d:e.o(l,"b1")}:{},{e:e.gei(n,"")})}}},u=e._export_sfc(t,[["__scopeId","data-v-5089f628"]]);wx.createComponent(u);
},{isPage:false,isComponent:true,currentFile:'components/original/upload-image.js'});require("components/original/upload-image.js");
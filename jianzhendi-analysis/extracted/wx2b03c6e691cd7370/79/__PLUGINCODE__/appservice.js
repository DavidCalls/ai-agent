	var __wxAppConsole__ = console;definePlugin("plugin://wx2b03c6e691cd7370", function(define, require, module, exports, global, wx, App, Page, Component, Behavior, getApp, getCurrentPages, console, requireMiniProgram, WXWebAssembly) {            var __vd_version_info__=__vd_version_info__||{};            if (typeof console === 'undefined') {console=__wxAppConsole__; };			
			/*v0.5vv_20200413_syb_scopedata*/global.__wcc_version__='v0.5vv_20200413_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wx2b03c6e691cd7370=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wx2b03c6e691cd7370:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(o.constructor===String||o.constructor===Boolean||o.constructor===Number) return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(o.hasOwnProperty(k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&o.constructor===Function){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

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
var z=__WXML_GLOBAL__.ops_set.$gwx_wx2b03c6e691cd7370 || [];
function gz$gwx_wx2b03c6e691cd7370_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_1)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_1
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPendant']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_1);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_1
}
function gz$gwx_wx2b03c6e691cd7370_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_2)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_2
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showSubscribe']],[[7],[3,'stopPropagation']]])
Z([[2,'&&'],[[7],[3,'showSubscribe']],[[2,'!'],[[7],[3,'stopPropagation']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_2);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_2
}
function gz$gwx_wx2b03c6e691cd7370_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_3)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_3
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'mask']])
Z([a,[3,'weui-actionsheet '],[[2,'?:'],[[7],[3,'show']],[1,'weui-actionsheet_toggle'],[1,'']],[3,' '],[[7],[3,'extClass']]])
Z([[7],[3,'title']])
Z([3,'title'])
Z([3,'index'])
Z([3,'actionItem'])
Z([[7],[3,'actions']])
Z([3,'unique'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'showCancel']]],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'actions']],[3,'length']],[1,1]]]],[1,'weui-actionsheet__action'],[1,'weui-actionsheet__menu']])
Z([[12],[[6],[[7],[3,'utils']],[3,'isNotSlot']],[[5],[[7],[3,'actionItem']]]])
Z([[7],[3,'actionItem']])
Z([[7],[3,'showCancel']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_3);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_3
}
function gz$gwx_wx2b03c6e691cd7370_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_4)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_4
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'link']])
Z([3,'navigateTo'])
Z([a,[3,'weui-cell weui-cell_access '],[[7],[3,'extClass']],[3,' '],[[7],[3,'outerClass']],[[2,'?:'],[[7],[3,'inForm']],[1,' weui-cell-inform'],[1,'']],[[2,'?:'],[[7],[3,'inline']],[1,''],[1,' .weui-cell_label-block']]])
Z([[2,'?:'],[[7],[3,'hover']],[1,'weui-cell_active'],[1,'']])
Z([a,[3,'weui-cell__hd '],[[7],[3,'iconClass']]])
Z([[7],[3,'icon']])
Z([3,'icon'])
Z([[7],[3,'inForm']])
Z([[7],[3,'title']])
Z([3,'title'])
Z(z[8])
Z(z[9])
Z([3,'weui-cell__bd'])
Z([[7],[3,'value']])
Z([a,[3,'weui-cell__ft weui-cell__ft_in-access '],[[7],[3,'footerClass']]])
Z([[7],[3,'footer']])
Z([3,'footer'])
Z(z[1])
Z([a,[3,'weui-cell '],[[2,'?:'],[[2,'&&'],[[7],[3,'showError']],[[7],[3,'error']]],[1,'weui-cell_warn'],[1,'']],z[2][3],[[2,'?:'],[[7],[3,'inForm']],[1,'weui-cell-inform'],[1,'']],z[2][3],z[2][2],z[2][3],z[2][4]])
Z(z[3])
Z([a,z[4][1],z[4][2]])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[8])
Z(z[9])
Z(z[12])
Z(z[13])
Z([a,[3,'weui-cell__ft '],z[14][2]])
Z(z[15])
Z(z[16])
Z([[2,'&&'],[[7],[3,'showError']],[[7],[3,'error']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_4);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_4
}
function gz$gwx_wx2b03c6e691cd7370_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_5)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_5
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'extClass']])
Z([[7],[3,'title']])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_5);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_5
}
function gz$gwx_wx2b03c6e691cd7370_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_6)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_6
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'multi']])
Z([3,'checkedChange'])
Z([[7],[3,'extClass']])
Z(z[1])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_6);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_6
}
function gz$gwx_wx2b03c6e691cd7370_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_7)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_7
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'checkedChange'])
Z([a,[3,'weui-check__label '],[[7],[3,'outerClass']],[3,' '],[[7],[3,'extClass']]])
Z([[2,'?:'],[[2,'!'],[[7],[3,'multi']]],[1,'weui-check__ft_in-radio'],[1,'']])
Z([[2,'?:'],[[7],[3,'multi']],[1,'weui-check__hd_in-checkbox'],[1,'']])
Z([[7],[3,'multi']])
Z([[2,'!'],[[7],[3,'multi']]])
Z([3,'footer'])
Z([[7],[3,'checked']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_7);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_7
}
function gz$gwx_wx2b03c6e691cd7370_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_8)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_8
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scrollComment'])
Z([a,[3,'weui-emoji_area '],[[2,'?:'],[[7],[3,'hasSafeBottom']],[1,'weui-emoji_area__has-safe-bar'],[1,'']],[3,' '],[[2,'?:'],[[2,'!=='],[[7],[3,'uiPlatform']],[1,'ios']],[1,'weui-emoji_area__platform-not-ios'],[1,'']]])
Z([1,true])
Z([[2,'!'],[[7],[3,'isShow']]])
Z([[7],[3,'scrollTop']])
Z(z[2])
Z([a,[3,'height: '],[[7],[3,'height']],[3,'px']])
Z([3,'weui-emoji__operation'])
Z(z[3])
Z(z[7])
Z([[7],[3,'showDel']])
Z([[7],[3,'showSend']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_8);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_8
}
function gz$gwx_wx2b03c6e691cd7370_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_9)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_9
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'weui-half-screen-dialog__container '],[[2,'?:'],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']],[1,'weui-half-screen-dialog__container__horizontal'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'show']],[1,'weui-show'],[1,'weui-hidden']],[3,' '],[[2,'?:'],[[7],[3,'isIPhoneX']],[1,'weui-half-screen-dialog__container__iphoneX'],[1,'']]])
Z([[7],[3,'mask']])
Z([3,'weui-half-screen-dialog__inner'])
Z([3,'weui-half-screen-dialog__hd'])
Z([[7],[3,'closabled']])
Z([3,'weui-half-screen-dialog__hd__main'])
Z([[7],[3,'title']])
Z([3,'subTitle'])
Z([3,'title'])
Z([3,'weui-half-screen-dialog__bd'])
Z(z[6])
Z([[7],[3,'desc']])
Z([[7],[3,'tips']])
Z([3,'desc'])
Z([3,'content'])
Z([3,'weui-half-screen-dialog__ft'])
Z([[2,'&&'],[[7],[3,'buttons']],[[6],[[7],[3,'buttons']],[3,'length']]])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_9);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_9
}
function gz$gwx_wx2b03c6e691cd7370_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_10)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_10
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_10);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_10
}
function gz$gwx_wx2b03c6e691cd7370_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_11)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_11
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'weui-msg '],[[7],[3,'extClass']]])
Z([a,[3,'padding-top: '],[[7],[3,'paddingTop']]])
Z([3,'weui-msg__text-area'])
Z([[2,'!'],[[7],[3,'desc']]])
Z([3,'desc'])
Z([3,'extend'])
Z([3,'handle'])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_11);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_11
}
function gz$gwx_wx2b03c6e691cd7370_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_12)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_12
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'weui-navigation-bar__body '],[[2,'?:'],[[7],[3,'ios']],[1,'ios'],[1,'android']]])
Z([a,[3,'padding-top: '],[[7],[3,'statusBarHeight']],[3,'px; color: '],[[7],[3,'color']],[3,';background: '],[[7],[3,'background']],[3,';'],[[7],[3,'displayStyle']],[3,';'],[[7],[3,'innerPaddingRight']],[3,';'],[[7],[3,'innerWidth']],[3,';']])
Z([3,'weui-navigation-bar__left'])
Z([[7],[3,'back']])
Z([3,'left'])
Z(z[4])
Z([[2,'!'],[[7],[3,'isNoCenter']]])
Z([3,'weui-navigation-bar__center'])
Z([[7],[3,'loading']])
Z([[7],[3,'title']])
Z([3,'center'])
Z([3,'right'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_12);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_12
}
function gz$gwx_wx2b03c6e691cd7370_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_13)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_13
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#191919'])
Z([[2,'!'],[[6],[[7],[3,'live']],[3,'isHideLiveRoom']]])
Z([a,[3,'live-player '],[[6],[[7],[3,'live']],[3,'pageContainerClass']],[3,' '],[[2,'?:'],[[7],[3,'uiIsHasSafeBottom']],[1,'live-player__with-safe-bottom'],[1,'']]])
Z([[6],[[7],[3,'live']],[3,'showReplay']])
Z([3,'page-live-replay'])
Z([[6],[[7],[3,'live']],[3,'showRecord']])
Z([3,'page-live-record'])
Z([3,'page-live-player'])
Z([[2,'!'],[[6],[[7],[3,'live']],[3,'isPriorPlayerPerpare']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,102]],[[6],[[7],[3,'live']],[3,'isPreviewFullScreen']]])
Z([3,'live-page-2col__inner live-player-countdown__inner'])
Z([3,'component-top-player'])
Z([3,'mode__navigation__inner__with-home'])
Z([3,'left'])
Z([[2,'!'],[[6],[[7],[3,'live']],[3,'isShareFriendsScene']]])
Z([3,'mode__profile-card'])
Z([3,'component-profile-card'])
Z([[2,'&&'],[[6],[[7],[3,'live']],[3,'showNoticeToptips']],[[2,'!'],[[6],[[7],[3,'live']],[3,'showRecord']]]])
Z([3,'mode__notice-toptips has-events}}'])
Z([3,'component-notice-toptips'])
Z([a,[3,'top: '],[[2,'-'],[[6],[[7],[3,'live']],[3,'waterMarkBottom']],[1,18]],[3,'px']])
Z([3,'live-player-main'])
Z([[2,'||'],[[6],[[7],[3,'live']],[3,'showPushComment']],[[6],[[7],[3,'live']],[3,'showStorePanel']]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'live']],[3,'previewType']],[1,0]],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'live']],[3,'previewAuditStatus']],[1,3]],[[2,'=='],[[6],[[7],[3,'live']],[3,'previewType']],[1,2]]]])
Z([3,'mode-subscribe-card'])
Z([3,'component-subscribe-card'])
Z([3,'mode-advance'])
Z([3,'component-advance'])
Z([3,'live-player-room__body'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'live']],[3,'screenType']],[1,'horizontal']],[[2,'+'],[[2,'+'],[1,'height:'],[[2,'-'],[[6],[[7],[3,'live']],[3,'windowHeight']],[[2,'+'],[[6],[[7],[3,'live']],[3,'waterMarkBottom']],[1,111]]]],[1,'px']],[1,'']])
Z([a,[3,'live-player-room__body__msg-list '],[[6],[[7],[3,'live']],[3,'pageCommentAreaClass']],z[2][3]])
Z([[6],[[7],[3,'live']],[3,'pageCommentAreaStyle']])
Z([[2,'!'],[[2,'&&'],[[6],[[7],[3,'live']],[3,'showPushComment']],[[2,'==='],[[6],[[7],[3,'live']],[3,'screenType']],[1,'horizontal']]]])
Z([[2,'!'],[[6],[[7],[3,'live']],[3,'hideComment']]])
Z([a,[3,'mod-comments '],[[2,'?:'],[[6],[[7],[3,'live']],[3,'isBgMeeting']],[1,'mod-comments__allenLive'],[1,'']]])
Z([3,'component-comments'])
Z([[6],[[7],[3,'live']],[3,'showPushComment']])
Z([3,'component mode-push-comment-outside'])
Z([3,'component-push-comment'])
Z([1,30])
Z([3,'跟主播说点什么吧'])
Z([3,'mode-person-operation'])
Z([3,'component-person-operation'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,101]],[[2,'==='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,105]]],[[2,'==='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,104]]],[[2,'==='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,106]]])
Z([3,'live-player-room__inner'])
Z([3,'live-player-normal__head live-player-room__head'])
Z([3,'header'])
Z(z[11])
Z([3,'navigation_right'])
Z([3,'right'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'live']],[3,'activityInfo']],[3,'is_show']]]],[[2,'==='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,101]]])
Z([a,[3,'component__operate-paster '],[[2,'?:'],[[6],[[7],[3,'live']],[3,'isClearScreen']],[1,'no-events'],[1,'has-events']]])
Z([3,'component-operate-paster'])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'live']],[3,'isClearScreen']],[[2,'==='],[[6],[[7],[3,'live']],[3,'screenType']],[1,'horizontal']]],[1,'position: absolute; bottom: -900px;'],[1,'']])
Z([a,[3,'mode__navigation__inner__with-home '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'live']],[3,'helpRankStatus']],[1,0]],[[2,'!'],[[6],[[7],[3,'live']],[3,'showRecord']]]],[1,'mode__navigation__inner__with-help-list'],[1,'']]])
Z(z[13])
Z([a,[3,'mode__profile-card '],z[51][2],z[2][3],[[2,'?:'],[[6],[[7],[3,'live']],[3,'isShareFriendsScene']],[1,'hide__placeholder__element'],[1,'']]])
Z(z[16])
Z([3,'mode__help-list-entr'])
Z([3,'component-help-list-entr'])
Z([[2,'?:'],[[6],[[7],[3,'live']],[3,'showRecord']],[1,'position: absolute; bottom: -900px;'],[1,'']])
Z([a,[3,'mode__lottery '],z[51][2]])
Z([3,'component-lottery'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'live']],[3,'showNoticeToptips']],[[2,'!'],[[6],[[7],[3,'live']],[3,'showRecord']]]],[[2,'!'],[[6],[[7],[3,'live']],[3,'showPushComment']]]])
Z([a,[3,'mode__notice-toptips '],z[51][2]])
Z(z[19])
Z([a,z[20][1],z[20][2],z[20][3]])
Z([3,'live-player-room__body live-player-room__body__normal '])
Z([a,z[30][1],z[30][2],z[2][3],[[2,'?:'],[[6],[[7],[3,'live']],[3,'isHideRoomBodyContainer']],[1,'live-player-room__body__hidden'],[1,'']]])
Z(z[31])
Z([3,'live-player-room__body__activity-item'])
Z([3,'live-player-room__system-msg'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'live']],[3,'micPanelMode']],[1,2]],[[2,'==='],[[6],[[7],[3,'live']],[3,'micPanelMode']],[1,4]]])
Z([3,'component'])
Z([3,'mic-system-msg'])
Z([[6],[[7],[3,'live']],[3,'confirmLeftTime']])
Z([[6],[[7],[3,'live']],[3,'micPanelMode']])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'live']],[3,'showPushComment']],[[6],[[7],[3,'live']],[3,'showRecord']]],[1,'position: absolute; bottom: -900px;'],[1,'']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'live']],[3,'isGovernment']]],[[2,'!'],[[6],[[7],[3,'live']],[3,'hideNudge']]]])
Z([3,'no-events mod-activity-nudge'])
Z([3,'component-activity-nudge'])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'live']],[3,'showPushComment']],[[6],[[7],[3,'live']],[3,'showRecord']]],[[2,'==='],[[6],[[7],[3,'live']],[3,'screenType']],[1,'horizontal']]],[1,'position: absolute; bottom: -900px;'],[1,'']])
Z([[2,'!'],[[6],[[7],[3,'live']],[3,'isGovernment']]])
Z([3,'component mod-activity-card'])
Z([3,'component-barrage-list'])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'live']],[3,'showPushComment']],[[2,'==='],[[6],[[7],[3,'live']],[3,'screenType']],[1,'horizontal']]],[1,'position: absolute; bottom: -900px;'],[1,'']])
Z(z[82])
Z(z[73])
Z([3,'component-auto-reply'])
Z(z[85])
Z(z[33])
Z([a,[3,'component mod-comments '],z[34][2]])
Z(z[35])
Z([3,'live-player-room__body__activity-item live-player-room__body__activity-item__with-push'])
Z([[2,'!'],[[6],[[7],[3,'live']],[3,'showPushComment']]])
Z([a,[3,'component mod__activity-store-card '],z[51][2]])
Z([3,'component-coupon-push'])
Z(z[94])
Z([a,z[95][1],z[51][2]])
Z([3,'component-goods-push'])
Z([[2,'&&'],[[6],[[7],[3,'live']],[3,'showPushComment']],[[2,'!'],[[6],[[7],[3,'live']],[3,'showLotteryOper']]]])
Z([a,[3,'component mode-push-comment-outside '],z[51][2]])
Z(z[38])
Z(z[39])
Z(z[40])
Z([3,'component mode-person-operation'])
Z(z[42])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,103]],[[2,'!'],[[6],[[7],[3,'live']],[3,'showRecord']]]])
Z([3,'live-player-end__inner'])
Z([a,[3,'height: '],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'live']],[3,'screenType']],[1,'horizontal']],[1,'100vh'],[1,undefined]]])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z([3,'live-player-normal__body live-player-end__body'])
Z(z[58])
Z(z[59])
Z([1,true])
Z(z[60])
Z([a,[3,'mode__lottery mode__lottery__in-end '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'live']],[3,'showRecord']]],[1,'mode__lottery__in-end__with-help-list-entr'],[1,'']]])
Z(z[62])
Z([a,[3,'mode__end-block '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'live']],[3,'showRecord']]],[[6],[[7],[3,'live']],[3,'showLotteryIcon']]],[1,'mode__end-block__with-lottery-help-list-entr'],[1,'']]])
Z([3,'component-end-block'])
Z([[2,'?:'],[[6],[[7],[3,'live']],[3,'isPushStream']],[[6],[[7],[3,'live']],[3,'screenType']],[1,'']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,103]],[[2,'!'],[[6],[[7],[3,'live']],[3,'showRecord']]]],[[2,'!'],[[6],[[7],[3,'live']],[3,'hideStore']]]])
Z([a,[3,'component mode__store-list '],[[6],[[7],[3,'live']],[3,'pageStoreAreaClass']]])
Z([3,'component-store-list'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,108]],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,103]],[[6],[[7],[3,'live']],[3,'showRecord']]]])
Z(z[44])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z([a,z[56][1],z[51][2]])
Z(z[16])
Z([a,z[61][1],z[51][2]])
Z(z[62])
Z([a,[3,'live-player-room__body has-events '],z[68][4]])
Z(z[33])
Z([a,z[34][1],z[34][2]])
Z([3,'endComments'])
Z(z[35])
Z([[6],[[7],[3,'live']],[3,'isPushStream']])
Z([[6],[[7],[3,'live']],[3,'screenType']])
Z([[6],[[7],[3,'live']],[3,'showLotteryOper']])
Z(z[36])
Z([[6],[[7],[3,'live']],[3,'waterMarkBottom']])
Z([[6],[[7],[3,'live']],[3,'windowHeight']])
Z([[6],[[7],[3,'live']],[3,'windowWidth']])
Z(z[41])
Z(z[42])
Z([3,'live-player live-page-1 live-player-unusual'])
Z(z[11])
Z([3,'#FFF'])
Z([3,'error'])
Z([1,64])
Z([3,'outline'])
Z([[2,'||'],[[2,'!=='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,103]],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,103]],[[6],[[7],[3,'live']],[3,'showRecord']]]])
Z([a,z[127][1],z[127][2]])
Z(z[128])
Z([[2,'&&'],[[6],[[7],[3,'live']],[3,'showProfileModal']],[[2,'!'],[[6],[[7],[3,'live']],[3,'isGovernment']]]])
Z([3,'mod-profile-modal'])
Z([3,'component-profile-modal'])
Z(z[162])
Z([[6],[[7],[3,'live']],[3,'showForbidUserList']])
Z([3,'forbid__user__list'])
Z([3,'component-forbid-user-list'])
Z([3,'component-comment-action-sheet'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'live']],[3,'isClearScreen']]],[[6],[[7],[3,'live']],[3,'showLotteryOper']]],[[2,'!'],[[6],[[7],[3,'live']],[3,'isShareFriendsScene']]]])
Z([3,'mod-lottery-oper'])
Z([3,'component-lottery-oper'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'live']],[3,'curLiveStatusCode']],[1,102]],[[6],[[7],[3,'live']],[3,'showAdvanceDetail']]])
Z([3,'component-advance-detail'])
Z([[2,'&&'],[[6],[[7],[3,'live']],[3,'showOperationPanel']],[[6],[[7],[3,'live']],[3,'showMoreIcon']]])
Z([3,'mode__setting__more'])
Z([3,'component-setting-more'])
Z(z[175])
Z([[6],[[7],[3,'live']],[3,'showAttentionGuide']])
Z([3,'mode__attention-guide'])
Z([3,'component-attention-guide'])
Z([[6],[[7],[3,'live']],[3,'showSharePanel']])
Z([3,'component-share-panel'])
Z([[2,'&&'],[[6],[[7],[3,'live']],[3,'showMicPanel']],[[2,'!'],[[6],[[7],[3,'live']],[3,'showPushComment']]]])
Z([3,'onMicPanelPlayerEvent'])
Z([3,'mode__mic__panel'])
Z(z[5])
Z([3,'component-mic-panel-player'])
Z([[6],[[7],[3,'live']],[3,'showMicPanel']])
Z([[6],[[7],[3,'live']],[3,'linkMicType']])
Z(z[76])
Z([3,'component-help-panel'])
Z([[2,'?:'],[[6],[[7],[3,'live']],[3,'showRecord']],[1,'position: absolute; bottom: -900px;'],[1,'']])
Z([3,'component-help-rule-panel'])
Z(z[193])
Z([[6],[[7],[3,'live']],[3,'showLowVersionFillPhone']])
Z([3,'component-lottery-fill-phone'])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'live']],[3,'micPanelMode']],[1,3]],[[2,'=='],[[6],[[7],[3,'live']],[3,'micPanelMode']],[1,4]]],[[6],[[7],[3,'live']],[3,'showOthersMicTag']]])
Z([1,false])
Z([3,'mvTouchEnd'])
Z([3,'mvTouchStart'])
Z([a,[3,'mode__mic-tag '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'live']],[3,'micPanelMode']],[1,4]],[1,'mode__mic-tag_inviting'],[1,'']]])
Z([3,'all'])
Z([[2,'!'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'live']],[3,'micPanelMode']],[1,3]],[[2,'=='],[[6],[[7],[3,'live']],[3,'linkMicType']],[1,1]]]])
Z([[2,'||'],[[2,'!'],[[2,'>='],[[6],[[7],[3,'live']],[3,'micTagLeft']],[1,0]]],[[2,'!'],[[2,'>='],[[6],[[7],[3,'live']],[3,'micTagTop']],[1,0]]]])
Z(z[119])
Z([a,[[2,'?:'],[[6],[[7],[3,'live']],[3,'isClearScreen']],[1,''],[1,'pointer-events: auto;']],z[2][3],[[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'live']],[3,'linkMicType']],[1,1]],[[2,'=='],[[6],[[7],[3,'live']],[3,'micPanelMode']],[1,3]]],[1,'width: 120px; height: 160px;'],[1,'width: 88px; height: 109px;']],z[2][3],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[2,'>='],[[6],[[7],[3,'live']],[3,'micTagTop']],[1,0]],[[2,'>='],[[6],[[7],[3,'live']],[3,'micTagLeft']],[1,0]]],[[2,'!'],[[6],[[7],[3,'live']],[3,'showPushComment']]]],[1,''],[1,'position: absolute; bottom: -900px;']]])
Z([[6],[[7],[3,'live']],[3,'micTagLeft']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'live']],[3,'micPanelMode']],[1,4]],[[6],[[7],[3,'live']],[3,'micTagTop']],[[2,'-'],[[2,'-'],[[6],[[7],[3,'live']],[3,'micTagTop']],[[6],[[7],[3,'live']],[3,'waterMarkBottom']]],[1,52]]])
Z([3,'component-mic-tag'])
Z([3,'pointer-events:auto;'])
Z([3,'component-auto-reply-panel'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_13);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_13
}
function gz$gwx_wx2b03c6e691cd7370_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_14)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_14
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_14);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_14
}
function gz$gwx_wx2b03c6e691cd7370_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_15)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_15
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'previewType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_15);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_15
}
function gz$gwx_wx2b03c6e691cd7370_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_16)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_16
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'advance__content'])
Z([[2,'=='],[[7],[3,'previewType']],[1,1]])
Z([[7],[3,'pictureTextMoreThanTwo']])
Z([[2,'=='],[[7],[3,'previewType']],[1,3]])
Z([[7],[3,'textMoreThanSix']])
Z([[2,'=='],[[7],[3,'previewType']],[1,2]])
Z([[2,'!'],[[7],[3,'isPlaying']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_16);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_16
}
function gz$gwx_wx2b03c6e691cd7370_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_17)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_17
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onAttentionGuideClose'])
Z([a,[3,'mode__follow-teach '],[[2,'?:'],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']],[1,'mode__follow-teach__horizontal'],[1,'']]])
Z([1,false])
Z([3,'follow-teach__halfScreenDialog'])
Z([1,true])
Z([[7],[3,'screenType']])
Z([[7],[3,'showAttentionGuide']])
Z([[2,'?:'],[[7],[3,'isRecommendShow']],[1,'你订阅的直播动态将会出现在这里'],[1,'小程序有直播开始时会收到提醒']])
Z([3,'half-screen-dialog__follow-teach__sub-title'])
Z([3,'subTitle'])
Z([[7],[3,'isRecommendShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_17);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_17
}
function gz$gwx_wx2b03c6e691cd7370_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_18)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_18
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowAutoReplySettingPanel']])
Z([3,'onCloseEvent'])
Z([a,[3,'auto-reply-panel '],[[2,'?:'],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']],[1,'auto-reply-panel__horizontal'],[1,'']]])
Z([1,true])
Z([3,'auto'])
Z(z[3])
Z(z[0])
Z(z[3])
Z([[7],[3,'screenType']])
Z([3,'normal'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_18);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_18
}
function gz$gwx_wx2b03c6e691cd7370_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_19)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_19
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'_isShow']])
Z([3,'onLongPressAutoReply'])
Z([3,'auto-reply__item'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hideKf']]],[[2,'!=='],[[7],[3,'autoReplyType']],[1,'welcome']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_19);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_19
}
function gz$gwx_wx2b03c6e691cd7370_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_20)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_20
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[6],[[7],[3,'systemTrig']],[3,'nickname']],[[6],[[7],[3,'systemTrig']],[3,'content']]])
Z([[2,'==='],[[6],[[7],[3,'systemTrig']],[3,'type']],[1,'store']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_20);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_20
}
function gz$gwx_wx2b03c6e691cd7370_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_21)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_21
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'forbidGroups']])
Z([3,'onActionsheetClick'])
Z([3,'onClose'])
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_21);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_21
}
function gz$gwx_wx2b03c6e691cd7370_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_22)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_22
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickContainer'])
Z([a,[3,'comments '],[[7],[3,'commentsClass']]])
Z([3,'componentComment'])
Z([[2,'?:'],[[7],[3,'commentsHeight']],[[2,'+'],[[2,'+'],[1,'height:'],[[7],[3,'commentsHeight']]],[1,'px']],[1,'']])
Z([3,'scrollComment'])
Z([3,'onScrollBottom'])
Z([a,[3,'comments__inner '],[[2,'?:'],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']],[[2,'?:'],[[2,'||'],[[7],[3,'isClearScreen']],[[7],[3,'showVideoDotList']]],[1,'no-events'],[1,'has-events']],[1,'']]])
Z([3,'80'])
Z([a,[3,'comment'],[[7],[3,'commentScrollIntoView']]])
Z([[2,'?:'],[[7],[3,'commentsHeight']],[[2,'+'],[[2,'+'],[1,'max-height:'],[[7],[3,'commentsHeight']]],[1,'px']],[1,'']])
Z([[7],[3,'curCommentList']])
Z([3,'msgId'])
Z([3,'onLongPress'])
Z([3,'onNudgeComment'])
Z([3,'comments-item__inner'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'comments-item__inner__inner mode-opacity-black'])
Z([[2,'&&'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'role']]],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'role']],[3,'role_type']],[1,2]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'official']]]])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'official']]])
Z([3,'comments-item__info'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'parsedComment']]],[[2,'<'],[[6],[[6],[[7],[3,'item']],[3,'parsedComment']],[3,'length']],[1,1]]])
Z([3,'parsedInfo'])
Z([[6],[[7],[3,'item']],[3,'parsedComment']])
Z([3,'unique'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'parsedComment']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'parsedComment']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isScrollCommentToBottom']]],[[7],[3,'newNotifyCount']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_22);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_22
}
function gz$gwx_wx2b03c6e691cd7370_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_23)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_23
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'from']],[1,'pusher']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_23);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_23
}
function gz$gwx_wx2b03c6e691cd7370_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_24)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_24
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'end-block__inner'])
Z([[2,'!'],[[7],[3,'hideReplay']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'from']],[1,'player']],[[2,'!'],[[7],[3,'isGovernment']]]])
Z([3,'end-block__body'])
Z([[2,'!'],[[7],[3,'hideComment']]])
Z([[2,'!'],[[7],[3,'hideLike']]])
Z([[2,'==='],[[7],[3,'from']],[1,'pusher']])
Z([3,'end-block__body end-block__body__pusher'])
Z([[2,'!'],[[7],[3,'hideStore']]])
Z([3,'end-block__body__pusher__foot'])
Z(z[4])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_24);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_24
}
function gz$gwx_wx2b03c6e691cd7370_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_25)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_25
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'address-preview'])
Z([1,true])
Z([3,'#ffffff'])
Z([3,'mode__navigation-bar'])
Z([3,'0px'])
Z([3,'你填写的收货地址'])
Z([3,'custom'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_25);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_25
}
function gz$gwx_wx2b03c6e691cd7370_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_26)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_26
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'pageStatus']],[1,'write']])
Z([3,'report-comments'])
Z([1,true])
Z([3,'#ffffff'])
Z([3,'mode__navigation-bar'])
Z([3,'选择投诉原因'])
Z([3,'onSelect'])
Z([1,false])
Z([3,'radio'])
Z([[7],[3,'reportItems']])
Z([3,'unique'])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([[2,'==='],[[7],[3,'pageStatus']],[1,'done']])
Z([3,'report-status'])
Z(z[2])
Z(z[3])
Z(z[4])
Z([3,'已成功提交投诉'])
Z([3,'success'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_26);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_26
}
function gz$gwx_wx2b03c6e691cd7370_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_27)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_27
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'pageStatus']],[1,'choice']])
Z([3,'report-room'])
Z([1,true])
Z([3,'#ffffff'])
Z([3,'mode__navigation-bar'])
Z([3,'选择投诉类型'])
Z([3,'onSelectType'])
Z([1,false])
Z([3,'radio'])
Z([[7],[3,'reportItems']])
Z([3,'unique'])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([[2,'==='],[[7],[3,'pageStatus']],[1,'write']])
Z([3,'report-room-detail'])
Z(z[2])
Z(z[3])
Z(z[4])
Z([[7],[3,'roomDateRange']])
Z([[2,'==='],[[7],[3,'pageStatus']],[1,'done']])
Z([3,'report-status'])
Z(z[2])
Z(z[3])
Z(z[4])
Z([3,'已成功提交投诉'])
Z([3,'success'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_27);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_27
}
function gz$gwx_wx2b03c6e691cd7370_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_28)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_28
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'screenType']],[1,'horizontal']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_28);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_28
}
function gz$gwx_wx2b03c6e691cd7370_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_29)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_29
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickViewGoods'])
Z([a,[3,'activity-store-card has-events '],[[2,'?:'],[[6],[[7],[3,'goodsPush']],[3,'isSeckilling']],[1,'activity-store-card__with-seckill'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'goodsPush']],[1,'fadeIn'],[1,'fadeOut']],[3,' activity-store-card__'],[[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'screenType']]],[[2,'==='],[[7],[3,'screenType']],[1,'vertical']]],[1,'vertical'],[1,'horizontal']],[3,' '],[[2,'?:'],[[7],[3,'showCommentIcon']],[1,'activity-store-card__with-comment'],[1,'']]])
Z([[2,'||'],[[2,'!'],[[7],[3,'goodsPush']]],[[7],[3,'showRecord']]])
Z([a,[3,'transform-origin: '],[[2,'?:'],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']],[[2,'+'],[[7],[3,'uiArrowLeftHorizontal']],[1,'px']],[[2,'+'],[[7],[3,'uiArrowLeftVeritical']],[1,'px']]],[3,' bottom']])
Z([3,'activity-store-card__item'])
Z([[2,'==='],[[7],[3,'from']],[1,'player']])
Z([[10],[[7],[3,'goodsPush']]])
Z([3,'goods-push-item'])
Z(z[6])
Z(z[7])
Z(z[7])
Z([3,'activity-store-card__item__body'])
Z([[2,'!'],[[7],[3,'isSeckilling']]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'from']],[1,'player']],[[2,'!=='],[[7],[3,'price_type']],[1,2]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_29);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_29
}
function gz$gwx_wx2b03c6e691cd7370_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_30)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_30
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[7],[3,'helpRankStatus']],[1,0]])
Z([3,'help-list-entr__inner'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'helpRankStatus']],[1,1]],[[2,'&&'],[[7],[3,'helpRankLeftTime']],[[2,'>'],[[7],[3,'helpRankLeftTime']],[1,0]]]],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'curLiveStatusCode']],[1,101]],[[2,'==='],[[7],[3,'curLiveStatusCode']],[1,105]]],[[2,'==='],[[7],[3,'curLiveStatusCode']],[1,106]]]])
Z([3,'openHelpListPanel'])
Z([a,[3,'help-list-entr__item '],[[2,'?:'],[[7],[3,'isClearScreen']],[1,'no-events'],[1,'has-events']]])
Z([3,'help-list-entr__item__inner'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'_helpRankTipsCountTime']]],[[2,'!'],[[7],[3,'_helpRankTipsSuccee']]]])
Z([[7],[3,'_helpRankTipsCountTime']])
Z([[7],[3,'_helpRankTipsSuccee']])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'helpRankStatus']],[1,2]],[[2,'&&'],[[2,'!=='],[[7],[3,'helpRankLeftTime']],[1,'']],[[2,'<='],[[7],[3,'helpRankLeftTime']],[1,0]]]],[[2,'||'],[[2,'==='],[[7],[3,'curLiveStatusCode']],[1,103]],[[2,'==='],[[7],[3,'curLiveStatusCode']],[1,104]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_30);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_30
}
function gz$gwx_wx2b03c6e691cd7370_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_31)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_31
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCloseHelpRulePanel'])
Z([3,'display: block;'])
Z([a,[3,'help-panel help-panel__in-action help-panel__'],[[7],[3,'screenType']],[3,' '],[[2,'?:'],[[2,'!'],[[7],[3,'uiIsHasSafeBottom']]],[1,'help-panel__without-safe-bottom'],[1,'']]])
Z([1,true])
Z([3,'menu-half__help-panel'])
Z([3,'auto'])
Z(z[3])
Z(z[3])
Z([[7],[3,'helpRankPanelShow']])
Z(z[3])
Z([3,'close'])
Z(z[2][2])
Z([3,'normal'])
Z([3,'help-panel__body'])
Z([3,'body'])
Z([[2,'==='],[[7],[3,'from']],[1,'pusher']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'from']],[1,'player']],[[7],[3,'myRankScore']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'from']],[1,'player']],[[2,'!'],[[7],[3,'myRankScore']]]])
Z(z[0])
Z(z[1])
Z([a,[3,'help-panel help-panel__'],z[2][2],[3,' help-panel__end '],[[2,'?:'],[[7],[3,'_myRank']],[1,'help-panel__reward'],[1,'']],z[2][3],z[2][4]])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[3])
Z(z[3])
Z(z[8])
Z(z[3])
Z(z[10])
Z(z[2][2])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z([[2,'&&'],[[2,'==='],[[7],[3,'from']],[1,'player']],[[2,'!'],[[7],[3,'_myRank']]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'from']],[1,'player']],[[7],[3,'_myRank']]])
Z([3,'help-panel__end__reward'])
Z([[2,'||'],[[2,'==='],[[7],[3,'helpRankRedeem']],[1,1]],[[2,'==='],[[7],[3,'helpRankRedeem']],[1,3]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'helpRankRedeem']],[1,1]],[[2,'!'],[[7],[3,'isFillHelpRankAddress']]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'helpRankRedeem']],[1,1]],[[7],[3,'isFillHelpRankAddress']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'helpRankRedeem']],[1,3]],[[2,'!'],[[6],[[7],[3,'helpRankAddress']],[3,'phone']]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'helpRankRedeem']],[1,3]],[[6],[[7],[3,'helpRankAddress']],[3,'phone']]])
Z([[2,'==='],[[7],[3,'helpRankRedeem']],[1,2]])
Z([3,'help-panel__reward-list'])
Z([[7],[3,'_myRank']])
Z([3,'index'])
Z([[7],[3,'helpRankAwardList']])
Z([3,'unique'])
Z(z[15])
Z(z[34])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_31);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_31
}
function gz$gwx_wx2b03c6e691cd7370_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_32)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_32
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'helpRulePanelShow']])
Z([3,'onCloseHelpRulePanel'])
Z([3,'justify-content: center;'])
Z([3,'help-rule-panel'])
Z([3,'auto'])
Z([1,true])
Z(z[0])
Z(z[5])
Z([3,'back-bottom'])
Z([3,'normal'])
Z([[2,'==='],[[7],[3,'from']],[1,'player']])
Z([[2,'==='],[[7],[3,'from']],[1,'pusher']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_32);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_32
}
function gz$gwx_wx2b03c6e691cd7370_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_33)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_33
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCloseFillPhone'])
Z([1,true])
Z([3,'input-half-panel'])
Z(z[1])
Z([1,1004])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_33);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_33
}
function gz$gwx_wx2b03c6e691cd7370_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_34)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_34
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'lottery-oper-result '],[[2,'?:'],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']],[1,'lottery-oper-result__horizontal'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'lotteryPush']],[3,'participate_type']],[1,2]],[1,'lottery-oper-result__team'],[1,'']]])
Z([[2,'>'],[[6],[[7],[3,'curLotteryLuckMen']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'lotteryPush']],[3,'isParticipate']])
Z([[6],[[7],[3,'lotteryPush']],[3,'isWinLottery']])
Z([3,'lottery-oper__result__user'])
Z([[2,'!=='],[[6],[[7],[3,'lotteryPush']],[3,'participate_type']],[1,2]])
Z([3,'lottery-oper__result__user__avatar__container lottery-oper__result__user__avatar__container-team'])
Z([[6],[[7],[3,'curLotteryLuckMen']],[1,0]])
Z([[6],[[7],[3,'curLotteryLuckMen']],[1,1]])
Z([[6],[[7],[3,'curLotteryLuckMen']],[1,2]])
Z([[2,'==='],[[7],[3,'screenType']],[1,'horizontal']])
Z([[6],[[7],[3,'lotteryPush']],[3,'luck_limit']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_34);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_34
}
function gz$gwx_wx2b03c6e691cd7370_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_35)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_35
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'rewardList']],[3,'length']],[1,0]])
Z([[2,'!=='],[[6],[[7],[3,'lotteryPush']],[3,'participate_type']],[1,2]])
Z([3,'teamList'])
Z([[7],[3,'rewardList']])
Z([3,'unique'])
Z([[7],[3,'teamList']])
Z(z[4])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'teamList']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_35);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_35
}
function gz$gwx_wx2b03c6e691cd7370_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_36)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_36
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lottery-oper__dialog__bd__for-hide-scroll'])
Z([[7],[3,'showLotteryComplete']])
Z([3,'lottery-oper__dialog__bd__for-hide-scroll__inner'])
Z([[2,'!=='],[[6],[[7],[3,'lotteryPush']],[3,'participate_type']],[1,2]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'hideKf']]],[[2,'!=='],[[7],[3,'lotteryType']],[1,'result-list']]],[[2,'!'],[[7],[3,'isClickResultList']]]])
Z([[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'lotteryType']],[1,'unstart']],[[2,'==='],[[7],[3,'lotteryType']],[1,'collect']]],[[2,'!'],[[7],[3,'isClickResultList']]]])
Z([3,'lottery-oper__dialog__inner lottery-oper__unstart lottery-oper__collect'])
Z([[6],[[7],[3,'lotteryPush']],[3,'luck_limit']])
Z([3,'lottery-oper__unstart__foot'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'lotteryType']],[1,'collect']],[[7],[3,'showLotteryCountTime']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'lotteryType']],[1,'collect']],[[2,'!'],[[7],[3,'showLotteryCountTime']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[7],[3,'lotteryType']],[1,'result-list']],[[2,'!'],[[7],[3,'isClickResultList']]]],[[7],[3,'isHistoryLuck']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'lotteryType']],[1,'result']],[[2,'!'],[[7],[3,'isClickResultList']]]])
Z([3,'lottery-oper__dialog__inner lottery-oper__result'])
Z([3,'onLotteryEvent'])
Z([[7],[3,'curLotteryLuckMen']])
Z([3,'component-lottery-oper-result'])
Z([[7],[3,'lotteryPush']])
Z([[7],[3,'myLotteryTeamMembers']])
Z([[7],[3,'roomAppid']])
Z([[7],[3,'roomId']])
Z([[7],[3,'screenType']])
Z(z[15])
Z(z[17])
Z(z[21])
Z([3,'lottery-oper__result__extend'])
Z([[6],[[7],[3,'lotteryPush']],[3,'isWinLottery']])
Z(z[11])
Z([[2,'||'],[[2,'==='],[[7],[3,'lotteryType']],[1,'result-list']],[[7],[3,'isClickResultList']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'lotteryType']],[1,'error']],[[2,'!'],[[7],[3,'isClickResultList']]]])
Z(z[7])
Z(z[4])
Z(z[5])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[15])
Z(z[17])
Z(z[21])
Z(z[25])
Z(z[26])
Z(z[11])
Z(z[28])
Z(z[29])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_36);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_36
}
function gz$gwx_wx2b03c6e691cd7370_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_37)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_37
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickLottery'])
Z([3,'lottery has-events'])
Z([[7],[3,'showRecord']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'showLotteryIcon']],[[2,'!'],[[7],[3,'isLotteryOpen']]]],[[2,'>'],[[6],[[7],[3,'lotteryTeamMembers']],[3,'length']],[1,0]]],[[7],[3,'isJoinedLotteryTeam']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_37);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_37
}
function gz$gwx_wx2b03c6e691cd7370_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_38)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_38
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'menu-half__panel mode-filter-black-half-screen'])
Z([a,[3,'height: '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']],[[7],[3,'isResponseHorizontal']]]],[[7],[3,'menuHeight']]],[[2,'+'],[[7],[3,'menuHeight']],[1,'px']],[1,undefined]]])
Z([3,'menu-half__panel__header'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'size']],[1,'normal']],[[7],[3,'closeable']]],[[2,'==='],[[7],[3,'returnType']],[1,'close']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'size']],[1,'normal']],[[7],[3,'closeable']]],[[2,'==='],[[7],[3,'returnType']],[1,'back']]])
Z([3,'header'])
Z([3,'body'])
Z([[2,'==='],[[7],[3,'size']],[1,'mini']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_38);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_38
}
function gz$gwx_wx2b03c6e691cd7370_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_39)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_39
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'menu-half__panel mode-filter-black-half-screen '],[[2,'?:'],[[7],[3,'isShowAnimation']],[[2,'?:'],[[7],[3,'dataIsShow']],[1,'fadeIn'],[1,'fadeOut']],[1,'']]])
Z([a,[3,'height: '],[[2,'?:'],[[2,'&&'],[[7],[3,'menuHeight']],[[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'height']],[1,'auto']],[[2,'==='],[[7],[3,'size']],[1,'mini']]]]],[[2,'+'],[[7],[3,'menuHeight']],[1,'px']],[1,undefined]],[3,'; '],[[2,'?:'],[[2,'==='],[[7],[3,'height']],[1,'auto']],[1,'height: auto'],[1,'']]])
Z([3,'menu-half__panel__header'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'size']],[1,'normal']],[[7],[3,'closeable']]],[[2,'==='],[[7],[3,'returnType']],[1,'close']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'size']],[1,'normal']],[[7],[3,'closeable']]],[[2,'==='],[[7],[3,'returnType']],[1,'back-bottom']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'size']],[1,'normal']],[[7],[3,'closeable']]],[[2,'==='],[[7],[3,'returnType']],[1,'back']]])
Z([3,'header'])
Z([3,'body'])
Z([[2,'==='],[[7],[3,'size']],[1,'mini']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_39);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_39
}
function gz$gwx_wx2b03c6e691cd7370_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_40)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_40
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'micPanelMode']],[1,1]])
Z([3,'onCloseEvent'])
Z([3,'mic-panel mic-choose'])
Z([3,'auto'])
Z([[7],[3,'isShow']])
Z([1,true])
Z([3,'back'])
Z([3,'mic-choose__header'])
Z([3,'header'])
Z([[2,'!='],[[7],[3,'isNameVerify']],[1,1]])
Z([[2,'=='],[[7],[3,'micPanelMode']],[1,2]])
Z(z[1])
Z([3,'justify-content: center; align-items: center;'])
Z([3,'mic-panel mic-panel-applying'])
Z(z[4])
Z(z[5])
Z([3,'close'])
Z([3,'normal'])
Z([3,'mic-panel-applying__body'])
Z([3,'body'])
Z([[7],[3,'isCaton']])
Z([[2,'=='],[[7],[3,'micPanelMode']],[1,3]])
Z(z[1])
Z([3,'mic-panel mic-panel-micing'])
Z(z[4])
Z(z[5])
Z(z[16])
Z(z[17])
Z([3,'mic-panel-micing__body mic-panel-micing__body__center'])
Z(z[19])
Z(z[20])
Z([1,false])
Z([[2,'=='],[[7],[3,'micPanelMode']],[1,4]])
Z(z[1])
Z([a,[3,'mic-panel mic-panel-inviting '],[[2,'?:'],[[2,'!=='],[[7],[3,'linkMicType']],[1,2]],[1,'mic-panel-inviting__video'],[1,'']]])
Z(z[31])
Z(z[3])
Z(z[4])
Z(z[31])
Z(z[16])
Z([[2,'?:'],[[2,'=='],[[7],[3,'linkMicType']],[1,2]],[1,'mini'],[1,'normal']])
Z([3,'mic-panel-inviting__body'])
Z(z[19])
Z([[2,'==='],[[7],[3,'linkMicType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_40);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_40
}
function gz$gwx_wx2b03c6e691cd7370_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_41)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_41
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMicSystemMsgTap'])
Z([a,[3,'mic-system-msg__item '],[[2,'?:'],[[7],[3,'isClearScreen']],[1,'no-events'],[1,'has-events']]])
Z([3,'mic-system-msg__item__inner mode-opacity-black'])
Z([[2,'=='],[[7],[3,'micPanelMode']],[1,2]])
Z([[2,'=='],[[7],[3,'micPanelMode']],[1,4]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_41);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_41
}
function gz$gwx_wx2b03c6e691cd7370_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_42)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_42
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'mic-tag__inner'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'linkMicType']],[1,2]],[[2,'==='],[[7],[3,'micPanelMode']],[1,3]]])
Z([[7],[3,'showOthersMicTag']])
Z([[2,'||'],[[2,'==='],[[7],[3,'micPanelMode']],[1,3]],[[2,'==='],[[7],[3,'micPanelMode']],[1,4]]])
Z([1,false])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_42);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_42
}
function gz$gwx_wx2b03c6e691cd7370_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_43)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_43
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'notice-toptips'])
Z([[2,'=='],[[6],[[7],[3,'noticeInfo']],[3,'type']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'noticeInfo']],[3,'type']],[1,1]])
Z([3,'notice-toptips__item__body'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'noticeInfo']],[3,'jump_type']],[1,2]],[[6],[[7],[3,'noticeInfo']],[3,'jump_appid']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'noticeInfo']],[3,'jump_type']],[1,1]],[[6],[[7],[3,'noticeInfo']],[3,'jump_url']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_43);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_43
}
function gz$gwx_wx2b03c6e691cd7370_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_44)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_44
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickOperatePaster'])
Z([3,'operate-paster'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'jump_type']],[1,0]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'jump_type']],[1,1]]])
Z([[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'jump_type']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_44);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_44
}
function gz$gwx_wx2b03c6e691cd7370_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_45)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_45
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClearScreen'])
Z([a,[3,'page-live-player '],[[2,'+'],[1,'page-live-player__'],[[7],[3,'screenType']]],[3,' '],[[2,'?:'],[[2,'&&'],[[7],[3,'isGovernment']],[[7],[3,'roomImg']]],[1,'live-page-cover'],[1,'']]])
Z([3,'page'])
Z([a,[3,'pointer-events: '],[[2,'?:'],[[7],[3,'isClearScreen']],[1,'auto'],[1,'none']],[3,'; '],[[2,'?:'],[[2,'&&'],[[7],[3,'isGovernment']],[[7],[3,'roomImg']]],[[2,'+'],[[2,'+'],[1,'background: url('],[[7],[3,'roomImg']]],[1,') no-repeat center / cover']],[1,'']]])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[7],[3,'isPushStream']],[[2,'==='],[[7],[3,'screenType']],[1,'vertical']]],[[7],[3,'isLivePlaying']]],[[2,'>'],[[7],[3,'hangUpLinkMicCountTime']],[1,0]]])
Z([[2,'||'],[[7],[3,'isPriorPlayerPerpare']],[[7],[3,'showLivePlayer']]])
Z([a,[3,'live-page-0 live-bottom-page__playing '],[[2,'?:'],[[2,'&&'],[[7],[3,'showHorizontalBtn']],[[2,'!=='],[[7],[3,'screenType']],[1,'horizontal']]],[[2,'?:'],[[7],[3,'isClearScreen']],[1,'live-bottom-page__playing__horizontal-button__clean'],[1,'live-bottom-page__playing__horizontal-button__show']],[1,'']],z[1][3],[[2,'?:'],[[2,'||'],[[7],[3,'isPriorPlayerPerpare']],[[2,'&&'],[[2,'&&'],[[7],[3,'isPushStream']],[[2,'==='],[[7],[3,'screenType']],[1,'vertical']]],[[2,'!'],[[7],[3,'playingLayerStyle']]]]],[1,'live-player-hidden'],[1,'']],z[1][3],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'curLiveStatusCode']],[[6],[[7],[3,'allLiveStatusCode']],[3,'LIVE']]],[[7],[3,'anchorOpenLinkMic']]],[[7],[3,'transformDuration']]],[1,'live_player_transform_duration'],[1,'']]])
Z([3,'playerId'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'transform: scale('],[[7],[3,'scaleRate']]],[1,') translateX(']],[[7],[3,'translateX']]],[1,'px);']],[[7],[3,'playingLayerStyle']]])
Z([[2,'==='],[[7],[3,'isM3u8']],[1,false]])
Z([[2,'!'],[[7],[3,'closePictureInPictureMode']]])
Z([[2,'==='],[[7],[3,'curLiveStatusCode']],[[6],[[7],[3,'allLiveStatusCode']],[3,'LIVE']]])
Z([3,'onEnterPictureInPicture'])
Z([3,'onLivePlayerError'])
Z([3,'onLivePlayerFullScreenChange'])
Z([3,'onLeavePictureInPicture'])
Z([3,'onLivePlayerNetStatus'])
Z([3,'onLivePlayerRenderError'])
Z([3,'onLivePlayerStateChange'])
Z(z[0])
Z([a,[3,'live-player__stream '],[[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'isLivePlaying']]],[[2,'&&'],[[2,'&&'],[[7],[3,'isPushStream']],[[2,'==='],[[7],[3,'screenType']],[1,'vertical']]],[[2,'!'],[[7],[3,'playingLayerStyle']]]]],[1,'live-player-hidden'],[1,'live-player-show']]])
Z([3,'video'])
Z([[2,'>'],[[7],[3,'hangUpLinkMicCountTime']],[1,0]])
Z([3,'live-player-context'])
Z([[7],[3,'maxCache']])
Z([[7],[3,'minCache']])
Z([[7],[3,'playerMode']])
Z([[2,'?:'],[[2,'||'],[[2,'||'],[[2,'&&'],[[7],[3,'isPushStream']],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']]],[[7],[3,'isHorizontalPC']]],[[7],[3,'useContain']]],[1,'contain'],[1,'fillCrop']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'closePictureInPictureMode']]],[[2,'?:'],[[2,'!'],[[7],[3,'closePictureInPicturePop']]],[[7],[3,'pictureInPictureMode']],[[7],[3,'pictureInPicturePushMode']]],[1,'']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'closePictureInPictureMode']]],[[7],[3,'roomImg']],[1,'']])
Z([[7],[3,'livePlayUrl']])
Z([a,z[3][1],[[2,'?:'],[[7],[3,'isClearScreen']],[1,'none'],[1,'auto']],[3,';']])
Z([[7],[3,'isPCFullScreen']])
Z([[2,'==='],[[7],[3,'isM3u8']],[1,true]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isLivePlaying']],[[7],[3,'rtxName']]],[[2,'||'],[[2,'!'],[[7],[3,'isPushStream']]],[[7],[3,'screenVerticalHeight']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'playerTips']]],[[7],[3,'showLoading']]],[[2,'&&'],[[2,'!=='],[[7],[3,'curLiveStatusCode']],[[6],[[7],[3,'allLiveStatusCode']],[3,'NOT_START']]],[[2,'!=='],[[7],[3,'curLiveStatusCode']],[[6],[[7],[3,'allLiveStatusCode']],[3,'END']]]]],[[2,'!'],[[7],[3,'hidePlayerGuide']]]],[[2,'<='],[[7],[3,'hangUpLinkMicCountTime']],[1,0]]])
Z(z[22])
Z([[2,'&&'],[[7],[3,'playerTips']],[[2,'!'],[[7],[3,'hidePlayerGuide']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_45);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_45
}
function gz$gwx_wx2b03c6e691cd7370_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_46)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_46
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClearScreen'])
Z([3,'touchEnd'])
Z([3,'touchMove'])
Z([3,'touchStart'])
Z([a,[3,'page-live-replay '],[[7],[3,'replayPageContainerClass']]])
Z([a,[3,'pointer-events: '],[[2,'?:'],[[2,'||'],[[7],[3,'isClearScreen']],[[7],[3,'showVideoDotList']]],[1,'auto'],[1,'none']],[3,';'],[[2,'?:'],[[2,'&&'],[[7],[3,'isGovernment']],[[7],[3,'roomImg']]],[[2,'+'],[[2,'+'],[1,'background: url('],[[7],[3,'roomImg']]],[1,')']],[1,'']]])
Z([[2,'&&'],[[7],[3,'isPushStream']],[[2,'==='],[[7],[3,'screenType']],[1,'vertical']]])
Z([a,[3,'live-page-0 live-bottom-page__playing '],[[2,'?:'],[[2,'&&'],[[7],[3,'showHorizontalBtn']],[[2,'!=='],[[7],[3,'screenType']],[1,'horizontal']]],[[2,'?:'],[[7],[3,'isClearScreen']],[1,'live-bottom-page__playing__horizontal-button__clean'],[1,'live-bottom-page__playing__horizontal-button__show']],[1,'']]])
Z([[7],[3,'playingLayerStyle']])
Z([1,true])
Z([3,'onVideoEnded'])
Z([3,'onEnterPictureInPicture'])
Z([3,'onVideoError'])
Z([3,'onVideoFullScreenChange'])
Z([3,'onLeavePictureInPicture'])
Z([3,'onVideoLoadedMetaData'])
Z([3,'onVideoProgress'])
Z([3,'onSeekComplete'])
Z([3,'onVideoTimeUpdate'])
Z(z[1])
Z(z[3])
Z([3,'onVideoWaiting'])
Z(z[0])
Z(z[2])
Z([3,'component live-replay-video'])
Z([1,false])
Z(z[25])
Z([3,'recordId'])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[7],[3,'isPushStream']],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']]],[[7],[3,'isHorizontalPC']]],[1,'contain'],[1,'cover']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'_closePictureInPictureMode']]],[[2,'?:'],[[2,'!'],[[7],[3,'closePictureInPicturePop']]],[[7],[3,'pictureInPictureMode']],[[7],[3,'pictureInPicturePushMode']]],[1,'']])
Z(z[25])
Z(z[25])
Z(z[25])
Z([[7],[3,'recordUrl']])
Z([a,[3,'margin-bottom: 44px; pointer-events: '],[[2,'?:'],[[2,'||'],[[7],[3,'isClearScreen']],[[7],[3,'showVideoDotList']]],[1,'none'],[1,'auto']],z[5][3]])
Z([[7],[3,'isPCFullScreen']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'disabled']]],[[7],[3,'rtxName']]],[[2,'||'],[[2,'!'],[[7],[3,'isPushStream']]],[[7],[3,'screenVerticalHeight']]]])
Z([[2,'!'],[[7],[3,'showStorePanel']]])
Z([3,'bindHandleVideoControl'])
Z([[7],[3,'buffered']])
Z([3,'catchTouch'])
Z([3,'mode_video-control'])
Z([[7],[3,'curLiveStatusCode']])
Z([[7],[3,'disabled']])
Z([[7],[3,'duration']])
Z([[7],[3,'durationSec']])
Z([[7],[3,'from']])
Z([[7],[3,'_goodsExplainEnd']])
Z([[7],[3,'goodsVideoList']])
Z([3,'video-control'])
Z([[7],[3,'isClearScreen']])
Z([[7],[3,'isPlayVideo']])
Z([[7],[3,'playGoodsRecordId']])
Z([[7],[3,'process']])
Z([[7],[3,'screenType']])
Z([[7],[3,'showBacktoLiveIcon']])
Z([[7],[3,'showRecord']])
Z([[7],[3,'showRecordListIcon']])
Z([[7],[3,'showVideoDotList']])
Z([[7],[3,'time']])
Z([[7],[3,'speedProgress']])
Z([[2,'||'],[[7],[3,'showVideoLoading']],[[7],[3,'showVideoWaiting']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_46);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_46
}
function gz$gwx_wx2b03c6e691cd7370_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_47)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_47
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClearScreen'])
Z([3,'touchEnd'])
Z([3,'touchMove'])
Z([3,'touchStart'])
Z([a,[3,'page-live-replay '],[[7],[3,'replayPageContainerClass']]])
Z([a,[3,'pointer-events: '],[[2,'?:'],[[7],[3,'isClearScreen']],[1,'auto'],[1,'none']],[3,';'],[[2,'?:'],[[2,'&&'],[[7],[3,'isGovernment']],[[7],[3,'roomImg']]],[[2,'+'],[[2,'+'],[1,'background: url('],[[7],[3,'roomImg']]],[1,')']],[1,'']]])
Z([[2,'&&'],[[7],[3,'isPushStream']],[[2,'==='],[[7],[3,'screenType']],[1,'vertical']]])
Z([a,[3,'live-page-0 live-bottom-page__playing '],[[2,'?:'],[[2,'&&'],[[7],[3,'showHorizontalBtn']],[[2,'!=='],[[7],[3,'screenType']],[1,'horizontal']]],[[2,'?:'],[[7],[3,'isClearScreen']],[1,'live-bottom-page__playing__horizontal-button__clean'],[1,'live-bottom-page__playing__horizontal-button__show']],[1,'']]])
Z([[7],[3,'playingLayerStyle']])
Z([1,false])
Z([3,'onVideoEnded'])
Z([3,'onEnterPictureInPicture'])
Z([3,'onVideoError'])
Z([3,'onVideoFullScreenChange'])
Z([3,'onLeavePictureInPicture'])
Z([3,'onVideoLoadedMetaData'])
Z([3,'onVideoProgress'])
Z([3,'onVideoSeekComplete'])
Z([3,'onVideoTimeUpdate'])
Z(z[1])
Z(z[3])
Z([3,'onVideoWaiting'])
Z(z[0])
Z(z[2])
Z([3,'component live-replay-video'])
Z(z[9])
Z(z[9])
Z([3,'playerId'])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[7],[3,'isPushStream']],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']]],[[7],[3,'isHorizontalPC']]],[1,'contain'],[1,'cover']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'closePictureInPictureMode']]],[[2,'?:'],[[2,'!'],[[7],[3,'closePictureInPicturePop']]],[[7],[3,'pictureInPictureMode']],[[7],[3,'pictureInPicturePushMode']]],[1,'']])
Z(z[9])
Z(z[9])
Z(z[9])
Z([[7],[3,'replayUrl']])
Z([a,[3,'margin-bottom: 44px; pointer-events: '],[[2,'?:'],[[7],[3,'isClearScreen']],[1,'none'],[1,'auto']],z[5][3]])
Z([[7],[3,'isPCFullScreen']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'disabled']]],[[7],[3,'rtxName']]],[[2,'||'],[[2,'!'],[[7],[3,'isPushStream']]],[[7],[3,'screenVerticalHeight']]]])
Z([[2,'!'],[[7],[3,'showStorePanel']]])
Z([3,'bindHandleVideoControl'])
Z([[7],[3,'buffered']])
Z([3,'catchTouch'])
Z([3,'mode_video-control'])
Z([[7],[3,'disabled']])
Z([[7],[3,'duration']])
Z([[7],[3,'durationSec']])
Z([3,'video-control'])
Z([[7],[3,'isClearScreen']])
Z([[7],[3,'isPlayVideo']])
Z([[7],[3,'process']])
Z([[7],[3,'screenType']])
Z([[7],[3,'time']])
Z([[7],[3,'speedProgress']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'_handleProcess']]],[[2,'||'],[[7],[3,'showVideoLoading']],[[7],[3,'showVideoWaiting']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_47);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_47
}
function gz$gwx_wx2b03c6e691cd7370_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_48)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_48
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'person-operation__inner'])
Z([[7],[3,'showCommentIcon']])
Z([3,'person-operation__right'])
Z([3,'person-operation__right__main'])
Z([[7],[3,'showBacktoLiveIcon']])
Z([[7],[3,'showRecordListIcon']])
Z([3,'person-operation__right__main__body'])
Z([3,'clickStore'])
Z([3,'person-operation__item person-operation__btn person-operation__store'])
Z([[2,'!'],[[7],[3,'showStoreIcon']]])
Z([3,'storeBtn'])
Z([[2,'&&'],[[2,'||'],[[7],[3,'goodsPush']],[[7],[3,'couponPush']]],[[2,'!'],[[7],[3,'showRecord']]]])
Z([[2,'!'],[[7],[3,'isPC']]])
Z([[7],[3,'showSettingIcon']])
Z([[7],[3,'showMoreIcon']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'hideShare']]],[[2,'!'],[[7],[3,'isHideLiveRoom']]]],[[7],[3,'isShareAppMessageForFakeNative']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'hideShare']]],[[2,'!'],[[7],[3,'isHideLiveRoom']]]],[[2,'!'],[[7],[3,'isShareAppMessageForFakeNative']]]])
Z([a,[3,'person-operation__item person-operation__like '],[[2,'?:'],[[2,'||'],[[7],[3,'isClearScreen']],[[7],[3,'showVideoDotList']]],[1,'no-events'],[1,'has-events']]])
Z([[2,'!'],[[7],[3,'showLikeIcon']]])
Z(z[12])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_48);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_48
}
function gz$gwx_wx2b03c6e691cd7370_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_49)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_49
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onOpenModel'])
Z([3,'live-player-navigation-header live-player__profile-card__inner'])
Z([[7],[3,'hasExtLiveRoom']])
Z(z[0])
Z([3,'live-player-navigation-header-content live-player__profile-card__body'])
Z([[2,'!'],[[7],[3,'isGovernment']]])
Z([[2,'==='],[[7],[3,'curLiveStatusCode']],[1,108]])
Z([[2,'&&'],[[7],[3,'showFollowV2']],[[2,'!'],[[7],[3,'isGovernment']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_49);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_49
}
function gz$gwx_wx2b03c6e691cd7370_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_50)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_50
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'profile-modal__dialog__inner'])
Z([[7],[3,'showFollowV2']])
Z([3,'profile-modal__dialog__info__area'])
Z([[7],[3,'roomTitle']])
Z([[7],[3,'anchorName']])
Z([[2,'&&'],[[7],[3,'profileExtRoomList']],[[6],[[7],[3,'profileExtRoomList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_50);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_50
}
function gz$gwx_wx2b03c6e691cd7370_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_51)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_51
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[2,'+'],[1,'push-comment-transition '],[[2,'?:'],[[7],[3,'isShow']],[1,'push-comment__show'],[1,'push-comment__hide']]],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']],[1,'push-comment__horizontal'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isIos']],[1,'push-comment__ios'],[1,'push-comment__android']]])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'screenType']],[1,'horizontal']],[[2,'!'],[[7],[3,'isPC']]]])
Z([3,'deleteEmoji'])
Z([3,'insertEmoji'])
Z([3,'onConfirmInput'])
Z([3,'component__emoji'])
Z([[7],[3,'keyboardHeight']])
Z([[7],[3,'isSendDisabled']])
Z([[7],[3,'showEmojiInput']])
Z([[7],[3,'showEmojiHistory']])
Z([[7],[3,'emojiSource']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_51);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_51
}
function gz$gwx_wx2b03c6e691cd7370_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_52)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_52
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setting-more__body'])
Z([[7],[3,'showLinkMicIcon']])
Z([[7],[3,'showForbidIcon']])
Z([[2,'!'],[[7],[3,'hideKf']]])
Z([[7],[3,'isShowAutoReplySettingBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_52);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_52
}
function gz$gwx_wx2b03c6e691cd7370_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_53)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_53
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'share-panel '],[[7],[3,'screenType']],[3,' share-panel__'],[[7],[3,'screenType']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'showShareImageMenu']]],[[2,'!'],[[7],[3,'posterCreateing']]]],[[2,'!'],[[7],[3,'posterCreateOver']]]],[[2,'!'],[[7],[3,'posterCreateFail']]]])
Z([[7],[3,'showShareFriends']])
Z([[7],[3,'posterCreateOver']])
Z([[2,'||'],[[7],[3,'posterCreateOver']],[[7],[3,'posterCreateing']]])
Z([3,'share-panel__container__body'])
Z([[7],[3,'posterCreateing']])
Z([3,'share-panel__operation-group'])
Z([[2,'?:'],[[7],[3,'posterCreateing']],[1,'opacity: 0; pointer-events: none;'],[1,'']])
Z([1,false])
Z(z[9])
Z([[7],[3,'posterCreateFail']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_53);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_53
}
function gz$gwx_wx2b03c6e691cd7370_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_54)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_54
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isHideStorePanelInEnd']]])
Z([a,[3,'store-list__inner '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']],[[2,'==='],[[7],[3,'curLiveStatusCode']],[1,103]]],[1,'has-events'],[1,'']]])
Z([[2,'==='],[[7],[3,'screenType']],[1,'horizontal']])
Z([a,[3,'store-list__body '],[[7],[3,'curLiveStatusCode']]])
Z([[2,'||'],[[2,'!=='],[[7],[3,'curLiveStatusCode']],[1,103]],[[7],[3,'showRecord']]])
Z([a,[3,'height: '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'uiHalfScreenHeight']],[[2,'!=='],[[7],[3,'screenType']],[1,'horizontal']]],[[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'curLiveStatusCode']],[1,103]],[[2,'!'],[[7],[3,'showRecord']]]]]],[[2,'+'],[[7],[3,'uiHalfScreenHeight']],[1,'px']],[1,undefined]]])
Z([[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]])
Z([3,'store-list__block-coupon'])
Z([[7],[3,'showGetCouponTips']])
Z([[7],[3,'couponList']])
Z([3,'unique'])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'openMoreCouponBtn']]],[[2,'==='],[[7],[3,'index']],[1,0]]],[[7],[3,'openMoreCouponBtn']]])
Z([[7],[3,'showMoreCouponBtn']])
Z([[2,'!'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]],[[2,'==='],[[6],[[7],[3,'goodsList']],[3,'length']],[1,0]]]])
Z([3,'store-list__block-store'])
Z([[2,'==='],[[7],[3,'storePanelStatus']],[1,'normal']])
Z([3,'store-list__body__inner'])
Z([[2,'!=='],[[6],[[7],[3,'goodsList']],[3,'length']],[1,0]])
Z([[7],[3,'goodsHotList']])
Z(z[10])
Z([3,'onClickViewGoods'])
Z([3,'store-list__item store-list__item__with-navigator'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'third_party_appid']])
Z([3,'store-list__item__inner'])
Z([3,'navigator-hover'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'third_party_appid']]],[[6],[[7],[3,'item']],[3,'isTabbar']]],[1,'switchTab'],[1,'navigate']])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'third_party_appid']],[1,'miniProgram'],[1,'self']])
Z(z[27])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'goods_describe_video_info']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'goods_describe_video_info']],[3,'status']],[1,2]]])
Z([3,'store-list__item__body__extend'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'goods_describe_video_info']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'goods_describe_video_info']],[3,'status']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'goods_describe_video_info']],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'goods_describe_video_info']],[3,'status']],[1,3]]])
Z([[7],[3,'goodsList']])
Z(z[10])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[27])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z([[2,'==='],[[6],[[7],[3,'goodsList']],[3,'length']],[1,0]])
Z([3,'store-list__error'])
Z([a,z[5][1],[[2,'?:'],[[7],[3,'uiStoreListHeight']],[[2,'+'],[[2,'-'],[[7],[3,'uiStoreListHeight']],[1,36]],[1,'px']],[1,undefined]]])
Z([[2,'==='],[[7],[3,'storePanelStatus']],[1,'error']])
Z([[2,'==='],[[7],[3,'storePanelStatus']],[1,'loading']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_54);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_54
}
function gz$gwx_wx2b03c6e691cd7370_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_55)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_55
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'roomStartTime']])
Z([[2,'!'],[[7],[3,'isGovernment']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_55);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_55
}
function gz$gwx_wx2b03c6e691cd7370_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_56)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_56
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapBar'])
Z([a,[3,'weui-navigation-bar mode__navigation__with__custom mode__navigation__with__white-icon navigation__with__profile has-events '],[[2,'?:'],[[2,'==='],[[7],[3,'navigationBtn']],[1,'goHome']],[1,'mode__navigation__with__home-icon'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']],[1,'weui-navigation-bar__horizontal'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isSupportBounding']],[1,'weui-navigation-bar__support-bounding'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isBgMeeting']],[1,'mode__navigation__with__custom__allenLive'],[1,'']]])
Z([a,[3,'weui-navigation-bar__body '],[[2,'?:'],[[7],[3,'isIos']],[1,'ios'],[1,'android']]])
Z([a,[3,'padding-top: '],[[7],[3,'statusBarHeight']],[3,'px; color: #ffffff; background: '],[[7],[3,'background']],[3,';'],[[7],[3,'displayStyle']],[3,';'],[[7],[3,'innerPaddingRight']],[3,';'],[[7],[3,'innerWidth']],[3,';']])
Z([3,'weui-navigation-bar__left'])
Z([[2,'==='],[[7],[3,'navigationBtn']],[1,'back']])
Z([3,'left'])
Z([[2,'==='],[[7],[3,'navigationBtn']],[1,'exit']])
Z(z[6])
Z([[2,'==='],[[7],[3,'navigationBtn']],[1,'goHome']])
Z(z[6])
Z([[2,'==='],[[7],[3,'navigationBtn']],[1,'shareFriend']])
Z(z[6])
Z([3,'right'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_56);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_56
}
function gz$gwx_wx2b03c6e691cd7370_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_57)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_57
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onVideoControl'])
Z([a,[3,'component__video-control '],[[2,'?:'],[[2,'==='],[[7],[3,'screenType']],[1,'horizontal']],[1,'component__video-control__horizontal'],[1,'']]])
Z([[7],[3,'showVideoDotList']])
Z([3,'closevideodotlist'])
Z([3,'bindcustomevent'])
Z([3,'bindswitchvideo'])
Z([[7],[3,'from']])
Z([[7],[3,'goodsExplainEnd']])
Z([[7],[3,'goodsVideoList']])
Z([3,'component_video_dot_list'])
Z([[7],[3,'playGoodsRecordId']])
Z([[7],[3,'duration']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_57);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_57
}
function gz$gwx_wx2b03c6e691cd7370_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_58)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_58
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'video-dot-card '],[[2,'?:'],[[2,'==='],[[7],[3,'from']],[1,'pusher']],[1,'video-dot-card__pusher'],[1,'video-dot-card__player']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'status']],[1,'normal']],[1,'video-dot-card__normal'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'status']],[1,'current']],[1,'video-dot-card__current'],[1,'']]])
Z([[2,'==='],[[7],[3,'status']],[1,'normal']])
Z([[2,'==='],[[7],[3,'status']],[1,'current']])
Z([3,'video-dot-card__footer'])
Z([[2,'==='],[[7],[3,'from']],[1,'player']])
Z([[2,'==='],[[7],[3,'from']],[1,'pusher']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_58);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_58
}
function gz$gwx_wx2b03c6e691cd7370_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_59)return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_59
__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'video-dot-list__container'])
Z([[2,'&&'],[[7],[3,'goodsExplainEnd']],[[2,'>'],[[2,'-'],[[6],[[7],[3,'goodsVideoList']],[3,'length']],[1,1]],[[7],[3,'currentIndex']]]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'goodsVideoList']])
Z([3,'unique'])
Z([3,'bindcustomevent'])
Z([3,'selectDot'])
Z([3,'video-dot-list__item'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[7],[3,'from']])
Z(z[9])
Z(z[10])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]],[1,'current'],[1,'normal']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_59);return __WXML_GLOBAL__.ops_cached.$gwx_wx2b03c6e691cd7370_59
}
__WXML_GLOBAL__.ops_set.$gwx_wx2b03c6e691cd7370=z;
__WXML_GLOBAL__.ops_init.$gwx_wx2b03c6e691cd7370=true;
var nv_require=function(){var nnm={"m_./miniprogram_dist/actionsheet/actionsheet.wxml:utils":np_0,"m_./miniprogram_dist/icon/icon.wxml:utils":np_1,"m_./wxlive-components/comments/comments.wxml:wxs":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./miniprogram_dist/actionsheet/actionsheet.wxml']={};
f_['./miniprogram_dist/actionsheet/actionsheet.wxml']['utils'] =nv_require("m_./miniprogram_dist/actionsheet/actionsheet.wxml:utils");
function np_0(){var nv_module={nv_exports:{}};var nv_join = (function (nv_a,nv_b){return(nv_a + nv_b)});var nv_isNotSlot = (function (nv_v){return(typeof nv_v !== 'string')});nv_module.nv_exports = ({nv_join:nv_join,nv_isNotSlot:nv_isNotSlot,});return nv_module.nv_exports;}

f_['./miniprogram_dist/icon/icon.wxml']={};
f_['./miniprogram_dist/icon/icon.wxml']['utils'] =nv_require("m_./miniprogram_dist/icon/icon.wxml:utils");
function np_1(){var nv_module={nv_exports:{}};var nv_double = (function (nv_a){return(2 * nv_a)});var nv_ifSpecialIcon = (function (nv_v){return(nv_v === 'arrow' || nv_v === 'back')});nv_module.nv_exports = ({nv_double:nv_double,nv_ifSpecialIcon:nv_ifSpecialIcon,});return nv_module.nv_exports;}

f_['./wxlive-components/comments/comments.wxml']={};
f_['./wxlive-components/comments/comments.wxml']['wxs'] =nv_require("m_./wxlive-components/comments/comments.wxml:wxs");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_loadAvatar:(function (nv_newValue,nv_oldValue,nv_ownerInstance,nv_instance){if (!nv_newValue){return};if (nv_newValue !== nv_oldValue){var nv_bgUrl = nv_instance.nv_getDataset().nv_defaultAvatar;nv_instance.nv_setStyle(({'nv_background-image':'url(' + nv_bgUrl + ')',}));nv_instance.nv_requestAnimationFrame((function (){nv_instance.nv_setStyle(({'nv_background-image':'url(' + nv_newValue + ')',}))}))}}),});return nv_module.nv_exports;}

var x=['./components/pendant/pendant.wxml','./components/subscribe/subscribe.wxml','./miniprogram_dist/actionsheet/actionsheet.wxml','./miniprogram_dist/cell/cell.wxml','./miniprogram_dist/cells/cells.wxml','./miniprogram_dist/checkbox-group/checkbox-group.wxml','./miniprogram_dist/checkbox/checkbox.wxml','./miniprogram_dist/emoji/index.wxml','./miniprogram_dist/half-screen-dialog/half-screen-dialog.wxml','./miniprogram_dist/icon/icon.wxml','./miniprogram_dist/msg/msg.wxml','./miniprogram_dist/navigation-bar/navigation-bar.wxml','./pages/live-player-plugin.wxml','./wxlive-components/activity-nudge/activity-nudge.wxml','./wxlive-components/advance-detail/advance-detail.wxml','./wxlive-components/advance/advance.wxml','./wxlive-components/attention-guide/attention-guide.wxml','./wxlive-components/auto-reply-panel/auto-reply-panel.wxml','./wxlive-components/auto-reply/auto-reply.wxml','./wxlive-components/barrage-list/barrage-list.wxml','./wxlive-components/comment-action-sheet/comment-action-sheet.wxml','./wxlive-components/comments/comments.wxml','./wxlive-components/coupon-push/coupon-push.wxml','./wxlive-components/end-block/end-block.wxml','./wxlive-components/ext-player/address-preview/address-preview.wxml','./wxlive-components/ext-player/complaint-comment/complaint-comment.wxml','./wxlive-components/ext-player/complaint-room/complaint-room.wxml','./wxlive-components/forbid-user-list/forbid-user-list.wxml','./wxlive-components/goods-push/goods-push.wxml','./wxlive-components/help-list-entr/help-list-entr.wxml','./wxlive-components/help-panel/help-panel.wxml','./wxlive-components/help-rule-panel/help-rule-panel.wxml','./wxlive-components/lottery-fill-phone/lottery-fill-phone.wxml','./wxlive-components/lottery-oper-result/lottery-oper-result.wxml','./wxlive-components/lottery-oper-rewards/lottery-oper-rewards.wxml','./wxlive-components/lottery-oper/lottery-oper.wxml','./wxlive-components/lottery/lottery.wxml','./wxlive-components/menu-half-pusher/menu-half-pusher.wxml','./wxlive-components/menu-half/menu-half.wxml','./wxlive-components/mic-panel/mic-panel.wxml','./wxlive-components/mic-system-msg/mic-system-msg.wxml','./wxlive-components/mic-tag/mic-tag.wxml','./wxlive-components/notice-toptips/notice-toptips.wxml','./wxlive-components/operate-paster/operate-paster.wxml','./wxlive-components/page-live-player/page-live-player.wxml','./wxlive-components/page-live-record/page-live-record.wxml','./wxlive-components/page-live-replay/page-live-replay.wxml','./wxlive-components/person-operation/person-operation.wxml','./wxlive-components/profile-card/profile-card.wxml','./wxlive-components/profile-modal/profile-modal.wxml','./wxlive-components/push-comment/push-comment.wxml','./wxlive-components/setting-more/setting-more.wxml','./wxlive-components/share-panel/share-panel.wxml','./wxlive-components/store-list/store-list.wxml','./wxlive-components/subscribe-card/subscribe-card.wxml','./wxlive-components/top-player/top-player.wxml','./wxlive-components/video-control/video-control.wxml','./wxlive-components/video-dot-card/video-dot-card.wxml','./wxlive-components/video-dot-list/video-dot-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_2()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(r,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_3()
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
}
var oH=_n('view')
_rz(z,oH,'class',1,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,2,e,s,gg)){cI.wxVkey=1
}
else{cI.wxVkey=2
var lK=_n('slot')
_rz(z,lK,'name',3,e,s,gg)
_(cI,lK)
}
var aL=_v()
_(oH,aL)
var tM=function(bO,eN,oP,gg){
var oR=_n('view')
_rz(z,oR,'class',8,bO,eN,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,9,bO,eN,gg)){fS.wxVkey=1
}
else{fS.wxVkey=2
var cT=_n('slot')
_rz(z,cT,'name',10,bO,eN,gg)
_(fS,cT)
}
fS.wxXCkey=1
_(oP,oR)
return oP
}
aL.wxXCkey=2
_2z(z,6,tM,e,s,gg,aL,'actionItem','index','unique')
var oJ=_v()
_(oH,oJ)
if(_oz(z,11,e,s,gg)){oJ.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(r,oH)
hG.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_4()
var oV=_v()
_(r,oV)
if(_oz(z,0,e,s,gg)){oV.wxVkey=1
var cW=_mz(z,'view',['bindtap',1,'class',1,'hoverClass',2],[],e,s,gg)
var oX=_n('view')
_rz(z,oX,'class',4,e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,5,e,s,gg)){lY.wxVkey=1
}
else{lY.wxVkey=2
var t1=_n('slot')
_rz(z,t1,'name',6,e,s,gg)
_(lY,t1)
}
var aZ=_v()
_(oX,aZ)
if(_oz(z,7,e,s,gg)){aZ.wxVkey=1
var e2=_v()
_(aZ,e2)
if(_oz(z,8,e,s,gg)){e2.wxVkey=1
}
else{e2.wxVkey=2
var b3=_n('slot')
_rz(z,b3,'name',9,e,s,gg)
_(e2,b3)
}
e2.wxXCkey=1
}
else{aZ.wxVkey=2
var o4=_v()
_(aZ,o4)
if(_oz(z,10,e,s,gg)){o4.wxVkey=1
}
else{o4.wxVkey=2
var x5=_n('slot')
_rz(z,x5,'name',11,e,s,gg)
_(o4,x5)
}
o4.wxXCkey=1
}
lY.wxXCkey=1
aZ.wxXCkey=1
_(cW,oX)
var o6=_n('view')
_rz(z,o6,'class',12,e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,13,e,s,gg)){f7.wxVkey=1
}
else{f7.wxVkey=2
var c8=_n('slot')
_(f7,c8)
}
f7.wxXCkey=1
_(cW,o6)
var h9=_n('view')
_rz(z,h9,'class',14,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,15,e,s,gg)){o0.wxVkey=1
}
else{o0.wxVkey=2
var cAB=_n('slot')
_rz(z,cAB,'name',16,e,s,gg)
_(o0,cAB)
}
o0.wxXCkey=1
_(cW,h9)
_(oV,cW)
}
else{oV.wxVkey=2
var oBB=_mz(z,'view',['bindtap',17,'class',1,'hoverClass',2],[],e,s,gg)
var lCB=_n('view')
_rz(z,lCB,'class',20,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,21,e,s,gg)){aDB.wxVkey=1
}
else{aDB.wxVkey=2
var eFB=_n('slot')
_rz(z,eFB,'name',22,e,s,gg)
_(aDB,eFB)
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,23,e,s,gg)){tEB.wxVkey=1
var bGB=_v()
_(tEB,bGB)
if(_oz(z,24,e,s,gg)){bGB.wxVkey=1
}
else{bGB.wxVkey=2
var oHB=_n('slot')
_rz(z,oHB,'name',25,e,s,gg)
_(bGB,oHB)
}
bGB.wxXCkey=1
}
else{tEB.wxVkey=2
var xIB=_v()
_(tEB,xIB)
if(_oz(z,26,e,s,gg)){xIB.wxVkey=1
}
else{xIB.wxVkey=2
var oJB=_n('slot')
_rz(z,oJB,'name',27,e,s,gg)
_(xIB,oJB)
}
xIB.wxXCkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(oBB,lCB)
var fKB=_n('view')
_rz(z,fKB,'class',28,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,29,e,s,gg)){cLB.wxVkey=1
}
else{cLB.wxVkey=2
var hMB=_n('slot')
_(cLB,hMB)
}
cLB.wxXCkey=1
_(oBB,fKB)
var oNB=_n('view')
_rz(z,oNB,'class',30,e,s,gg)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,31,e,s,gg)){cOB.wxVkey=1
}
else{cOB.wxVkey=2
var lQB=_n('slot')
_rz(z,lQB,'name',32,e,s,gg)
_(cOB,lQB)
}
var oPB=_v()
_(oNB,oPB)
if(_oz(z,33,e,s,gg)){oPB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
_(oBB,oNB)
_(oV,oBB)
}
oV.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]][""]=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_5()
var b=x[4]+':'
r.wxVkey=b
gg.f=$gdc(f_["./miniprogram_dist/cells/cells.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('slot')
_rz(z,oB,'name',2,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_5()
var tSB=_n('view')
_rz(z,tSB,'class',0,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,1,e,s,gg)){eTB.wxVkey=1
}
var bUB=_n('slot')
_(tSB,bUB)
eTB.wxXCkey=1
_(r,tSB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_6()
var xWB=_v()
_(r,xWB)
if(_oz(z,0,e,s,gg)){xWB.wxVkey=1
var oXB=_mz(z,'checkbox-group',['bindchange',1,'class',1],[],e,s,gg)
var fYB=_n('slot')
_(oXB,fYB)
_(xWB,oXB)
}
var cZB=_mz(z,'radio-group',['bindchange',3,'class',1],[],e,s,gg)
var h1B=_n('slot')
_(cZB,h1B)
_(r,cZB)
xWB.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_7()
var c3B=_mz(z,'mp-cell',['bindtap',0,'extClass',1,'footerClass',1,'iconClass',2],[],e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,4,e,s,gg)){o4B.wxVkey=1
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,5,e,s,gg)){l5B.wxVkey=1
var a6B=_n('view')
_rz(z,a6B,'slot',6,e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,7,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
_(l5B,a6B)
}
o4B.wxXCkey=1
l5B.wxXCkey=1
_(r,c3B)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_8()
var b9B=_mz(z,'scroll-view',['scrollWithAnimation',-1,'bindscroll',0,'class',1,'enableFlex',1,'hidden',2,'scrollTop',3,'scrollY',4,'style',5],[],e,s,gg)
var o0B=_mz(z,'view',['class',7,'hidden',1,'id',2],[],e,s,gg)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,10,e,s,gg)){xAC.wxVkey=1
}
var oBC=_v()
_(o0B,oBC)
if(_oz(z,11,e,s,gg)){oBC.wxVkey=1
}
xAC.wxXCkey=1
oBC.wxXCkey=1
_(b9B,o0B)
_(r,b9B)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_9()
var cDC=_n('view')
_rz(z,cDC,'class',0,e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,1,e,s,gg)){hEC.wxVkey=1
}
var oFC=_n('view')
_rz(z,oFC,'class',2,e,s,gg)
var cGC=_n('view')
_rz(z,cGC,'class',3,e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,4,e,s,gg)){oHC.wxVkey=1
}
var lIC=_n('view')
_rz(z,lIC,'class',5,e,s,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,6,e,s,gg)){aJC.wxVkey=1
var tKC=_n('slot')
_rz(z,tKC,'name',7,e,s,gg)
_(aJC,tKC)
}
else{aJC.wxVkey=2
var eLC=_n('slot')
_rz(z,eLC,'name',8,e,s,gg)
_(aJC,eLC)
}
aJC.wxXCkey=1
_(cGC,lIC)
oHC.wxXCkey=1
_(oFC,cGC)
var bMC=_n('view')
_rz(z,bMC,'class',9,e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,10,e,s,gg)){oNC.wxVkey=1
var xOC=_v()
_(oNC,xOC)
if(_oz(z,11,e,s,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(oNC,oPC)
if(_oz(z,12,e,s,gg)){oPC.wxVkey=1
}
xOC.wxXCkey=1
oPC.wxXCkey=1
}
else{oNC.wxVkey=2
var fQC=_n('slot')
_rz(z,fQC,'name',13,e,s,gg)
_(oNC,fQC)
}
var cRC=_n('slot')
_rz(z,cRC,'name',14,e,s,gg)
_(bMC,cRC)
oNC.wxXCkey=1
_(oFC,bMC)
var hSC=_n('view')
_rz(z,hSC,'class',15,e,s,gg)
var oTC=_v()
_(hSC,oTC)
if(_oz(z,16,e,s,gg)){oTC.wxVkey=1
}
else{oTC.wxVkey=2
var cUC=_n('slot')
_rz(z,cUC,'name',17,e,s,gg)
_(oTC,cUC)
}
oTC.wxXCkey=1
_(oFC,hSC)
_(cDC,oFC)
hEC.wxXCkey=1
_(r,cDC)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_11()
var aXC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var tYC=_n('view')
_rz(z,tYC,'class',2,e,s,gg)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,3,e,s,gg)){eZC.wxVkey=1
var b1C=_n('slot')
_rz(z,b1C,'name',4,e,s,gg)
_(eZC,b1C)
}
var o2C=_n('slot')
_rz(z,o2C,'name',5,e,s,gg)
_(tYC,o2C)
eZC.wxXCkey=1
_(aXC,tYC)
var x3C=_n('slot')
_rz(z,x3C,'name',6,e,s,gg)
_(aXC,x3C)
var o4C=_n('slot')
_rz(z,o4C,'name',7,e,s,gg)
_(aXC,o4C)
_(r,aXC)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_12()
var c6C=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o8C=_n('view')
_rz(z,o8C,'class',2,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,3,e,s,gg)){c9C.wxVkey=1
var o0C=_n('slot')
_rz(z,o0C,'name',4,e,s,gg)
_(c9C,o0C)
}
else{c9C.wxVkey=2
var lAD=_n('slot')
_rz(z,lAD,'name',5,e,s,gg)
_(c9C,lAD)
}
c9C.wxXCkey=1
_(c6C,o8C)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,6,e,s,gg)){h7C.wxVkey=1
var aBD=_n('view')
_rz(z,aBD,'class',7,e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,8,e,s,gg)){tCD.wxVkey=1
}
var eDD=_v()
_(aBD,eDD)
if(_oz(z,9,e,s,gg)){eDD.wxVkey=1
}
else{eDD.wxVkey=2
var bED=_n('slot')
_rz(z,bED,'name',10,e,s,gg)
_(eDD,bED)
}
tCD.wxXCkey=1
eDD.wxXCkey=1
_(h7C,aBD)
}
var oFD=_n('slot')
_rz(z,oFD,'name',11,e,s,gg)
_(c6C,oFD)
h7C.wxXCkey=1
_(r,c6C)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_13()
var bSD=_n('page-meta')
_rz(z,bSD,'rootBackgroundColor',0,e,s,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,1,e,s,gg)){oTD.wxVkey=1
var xUD=_n('view')
_rz(z,xUD,'class',2,e,s,gg)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,3,e,s,gg)){oVD.wxVkey=1
var cXD=_n('page-live-replay')
_rz(z,cXD,'id',4,e,s,gg)
_(oVD,cXD)
}
else if(_oz(z,5,e,s,gg)){oVD.wxVkey=2
var hYD=_n('page-live-record')
_rz(z,hYD,'id',6,e,s,gg)
_(oVD,hYD)
}
else{oVD.wxVkey=3
var oZD=_n('page-live-player')
_rz(z,oZD,'id',7,e,s,gg)
_(oVD,oZD)
}
var fWD=_v()
_(xUD,fWD)
if(_oz(z,8,e,s,gg)){fWD.wxVkey=1
var c1D=_v()
_(fWD,c1D)
if(_oz(z,9,e,s,gg)){c1D.wxVkey=1
var t5D=_n('view')
_rz(z,t5D,'class',10,e,s,gg)
var b7D=_n('component-top-player')
_rz(z,b7D,'id',11,e,s,gg)
var o8D=_mz(z,'view',['class',12,'slot',1],[],e,s,gg)
var x9D=_v()
_(o8D,x9D)
if(_oz(z,14,e,s,gg)){x9D.wxVkey=1
var o0D=_mz(z,'component-profile-card',['class',15,'id',1],[],e,s,gg)
_(x9D,o0D)
}
x9D.wxXCkey=1
x9D.wxXCkey=3
_(b7D,o8D)
_(t5D,b7D)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,17,e,s,gg)){e6D.wxVkey=1
var fAE=_mz(z,'component-notice-toptips',['class',18,'id',1,'style',2],[],e,s,gg)
_(e6D,fAE)
}
var cBE=_mz(z,'view',['class',21,'hidden',1],[],e,s,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,23,e,s,gg)){hCE.wxVkey=1
var oDE=_mz(z,'component-subscribe-card',['class',24,'id',1],[],e,s,gg)
_(hCE,oDE)
}
else{hCE.wxVkey=2
var cEE=_mz(z,'component-advance',['class',26,'id',1],[],e,s,gg)
_(hCE,cEE)
}
hCE.wxXCkey=1
hCE.wxXCkey=3
hCE.wxXCkey=3
_(t5D,cBE)
var oFE=_mz(z,'view',['class',28,'style',1],[],e,s,gg)
var lGE=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,32,e,s,gg)){aHE.wxVkey=1
var eJE=_v()
_(aHE,eJE)
if(_oz(z,33,e,s,gg)){eJE.wxVkey=1
var bKE=_mz(z,'component-comments',['class',34,'id',1],[],e,s,gg)
_(eJE,bKE)
}
eJE.wxXCkey=1
eJE.wxXCkey=3
}
var tIE=_v()
_(lGE,tIE)
if(_oz(z,36,e,s,gg)){tIE.wxVkey=1
var oLE=_mz(z,'component-push-comment',['class',37,'id',1,'maxlength',2,'placeholder',3],[],e,s,gg)
_(tIE,oLE)
}
aHE.wxXCkey=1
aHE.wxXCkey=3
tIE.wxXCkey=1
tIE.wxXCkey=3
_(oFE,lGE)
var xME=_mz(z,'component-person-operation',['class',41,'id',1],[],e,s,gg)
_(oFE,xME)
_(t5D,oFE)
e6D.wxXCkey=1
e6D.wxXCkey=3
_(c1D,t5D)
}
var o2D=_v()
_(fWD,o2D)
if(_oz(z,43,e,s,gg)){o2D.wxVkey=1
var oNE=_n('view')
_rz(z,oNE,'class',44,e,s,gg)
var fOE=_mz(z,'view',['class',45,'id',1],[],e,s,gg)
var hQE=_n('component-top-player')
_rz(z,hQE,'id',47,e,s,gg)
var oRE=_mz(z,'view',['class',48,'slot',1],[],e,s,gg)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,50,e,s,gg)){cSE.wxVkey=1
var oTE=_mz(z,'component-operate-paster',['class',51,'id',1,'style',2],[],e,s,gg)
_(cSE,oTE)
}
cSE.wxXCkey=1
cSE.wxXCkey=3
_(hQE,oRE)
var lUE=_mz(z,'view',['class',54,'slot',1],[],e,s,gg)
var aVE=_mz(z,'component-profile-card',['class',56,'id',1],[],e,s,gg)
_(lUE,aVE)
var tWE=_mz(z,'component-help-list-entr',['class',58,'id',1,'style',2],[],e,s,gg)
_(lUE,tWE)
var eXE=_mz(z,'component-lottery',['class',61,'id',1],[],e,s,gg)
_(lUE,eXE)
_(hQE,lUE)
_(fOE,hQE)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,63,e,s,gg)){cPE.wxVkey=1
var bYE=_mz(z,'component-notice-toptips',['class',64,'id',1,'style',2],[],e,s,gg)
_(cPE,bYE)
}
cPE.wxXCkey=1
cPE.wxXCkey=3
_(oNE,fOE)
var oZE=_n('view')
_rz(z,oZE,'class',67,e,s,gg)
var x1E=_mz(z,'view',['class',68,'style',1],[],e,s,gg)
var f3E=_n('view')
_rz(z,f3E,'class',70,e,s,gg)
var h5E=_n('view')
_rz(z,h5E,'class',71,e,s,gg)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,72,e,s,gg)){o6E.wxVkey=1
var a0E=_mz(z,'component-mic-system-msg',['class',73,'id',1,'leftTime',2,'micPanelMode',3,'style',4],[],e,s,gg)
_(o6E,a0E)
}
var c7E=_v()
_(h5E,c7E)
if(_oz(z,78,e,s,gg)){c7E.wxVkey=1
var tAF=_mz(z,'component-activity-nudge',['class',79,'id',1,'style',2],[],e,s,gg)
_(c7E,tAF)
}
var o8E=_v()
_(h5E,o8E)
if(_oz(z,82,e,s,gg)){o8E.wxVkey=1
var eBF=_mz(z,'component-barrage-list',['class',83,'id',1,'style',2],[],e,s,gg)
_(o8E,eBF)
}
var l9E=_v()
_(h5E,l9E)
if(_oz(z,86,e,s,gg)){l9E.wxVkey=1
var bCF=_mz(z,'component-auto-reply',['class',87,'id',1,'style',2],[],e,s,gg)
_(l9E,bCF)
}
o6E.wxXCkey=1
o6E.wxXCkey=3
c7E.wxXCkey=1
c7E.wxXCkey=3
o8E.wxXCkey=1
o8E.wxXCkey=3
l9E.wxXCkey=1
l9E.wxXCkey=3
_(f3E,h5E)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,90,e,s,gg)){c4E.wxVkey=1
var oDF=_mz(z,'component-comments',['class',91,'id',1],[],e,s,gg)
_(c4E,oDF)
}
c4E.wxXCkey=1
c4E.wxXCkey=3
_(x1E,f3E)
var xEF=_n('view')
_rz(z,xEF,'class',93,e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,94,e,s,gg)){oFF.wxVkey=1
var cHF=_mz(z,'component-coupon-push',['class',95,'id',1],[],e,s,gg)
_(oFF,cHF)
}
var fGF=_v()
_(xEF,fGF)
if(_oz(z,97,e,s,gg)){fGF.wxVkey=1
var hIF=_mz(z,'component-goods-push',['class',98,'id',1],[],e,s,gg)
_(fGF,hIF)
}
oFF.wxXCkey=1
oFF.wxXCkey=3
fGF.wxXCkey=1
fGF.wxXCkey=3
_(x1E,xEF)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,100,e,s,gg)){o2E.wxVkey=1
var oJF=_mz(z,'component-push-comment',['class',101,'id',1,'maxlength',2,'placeholder',3],[],e,s,gg)
_(o2E,oJF)
}
o2E.wxXCkey=1
o2E.wxXCkey=3
_(oZE,x1E)
var cKF=_mz(z,'component-person-operation',['class',105,'id',1],[],e,s,gg)
_(oZE,cKF)
_(oNE,oZE)
_(o2D,oNE)
}
var l3D=_v()
_(fWD,l3D)
if(_oz(z,107,e,s,gg)){l3D.wxVkey=1
var oLF=_mz(z,'view',['class',108,'style',1],[],e,s,gg)
var aNF=_n('component-top-player')
_rz(z,aNF,'id',110,e,s,gg)
var tOF=_mz(z,'view',['class',111,'slot',1],[],e,s,gg)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,113,e,s,gg)){ePF.wxVkey=1
var bQF=_mz(z,'component-profile-card',['class',114,'id',1],[],e,s,gg)
_(ePF,bQF)
}
ePF.wxXCkey=1
ePF.wxXCkey=3
_(aNF,tOF)
_(oLF,aNF)
var oRF=_n('view')
_rz(z,oRF,'class',116,e,s,gg)
var xSF=_mz(z,'component-help-list-entr',['class',117,'id',1,'isStatic',2,'style',3],[],e,s,gg)
_(oRF,xSF)
var oTF=_mz(z,'component-lottery',['class',121,'id',1],[],e,s,gg)
_(oRF,oTF)
var fUF=_mz(z,'component-end-block',['class',123,'id',1,'screenType',2],[],e,s,gg)
_(oRF,fUF)
_(oLF,oRF)
var lMF=_v()
_(oLF,lMF)
if(_oz(z,126,e,s,gg)){lMF.wxVkey=1
var cVF=_mz(z,'component-store-list',['class',127,'id',1],[],e,s,gg)
_(lMF,cVF)
}
lMF.wxXCkey=1
lMF.wxXCkey=3
_(l3D,oLF)
}
var a4D=_v()
_(fWD,a4D)
if(_oz(z,129,e,s,gg)){a4D.wxVkey=1
var hWF=_n('view')
_rz(z,hWF,'class',130,e,s,gg)
var oXF=_n('component-top-player')
_rz(z,oXF,'id',131,e,s,gg)
var cYF=_mz(z,'view',['class',132,'slot',1],[],e,s,gg)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,134,e,s,gg)){oZF.wxVkey=1
var l1F=_mz(z,'component-profile-card',['class',135,'id',1],[],e,s,gg)
_(oZF,l1F)
}
var a2F=_mz(z,'component-lottery',['class',137,'id',1],[],e,s,gg)
_(cYF,a2F)
oZF.wxXCkey=1
oZF.wxXCkey=3
_(oXF,cYF)
_(hWF,oXF)
var t3F=_n('view')
_rz(z,t3F,'class',139,e,s,gg)
var e4F=_v()
_(t3F,e4F)
if(_oz(z,140,e,s,gg)){e4F.wxVkey=1
var b5F=_mz(z,'component-comments',['class',141,'componentName',1,'id',2,'isPushStream',3,'screenType',4,'showLotteryOper',5,'showPushComment',6,'waterMarkBottom',7,'windowHeight',8,'windowWidth',9],[],e,s,gg)
_(e4F,b5F)
}
var o6F=_mz(z,'component-person-operation',['class',151,'id',1],[],e,s,gg)
_(t3F,o6F)
e4F.wxXCkey=1
e4F.wxXCkey=3
_(hWF,t3F)
_(a4D,hWF)
}
c1D.wxXCkey=1
c1D.wxXCkey=3
o2D.wxXCkey=1
o2D.wxXCkey=3
l3D.wxXCkey=1
l3D.wxXCkey=3
a4D.wxXCkey=1
a4D.wxXCkey=3
}
oVD.wxXCkey=1
oVD.wxXCkey=3
oVD.wxXCkey=3
oVD.wxXCkey=3
fWD.wxXCkey=1
fWD.wxXCkey=3
_(oTD,xUD)
}
else{oTD.wxVkey=2
var x7F=_n('view')
_rz(z,x7F,'class',153,e,s,gg)
var o8F=_n('component-top-player')
_rz(z,o8F,'id',154,e,s,gg)
_(x7F,o8F)
var f9F=_mz(z,'mp-icon',['color',155,'icon',1,'size',2,'type',3],[],e,s,gg)
_(x7F,f9F)
_(oTD,x7F)
}
oTD.wxXCkey=1
oTD.wxXCkey=3
oTD.wxXCkey=3
_(r,bSD)
var oHD=_v()
_(r,oHD)
if(_oz(z,159,e,s,gg)){oHD.wxVkey=1
var c0F=_mz(z,'component-store-list',['class',160,'id',1],[],e,s,gg)
_(oHD,c0F)
}
var fID=_v()
_(r,fID)
if(_oz(z,162,e,s,gg)){fID.wxVkey=1
var hAG=_mz(z,'component-profile-modal',['class',163,'id',1,'isShow',2],[],e,s,gg)
_(fID,hAG)
}
var cJD=_v()
_(r,cJD)
if(_oz(z,166,e,s,gg)){cJD.wxVkey=1
var oBG=_mz(z,'component-forbid-user-list',['class',167,'id',1],[],e,s,gg)
_(cJD,oBG)
}
var cCG=_mz(z,'component-comment-action-sheet',['class',-1,'id',169],[],e,s,gg)
_(r,cCG)
var hKD=_v()
_(r,hKD)
if(_oz(z,170,e,s,gg)){hKD.wxVkey=1
var oDG=_mz(z,'component-lottery-oper',['class',171,'id',1],[],e,s,gg)
_(hKD,oDG)
}
var oLD=_v()
_(r,oLD)
if(_oz(z,173,e,s,gg)){oLD.wxVkey=1
var lEG=_n('component-advance-detail')
_rz(z,lEG,'id',174,e,s,gg)
_(oLD,lEG)
}
var cMD=_v()
_(r,cMD)
if(_oz(z,175,e,s,gg)){cMD.wxVkey=1
var aFG=_mz(z,'component-setting-more',['class',176,'id',1,'isShow',2],[],e,s,gg)
_(cMD,aFG)
}
var oND=_v()
_(r,oND)
if(_oz(z,179,e,s,gg)){oND.wxVkey=1
var tGG=_mz(z,'component-attention-guide',['class',180,'id',1],[],e,s,gg)
_(oND,tGG)
}
var lOD=_v()
_(r,lOD)
if(_oz(z,182,e,s,gg)){lOD.wxVkey=1
var eHG=_n('component-share-panel')
_rz(z,eHG,'id',183,e,s,gg)
_(lOD,eHG)
}
var aPD=_v()
_(r,aPD)
if(_oz(z,184,e,s,gg)){aPD.wxVkey=1
var bIG=_mz(z,'component-mic-panel',['bindcustomevent',185,'class',1,'hidden',2,'id',3,'isShow',4,'linkMicType',5,'micPanelMode',6],[],e,s,gg)
_(aPD,bIG)
}
var oJG=_mz(z,'component-help-panel',['id',192,'style',1],[],e,s,gg)
_(r,oJG)
var xKG=_mz(z,'component-help-rule-panel',['id',194,'style',1],[],e,s,gg)
_(r,xKG)
var tQD=_v()
_(r,tQD)
if(_oz(z,196,e,s,gg)){tQD.wxVkey=1
var oLG=_n('component-lottery-fill-phone')
_rz(z,oLG,'id',197,e,s,gg)
_(tQD,oLG)
}
var eRD=_v()
_(r,eRD)
if(_oz(z,198,e,s,gg)){eRD.wxVkey=1
var fMG=_mz(z,'movable-view',['animation',199,'bindtouchend',1,'bindtouchstart',2,'class',3,'direction',4,'disabled',5,'hidden',6,'inertia',7,'style',8,'x',9,'y',10],[],e,s,gg)
var cNG=_mz(z,'component-mic-tag',['id',210,'style',1],[],e,s,gg)
_(fMG,cNG)
_(eRD,fMG)
}
var hOG=_n('component-auto-reply-panel')
_rz(z,hOG,'id',212,e,s,gg)
_(r,hOG)
oHD.wxXCkey=1
oHD.wxXCkey=3
fID.wxXCkey=1
fID.wxXCkey=3
cJD.wxXCkey=1
cJD.wxXCkey=3
hKD.wxXCkey=1
hKD.wxXCkey=3
oLD.wxXCkey=1
oLD.wxXCkey=3
cMD.wxXCkey=1
cMD.wxXCkey=3
oND.wxXCkey=1
oND.wxXCkey=3
lOD.wxXCkey=1
lOD.wxXCkey=3
aPD.wxXCkey=1
aPD.wxXCkey=3
tQD.wxXCkey=1
tQD.wxXCkey=3
eRD.wxXCkey=1
eRD.wxXCkey=3
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_14()
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_15()
var oRG=_v()
_(r,oRG)
if(_oz(z,0,e,s,gg)){oRG.wxVkey=1
}
oRG.wxXCkey=1
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_16()
var aTG=_n('view')
_rz(z,aTG,'class',0,e,s,gg)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,1,e,s,gg)){tUG.wxVkey=1
var oXG=_v()
_(tUG,oXG)
if(_oz(z,2,e,s,gg)){oXG.wxVkey=1
}
oXG.wxXCkey=1
}
var eVG=_v()
_(aTG,eVG)
if(_oz(z,3,e,s,gg)){eVG.wxVkey=1
var xYG=_v()
_(eVG,xYG)
if(_oz(z,4,e,s,gg)){xYG.wxVkey=1
}
xYG.wxXCkey=1
}
var bWG=_v()
_(aTG,bWG)
if(_oz(z,5,e,s,gg)){bWG.wxVkey=1
var oZG=_v()
_(bWG,oZG)
if(_oz(z,6,e,s,gg)){oZG.wxVkey=1
}
oZG.wxXCkey=1
}
tUG.wxXCkey=1
eVG.wxXCkey=1
bWG.wxXCkey=1
_(r,aTG)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_17()
var c2G=_mz(z,'mp-halfScreenDialog',['bindclose',0,'class',1,'closabled',1,'extClass',2,'maskClosable',3,'screenType',4,'show',5,'title',6],[],e,s,gg)
var h3G=_mz(z,'view',['class',8,'slot',1],[],e,s,gg)
var o4G=_v()
_(h3G,o4G)
if(_oz(z,10,e,s,gg)){o4G.wxVkey=1
}
o4G.wxXCkey=1
_(c2G,h3G)
_(r,c2G)
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_18()
var o6G=_v()
_(r,o6G)
if(_oz(z,0,e,s,gg)){o6G.wxVkey=1
var l7G=_mz(z,'component-menu-half',['bindcloseevent',1,'class',1,'closeable',2,'height',3,'isResponseHorizontal',4,'isShow',5,'isShowAnimation',6,'screenType',7,'size',8],[],e,s,gg)
_(o6G,l7G)
}
o6G.wxXCkey=1
o6G.wxXCkey=3
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_19()
var t9G=_v()
_(r,t9G)
if(_oz(z,0,e,s,gg)){t9G.wxVkey=1
var e0G=_mz(z,'view',['catch:longpress',1,'class',1],[],e,s,gg)
var bAH=_v()
_(e0G,bAH)
if(_oz(z,3,e,s,gg)){bAH.wxVkey=1
}
bAH.wxXCkey=1
_(t9G,e0G)
}
t9G.wxXCkey=1
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_20()
var xCH=_v()
_(r,xCH)
if(_oz(z,0,e,s,gg)){xCH.wxVkey=1
var oDH=_v()
_(xCH,oDH)
if(_oz(z,1,e,s,gg)){oDH.wxVkey=1
}
oDH.wxXCkey=1
}
xCH.wxXCkey=1
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_21()
var cFH=_mz(z,'mp-actionSheet',['actions',0,'bindactiontap',1,'bindclose',1,'show',2],[],e,s,gg)
_(r,cFH)
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_22()
var oHH=_mz(z,'view',['bindtap',0,'class',1,'id',1,'style',2],[],e,s,gg)
var oJH=_mz(z,'scroll-view',['enableFlex',-1,'scrollWithAnimation',-1,'scrollY',-1,'bindscroll',4,'bindscrolltolower',1,'class',2,'lowerThreshold',3,'scrollIntoView',4,'style',5],[],e,s,gg)
var lKH=_v()
_(oJH,lKH)
var aLH=function(eNH,tMH,bOH,gg){
var xQH=_mz(z,'view',['bindlongpress',12,'bindtap',1,'class',2,'data-index',3,'data-info',4],[],eNH,tMH,gg)
var oRH=_n('view')
_rz(z,oRH,'class',17,eNH,tMH,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,18,eNH,tMH,gg)){fSH.wxVkey=1
var cTH=_v()
_(fSH,cTH)
if(_oz(z,19,eNH,tMH,gg)){cTH.wxVkey=1
}
cTH.wxXCkey=1
}
var hUH=_n('view')
_rz(z,hUH,'class',20,eNH,tMH,gg)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,21,eNH,tMH,gg)){oVH.wxVkey=1
}
var cWH=_v()
_(hUH,cWH)
var oXH=function(aZH,lYH,t1H,gg){
var b3H=_v()
_(t1H,b3H)
if(_oz(z,25,aZH,lYH,gg)){b3H.wxVkey=1
}
b3H.wxXCkey=1
return t1H
}
cWH.wxXCkey=2
_2z(z,23,oXH,eNH,tMH,gg,cWH,'parsedInfo','index','unique')
oVH.wxXCkey=1
_(oRH,hUH)
fSH.wxXCkey=1
_(xQH,oRH)
_(bOH,xQH)
return bOH
}
lKH.wxXCkey=2
_2z(z,10,aLH,e,s,gg,lKH,'item','index','msgId')
_(oHH,oJH)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,26,e,s,gg)){cIH.wxVkey=1
}
cIH.wxXCkey=1
_(r,oHH)
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_23()
var x5H=_v()
_(r,x5H)
if(_oz(z,0,e,s,gg)){x5H.wxVkey=1
}
x5H.wxXCkey=1
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_24()
var f7H=_n('view')
_rz(z,f7H,'class',0,e,s,gg)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,1,e,s,gg)){c8H.wxVkey=1
}
var h9H=_v()
_(f7H,h9H)
if(_oz(z,2,e,s,gg)){h9H.wxVkey=1
var cAI=_n('view')
_rz(z,cAI,'class',3,e,s,gg)
var oBI=_v()
_(cAI,oBI)
if(_oz(z,4,e,s,gg)){oBI.wxVkey=1
}
var lCI=_v()
_(cAI,lCI)
if(_oz(z,5,e,s,gg)){lCI.wxVkey=1
}
oBI.wxXCkey=1
lCI.wxXCkey=1
_(h9H,cAI)
}
var o0H=_v()
_(f7H,o0H)
if(_oz(z,6,e,s,gg)){o0H.wxVkey=1
var aDI=_n('view')
_rz(z,aDI,'class',7,e,s,gg)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,8,e,s,gg)){tEI.wxVkey=1
}
var eFI=_n('view')
_rz(z,eFI,'class',9,e,s,gg)
var bGI=_v()
_(eFI,bGI)
if(_oz(z,10,e,s,gg)){bGI.wxVkey=1
}
var oHI=_v()
_(eFI,oHI)
if(_oz(z,11,e,s,gg)){oHI.wxVkey=1
}
bGI.wxXCkey=1
oHI.wxXCkey=1
_(aDI,eFI)
tEI.wxXCkey=1
_(o0H,aDI)
}
c8H.wxXCkey=1
h9H.wxXCkey=1
o0H.wxXCkey=1
_(r,f7H)
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_25()
var oJI=_n('view')
_rz(z,oJI,'class',0,e,s,gg)
var fKI=_mz(z,'mp-navigation-bar',['back',1,'color',1,'extClass',2],[],e,s,gg)
_(oJI,fKI)
var cLI=_mz(z,'mp-msg',['paddingTop',4,'title',1,'type',2],[],e,s,gg)
_(oJI,cLI)
_(r,oJI)
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_26()
var oNI=_v()
_(r,oNI)
if(_oz(z,0,e,s,gg)){oNI.wxVkey=1
var oPI=_n('view')
_rz(z,oPI,'class',1,e,s,gg)
var lQI=_mz(z,'mp-navigation-bar',['back',2,'color',1,'extClass',2],[],e,s,gg)
_(oPI,lQI)
var aRI=_n('mp-cells')
_rz(z,aRI,'title',5,e,s,gg)
var tSI=_mz(z,'mp-checkbox-group',['bindchange',6,'multi',1,'prop',2],[],e,s,gg)
var eTI=_v()
_(tSI,eTI)
var bUI=function(xWI,oVI,oXI,gg){
var cZI=_mz(z,'mp-checkbox',['checked',11,'label',1,'value',2],[],xWI,oVI,gg)
_(oXI,cZI)
return oXI
}
eTI.wxXCkey=4
_2z(z,9,bUI,e,s,gg,eTI,'item','index','unique')
_(aRI,tSI)
_(oPI,aRI)
_(oNI,oPI)
}
var cOI=_v()
_(r,cOI)
if(_oz(z,14,e,s,gg)){cOI.wxVkey=1
var h1I=_n('view')
_rz(z,h1I,'class',15,e,s,gg)
var o2I=_mz(z,'mp-navigation-bar',['back',16,'color',1,'extClass',2],[],e,s,gg)
_(h1I,o2I)
var c3I=_mz(z,'mp-msg',['title',19,'type',1],[],e,s,gg)
_(h1I,c3I)
_(cOI,h1I)
}
oNI.wxXCkey=1
oNI.wxXCkey=3
cOI.wxXCkey=1
cOI.wxXCkey=3
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_27()
var l5I=_v()
_(r,l5I)
if(_oz(z,0,e,s,gg)){l5I.wxVkey=1
var e8I=_n('view')
_rz(z,e8I,'class',1,e,s,gg)
var b9I=_mz(z,'mp-navigation-bar',['back',2,'color',1,'extClass',2],[],e,s,gg)
_(e8I,b9I)
var o0I=_n('mp-cells')
_rz(z,o0I,'title',5,e,s,gg)
var xAJ=_mz(z,'mp-checkbox-group',['bindchange',6,'multi',1,'prop',2],[],e,s,gg)
var oBJ=_v()
_(xAJ,oBJ)
var fCJ=function(hEJ,cDJ,oFJ,gg){
var oHJ=_mz(z,'mp-checkbox',['checked',11,'label',1,'value',2],[],hEJ,cDJ,gg)
_(oFJ,oHJ)
return oFJ
}
oBJ.wxXCkey=4
_2z(z,9,fCJ,e,s,gg,oBJ,'item','index','unique')
_(o0I,xAJ)
_(e8I,o0I)
_(l5I,e8I)
}
var a6I=_v()
_(r,a6I)
if(_oz(z,14,e,s,gg)){a6I.wxVkey=1
var lIJ=_n('view')
_rz(z,lIJ,'class',15,e,s,gg)
var tKJ=_mz(z,'mp-navigation-bar',['back',16,'color',1,'extClass',2],[],e,s,gg)
_(lIJ,tKJ)
var aJJ=_v()
_(lIJ,aJJ)
if(_oz(z,19,e,s,gg)){aJJ.wxVkey=1
}
aJJ.wxXCkey=1
_(a6I,lIJ)
}
var t7I=_v()
_(r,t7I)
if(_oz(z,20,e,s,gg)){t7I.wxVkey=1
var eLJ=_n('view')
_rz(z,eLJ,'class',21,e,s,gg)
var bMJ=_mz(z,'mp-navigation-bar',['back',22,'color',1,'extClass',2],[],e,s,gg)
_(eLJ,bMJ)
var oNJ=_mz(z,'mp-msg',['title',25,'type',1],[],e,s,gg)
_(eLJ,oNJ)
_(t7I,eLJ)
}
l5I.wxXCkey=1
l5I.wxXCkey=3
a6I.wxXCkey=1
a6I.wxXCkey=3
t7I.wxXCkey=1
t7I.wxXCkey=3
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_28()
var oPJ=_v()
_(r,oPJ)
if(_oz(z,0,e,s,gg)){oPJ.wxVkey=1
}
oPJ.wxXCkey=1
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
d_[x[28]]["goods-push-item"]=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_29()
var b=x[28]+':goods-push-item'
r.wxVkey=b
gg.f=$gdc(f_["./wxlive-components/goods-push/goods-push.wxml"],"",1)
if(p_[b]){_wl(b,x[28]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',11,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,12,e,s,gg)){xC.wxVkey=1
}
else{xC.wxVkey=2
var oD=_v()
_(xC,oD)
if(_oz(z,13,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m28=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_29()
var cRJ=_mz(z,'view',['bindtap',0,'class',1,'hidden',1,'style',2],[],e,s,gg)
var hSJ=_n('view')
_rz(z,hSJ,'class',4,e,s,gg)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,5,e,s,gg)){oTJ.wxVkey=1
var cUJ=_v()
_(oTJ,cUJ)
var oVJ=_oz(z,7,e,s,gg)
var lWJ=_gd(x[28],oVJ,e_,d_)
if(lWJ){
var aXJ=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
cUJ.wxXCkey=3
lWJ(aXJ,aXJ,cUJ,gg)
gg.f=cur_globalf
}
else _w(oVJ,x[28],1,923)
}
else{oTJ.wxVkey=2
var tYJ=_v()
_(oTJ,tYJ)
var eZJ=_oz(z,9,e,s,gg)
var b1J=_gd(x[28],eZJ,e_,d_)
if(b1J){
var o2J=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
tYJ.wxXCkey=3
b1J(o2J,o2J,tYJ,gg)
gg.f=cur_globalf
}
else _w(eZJ,x[28],1,1005)
}
oTJ.wxXCkey=1
_(cRJ,hSJ)
_(r,cRJ)
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_30()
var o4J=_v()
_(r,o4J)
if(_oz(z,0,e,s,gg)){o4J.wxVkey=1
var f5J=_n('view')
_rz(z,f5J,'class',1,e,s,gg)
var c6J=_v()
_(f5J,c6J)
if(_oz(z,2,e,s,gg)){c6J.wxVkey=1
var o8J=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var c9J=_n('view')
_rz(z,c9J,'class',5,e,s,gg)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,6,e,s,gg)){o0J.wxVkey=1
}
var lAK=_v()
_(c9J,lAK)
if(_oz(z,7,e,s,gg)){lAK.wxVkey=1
}
var aBK=_v()
_(c9J,aBK)
if(_oz(z,8,e,s,gg)){aBK.wxVkey=1
}
o0J.wxXCkey=1
lAK.wxXCkey=1
aBK.wxXCkey=1
_(o8J,c9J)
_(c6J,o8J)
}
var h7J=_v()
_(f5J,h7J)
if(_oz(z,9,e,s,gg)){h7J.wxVkey=1
}
c6J.wxXCkey=1
h7J.wxXCkey=1
_(o4J,f5J)
}
o4J.wxXCkey=1
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_31()
var eDK=_mz(z,'component-menu-half',['bindcloseevent',0,'bodyStyle',1,'class',1,'closeable',2,'extClass',3,'height',4,'isMaskClose',5,'isMaskTransparent',6,'isShow',7,'isShowAnimation',8,'returnType',9,'screenType',10,'size',11],[],e,s,gg)
var bEK=_mz(z,'view',['class',13,'slot',1],[],e,s,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,15,e,s,gg)){oFK.wxVkey=1
}
var xGK=_v()
_(bEK,xGK)
if(_oz(z,16,e,s,gg)){xGK.wxVkey=1
}
var oHK=_v()
_(bEK,oHK)
if(_oz(z,17,e,s,gg)){oHK.wxVkey=1
}
oFK.wxXCkey=1
xGK.wxXCkey=1
oHK.wxXCkey=1
_(eDK,bEK)
_(r,eDK)
var fIK=_mz(z,'component-menu-half',['bindcloseevent',18,'bodyStyle',1,'class',2,'closeable',3,'extClass',4,'height',5,'isMaskClose',6,'isMaskTransparent',7,'isShow',8,'isShowAnimation',9,'returnType',10,'screenType',11,'size',12],[],e,s,gg)
var cJK=_mz(z,'view',['class',31,'slot',1],[],e,s,gg)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,33,e,s,gg)){hKK.wxVkey=1
}
var oLK=_v()
_(cJK,oLK)
if(_oz(z,34,e,s,gg)){oLK.wxVkey=1
}
var cMK=_v()
_(cJK,cMK)
if(_oz(z,35,e,s,gg)){cMK.wxVkey=1
var oNK=_n('view')
_rz(z,oNK,'class',36,e,s,gg)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,37,e,s,gg)){lOK.wxVkey=1
var tQK=_v()
_(lOK,tQK)
if(_oz(z,38,e,s,gg)){tQK.wxVkey=1
}
var eRK=_v()
_(lOK,eRK)
if(_oz(z,39,e,s,gg)){eRK.wxVkey=1
}
var bSK=_v()
_(lOK,bSK)
if(_oz(z,40,e,s,gg)){bSK.wxVkey=1
}
var oTK=_v()
_(lOK,oTK)
if(_oz(z,41,e,s,gg)){oTK.wxVkey=1
}
tQK.wxXCkey=1
eRK.wxXCkey=1
bSK.wxXCkey=1
oTK.wxXCkey=1
}
var aPK=_v()
_(oNK,aPK)
if(_oz(z,42,e,s,gg)){aPK.wxVkey=1
}
lOK.wxXCkey=1
aPK.wxXCkey=1
_(cMK,oNK)
}
var xUK=_n('view')
_rz(z,xUK,'class',43,e,s,gg)
var oVK=_v()
_(xUK,oVK)
if(_oz(z,44,e,s,gg)){oVK.wxVkey=1
}
var cXK=_v()
_(xUK,cXK)
var hYK=function(c1K,oZK,o2K,gg){
var a4K=_v()
_(o2K,a4K)
if(_oz(z,48,c1K,oZK,gg)){a4K.wxVkey=1
}
a4K.wxXCkey=1
return o2K
}
cXK.wxXCkey=2
_2z(z,46,hYK,e,s,gg,cXK,'item','index','unique')
var fWK=_v()
_(xUK,fWK)
if(_oz(z,49,e,s,gg)){fWK.wxVkey=1
}
oVK.wxXCkey=1
fWK.wxXCkey=1
_(cJK,xUK)
hKK.wxXCkey=1
oLK.wxXCkey=1
cMK.wxXCkey=1
_(fIK,cJK)
_(r,fIK)
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_32()
var e6K=_v()
_(r,e6K)
if(_oz(z,0,e,s,gg)){e6K.wxVkey=1
var b7K=_mz(z,'component-menu-half',['bindcloseevent',1,'bodyStyle',1,'class',2,'height',3,'isMaskTransparent',4,'isShow',5,'isShowAnimation',6,'returnType',7,'size',8],[],e,s,gg)
var o8K=_v()
_(b7K,o8K)
if(_oz(z,10,e,s,gg)){o8K.wxVkey=1
}
var x9K=_v()
_(b7K,x9K)
if(_oz(z,11,e,s,gg)){x9K.wxVkey=1
}
o8K.wxXCkey=1
x9K.wxXCkey=1
_(e6K,b7K)
}
e6K.wxXCkey=1
e6K.wxXCkey=3
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_33()
var fAL=_mz(z,'mp-halfScreenDialog',['bindclose',0,'closabled',1,'extClass',1,'isMaskFill',2,'maskZIndex',3,'show',4],[],e,s,gg)
_(r,fAL)
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_34()
var hCL=_n('view')
_rz(z,hCL,'class',0,e,s,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,1,e,s,gg)){oDL.wxVkey=1
var cEL=_v()
_(oDL,cEL)
if(_oz(z,2,e,s,gg)){cEL.wxVkey=1
var oFL=_v()
_(cEL,oFL)
if(_oz(z,3,e,s,gg)){oFL.wxVkey=1
var lGL=_n('view')
_rz(z,lGL,'class',4,e,s,gg)
var aHL=_v()
_(lGL,aHL)
if(_oz(z,5,e,s,gg)){aHL.wxVkey=1
}
else{aHL.wxVkey=2
var tIL=_n('view')
_rz(z,tIL,'class',6,e,s,gg)
var eJL=_v()
_(tIL,eJL)
if(_oz(z,7,e,s,gg)){eJL.wxVkey=1
}
var bKL=_v()
_(tIL,bKL)
if(_oz(z,8,e,s,gg)){bKL.wxVkey=1
}
var oLL=_v()
_(tIL,oLL)
if(_oz(z,9,e,s,gg)){oLL.wxVkey=1
}
eJL.wxXCkey=1
bKL.wxXCkey=1
oLL.wxXCkey=1
_(aHL,tIL)
}
aHL.wxXCkey=1
_(oFL,lGL)
}
else{oFL.wxVkey=2
}
oFL.wxXCkey=1
}
else{cEL.wxVkey=2
var xML=_v()
_(cEL,xML)
if(_oz(z,10,e,s,gg)){xML.wxVkey=1
}
xML.wxXCkey=1
}
cEL.wxXCkey=1
}
else{oDL.wxVkey=2
var oNL=_v()
_(oDL,oNL)
if(_oz(z,11,e,s,gg)){oNL.wxVkey=1
}
oNL.wxXCkey=1
}
oDL.wxXCkey=1
_(r,hCL)
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_35()
var cPL=_v()
_(r,cPL)
if(_oz(z,0,e,s,gg)){cPL.wxVkey=1
var hQL=_v()
_(cPL,hQL)
if(_oz(z,1,e,s,gg)){hQL.wxVkey=1
}
else{hQL.wxVkey=2
var oRL=_v()
_(hQL,oRL)
var cSL=function(lUL,oTL,aVL,gg){
var eXL=_v()
_(aVL,eXL)
var bYL=function(x1L,oZL,o2L,gg){
var c4L=_v()
_(o2L,c4L)
if(_oz(z,7,x1L,oZL,gg)){c4L.wxVkey=1
}
c4L.wxXCkey=1
return o2L
}
eXL.wxXCkey=2
_2z(z,5,bYL,lUL,oTL,gg,eXL,'item','index','unique')
return aVL
}
oRL.wxXCkey=2
_2z(z,3,cSL,e,s,gg,oRL,'teamList','index','unique')
}
hQL.wxXCkey=1
}
cPL.wxXCkey=1
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_36()
var o6L=_n('view')
_rz(z,o6L,'class',0,e,s,gg)
var c7L=_v()
_(o6L,c7L)
if(_oz(z,1,e,s,gg)){c7L.wxVkey=1
var o8L=_n('view')
_rz(z,o8L,'class',2,e,s,gg)
var l9L=_v()
_(o8L,l9L)
if(_oz(z,3,e,s,gg)){l9L.wxVkey=1
var a0L=_v()
_(l9L,a0L)
if(_oz(z,4,e,s,gg)){a0L.wxVkey=1
}
var tAM=_v()
_(l9L,tAM)
if(_oz(z,5,e,s,gg)){tAM.wxVkey=1
var eBM=_n('view')
_rz(z,eBM,'class',6,e,s,gg)
var bCM=_v()
_(eBM,bCM)
if(_oz(z,7,e,s,gg)){bCM.wxVkey=1
}
var oDM=_n('view')
_rz(z,oDM,'class',8,e,s,gg)
var xEM=_v()
_(oDM,xEM)
if(_oz(z,9,e,s,gg)){xEM.wxVkey=1
}
var oFM=_v()
_(oDM,oFM)
if(_oz(z,10,e,s,gg)){oFM.wxVkey=1
}
var fGM=_v()
_(oDM,fGM)
if(_oz(z,11,e,s,gg)){fGM.wxVkey=1
}
xEM.wxXCkey=1
oFM.wxXCkey=1
fGM.wxXCkey=1
_(eBM,oDM)
bCM.wxXCkey=1
_(tAM,eBM)
}
else if(_oz(z,12,e,s,gg)){tAM.wxVkey=2
var cHM=_n('view')
_rz(z,cHM,'class',13,e,s,gg)
var hIM=_mz(z,'component-lottery-oper-result',['bindlotteryevent',14,'curLotteryLuckMen',1,'id',2,'lotteryPush',3,'myLotteryTeamMembers',4,'roomAppid',5,'roomId',6,'screenType',7],[],e,s,gg)
_(cHM,hIM)
var oJM=_mz(z,'component-lottery-oper-rewards',['curLotteryLuckMen',22,'lotteryPush',1,'screenType',2],[],e,s,gg)
_(cHM,oJM)
var cKM=_n('view')
_rz(z,cKM,'class',25,e,s,gg)
var oLM=_v()
_(cKM,oLM)
if(_oz(z,26,e,s,gg)){oLM.wxVkey=1
}
var lMM=_v()
_(cKM,lMM)
if(_oz(z,27,e,s,gg)){lMM.wxVkey=1
}
oLM.wxXCkey=1
lMM.wxXCkey=1
_(cHM,cKM)
_(tAM,cHM)
}
else if(_oz(z,28,e,s,gg)){tAM.wxVkey=3
}
else if(_oz(z,29,e,s,gg)){tAM.wxVkey=4
var aNM=_v()
_(tAM,aNM)
if(_oz(z,30,e,s,gg)){aNM.wxVkey=1
}
aNM.wxXCkey=1
}
a0L.wxXCkey=1
tAM.wxXCkey=1
tAM.wxXCkey=3
}
else{l9L.wxVkey=2
var tOM=_v()
_(l9L,tOM)
if(_oz(z,31,e,s,gg)){tOM.wxVkey=1
}
var ePM=_v()
_(l9L,ePM)
if(_oz(z,32,e,s,gg)){ePM.wxVkey=1
}
else if(_oz(z,33,e,s,gg)){ePM.wxVkey=2
var bQM=_n('view')
_rz(z,bQM,'class',34,e,s,gg)
var oRM=_mz(z,'component-lottery-oper-result',['bindlotteryevent',35,'curLotteryLuckMen',1,'id',2,'lotteryPush',3,'myLotteryTeamMembers',4,'roomAppid',5,'roomId',6,'screenType',7],[],e,s,gg)
_(bQM,oRM)
var xSM=_mz(z,'component-lottery-oper-rewards',['curLotteryLuckMen',43,'lotteryPush',1,'screenType',2],[],e,s,gg)
_(bQM,xSM)
var oTM=_n('view')
_rz(z,oTM,'class',46,e,s,gg)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,47,e,s,gg)){fUM.wxVkey=1
}
var cVM=_v()
_(oTM,cVM)
if(_oz(z,48,e,s,gg)){cVM.wxVkey=1
}
fUM.wxXCkey=1
cVM.wxXCkey=1
_(bQM,oTM)
_(ePM,bQM)
}
else if(_oz(z,49,e,s,gg)){ePM.wxVkey=3
}
else if(_oz(z,50,e,s,gg)){ePM.wxVkey=4
var hWM=_v()
_(ePM,hWM)
if(_oz(z,51,e,s,gg)){hWM.wxVkey=1
}
hWM.wxXCkey=1
}
tOM.wxXCkey=1
ePM.wxXCkey=1
ePM.wxXCkey=3
}
l9L.wxXCkey=1
l9L.wxXCkey=3
l9L.wxXCkey=3
_(c7L,o8L)
}
else{c7L.wxVkey=2
}
c7L.wxXCkey=1
c7L.wxXCkey=3
_(r,o6L)
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_37()
var cYM=_mz(z,'view',['bindtap',0,'class',1,'hidden',1],[],e,s,gg)
var oZM=_v()
_(cYM,oZM)
if(_oz(z,3,e,s,gg)){oZM.wxVkey=1
}
oZM.wxXCkey=1
_(r,cYM)
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_38()
var a2M=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var e4M=_n('view')
_rz(z,e4M,'class',2,e,s,gg)
var b5M=_v()
_(e4M,b5M)
if(_oz(z,3,e,s,gg)){b5M.wxVkey=1
}
var o6M=_v()
_(e4M,o6M)
if(_oz(z,4,e,s,gg)){o6M.wxVkey=1
}
var x7M=_n('slot')
_rz(z,x7M,'name',5,e,s,gg)
_(e4M,x7M)
b5M.wxXCkey=1
o6M.wxXCkey=1
_(a2M,e4M)
var o8M=_n('slot')
_rz(z,o8M,'name',6,e,s,gg)
_(a2M,o8M)
var t3M=_v()
_(a2M,t3M)
if(_oz(z,7,e,s,gg)){t3M.wxVkey=1
}
t3M.wxXCkey=1
_(r,a2M)
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_39()
var c0M=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oBN=_n('view')
_rz(z,oBN,'class',2,e,s,gg)
var cCN=_v()
_(oBN,cCN)
if(_oz(z,3,e,s,gg)){cCN.wxVkey=1
}
var oDN=_v()
_(oBN,oDN)
if(_oz(z,4,e,s,gg)){oDN.wxVkey=1
}
var lEN=_v()
_(oBN,lEN)
if(_oz(z,5,e,s,gg)){lEN.wxVkey=1
}
var aFN=_n('slot')
_rz(z,aFN,'name',6,e,s,gg)
_(oBN,aFN)
cCN.wxXCkey=1
oDN.wxXCkey=1
lEN.wxXCkey=1
_(c0M,oBN)
var tGN=_n('slot')
_rz(z,tGN,'name',7,e,s,gg)
_(c0M,tGN)
var hAN=_v()
_(c0M,hAN)
if(_oz(z,8,e,s,gg)){hAN.wxVkey=1
}
hAN.wxXCkey=1
_(r,c0M)
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_40()
var bIN=_v()
_(r,bIN)
if(_oz(z,0,e,s,gg)){bIN.wxVkey=1
var oJN=_mz(z,'component-menu-half',['bindcloseevent',1,'class',1,'height',2,'isShow',3,'isShowAnimation',4,'returnType',5],[],e,s,gg)
var xKN=_mz(z,'view',['class',7,'slot',1],[],e,s,gg)
var oLN=_v()
_(xKN,oLN)
if(_oz(z,9,e,s,gg)){oLN.wxVkey=1
}
oLN.wxXCkey=1
_(oJN,xKN)
_(bIN,oJN)
}
else if(_oz(z,10,e,s,gg)){bIN.wxVkey=2
var fMN=_mz(z,'component-menu-half',['bindcloseevent',11,'bodyStyle',1,'class',2,'isShow',3,'isShowAnimation',4,'returnType',5,'size',6],[],e,s,gg)
var cNN=_mz(z,'view',['class',18,'slot',1],[],e,s,gg)
var hON=_v()
_(cNN,hON)
if(_oz(z,20,e,s,gg)){hON.wxVkey=1
}
hON.wxXCkey=1
_(fMN,cNN)
_(bIN,fMN)
}
else if(_oz(z,21,e,s,gg)){bIN.wxVkey=3
var oPN=_mz(z,'component-menu-half',['bindcloseevent',22,'class',1,'isShow',2,'isShowAnimation',3,'returnType',4,'size',5],[],e,s,gg)
var cQN=_mz(z,'view',['class',28,'slot',1],[],e,s,gg)
var oRN=_v()
_(cQN,oRN)
if(_oz(z,30,e,s,gg)){oRN.wxVkey=1
}
var lSN=_v()
_(cQN,lSN)
if(_oz(z,31,e,s,gg)){lSN.wxVkey=1
}
oRN.wxXCkey=1
lSN.wxXCkey=1
_(oPN,cQN)
_(bIN,oPN)
}
else if(_oz(z,32,e,s,gg)){bIN.wxVkey=4
var aTN=_mz(z,'component-menu-half',['bindcloseevent',33,'class',1,'closeable',2,'height',3,'isShow',4,'isShowAnimation',5,'returnType',6,'size',7],[],e,s,gg)
var tUN=_mz(z,'view',['class',41,'slot',1],[],e,s,gg)
var eVN=_v()
_(tUN,eVN)
if(_oz(z,43,e,s,gg)){eVN.wxVkey=1
}
eVN.wxXCkey=1
_(aTN,tUN)
_(bIN,aTN)
}
bIN.wxXCkey=1
bIN.wxXCkey=3
bIN.wxXCkey=3
bIN.wxXCkey=3
bIN.wxXCkey=3
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_41()
var oXN=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var xYN=_n('view')
_rz(z,xYN,'class',2,e,s,gg)
var oZN=_v()
_(xYN,oZN)
if(_oz(z,3,e,s,gg)){oZN.wxVkey=1
}
var f1N=_v()
_(xYN,f1N)
if(_oz(z,4,e,s,gg)){f1N.wxVkey=1
}
oZN.wxXCkey=1
f1N.wxXCkey=1
_(oXN,xYN)
_(r,oXN)
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_42()
var h3N=_n('view')
_rz(z,h3N,'class',0,e,s,gg)
var o4N=_v()
_(h3N,o4N)
if(_oz(z,1,e,s,gg)){o4N.wxVkey=1
}
var c5N=_v()
_(h3N,c5N)
if(_oz(z,2,e,s,gg)){c5N.wxVkey=1
}
var o6N=_v()
_(h3N,o6N)
if(_oz(z,3,e,s,gg)){o6N.wxVkey=1
}
var l7N=_v()
_(h3N,l7N)
if(_oz(z,4,e,s,gg)){l7N.wxVkey=1
}
var a8N=_v()
_(h3N,a8N)
if(_oz(z,5,e,s,gg)){a8N.wxVkey=1
}
o4N.wxXCkey=1
c5N.wxXCkey=1
o6N.wxXCkey=1
l7N.wxXCkey=1
a8N.wxXCkey=1
_(r,h3N)
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_43()
var e0N=_n('view')
_rz(z,e0N,'class',0,e,s,gg)
var bAO=_v()
_(e0N,bAO)
if(_oz(z,1,e,s,gg)){bAO.wxVkey=1
}
var oBO=_v()
_(e0N,oBO)
if(_oz(z,2,e,s,gg)){oBO.wxVkey=1
var xCO=_n('view')
_rz(z,xCO,'class',3,e,s,gg)
var oDO=_v()
_(xCO,oDO)
if(_oz(z,4,e,s,gg)){oDO.wxVkey=1
}
var fEO=_v()
_(xCO,fEO)
if(_oz(z,5,e,s,gg)){fEO.wxVkey=1
}
oDO.wxXCkey=1
fEO.wxXCkey=1
_(oBO,xCO)
}
bAO.wxXCkey=1
oBO.wxXCkey=1
_(r,e0N)
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_44()
var hGO=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oHO=_v()
_(hGO,oHO)
if(_oz(z,2,e,s,gg)){oHO.wxVkey=1
}
var cIO=_v()
_(hGO,cIO)
if(_oz(z,3,e,s,gg)){cIO.wxVkey=1
}
oHO.wxXCkey=1
cIO.wxXCkey=1
_(r,hGO)
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_45()
var eNO=_mz(z,'view',['bindtap',0,'class',1,'data-source',1,'style',2],[],e,s,gg)
var bOO=_v()
_(eNO,bOO)
if(_oz(z,4,e,s,gg)){bOO.wxVkey=1
}
var oPO=_v()
_(eNO,oPO)
if(_oz(z,5,e,s,gg)){oPO.wxVkey=1
var xQO=_mz(z,'view',['class',6,'id',1,'style',2],[],e,s,gg)
var oRO=_v()
_(xQO,oRO)
if(_oz(z,9,e,s,gg)){oRO.wxVkey=1
var hUO=_mz(z,'live-player',['_useSimulatedPictureInPicture',10,'autoplay',1,'bindenterpictureinpicture',2,'binderror',3,'bindfullscreenchange',4,'bindleavepictureinpicture',5,'bindnetstatus',6,'bindrendererror',7,'bindstatechange',8,'catchtap',9,'class',10,'data-source',11,'hidden',12,'id',13,'maxCache',14,'minCache',15,'mode',16,'objectFit',17,'pictureInPictureMode',18,'simulatedPictureInPicturePoster',19,'src',20,'style',21],[],e,s,gg)
var oVO=_v()
_(hUO,oVO)
if(_oz(z,32,e,s,gg)){oVO.wxVkey=1
}
oVO.wxXCkey=1
_(oRO,hUO)
}
var fSO=_v()
_(xQO,fSO)
if(_oz(z,33,e,s,gg)){fSO.wxVkey=1
}
var cTO=_v()
_(xQO,cTO)
if(_oz(z,34,e,s,gg)){cTO.wxVkey=1
}
oRO.wxXCkey=1
fSO.wxXCkey=1
cTO.wxXCkey=1
_(oPO,xQO)
}
bOO.wxXCkey=1
oPO.wxXCkey=1
_(r,eNO)
var lKO=_v()
_(r,lKO)
if(_oz(z,35,e,s,gg)){lKO.wxVkey=1
}
var aLO=_v()
_(r,aLO)
if(_oz(z,36,e,s,gg)){aLO.wxVkey=1
}
var tMO=_v()
_(r,tMO)
if(_oz(z,37,e,s,gg)){tMO.wxVkey=1
}
lKO.wxXCkey=1
aLO.wxXCkey=1
tMO.wxXCkey=1
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_46()
var aZO=_mz(z,'view',['bindtap',0,'bindtouchend',1,'bindtouchmove',1,'bindtouchstart',2,'class',3,'style',4],[],e,s,gg)
var t1O=_v()
_(aZO,t1O)
if(_oz(z,6,e,s,gg)){t1O.wxVkey=1
}
var b3O=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var x5O=_mz(z,'video',['autoplay',9,'bindended',1,'bindenterpictureinpicture',2,'binderror',3,'bindfullscreenchange',4,'bindleavepictureinpicture',5,'bindloadedmetadata',6,'bindprogress',7,'bindseekcomplete',8,'bindtimeupdate',9,'bindtouchend',10,'bindtouchstart',11,'bindwaiting',12,'catchtap',13,'catchtouchmove',14,'class',15,'controls',16,'enableProgressGesture',17,'id',18,'objectFit',19,'pictureInPictureMode',20,'showCenterPlayBtn',21,'showFullscreenBtn',22,'showPlayBtn',23,'src',24,'style',25],[],e,s,gg)
var o6O=_v()
_(x5O,o6O)
if(_oz(z,35,e,s,gg)){o6O.wxVkey=1
}
o6O.wxXCkey=1
_(b3O,x5O)
var o4O=_v()
_(b3O,o4O)
if(_oz(z,36,e,s,gg)){o4O.wxVkey=1
}
o4O.wxXCkey=1
_(aZO,b3O)
var e2O=_v()
_(aZO,e2O)
if(_oz(z,37,e,s,gg)){e2O.wxVkey=1
var f7O=_mz(z,'component-video-control',['bindhandlevideocontrol',38,'buffered',1,'catchtap',2,'class',3,'curLiveStatusCode',4,'disabled',5,'duration',6,'durationSec',7,'from',8,'goodsExplainEnd',9,'goodsVideoList',10,'id',11,'isClearScreen',12,'isPlayVideo',13,'playGoodsRecordId',14,'process',15,'screenType',16,'showBacktoLiveIcon',17,'showRecord',18,'showRecordListIcon',19,'showVideoDotList',20,'time',21],[],e,s,gg)
_(e2O,f7O)
}
t1O.wxXCkey=1
e2O.wxXCkey=1
e2O.wxXCkey=3
_(r,aZO)
var oXO=_v()
_(r,oXO)
if(_oz(z,60,e,s,gg)){oXO.wxVkey=1
}
var lYO=_v()
_(r,lYO)
if(_oz(z,61,e,s,gg)){lYO.wxVkey=1
}
oXO.wxXCkey=1
lYO.wxXCkey=1
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_47()
var cAP=_mz(z,'view',['bindtap',0,'bindtouchend',1,'bindtouchmove',1,'bindtouchstart',2,'class',3,'style',4],[],e,s,gg)
var oBP=_v()
_(cAP,oBP)
if(_oz(z,6,e,s,gg)){oBP.wxVkey=1
}
var aDP=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var eFP=_mz(z,'video',['autoplay',9,'bindended',1,'bindenterpictureinpicture',2,'binderror',3,'bindfullscreenchange',4,'bindleavepictureinpicture',5,'bindloadedmetadata',6,'bindprogress',7,'bindseekcomplete',8,'bindtimeupdate',9,'bindtouchend',10,'bindtouchstart',11,'bindwaiting',12,'catchtap',13,'catchtouchmove',14,'class',15,'controls',16,'enableProgressGesture',17,'id',18,'objectFit',19,'pictureInPictureMode',20,'showCenterPlayBtn',21,'showFullscreenBtn',22,'showPlayBtn',23,'src',24,'style',25],[],e,s,gg)
var bGP=_v()
_(eFP,bGP)
if(_oz(z,35,e,s,gg)){bGP.wxVkey=1
}
bGP.wxXCkey=1
_(aDP,eFP)
var tEP=_v()
_(aDP,tEP)
if(_oz(z,36,e,s,gg)){tEP.wxVkey=1
}
tEP.wxXCkey=1
_(cAP,aDP)
var lCP=_v()
_(cAP,lCP)
if(_oz(z,37,e,s,gg)){lCP.wxVkey=1
var oHP=_mz(z,'component-video-control',['bindhandlevideocontrol',38,'buffered',1,'catchtap',2,'class',3,'disabled',4,'duration',5,'durationSec',6,'id',7,'isClearScreen',8,'isPlayVideo',9,'process',10,'screenType',11,'time',12],[],e,s,gg)
_(lCP,oHP)
}
oBP.wxXCkey=1
lCP.wxXCkey=1
lCP.wxXCkey=3
_(r,cAP)
var h9O=_v()
_(r,h9O)
if(_oz(z,51,e,s,gg)){h9O.wxVkey=1
}
var o0O=_v()
_(r,o0O)
if(_oz(z,52,e,s,gg)){o0O.wxVkey=1
}
h9O.wxXCkey=1
o0O.wxXCkey=1
return r
}
e_[x[46]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_48()
var oJP=_n('view')
_rz(z,oJP,'class',0,e,s,gg)
var fKP=_v()
_(oJP,fKP)
if(_oz(z,1,e,s,gg)){fKP.wxVkey=1
}
var cLP=_n('view')
_rz(z,cLP,'class',2,e,s,gg)
var hMP=_n('view')
_rz(z,hMP,'class',3,e,s,gg)
var oNP=_v()
_(hMP,oNP)
if(_oz(z,4,e,s,gg)){oNP.wxVkey=1
}
var cOP=_v()
_(hMP,cOP)
if(_oz(z,5,e,s,gg)){cOP.wxVkey=1
}
var oPP=_n('view')
_rz(z,oPP,'class',6,e,s,gg)
var bUP=_mz(z,'view',['bindtap',7,'class',1,'hidden',2,'id',3],[],e,s,gg)
var oVP=_v()
_(bUP,oVP)
if(_oz(z,11,e,s,gg)){oVP.wxVkey=1
}
var xWP=_v()
_(bUP,xWP)
if(_oz(z,12,e,s,gg)){xWP.wxVkey=1
}
oVP.wxXCkey=1
xWP.wxXCkey=1
_(oPP,bUP)
var lQP=_v()
_(oPP,lQP)
if(_oz(z,13,e,s,gg)){lQP.wxVkey=1
}
var aRP=_v()
_(oPP,aRP)
if(_oz(z,14,e,s,gg)){aRP.wxVkey=1
}
var tSP=_v()
_(oPP,tSP)
if(_oz(z,15,e,s,gg)){tSP.wxVkey=1
}
var eTP=_v()
_(oPP,eTP)
if(_oz(z,16,e,s,gg)){eTP.wxVkey=1
}
lQP.wxXCkey=1
aRP.wxXCkey=1
tSP.wxXCkey=1
eTP.wxXCkey=1
_(hMP,oPP)
oNP.wxXCkey=1
cOP.wxXCkey=1
_(cLP,hMP)
var oXP=_mz(z,'view',['class',17,'hidden',1],[],e,s,gg)
var fYP=_v()
_(oXP,fYP)
if(_oz(z,19,e,s,gg)){fYP.wxVkey=1
}
var cZP=_v()
_(oXP,cZP)
if(_oz(z,20,e,s,gg)){cZP.wxVkey=1
}
fYP.wxXCkey=1
cZP.wxXCkey=1
_(cLP,oXP)
_(oJP,cLP)
fKP.wxXCkey=1
_(r,oJP)
return r
}
e_[x[47]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_49()
var o2P=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var c3P=_v()
_(o2P,c3P)
if(_oz(z,2,e,s,gg)){c3P.wxVkey=1
}
var l5P=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var a6P=_v()
_(l5P,a6P)
if(_oz(z,5,e,s,gg)){a6P.wxVkey=1
var t7P=_v()
_(a6P,t7P)
if(_oz(z,6,e,s,gg)){t7P.wxVkey=1
}
t7P.wxXCkey=1
}
a6P.wxXCkey=1
_(o2P,l5P)
var o4P=_v()
_(o2P,o4P)
if(_oz(z,7,e,s,gg)){o4P.wxVkey=1
}
c3P.wxXCkey=1
o4P.wxXCkey=1
_(r,o2P)
return r
}
e_[x[48]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_50()
var b9P=_n('view')
_rz(z,b9P,'class',0,e,s,gg)
var o0P=_v()
_(b9P,o0P)
if(_oz(z,1,e,s,gg)){o0P.wxVkey=1
}
var oBQ=_n('view')
_rz(z,oBQ,'class',2,e,s,gg)
var fCQ=_v()
_(oBQ,fCQ)
if(_oz(z,3,e,s,gg)){fCQ.wxVkey=1
}
var cDQ=_v()
_(oBQ,cDQ)
if(_oz(z,4,e,s,gg)){cDQ.wxVkey=1
}
fCQ.wxXCkey=1
cDQ.wxXCkey=1
_(b9P,oBQ)
var xAQ=_v()
_(b9P,xAQ)
if(_oz(z,5,e,s,gg)){xAQ.wxVkey=1
}
o0P.wxXCkey=1
xAQ.wxXCkey=1
_(r,b9P)
return r
}
e_[x[49]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_51()
var oFQ=_n('view')
_rz(z,oFQ,'class',0,e,s,gg)
var cGQ=_v()
_(oFQ,cGQ)
if(_oz(z,1,e,s,gg)){cGQ.wxVkey=1
}
var oHQ=_mz(z,'mp-emoji',['binddelemoji',2,'bindinsertemoji',1,'bindsend',2,'class',3,'height',4,'isSendDisabled',5,'isShow',6,'showHistory',7,'source',8],[],e,s,gg)
_(oFQ,oHQ)
cGQ.wxXCkey=1
_(r,oFQ)
return r
}
e_[x[50]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_52()
var aJQ=_n('view')
_rz(z,aJQ,'class',0,e,s,gg)
var tKQ=_v()
_(aJQ,tKQ)
if(_oz(z,1,e,s,gg)){tKQ.wxVkey=1
}
var eLQ=_v()
_(aJQ,eLQ)
if(_oz(z,2,e,s,gg)){eLQ.wxVkey=1
}
var bMQ=_v()
_(aJQ,bMQ)
if(_oz(z,3,e,s,gg)){bMQ.wxVkey=1
}
var oNQ=_v()
_(aJQ,oNQ)
if(_oz(z,4,e,s,gg)){oNQ.wxVkey=1
}
tKQ.wxXCkey=1
eLQ.wxXCkey=1
bMQ.wxXCkey=1
oNQ.wxXCkey=1
_(r,aJQ)
return r
}
e_[x[51]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_53()
var oPQ=_n('view')
_rz(z,oPQ,'class',0,e,s,gg)
var fQQ=_v()
_(oPQ,fQQ)
if(_oz(z,1,e,s,gg)){fQQ.wxVkey=1
var cUQ=_v()
_(fQQ,cUQ)
if(_oz(z,2,e,s,gg)){cUQ.wxVkey=1
}
cUQ.wxXCkey=1
}
var cRQ=_v()
_(oPQ,cRQ)
if(_oz(z,3,e,s,gg)){cRQ.wxVkey=1
}
var hSQ=_v()
_(oPQ,hSQ)
if(_oz(z,4,e,s,gg)){hSQ.wxVkey=1
var oVQ=_n('view')
_rz(z,oVQ,'class',5,e,s,gg)
var lWQ=_v()
_(oVQ,lWQ)
if(_oz(z,6,e,s,gg)){lWQ.wxVkey=1
}
var aXQ=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var tYQ=_v()
_(aXQ,tYQ)
if(_oz(z,9,e,s,gg)){tYQ.wxVkey=1
}
var eZQ=_v()
_(aXQ,eZQ)
if(_oz(z,10,e,s,gg)){eZQ.wxVkey=1
}
tYQ.wxXCkey=1
eZQ.wxXCkey=1
_(oVQ,aXQ)
lWQ.wxXCkey=1
_(hSQ,oVQ)
}
var oTQ=_v()
_(oPQ,oTQ)
if(_oz(z,11,e,s,gg)){oTQ.wxVkey=1
}
fQQ.wxXCkey=1
cRQ.wxXCkey=1
hSQ.wxXCkey=1
oTQ.wxXCkey=1
_(r,oPQ)
return r
}
e_[x[52]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_54()
var o2Q=_v()
_(r,o2Q)
if(_oz(z,0,e,s,gg)){o2Q.wxVkey=1
var x3Q=_n('view')
_rz(z,x3Q,'class',1,e,s,gg)
var o4Q=_v()
_(x3Q,o4Q)
if(_oz(z,2,e,s,gg)){o4Q.wxVkey=1
}
var f5Q=_mz(z,'scroll-view',['enableFlex',-1,'scrollWithAnimation',-1,'class',3,'scrollY',1,'style',2],[],e,s,gg)
var c6Q=_v()
_(f5Q,c6Q)
if(_oz(z,6,e,s,gg)){c6Q.wxVkey=1
var o8Q=_n('view')
_rz(z,o8Q,'class',7,e,s,gg)
var c9Q=_v()
_(o8Q,c9Q)
if(_oz(z,8,e,s,gg)){c9Q.wxVkey=1
}
var lAR=_v()
_(o8Q,lAR)
var aBR=function(eDR,tCR,bER,gg){
var xGR=_v()
_(bER,xGR)
if(_oz(z,11,eDR,tCR,gg)){xGR.wxVkey=1
}
xGR.wxXCkey=1
return bER
}
lAR.wxXCkey=2
_2z(z,9,aBR,e,s,gg,lAR,'item','index','unique')
var o0Q=_v()
_(o8Q,o0Q)
if(_oz(z,12,e,s,gg)){o0Q.wxVkey=1
}
c9Q.wxXCkey=1
o0Q.wxXCkey=1
_(c6Q,o8Q)
}
var h7Q=_v()
_(f5Q,h7Q)
if(_oz(z,13,e,s,gg)){h7Q.wxVkey=1
var oHR=_n('view')
_rz(z,oHR,'class',14,e,s,gg)
var fIR=_v()
_(oHR,fIR)
if(_oz(z,15,e,s,gg)){fIR.wxVkey=1
var cJR=_n('view')
_rz(z,cJR,'class',16,e,s,gg)
var hKR=_v()
_(cJR,hKR)
if(_oz(z,17,e,s,gg)){hKR.wxVkey=1
var cMR=_v()
_(hKR,cMR)
var oNR=function(aPR,lOR,tQR,gg){
var bSR=_mz(z,'view',['bindtap',20,'class',1,'data-index',2],[],aPR,lOR,gg)
var oTR=_mz(z,'navigator',['appId',23,'class',1,'hoverClass',2,'openType',3,'path',4,'target',5,'url',6],[],aPR,lOR,gg)
var xUR=_v()
_(oTR,xUR)
if(_oz(z,30,aPR,lOR,gg)){xUR.wxVkey=1
}
var oVR=_n('view')
_rz(z,oVR,'class',31,aPR,lOR,gg)
var fWR=_v()
_(oVR,fWR)
if(_oz(z,32,aPR,lOR,gg)){fWR.wxVkey=1
}
var cXR=_v()
_(oVR,cXR)
if(_oz(z,33,aPR,lOR,gg)){cXR.wxVkey=1
}
fWR.wxXCkey=1
cXR.wxXCkey=1
_(oTR,oVR)
xUR.wxXCkey=1
_(bSR,oTR)
_(tQR,bSR)
return tQR
}
cMR.wxXCkey=2
_2z(z,18,oNR,e,s,gg,cMR,'item','index','unique')
var hYR=_v()
_(hKR,hYR)
var oZR=function(o2R,c1R,l3R,gg){
var t5R=_mz(z,'view',['bindtap',36,'class',1,'data-index',2],[],o2R,c1R,gg)
var e6R=_mz(z,'navigator',['appId',39,'class',1,'hoverClass',2,'openType',3,'path',4,'target',5,'url',6],[],o2R,c1R,gg)
var b7R=_v()
_(e6R,b7R)
if(_oz(z,46,o2R,c1R,gg)){b7R.wxVkey=1
}
var o8R=_n('view')
_rz(z,o8R,'class',47,o2R,c1R,gg)
var x9R=_v()
_(o8R,x9R)
if(_oz(z,48,o2R,c1R,gg)){x9R.wxVkey=1
}
var o0R=_v()
_(o8R,o0R)
if(_oz(z,49,o2R,c1R,gg)){o0R.wxVkey=1
}
x9R.wxXCkey=1
o0R.wxXCkey=1
_(e6R,o8R)
b7R.wxXCkey=1
_(t5R,e6R)
_(l3R,t5R)
return l3R
}
hYR.wxXCkey=2
_2z(z,34,oZR,e,s,gg,hYR,'item','index','unique')
}
var oLR=_v()
_(cJR,oLR)
if(_oz(z,50,e,s,gg)){oLR.wxVkey=1
}
hKR.wxXCkey=1
oLR.wxXCkey=1
_(fIR,cJR)
}
else{fIR.wxVkey=2
var fAS=_mz(z,'view',['class',51,'style',1],[],e,s,gg)
var cBS=_v()
_(fAS,cBS)
if(_oz(z,53,e,s,gg)){cBS.wxVkey=1
}
var hCS=_v()
_(fAS,hCS)
if(_oz(z,54,e,s,gg)){hCS.wxVkey=1
}
cBS.wxXCkey=1
hCS.wxXCkey=1
_(fIR,fAS)
}
fIR.wxXCkey=1
_(h7Q,oHR)
}
c6Q.wxXCkey=1
h7Q.wxXCkey=1
_(x3Q,f5Q)
o4Q.wxXCkey=1
_(o2Q,x3Q)
}
o2Q.wxXCkey=1
return r
}
e_[x[53]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_55()
var cES=_v()
_(r,cES)
if(_oz(z,0,e,s,gg)){cES.wxVkey=1
var oFS=_v()
_(cES,oFS)
if(_oz(z,1,e,s,gg)){oFS.wxVkey=1
}
oFS.wxXCkey=1
}
cES.wxXCkey=1
return r
}
e_[x[54]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_56()
var aHS=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var tIS=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var eJS=_n('view')
_rz(z,eJS,'class',4,e,s,gg)
var bKS=_v()
_(eJS,bKS)
if(_oz(z,5,e,s,gg)){bKS.wxVkey=1
var fOS=_n('slot')
_rz(z,fOS,'name',6,e,s,gg)
_(bKS,fOS)
}
var oLS=_v()
_(eJS,oLS)
if(_oz(z,7,e,s,gg)){oLS.wxVkey=1
var cPS=_n('slot')
_rz(z,cPS,'name',8,e,s,gg)
_(oLS,cPS)
}
var xMS=_v()
_(eJS,xMS)
if(_oz(z,9,e,s,gg)){xMS.wxVkey=1
var hQS=_n('slot')
_rz(z,hQS,'name',10,e,s,gg)
_(xMS,hQS)
}
var oNS=_v()
_(eJS,oNS)
if(_oz(z,11,e,s,gg)){oNS.wxVkey=1
var oRS=_n('slot')
_rz(z,oRS,'name',12,e,s,gg)
_(oNS,oRS)
}
bKS.wxXCkey=1
oLS.wxXCkey=1
xMS.wxXCkey=1
oNS.wxXCkey=1
_(tIS,eJS)
var cSS=_n('slot')
_rz(z,cSS,'name',13,e,s,gg)
_(tIS,cSS)
_(aHS,tIS)
_(r,aHS)
return r
}
e_[x[55]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_57()
var lUS=_mz(z,'view',['bindtouchstart',0,'class',1],[],e,s,gg)
var aVS=_v()
_(lUS,aVS)
if(_oz(z,2,e,s,gg)){aVS.wxVkey=1
var eXS=_mz(z,'component-video-dot-list',['bindclosevideodotlist',3,'bindcustomevent',1,'bindswitchvideo',2,'from',3,'goodsExplainEnd',4,'goodsVideoList',5,'id',6,'playGoodsRecordId',7],[],e,s,gg)
_(aVS,eXS)
}
var tWS=_v()
_(lUS,tWS)
if(_oz(z,11,e,s,gg)){tWS.wxVkey=1
}
aVS.wxXCkey=1
aVS.wxXCkey=3
tWS.wxXCkey=1
_(r,lUS)
return r
}
e_[x[56]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_58()
var oZS=_n('view')
_rz(z,oZS,'class',0,e,s,gg)
var x1S=_v()
_(oZS,x1S)
if(_oz(z,1,e,s,gg)){x1S.wxVkey=1
}
var o2S=_v()
_(oZS,o2S)
if(_oz(z,2,e,s,gg)){o2S.wxVkey=1
var f3S=_n('view')
_rz(z,f3S,'class',3,e,s,gg)
var c4S=_v()
_(f3S,c4S)
if(_oz(z,4,e,s,gg)){c4S.wxVkey=1
}
var h5S=_v()
_(f3S,h5S)
if(_oz(z,5,e,s,gg)){h5S.wxVkey=1
}
c4S.wxXCkey=1
h5S.wxXCkey=1
_(o2S,f3S)
}
x1S.wxXCkey=1
o2S.wxXCkey=1
_(r,oZS)
return r
}
e_[x[57]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m58=function(e,s,r,gg){
var z=gz$gwx_wx2b03c6e691cd7370_59()
var c7S=_n('view')
_rz(z,c7S,'class',0,e,s,gg)
var o8S=_v()
_(c7S,o8S)
if(_oz(z,1,e,s,gg)){o8S.wxVkey=1
}
var l9S=_v()
_(c7S,l9S)
var a0S=function(eBT,tAT,bCT,gg){
var xET=_mz(z,'mp-video-dot-card',['bindcustomevent',6,'catchtap',1,'class',2,'data-index',3,'data-info',4,'from',5,'goodsIndex',6,'goodsInfo',7,'status',8],[],eBT,tAT,gg)
_(bCT,xET)
return bCT
}
l9S.wxXCkey=4
_2z(z,4,a0S,e,s,gg,l9S,'item','index','unique')
o8S.wxXCkey=1
_(r,c7S)
return r
}
e_[x[58]]={f:m58,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
return root;
}
}
}

				global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/components/pendant/pendant.json'] = {"component":true,"usingComponents":{},"style":"v2"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/components/pendant/pendant.wxml'] = [$gwx_wx2b03c6e691cd7370, './components/pendant/pendant.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/components/pendant/pendant.wxml'] = $gwx_wx2b03c6e691cd7370( './components/pendant/pendant.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/components/subscribe/subscribe.json'] = {"component":true,"usingComponents":{},"style":"v2"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/components/subscribe/subscribe.wxml'] = [$gwx_wx2b03c6e691cd7370, './components/subscribe/subscribe.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/components/subscribe/subscribe.wxml'] = $gwx_wx2b03c6e691cd7370( './components/subscribe/subscribe.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/actionsheet/actionsheet.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/actionsheet/actionsheet.wxml'] = [$gwx_wx2b03c6e691cd7370, './miniprogram_dist/actionsheet/actionsheet.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/actionsheet/actionsheet.wxml'] = $gwx_wx2b03c6e691cd7370( './miniprogram_dist/actionsheet/actionsheet.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/cell/cell.json'] = {"component":true,"usingComponents":{"mp-cells":"../cells/cells"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/cell/cell.wxml'] = [$gwx_wx2b03c6e691cd7370, './miniprogram_dist/cell/cell.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/cell/cell.wxml'] = $gwx_wx2b03c6e691cd7370( './miniprogram_dist/cell/cell.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/cells/cells.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/cells/cells.wxml'] = [$gwx_wx2b03c6e691cd7370, './miniprogram_dist/cells/cells.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/cells/cells.wxml'] = $gwx_wx2b03c6e691cd7370( './miniprogram_dist/cells/cells.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/checkbox-group/checkbox-group.json'] = {"component":true,"usingComponents":{"mp-cells":"../cells/cells"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/checkbox-group/checkbox-group.wxml'] = [$gwx_wx2b03c6e691cd7370, './miniprogram_dist/checkbox-group/checkbox-group.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/checkbox-group/checkbox-group.wxml'] = $gwx_wx2b03c6e691cd7370( './miniprogram_dist/checkbox-group/checkbox-group.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/checkbox/checkbox.json'] = {"component":true,"usingComponents":{"mp-cell":"../cell/cell","mp-checkbox-group":"../checkbox-group/checkbox-group"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/checkbox/checkbox.wxml'] = [$gwx_wx2b03c6e691cd7370, './miniprogram_dist/checkbox/checkbox.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/checkbox/checkbox.wxml'] = $gwx_wx2b03c6e691cd7370( './miniprogram_dist/checkbox/checkbox.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/emoji/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/emoji/index.wxml'] = [$gwx_wx2b03c6e691cd7370, './miniprogram_dist/emoji/index.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/emoji/index.wxml'] = $gwx_wx2b03c6e691cd7370( './miniprogram_dist/emoji/index.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/half-screen-dialog/half-screen-dialog.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/half-screen-dialog/half-screen-dialog.wxml'] = [$gwx_wx2b03c6e691cd7370, './miniprogram_dist/half-screen-dialog/half-screen-dialog.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/half-screen-dialog/half-screen-dialog.wxml'] = $gwx_wx2b03c6e691cd7370( './miniprogram_dist/half-screen-dialog/half-screen-dialog.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/icon/icon.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/icon/icon.wxml'] = [$gwx_wx2b03c6e691cd7370, './miniprogram_dist/icon/icon.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/icon/icon.wxml'] = $gwx_wx2b03c6e691cd7370( './miniprogram_dist/icon/icon.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/msg/msg.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/msg/msg.wxml'] = [$gwx_wx2b03c6e691cd7370, './miniprogram_dist/msg/msg.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/msg/msg.wxml'] = $gwx_wx2b03c6e691cd7370( './miniprogram_dist/msg/msg.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/navigation-bar/navigation-bar.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/navigation-bar/navigation-bar.wxml'] = [$gwx_wx2b03c6e691cd7370, './miniprogram_dist/navigation-bar/navigation-bar.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/miniprogram_dist/navigation-bar/navigation-bar.wxml'] = $gwx_wx2b03c6e691cd7370( './miniprogram_dist/navigation-bar/navigation-bar.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin.json'] = {"usingComponents":{"page-live-player":"../wxlive-components/page-live-player/page-live-player","page-live-replay":"../wxlive-components/page-live-replay/page-live-replay","page-live-record":"../wxlive-components/page-live-record/page-live-record","component-profile-card":"../wxlive-components/profile-card/profile-card","component-person-operation":"../wxlive-components/person-operation/person-operation","component-comments":"../wxlive-components/comments/comments","component-store-list":"../wxlive-components/store-list/store-list","component-profile-modal":"../wxlive-components/profile-modal/profile-modal","component-barrage-list":"../wxlive-components/barrage-list/barrage-list","component-goods-push":"../wxlive-components/goods-push/goods-push","component-coupon-push":"../wxlive-components/coupon-push/coupon-push","component-push-comment":"../wxlive-components/push-comment/push-comment","component-end-block":"../wxlive-components/end-block/end-block","component-subscribe-card":"../wxlive-components/subscribe-card/subscribe-card","component-forbid-user-list":"../wxlive-components/forbid-user-list/forbid-user-list","component-lottery":"../wxlive-components/lottery/lottery","component-lottery-oper":"../wxlive-components/lottery-oper/lottery-oper","component-lottery-fill-phone":"../wxlive-components/lottery-fill-phone/lottery-fill-phone","component-comment-action-sheet":"../wxlive-components/comment-action-sheet/comment-action-sheet","component-top-player":"../wxlive-components/top-player/top-player","component-operate-paster":"../wxlive-components/operate-paster/operate-paster","component-attention-guide":"../wxlive-components/attention-guide/attention-guide","component-setting-more":"../wxlive-components/setting-more/setting-more","component-mic-tag":"../wxlive-components/mic-tag/mic-tag","component-mic-panel":"../wxlive-components/mic-panel/mic-panel","component-auto-reply-panel":"../wxlive-components/auto-reply-panel/auto-reply-panel","component-mic-system-msg":"../wxlive-components/mic-system-msg/mic-system-msg","component-activity-nudge":"../wxlive-components/activity-nudge/activity-nudge","component-share-panel":"../wxlive-components/share-panel/share-panel","component-notice-toptips":"../wxlive-components/notice-toptips/notice-toptips","component-advance-detail":"../wxlive-components/advance-detail/advance-detail","component-advance":"../wxlive-components/advance/advance","component-auto-reply":"../wxlive-components/auto-reply/auto-reply","component-help-list-entr":"../wxlive-components/help-list-entr/help-list-entr","component-help-panel":"../wxlive-components/help-panel/help-panel","component-help-rule-panel":"../wxlive-components/help-rule-panel/help-rule-panel","mp-icon":"../miniprogram_dist/icon/icon"},"navigationStyle":"custom","backgroundColor":"#333","disableScroll":true,"style":"v2","navigationBarTextStyle":"white","singlePage":{"navigationBarBackgroundColor":"#000000","navigationBarBackgroundAlpha":0,"navigationBarTextStyle":"white"},"pageOrientation":"portrait","handleWebviewPreload":"manual","__warning__":"无效的 page.json singlePage[\"navigationBarBackgroundColor\"]、page.json singlePage[\"navigationBarBackgroundAlpha\"]、page.json singlePage[\"navigationBarTextStyle\"]、page.json [\"handleWebviewPreload\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin.wxml'] = [$gwx_wx2b03c6e691cd7370, './pages/live-player-plugin.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin.wxml'] = $gwx_wx2b03c6e691cd7370( './pages/live-player-plugin.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/plugin.json'] = {"publicComponents":{"subscribe":"components/subscribe/subscribe","pendant":"components/pendant/pendant"},"pages":{"live-player-plugin":"pages/live-player-plugin","address-preview":"wxlive-components/ext-player/address-preview/address-preview","complaint-comment":"wxlive-components/ext-player/complaint-comment/complaint-comment","complaint-room":"wxlive-components/ext-player/complaint-room/complaint-room"},"main":"main.js","navigationStyle":"custom","version":"latest"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/plugin.wxml'] = [$gwx_wx2b03c6e691cd7370, './plugin.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/plugin.wxml'] = $gwx_wx2b03c6e691cd7370( './plugin.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/activity-nudge/activity-nudge.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/activity-nudge/activity-nudge.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/activity-nudge/activity-nudge.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/activity-nudge/activity-nudge.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/activity-nudge/activity-nudge.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/advance-detail/advance-detail.json'] = {"component":true,"usingComponents":{"mp-navigation-bar":"../../miniprogram_dist/navigation-bar/navigation-bar"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/advance-detail/advance-detail.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/advance-detail/advance-detail.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/advance-detail/advance-detail.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/advance-detail/advance-detail.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/advance/advance.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/advance/advance.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/advance/advance.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/advance/advance.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/advance/advance.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/attention-guide/attention-guide.json'] = {"component":true,"usingComponents":{"mp-halfScreenDialog":"../../miniprogram_dist/half-screen-dialog/half-screen-dialog"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/attention-guide/attention-guide.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/attention-guide/attention-guide.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/attention-guide/attention-guide.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/attention-guide/attention-guide.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/auto-reply-panel/auto-reply-panel.json'] = {"component":true,"usingComponents":{"component-menu-half":"../menu-half-pusher/menu-half-pusher"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/auto-reply-panel/auto-reply-panel.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/auto-reply-panel/auto-reply-panel.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/auto-reply-panel/auto-reply-panel.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/auto-reply-panel/auto-reply-panel.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/auto-reply/auto-reply.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/auto-reply/auto-reply.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/auto-reply/auto-reply.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/auto-reply/auto-reply.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/auto-reply/auto-reply.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/barrage-list/barrage-list.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/barrage-list/barrage-list.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/barrage-list/barrage-list.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/barrage-list/barrage-list.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/barrage-list/barrage-list.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/comment-action-sheet/comment-action-sheet.json'] = {"component":true,"usingComponents":{"mp-actionSheet":"../../miniprogram_dist/actionsheet/actionsheet"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/comment-action-sheet/comment-action-sheet.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/comment-action-sheet/comment-action-sheet.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/comment-action-sheet/comment-action-sheet.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/comment-action-sheet/comment-action-sheet.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/comments/comments.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/comments/comments.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/comments/comments.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/comments/comments.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/comments/comments.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/coupon-push/coupon-push.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/coupon-push/coupon-push.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/coupon-push/coupon-push.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/coupon-push/coupon-push.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/coupon-push/coupon-push.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/end-block/end-block.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/end-block/end-block.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/end-block/end-block.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/end-block/end-block.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/end-block/end-block.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/address-preview/address-preview.json'] = {"usingComponents":{"mp-msg":"../../../miniprogram_dist/msg/msg","mp-navigation-bar":"../../../miniprogram_dist/navigation-bar/navigation-bar"},"navigationStyle":"custom","disableScroll":true,"style":"v2"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/address-preview/address-preview.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/ext-player/address-preview/address-preview.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/address-preview/address-preview.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/ext-player/address-preview/address-preview.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/complaint-comment/complaint-comment.json'] = {"usingComponents":{"mp-msg":"../../../miniprogram_dist/msg/msg","mp-checkbox-group":"../../../miniprogram_dist/checkbox-group/checkbox-group","mp-checkbox":"../../../miniprogram_dist/checkbox/checkbox","mp-cells":"../../../miniprogram_dist/cells/cells","mp-navigation-bar":"../../../miniprogram_dist/navigation-bar/navigation-bar"},"navigationStyle":"custom","disableScroll":true,"style":"v2"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/complaint-comment/complaint-comment.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/ext-player/complaint-comment/complaint-comment.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/complaint-comment/complaint-comment.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/ext-player/complaint-comment/complaint-comment.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/complaint-room/complaint-room.json'] = {"usingComponents":{"mp-msg":"../../../miniprogram_dist/msg/msg","mp-checkbox-group":"../../../miniprogram_dist/checkbox-group/checkbox-group","mp-checkbox":"../../../miniprogram_dist/checkbox/checkbox","mp-cells":"../../../miniprogram_dist/cells/cells","mp-navigation-bar":"../../../miniprogram_dist/navigation-bar/navigation-bar"},"navigationStyle":"custom","disableScroll":true,"style":"v2"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/complaint-room/complaint-room.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/ext-player/complaint-room/complaint-room.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/complaint-room/complaint-room.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/ext-player/complaint-room/complaint-room.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/forbid-user-list/forbid-user-list.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/forbid-user-list/forbid-user-list.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/forbid-user-list/forbid-user-list.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/forbid-user-list/forbid-user-list.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/forbid-user-list/forbid-user-list.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/goods-push/goods-push.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/goods-push/goods-push.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/goods-push/goods-push.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/goods-push/goods-push.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/goods-push/goods-push.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/help-list-entr/help-list-entr.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/help-list-entr/help-list-entr.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/help-list-entr/help-list-entr.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/help-list-entr/help-list-entr.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/help-list-entr/help-list-entr.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/help-panel/help-panel.json'] = {"component":true,"usingComponents":{"component-menu-half":"../menu-half/menu-half"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/help-panel/help-panel.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/help-panel/help-panel.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/help-panel/help-panel.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/help-panel/help-panel.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/help-rule-panel/help-rule-panel.json'] = {"component":true,"usingComponents":{"component-menu-half":"../menu-half/menu-half"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/help-rule-panel/help-rule-panel.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/help-rule-panel/help-rule-panel.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/help-rule-panel/help-rule-panel.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/help-rule-panel/help-rule-panel.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-fill-phone/lottery-fill-phone.json'] = {"component":true,"usingComponents":{"mp-halfScreenDialog":"../../miniprogram_dist/half-screen-dialog/half-screen-dialog"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-fill-phone/lottery-fill-phone.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/lottery-fill-phone/lottery-fill-phone.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-fill-phone/lottery-fill-phone.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/lottery-fill-phone/lottery-fill-phone.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-oper-result/lottery-oper-result.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-oper-result/lottery-oper-result.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/lottery-oper-result/lottery-oper-result.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-oper-result/lottery-oper-result.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/lottery-oper-result/lottery-oper-result.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-oper-rewards/lottery-oper-rewards.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-oper-rewards/lottery-oper-rewards.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/lottery-oper-rewards/lottery-oper-rewards.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-oper-rewards/lottery-oper-rewards.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/lottery-oper-rewards/lottery-oper-rewards.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-oper/lottery-oper.json'] = {"component":true,"usingComponents":{"component-lottery-oper-result":"../lottery-oper-result/lottery-oper-result","component-lottery-oper-rewards":"../lottery-oper-rewards/lottery-oper-rewards"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-oper/lottery-oper.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/lottery-oper/lottery-oper.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-oper/lottery-oper.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/lottery-oper/lottery-oper.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery/lottery.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery/lottery.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/lottery/lottery.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery/lottery.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/lottery/lottery.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/menu-half-pusher/menu-half-pusher.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/menu-half-pusher/menu-half-pusher.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/menu-half-pusher/menu-half-pusher.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/menu-half-pusher/menu-half-pusher.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/menu-half-pusher/menu-half-pusher.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/menu-half/menu-half.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/menu-half/menu-half.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/menu-half/menu-half.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/menu-half/menu-half.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/menu-half/menu-half.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/mic-panel/mic-panel.json'] = {"component":true,"usingComponents":{"component-menu-half":"../menu-half-pusher/menu-half-pusher"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/mic-panel/mic-panel.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/mic-panel/mic-panel.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/mic-panel/mic-panel.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/mic-panel/mic-panel.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/mic-system-msg/mic-system-msg.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/mic-system-msg/mic-system-msg.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/mic-system-msg/mic-system-msg.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/mic-system-msg/mic-system-msg.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/mic-system-msg/mic-system-msg.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/mic-tag/mic-tag.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/mic-tag/mic-tag.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/mic-tag/mic-tag.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/mic-tag/mic-tag.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/mic-tag/mic-tag.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/notice-toptips/notice-toptips.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/notice-toptips/notice-toptips.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/notice-toptips/notice-toptips.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/notice-toptips/notice-toptips.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/notice-toptips/notice-toptips.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/operate-paster/operate-paster.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/operate-paster/operate-paster.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/operate-paster/operate-paster.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/operate-paster/operate-paster.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/operate-paster/operate-paster.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/page-live-player/page-live-player.json'] = {"component":true,"usingComponents":{},"navigationStyle":"custom","disableScroll":true,"style":"v2"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/page-live-player/page-live-player.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/page-live-player/page-live-player.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/page-live-player/page-live-player.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/page-live-player/page-live-player.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/page-live-record/page-live-record.json'] = {"component":true,"usingComponents":{"component-video-control":"../video-control/video-control"},"navigationStyle":"custom","disableScroll":true,"style":"v2"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/page-live-record/page-live-record.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/page-live-record/page-live-record.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/page-live-record/page-live-record.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/page-live-record/page-live-record.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/page-live-replay/page-live-replay.json'] = {"component":true,"usingComponents":{"component-video-control":"../video-control/video-control"},"navigationStyle":"custom","disableScroll":true,"style":"v2"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/page-live-replay/page-live-replay.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/page-live-replay/page-live-replay.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/page-live-replay/page-live-replay.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/page-live-replay/page-live-replay.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/person-operation/person-operation.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/person-operation/person-operation.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/person-operation/person-operation.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/person-operation/person-operation.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/person-operation/person-operation.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/profile-card/profile-card.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/profile-card/profile-card.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/profile-card/profile-card.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/profile-card/profile-card.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/profile-card/profile-card.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/profile-modal/profile-modal.json'] = {"component":true,"usingComponents":{},"navigateToMiniProgramAppIdList":["wx7a9332e6484d8e5d"],"__warning__":"无效的 page.json [\"navigateToMiniProgramAppIdList\"]"};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/profile-modal/profile-modal.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/profile-modal/profile-modal.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/profile-modal/profile-modal.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/profile-modal/profile-modal.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/push-comment/push-comment.json'] = {"component":true,"usingComponents":{"mp-emoji":"../../miniprogram_dist/emoji/index"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/push-comment/push-comment.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/push-comment/push-comment.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/push-comment/push-comment.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/push-comment/push-comment.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/setting-more/setting-more.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/setting-more/setting-more.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/setting-more/setting-more.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/setting-more/setting-more.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/setting-more/setting-more.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/share-panel/share-panel.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/share-panel/share-panel.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/share-panel/share-panel.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/share-panel/share-panel.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/share-panel/share-panel.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/store-list/store-list.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/store-list/store-list.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/store-list/store-list.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/store-list/store-list.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/store-list/store-list.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/subscribe-card/subscribe-card.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/subscribe-card/subscribe-card.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/subscribe-card/subscribe-card.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/subscribe-card/subscribe-card.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/subscribe-card/subscribe-card.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/top-player/top-player.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/top-player/top-player.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/top-player/top-player.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/top-player/top-player.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/top-player/top-player.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/video-control/video-control.json'] = {"component":true,"usingComponents":{"component-video-dot-list":"../video-dot-list/video-dot-list"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/video-control/video-control.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/video-control/video-control.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/video-control/video-control.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/video-control/video-control.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/video-dot-card/video-dot-card.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/video-dot-card/video-dot-card.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/video-dot-card/video-dot-card.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/video-dot-card/video-dot-card.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/video-dot-card/video-dot-card.wxml' );
		global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/video-dot-list/video-dot-list.json'] = {"component":true,"usingComponents":{"mp-video-dot-card":"../video-dot-card/video-dot-card"}};
		if (__vd_version_info__.delayedGwx) global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/video-dot-list/video-dot-list.wxml'] = [$gwx_wx2b03c6e691cd7370, './wxlive-components/video-dot-list/video-dot-list.wxml' ];else global.__wxAppCode__['plugin-private://wx2b03c6e691cd7370/wxlive-components/video-dot-list/video-dot-list.wxml'] = $gwx_wx2b03c6e691cd7370( './wxlive-components/video-dot-list/video-dot-list.wxml' );
	
				define("_commons/0.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=function(e){var t={},r={0:0};function n(r){if(t[r])return t[r].exports;var o=t[r]={i:r,l:!1,exports:{}};return e[r].call(o.exports,o,o.exports,n),o.l=!0,o.exports}return n.m=e,n.c=t,n.d=function(e,t,r){n.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:r})},n.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},n.t=function(e,t){if(1&t&&(e=n(e)),8&t)return e;if(4&t&&"object"==typeof e&&e&&e.__esModule)return e;var r=Object.create(null);if(n.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var o in e)n.d(r,o,function(t){return e[t]}.bind(null,o));return r},n.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return n.d(t,"a",t),t},n.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},n.p="",n.oe=function(e){process.nextTick((function(){throw e}))},function(t){for(var o,u,l,i,f,c,a,p,s,d,b,y=0,g=0,h=[];y<t.length;++y){for(i=(l=t[y]).ids,c=l.modules,a=l.entries||[],o=0;o<i.length;o++)f=i[o],r[f]=0;for(p in c)Object.prototype.hasOwnProperty.call(c,p)&&(e[p]=c[p]);h.push.apply(h,a||[])}for(;g<h.length;g++){for(s=h[g],d=!0,o=1;o<s.length;o++)b=s[o],0!==r[b]&&(d=!1);d&&(h.splice(g--,1),u=n(n.s=s[0]))}return u}}([]); 
 			}); 
		define("_commons/1.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[1],modules:{7:function(e,i){e.exports=function(e,i,r){return i in e?Object.defineProperty(e,i,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[i]=r,e}}}}; 
 			}); 
		define("_commons/10.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[10],modules:[]}; 
 			}); 
		define("_commons/11.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[11],modules:[]}; 
 			}); 
		define("_commons/12.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[12],modules:{15:function(o,t,i){"use strict";var e=i(7),s=i.n(e),n=i(0),r=i(3),a=i(1),c=i(2);function d(o,t){var i=Object.keys(o);if(Object.getOwnPropertySymbols){var e=Object.getOwnPropertySymbols(o);t&&(e=e.filter((function(t){return Object.getOwnPropertyDescriptor(o,t).enumerable}))),i.push.apply(i,e)}return i}function u(o){for(var t=1;t<arguments.length;t++){var i=null!=arguments[t]?arguments[t]:{};t%2?d(Object(i),!0).forEach((function(t){s()(o,t,i[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(o,Object.getOwnPropertyDescriptors(i)):d(Object(i)).forEach((function(t){Object.defineProperty(o,t,Object.getOwnPropertyDescriptor(i,t))}))}return o}t.a=Behavior({methods:{formatGoodInfo:function(o){var t=this.storeData,i=t.roomId,e=t.curOpenid,s=t.shareOpenid,n=t.customParams,r=t.type,a=__wxConfig&&__wxConfig.tabBar&&__wxConfig.tabBar.list||[],c=u({},o);return c.url&&(a.forEach((function(o){var t=o.pagePath.replace(/(.html|.htm)/i,"");(c.url.includes("?")?c.url.substr(0,c.url.indexOf("?")).replace(/(.html|.htm)/i,""):c.url.replace(/(.html|.htm)/i,""))===t&&(c.isTabbar=!0)})),c.url=c.url.includes("plugin:")||c.url.includes("plugin-private:")?c.url:"/".concat(c.url),c.url=c.url.includes("?")?"".concat(c.url.substr(0,c.url.indexOf("?")).replace(/(.html|.htm)/i,"")).concat(c.url.substr(c.url.indexOf("?"))):"".concat(c.url.replace(/(.html|.htm)/i,"")),c.url=c.url+(c.url.includes("?")?"&":"?")+"room_id=".concat(i,"&openid=").concat(e,"&custom_params=").concat(n)+(s?"&share_openid=".concat(s):"")+(c.url.includes("wxlive_type=")?"":"&wxlive_type=".concat(r))),c.price=c.price%100==0?c.price/100:(c.price/100).toFixed(2),c.price2=c.price2%100==0?c.price2/100:(c.price2/100).toFixed(2),c.goods_id=String(c.goods_id_str||c.goods_id),c},handleViewGoods:function(o,t){var i="push"===t?3:1;this.storeData.curLiveStatusCode===n.a.LIVE_STATUS.END&&(i=2);var e={actionType:4,subActionType:16,reserves:i,goodsId:o.goods_id,goodsName:o.name};this.addReportMMData(e),this.addReportMMData({actionType:6,subActionType:1,reserves:1,goodsId:o.goods_id,goodsName:o.name}),this.setCookies(o),this.addSystemTriggerBarrage(o,e)},setCookies:function(o){var t=this,i=this.liveManager.data,e=i.roomAppid,s=i.roomId,n=i.curLiveStatusCode,r=i.curOpenid,c=i.pluginAppid,d=o.goods_id,u="".concat(e,"_").concat(c,"_").concat(s,"_").concat(n,"_").concat(r,"_").concat(d),l="".concat(e,"#").concat(c,"#").concat(s,"#").concat(n,"#").concat(r,"#").concat(d);a.a.setCookies({key:u,value:l}).then((function(){t.addReportMMData({actionType:4,subActionType:39,reserves:1,cookies:l})})).catch((function(){t.addReportMMData({actionType:4,subActionType:39,reserves:2,cookies:l})}))},addSystemTriggerBarrage:function(o,t){var i=this,e=o.goods_id,s=this.liveManager.getCurrentUserInfo();if(s||(s={openid:this.storeData.curOpenid}),s.avatar&&s.nickname){var n={avatar:s.avatar,nickname:s.nickname,openid:s.openid,content:" 前往了商品页",type:"store"};r.a.setSystemTriggerBarrage(u(u({},this.getReqBase()),{},{action:"view_good",content:{good_id:e,msg:JSON.stringify(n)},report_data:this.getReportData(t)})).then((function(o){n&&o.msg_id&&i.storeSetData({addSystemTriggerBarrage:u(u({},n),{},{msg_id:o.msg_id})})})).catch((function(o){}))}else r.a.setSystemTriggerBarrage(u(u({},this.getReqBase()),{},{action:"view_good",content:{good_id:e,msg:""},report_data:this.getReportData(t)})).then().catch((function(o){}))},handleClickCoupon:function(o,t){o.coupon_type===n.a.COUPON_TYPE.COUPON_LOCATION?this._tipsCouponHasLocation(o,t):this._realGetCoupon({coupon_id:o.coupon_id},t)},_realGetCoupon:function(o,t){var i=this,e=o.coupon_id;if(!this.g_triggerGetCoupon){this.g_triggerGetCoupon=!0;var s=this.storeData,c=s.couponList,d=s.couponPush,l=this.getCouponTimeList||[];if(l.push(Date.now()),this.g_getCouponError&&l.length===n.a.COUPON_OBTAIN_ERROR_HIT_FREQ_LIMIT){if(l[l.length-1]-l[0]<6e4)return this.g_triggerGetCoupon=!1,a.a.tipsSimple("操作过于频繁，请稍候再试"),void l.shift();l.shift()}this.getCouponTimeList=l;var g={actionType:4,subActionType:32,reserves:"push"===t?1:2,couponId:e};this.addReportMMData(g),r.a.getCoupon(u(u({},this.getReqBase()),{},{content:o,report_data:this.getReportData(g)})).then((function(o){try{i.addReportMMData({actionType:3,subActionType:11,reserves:"push"===t?1:2,couponId:e}),i.g_triggerGetCoupon=!1,i.g_getCouponError=!1,i.getCouponTimeList=[];var s=!1,n=c.map((function(o){return e===o.coupon_id?(s=!0,u(u({},o),{},{isGetCouponSucc:!0})):o}));s&&i.storeSetData({couponList:n}),d&&d.coupon_id===e&&i.storeSetData({couponPush:u(u({},d),{},{isGetCouponSucc:!0})}),a.a.tipsSimple("领取成功")}catch(o){i.logError("[_realGetCoupon] logic error",o),i.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}})).catch((function(o){i.g_triggerGetCoupon=!1,i.g_getCouponError=!0;var t=o.errMsg||"",s=o&&(+o.ret||+o.err_code)||t&&+t.split(":")[2].split(" ")[0];if(s===n.a.COUPON_OBTAIN_ERROR.COUPON_NOT_OBTAIN){var r=!1,l=c.map((function(o){return e===o.coupon_id?(r=!0,u(u({},o),{},{isGetCouponSucc:!1})):o}));r&&i.storeSetData({couponList:l}),d.coupon_id===e&&i.storeSetData({couponPush:u(u({},d),{},{isGetCouponSucc:!1})})}if(s===n.a.COUPON_OBTAIN_ERROR.COUPON_NOT_OBTAIN||s===n.a.COUPON_OBTAIN_ERROR.COUPON_RETRY_OBTAIN)a.a.tipsSimple(t.substr(t.indexOf("".concat(s))+"".concat(s).length+1,t.length-1));else if(s===n.a.COUPON_OBTAIN_ERROR.COUPON_NOT_LOCATION){var g=c.find((function(o){return o.coupon_id===e}))||{};a.a.tipsSimple("抱歉，该券只允许".concat((g.coupon_region||[]).toString(),"的用户领取"))}else a.a.tipsSimple("领取失败，请检查你的网络情况")}))}},_tipsCouponHasLocation:function(o,t){var i=this;this.storeData.isTipsCouopnRegion?(this.logInfo("[_tipsCouponHasLocation] 之前已提示过"),this._getUserLoaction(o,t)):(a.a.tipsConfirm({title:"该券只允许".concat((o.coupon_region||[]).toString(),"的用户领取"),confirmText:"继续",onConfirm:function(){i.logInfo("[_tipsCouponHasLocation] 点击同意获取，同意获取地理位置"),i._getUserLoaction(o,t)}}),this.storeData.isTipsCouopnRegion=!0)},_getUserLoaction:function(o,t){var i=this,e=this.storeData.weappName;a.a.getLocation().then((function(e){i.logInfo("[_getUserLoaction] 获取地理位置 succ",e);var s=e&&e.latitude||"",n=e&&e.longitude||"",r={coupon_id:o.coupon_id,pay_coupon_id:o.pay_coupon_id,latitude:s,longitude:n};i._realGetCoupon(r,t)})).catch((function(o){i.logError("[_getUserLoaction] 获取地理位置 fail",o);var t=o&&o.errMsg||"";t.includes("cancel")||t.includes("not support")||wx.showModal({content:"需要允许".concat(e,"小程序获取你的地理位置"),confirmText:"前往设置",success:function(o){o.confirm&&a.a.openSettingForPlugin()}})}))},seckillCountdownTime:function(o){var t=this,i=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];clearInterval(this.seckillCountdownTimer),this.seckillCountdownTimer=setInterval((function(){t._seckillCountdownTime(o,i)}),1e3)},_seckillCountdownTime:function(o){var t=this,i=!(arguments.length>1&&void 0!==arguments[1])||arguments[1],e=this.liveManager.getServerTime(),s=[],n=!0;if(o.forEach((function(o){o.isSeckilling=!1,(o.seckill_activity_info||[]).forEach((function(i,r){e<i.end_time&&(n=!1),e>=i.begin_time&&e<i.end_time&&(o.isSeckilling=!0,o.seckillCountdownTime=c.a.formatSeckillCountTime(i.end_time-e),o.seckillPrice=i.seckill_price%100==0?i.seckill_price/100:(i.seckill_price/100).toFixed(2),o.stock=t.storeData.goodsList[r].stock||i.stock,s.push(i.activity_id))}))})),n){var r=this.storeData.goodsPush;o.forEach((function(o){r&&String(r.goods_id_str||r.goods_id)===String(o.goods_id_str||o.goods_id)&&t.storeSetData({goodsPush:o})})),i?this.storeSetData({goodsList:o}):this.storeSetData({goodsHotList:o}),clearInterval(this.seckillCountdownTimer)}else this.getSeckillLastStock(s,o,i)},getSeckillLastStock:function(o,t){var i=this,e=!(arguments.length>2&&void 0!==arguments[2])||arguments[2];requireMiniProgram&&requireMiniProgram().getLastStock&&requireMiniProgram().getLastStock({activity_id_list:o}).then((function(o){i.logInfo("获取秒杀剩余库存 succ",o),(o&&o.activity_info||[]).forEach((function(o){t.forEach((function(t){(t.seckill_activity_info||[]).forEach((function(i){i.activity_id==o.activity_id&&(t.stock=o.stock||i.stock)}))}))}));var s=i.storeData.goodsPush;t.forEach((function(o){s&&String(s.goods_id_str||s.goods_id)===String(o.goods_id_str||o.goods_id)&&i.storeSetData({goodsPush:o})})),e?i.storeSetData({goodsList:t}):i.storeSetData({goodsHotList:t})})).catch((function(o){i.logError("获取秒杀剩余库存 fail",o)}))},handleGoodsList:function(o){var t=this.handleCurGoodsList(o),i=this.handleGoodsVideoList(o,t),e=this.storeData.curLiveStatusCode;if(e===n.a.LIVE_STATUS.END||e===n.a.LIVE_STATUS.REPLAY){var s=t||this.storeData.goodsList,r=this.handleRankGoodsList(o,s);if(r)this.logInfo("[handleGoodsList] 热门商品 change",r),this.storeSetData({goodsHotList:r}),r.find((function(o){return o.seckill_activity_info&&o.seckill_activity_info.length>0}))&&(this.logInfo("[handleGoodsList] 热门秒杀商品 change",r),this.seckillCountdownTime(r,!1))}if(t&&(t=this.handleGoodsStatList(o,t),c.a.diffList(this.storeData.goodsList,t))){var a=t.map((function(o){return o.goods_id}));this.logInfo("[handleGoodsList] 普通商品 change",t,a),this.storeSetData({goodsList:t}),t.find((function(o){return o.seckill_activity_info&&o.seckill_activity_info.length>0}))&&(this.logInfo("[handleGoodsList] 普通秒杀商品 change",t),this.seckillCountdownTime(t,!0))}if(i)if(c.a.diffList(this.storeData.goodsVideoList,i)){var d=i.map((function(o){return o.goods_id}));this.logInfo("[handleGoodsList] goodsVideoList change",d.length,d),this.storeSetData({goodsVideoList:i},!0)}else this.logInfo("[handleGoodsList] 打点讲解商品列表 没有变动")},handleCurGoodsList:function(o){var t=this;if(!o.goods)return null;var i=this.storeData.goodsVersion,e=+(o.goods&&o.goods.good_version||0);if(i===e&&0!==i)return null;e!==i&&this.logInfo("[handleCurGoodsList] goods_version",{oldVersion:i,newVersion:e}),this.storeSetDataNoSync({goodsVersion:e});var s=o.goods&&o.goods.goods||[],r=[];return s.forEach((function(o,i){o.seckill_activity_info=o.seckill_activity_info||[],o.goods_describe_video_info&&2===o.goods_describe_video_info.status?r.unshift(t.formatGoodInfo(u(u({},o),{},{goods_serial:i+1}))):r.push(t.formatGoodInfo(u(u({},o),{},{goods_serial:i+1})))})),s=r.filter((function(o){return!o.flag||o.flag===n.a.GOODS_FLAG.GOODS_FLAG_NORMAL}))},handleRankGoodsList:function(o,t){var i=o.stat&&o.stat.goods_stat_list||[];if(0===i.length||0===t.length)return null;i.forEach((function(o){return o.click_pv=o.click_pv||0})),i.sort((function(o,t){return t.click_pv-o.click_pv}));var e={};t.forEach((function(o){e[String(o.goods_id_str||o.goods_id)]=o}));var s=[];return i.forEach((function(o){if(!(s.length>=3)){var t=e[String(o.goods_id_str||o.goods_id)];t&&s.push(t)}})),c.a.diffList(this.storeData.goodsHotList,s)?s:null},handleGoodsVideoList:function(o,t){if(!o.goods||!t)return null;var i=[];return t.forEach((function(o,t){o.goods_describe_video_info&&0===o.goods_describe_video_info.status&&i.push(u(u({},o),{},{goods_describe_video_info:u(u({},o.goods_describe_video_info),{},{goods_id:String(o.goods_id_str||o.goods_id)}),goods_id:String(o.goods_id_str||o.goods_id)}))})),i},handleGoodsStatList:function(o,t){var i=this.storeData.goodsList,e=this.storeData.goodsLikeList,s=o.stat&&o.stat.goods_stat_list||[],n={};return s&&s.forEach((function(o){var t=String(o.goods_id_str||o.goods_id);n[t]={clickPv:isNaN(o.click_pv)?0:o.click_pv,clickUv:isNaN(o.click_uv)?0:o.click_uv,like:isNaN(o.like_cnt)?0:o.like_cnt}})),(t||i).map((function(o){var t=String(o.goods_id_str||o.goods_id),i=n[t]&&n[t].like||0;return u(u({},o),{},{localLike:Math.max(o.localLike||0,i),clickPv:c.a.likeFormatNumber(n[t]&&n[t].clickPv||0),isClickLike:o.isClickLike?o.isClickLike:e[t],like:c.a.likeFormatNumber(Math.max(o.localLike||0,i,e[t]||0))})}))}}})}}}; 
 			}); 
		define("_commons/13.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[13],modules:{32:function(t,e,s){var i=s(8);!function(t,e){for(var s in e)t[s]=e[s]}(e,function(t){var e={};function s(i){if(e[i])return e[i].exports;var a=e[i]={i:i,l:!1,exports:{}};return t[i].call(a.exports,a,a.exports,s),a.l=!0,a.exports}return s.m=t,s.c=e,s.d=function(t,e,i){s.o(t,e)||Object.defineProperty(t,e,{enumerable:!0,get:i})},s.r=function(t){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:!0})},s.t=function(t,e){if(1&e&&(t=s(t)),8&e)return t;if(4&e&&"object"==i(t)&&t&&t.__esModule)return t;var a=Object.create(null);if(s.r(a),Object.defineProperty(a,"default",{enumerable:!0,value:t}),2&e&&"string"!=typeof t)for(var r in t)s.d(a,r,function(e){return t[e]}.bind(null,r));return a},s.n=function(t){var e=t&&t.__esModule?function(){return t.default}:function(){return t};return s.d(e,"a",e),e},s.o=function(t,e){return Object.prototype.hasOwnProperty.call(t,e)},s.p="",s(s.s=3)}([function(t,e,s){"use strict";function i(t,e){for(var s=0;s<e.length;s++){var i=e[s];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}function a(t,e,s){return e in t?Object.defineProperty(t,e,{value:s,enumerable:!0,configurable:!0,writable:!0}):t[e]=s,t}var r=new WeakMap,n=new WeakMap,o=new WeakMap,h=new WeakMap,l=new WeakMap;function p(t){if("function"==typeof this["on".concat(t)]){for(var e=arguments.length,s=new Array(e>1?e-1:0),i=1;i<e;i++)s[i-1]=arguments[i];this["on".concat(t)].apply(this,s)}}function f(t){this.readyState=t,p.call(this,"readystatechange")}var c=function(){function t(){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,t),a(this,"onabort",null),a(this,"onerror",null),a(this,"onload",null),a(this,"onloadstart",null),a(this,"onprogress",null),a(this,"ontimeout",null),a(this,"onloadend",null),a(this,"onreadystatechange",null),a(this,"readyState",0),a(this,"response",null),a(this,"responseText",null),a(this,"responseType",""),a(this,"responseXML",null),a(this,"status",0),a(this,"statusText",""),a(this,"upload",{}),a(this,"withCredentials",!1),o.set(this,{"content-type":"application/x-www-form-urlencoded"}),h.set(this,{})}var e,s;return e=t,(s=[{key:"abort",value:function(){var t=l.get(this);t&&t.abort()}},{key:"getAllResponseHeaders",value:function(){var t=h.get(this);return Object.keys(t).map((function(e){return"".concat(e,": ").concat(t[e])})).join("\n")}},{key:"getResponseHeader",value:function(t){return h.get(this)[t]}},{key:"open",value:function(e,s){n.set(this,e),r.set(this,s),f.call(this,t.OPENED)}},{key:"overrideMimeType",value:function(){}},{key:"send",value:function(){var e=this,s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(this.readyState!==t.OPENED)throw new Error("Failed to execute 'send' on 'XMLHttpRequest': The object's state must be OPENED.");wx.request({data:s,url:r.get(this),method:n.get(this),header:o.get(this),success:function(s){var i=s.data,a=s.statusCode,r=s.header;if("string"!=typeof i&&!(i instanceof ArrayBuffer))try{i=JSON.stringify(i)}catch(t){}if(e.status=a,h.set(e,r),p.call(e,"loadstart"),f.call(e,t.HEADERS_RECEIVED),f.call(e,t.LOADING),e.response=i,i instanceof ArrayBuffer){e.responseText="";for(var n=new Uint8Array(i),o=n.byteLength,l=0;l<o;l++)e.responseText+=String.fromCharCode(n[l])}else e.responseText=i;f.call(e,t.DONE),p.call(e,"load"),p.call(e,"loadend")},fail:function(t){var s=t.errMsg;-1!==s.indexOf("abort")?p.call(e,"abort"):p.call(e,"error",s),p.call(e,"loadend")}})}},{key:"setRequestHeader",value:function(t,e){var s=o.get(this);s[t]=e,o.set(this,s)}}])&&i(e.prototype,s),t}();function m(){}function d(t){return"canvas"===t?{getContext:function(){return{fillRect:m}}}:"img"===t?function(t){if(void 0===t.createImage)return{};var e=t.createImage();return e.addEventListener=e.addEventListener||function(t,s){"load"===t?e.onload=function(){setTimeout(s,0)}:"error"===t&&(e.onerror=s)},e}(this):void 0}function u(t,e){return function(s){return e.call(t,Array.from(s))}}function g(t,e){return function(){return e.call(t)}}function v(t,e,s){var i=t[e];t[e]=s(t,i)}a(c,"UNSEND",0),a(c,"OPENED",1),a(c,"HEADERS_RECEIVED",2),a(c,"LOADING",3),a(c,"DONE",4),s.d(e,"b",(function(){return b})),s.d(e,"a",(function(){return _}));var y=wx.getSystemInfoSync(),_={};_.window={devicePixelRatio:y.pixelRatio},_.document=_.window.document={body:{},createElement:d},_.navigator=_.window.navigator={userAgent:""},XMLHttpRequest=c;var b=function(t){var e=_.window,s=_.document;e.requestAnimationFrame=t.requestAnimationFrame.bind(t),e.cancelAnimationFrame=t.cancelAnimationFrame.bind(t),s.createElement=d.bind(t);var i=t.getContext("2d");i.canvas||(i.canvas=t),v(i,"setLineDash",u),v(i,"fill",g)}},function(t,e){t.exports={reportPerformance:function(t,e){var s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];wx.reportPerformance&&"function"==typeof wx.reportPerformance&&wx.reportPerformance(t,e,s)}}},function(t,e){function s(t){return(s="function"==typeof Symbol&&"symbol"==i(Symbol.iterator)?function(t){return i(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":i(t)})(t)}function a(t,e){for(var s=0;s<e.length;s++){var i=e[s];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}var r,n=wx.getLogManager?wx.getLogManager():null,o=function(t){try{n&&n.info.apply(null,t)}catch(t){console.log("old log error",t)}},h={DEBUG:1,INFO:2,WARN:4,ERROR:8},l=1,p=2,f=1,c="",m=(r=wx.operateWXData,function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(e){var s=t.complete;return t.complete=function(t){s&&s(t),e(t)},r.call(wx,t)}))}),d=function(t,e){if("string"!=typeof t)return 0;var s,i,a,r=0;if("utf-16"===(e=e?e.toLowerCase():"utf8")||"utf16"===e)for(i=0,a=t.length;i<a;i++)r+=(s=t.charCodeAt(i))<=65535?2:4;else for(i=0,a=t.length;i<a;i++)r+=(s=t.charCodeAt(i))<=127?1:s<=2047?2:s<=65535?3:4;return r},u=null,g=!1,v=function(){function t(){var e=this,s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,t),this.systemInfo=wx.getSystemInfoSync(),this.opt={},this.opt.level=h.INFO,c=s.appid,this._hasNoPermission=void 0===s.hasPermission||!s.hasPermission,this.isRotate=void 0===s.isRotate||!!s.isRotate,this.msgList={},this.filterList={},this.sizeList={},this.levelList={},this._uploadList=[],this._logInfo={},this._logInfo.level=0,this._logInfo.version=2,this._logInfo.source=f,this._logInfo.platform="ios"===this.systemInfo.platform?p:l,this._logInfo.libraryVersion=this.systemInfo.SDKVersion,this._logInfo.clientVersion=this.systemInfo.version,this.exceedSizeList={},this.analyzeList={},this.MaxSize=10240,this.MaxLogCount=200,this._logCacheBeforeLogConfig=[],setTimeout((function(){e._getLogConfig()}),300)}var e,i;return e=t,(i=[{key:"_getLogConfig",value:function(t,e){var s=this;return m({apiName:"GetUploadSetting",reqData:{}}).then((function(i){if(i.rawData)try{var a=JSON.parse(i.rawData);s.MaxSize=1024*a.MaxLogSize,a.MaxLogCount&&(s.MaxLogCount=a.MaxLogCount),s._logInfo.id=a.UserUin,a.OpenId&&(s.traceid="".concat(a.OpenId,"_").concat(parseInt(Date.now()/1e3,10))),a.Debug&&a.Debug.MaxSize&&a.Debug.ExpireTime>Date.now()/1e3&&(s.isDebugMode=!0,s.MaxSize=1024*a.Debug.MaxSize,s.opt.level=h.DEBUG,a.Debug.MaxLogCount&&(s.MaxLogCount=a.Debug.MaxLogCount));var r=s._logCacheBeforeLogConfig||[];s._logCacheBeforeLogConfig=[],r.forEach((function(t){s._baseLog.apply(s,[t.key,t.path].concat(function(t){return function(t){if(Array.isArray(t)){for(var e=0,s=new Array(t.length);e<t.length;e++)s[e]=t[e];return s}}(t)||function(t){if(Symbol.iterator in Object(t)||"[object Arguments]"===Object.prototype.toString.call(t))return Array.from(t)}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance")}()}(t.args)))})),t&&s.upload(e)}catch(t){s._hasNoPermission=!0,s._logCacheBeforeLogConfig=[]}else s._hasNoPermission=!0,s._logCacheBeforeLogConfig=[];o(["GetUploadSetting success log",i])})).catch((function(t){t.errMsg&&t.errMsg.indexOf("fail invalid scope")>=0&&(s._hasNoPermission=!0,s._logCacheBeforeLogConfig=[]),console.error("getwxalogsetting err",t),s._getConfigFail=!0,o(["GetUploadSetting error",t.errMsg])}))}},{key:"_checkSize",value:function(t,e){var s=0;if(!e||!e.length)return!0;if(!t)return!0;e.forEach((function(t){s+=d(t)})),this.sizeList[t]=this.sizeList[t]||0;var i=this.sizeList[t];return i+s>this.MaxSize?s:(this.sizeList[t]=i+s,!0)}},{key:"_baseLog",value:function(t,e){try{for(var i=arguments.length,a=new Array(i>2?i-2:0),r=2;r<i;r++)a[r-2]=arguments[r];if(!a.length)return;if(this._hasNoPermission)return;if(!this._logInfo.id)return void this._logCacheBeforeLogConfig.push({key:t,path:e,args:a});var n=t,l=h[n.toUpperCase()]||0;if(l<this.opt.level)return;var p=a.map((function(t){var e,i=s(t),a="";if("function"===i&&(e="function(){}"),"undefined"===i)e="<Undefined>";else if("object"===i){a=(a=Object.prototype.toString.call(t)).replace(/^\[object |\]$/g,"");try{e="Error"===a?t.stack:JSON.stringify(t)}catch(t){a="Error",e=t.message}}else t+="";return e||t})),f=this._checkSize(e,p);d(p.join(""))>=5120&&console.warn("UserLog:fail single log exceed size",5120);var c=this.msgList[e]||[],m=c.length>=this.MaxLogCount;m||!0!==f?this.isRotate?(this.upload(e),this._addLogMsg(p,e,l)):m?console.warn("UserLog:fail log count exceed max count ".concat(this.MaxLogCount)):(console.warn("UserLog:fail log size exceed maxsize ".concat(this.MaxSize," will be discard at page ").concat(e,".")),this.exceedSizeList[e]=this.exceedSizeList[e]||0,this.exceedSizeList[e]||this._addLogMsg(["UserLog:fail Log Size ".concat(f," Exceed.")],e,h.WARN),this.exceedSizeList[e]+=f):this._addLogMsg(p,e,l),o(p)}catch(t){console.log("log error",t)}}},{key:"_addLogMsg",value:function(t,e,s){if(!g&&s){var i=e;if(i){this.msgList[i]=this.msgList[i]||[];var a=this.msgList[i][0],r=new Date,n=Math.ceil(+r/1e3),o=[a?n-(a.t||a[0]):n,t,s,r.getMilliseconds()];if(!this.msgList[i].length){var h=(new Date).getTimezoneOffset();o.push(h)}this.msgList[i].push(o),this.levelList[i]=this.levelList[i]||0,this.levelList[i]=this.levelList[i]|s}}}},{key:"OperateWxUploadLog",value:function(t,e){if(!g)return m({apiName:"UploadByApi",reqData:{interface:"weapplog",data:JSON.stringify(t)}}).then((function(){e&&e(!0)})).catch((function(t){console.error("webapi_uploadwxalog err",t),t&&1e4==+t.err_code&&(g=!0),e&&e(!1)}));console.log("Upload fail, Exceed today upload log max count.")}},{key:"stat",value:function(t){return t&&this.sizeList[t]||0}},{key:"_hasUploadInterval",value:function(){return!(this._isUploading||Date.now()-this._lastUploadTime<1e3)}},{key:"upload",value:function(t){if(t){var e=this.msgList[t]||[];if(e&&e.length){this.msgList[t]=[];var s=this.levelList[t]||h.DEBUG;this.levelList[t]=0,this.sizeList[t]=0;var i=this._logInfo;i.level=s,this.exceedSizeList[t]=0,this._logInfo.timestamp=Math.ceil(Date.now()/1e3),this._logInfo=Object.assign({},this._logInfo),i.msg=JSON.stringify(e),i.analyze=JSON.stringify(this.analyzeList[t]||{}),this.analyzeList[t]={},i.appid=c,i.url=t,this.traceid&&(i.traceid=this.traceid),i.device=this.systemInfo.model+" "+this.systemInfo.system,i.filter1=this.filterList[t]||"",this.filterList[t]="",this._hasUploadInterval()?(this._isUploading=!0,this.uploadAllMsg(i)):this._uploadList.push(i)}}}},{key:"uploadAllMsg",value:function(t){var e=this;this.OperateWxUploadLog(t,(function(t){e._isUploading=!1,e._lastUploadTime=Date.now(),t&&e._uploadList.length&&(u&&clearTimeout(u),u=setTimeout((function(){u=null,e.uploadAllMsg(e._uploadList.shift())}),1e3))}))}},{key:"setFilterMsg",value:function(t,e){return"string"!=typeof e&&(e=JSON.stringify(e)),d(e)>2048?(console.log("UserLog set fileter msg fail, exceed max size",2048),!1):(this.filterList[t]=e,!0)}},{key:"setAnalyze",value:function(t,e){this.analyzeList[t]=e}},{key:"addFilterMsg",value:function(t,e){"string"!=typeof e&&(e=JSON.stringify(e));var s=this.filterList[t]||"";this.setFilterMsg(t,s+(s?" ":"")+e)}},{key:"getTraceId",value:function(){return this.traceid||""}}])&&a(e.prototype,i),t}(),y=null;t.exports=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.page,s={debug:function(){var t;if(y){for(var s=arguments.length,i=new Array(s),a=0;a<s;a++)i[a]=arguments[a];return(t=y)._baseLog.apply(t,["debug",e].concat(i))}},info:function(){for(var t,s,i=arguments.length,a=new Array(i),r=0;r<i;r++)a[r]=arguments[r];if((t=console).log.apply(t,a),y)return(s=y)._baseLog.apply(s,["info",e].concat(a))},warn:function(){var t;if(y){for(var s=arguments.length,i=new Array(s),a=0;a<s;a++)i[a]=arguments[a];return(t=y)._baseLog.apply(t,["warn",e].concat(i))}},error:function(){var t;if(y){for(var s=arguments.length,i=new Array(s),a=0;a<s;a++)i[a]=arguments[a];return(t=y)._baseLog.apply(t,["error",e].concat(i))}},stat:function(){if(y)return y.stat(e)},setFilterMsg:function(t){if(y)return y.setFilterMsg(e,t)},addFilterMsg:function(t){if(y)return y.addFilterMsg(e,t)},in:function(t){t&&t.route&&(e=t.route)},upload:function(){y&&y.upload(e)},setAnalyze:function(t){y&&y.setAnalyze(e,t)}};return y||(y=new v({appid:t.appid,hasPermission:t.hasPermission})),s}},function(t,e,s){"use strict";s.r(e),function(t){var a=s(1),r=s.n(a),n=s(2),o=s.n(n),h=s(0);function l(t){return(l="function"==typeof Symbol&&"symbol"==i(Symbol.iterator)?function(t){return i(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":i(t)})(t)}function p(t,e){for(var s=0;s<e.length;s++){var i=e[s];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(t,i.key,i)}}function f(t,e,s){return e in t?Object.defineProperty(t,e,{value:s,enumerable:!0,configurable:!0,writable:!0}):t[e]=s,t}var c=o()({appid:"wx2b03c6e691cd7370",page:"/pages/like-animation-api",hasPermission:!0}),m=h.a.window,d=h.a.document,u=h.a.navigator,g=new WeakMap,v=new WeakMap,y=new WeakMap,_=new WeakMap,b=new WeakMap;function x(t){if("function"==typeof this["on".concat(t)]){for(var e=arguments.length,s=new Array(e>1?e-1:0),i=1;i<e;i++)s[i-1]=arguments[i];this["on".concat(t)].apply(this,s)}}function k(t){this.readyState=t,x.call(this,"readystatechange")}var P=function(){function t(){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,t),f(this,"onabort",null),f(this,"onerror",null),f(this,"onload",null),f(this,"onloadstart",null),f(this,"onprogress",null),f(this,"ontimeout",null),f(this,"onloadend",null),f(this,"onreadystatechange",null),f(this,"readyState",0),f(this,"response",null),f(this,"responseText",null),f(this,"responseType",""),f(this,"responseXML",null),f(this,"status",0),f(this,"statusText",""),f(this,"upload",{}),f(this,"withCredentials",!1),y.set(this,{"content-type":"application/x-www-form-urlencoded"}),_.set(this,{})}var e,s;return e=t,(s=[{key:"abort",value:function(){var t=b.get(this);t&&t.abort()}},{key:"getAllResponseHeaders",value:function(){var t=_.get(this);return Object.keys(t).map((function(e){return"".concat(e,": ").concat(t[e])})).join("\n")}},{key:"getResponseHeader",value:function(t){return _.get(this)[t]}},{key:"open",value:function(e,s){v.set(this,e),g.set(this,s),k.call(this,t.OPENED)}},{key:"overrideMimeType",value:function(){}},{key:"send",value:function(){var e=this,s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(this.readyState!==t.OPENED)throw new Error("Failed to execute 'send' on 'XMLHttpRequest': The object's state must be OPENED.");wx.request({data:s,url:g.get(this),method:v.get(this),header:y.get(this),success:function(s){var i=s.data,a=s.statusCode,n=s.header;if(c.info&&c.info("wx.request succ",g.get(e)),r.a.reportPerformance(101056,1),"string"!=typeof i&&!(i instanceof ArrayBuffer))try{i=JSON.stringify(i)}catch(t){}if(e.status=a,_.set(e,n),x.call(e,"loadstart"),k.call(e,t.HEADERS_RECEIVED),k.call(e,t.LOADING),e.response=i,i instanceof ArrayBuffer){e.responseText="";for(var o=new Uint8Array(i),h=o.byteLength,l=0;l<h;l++)e.responseText+=String.fromCharCode(o[l])}else e.responseText=i;k.call(e,t.DONE),x.call(e,"load"),x.call(e,"loadend")},fail:function(t){var s=t.errMsg;c.error&&c.error("wx.request fail",g.get(e),s),r.a.reportPerformance(101057,1),-1!==s.indexOf("abort")?x.call(e,"abort"):x.call(e,"error",s),x.call(e,"loadend")}})}},{key:"setRequestHeader",value:function(t,e){var s=y.get(this);s[t]=e,y.set(this,s)}}])&&p(e.prototype,s),t}();f(P,"UNSEND",0),f(P,"OPENED",1),f(P,"HEADERS_RECEIVED",2),f(P,"LOADING",3),f(P,"DONE",4),void 0!==u&&function(e,s){"object"===l(t)&&t.exports?t.exports=function(){return s(e)}:(e.lottie=function(){return s(e)},e.bodymovin=e.lottie)}(m||{},(function(t){var e="",s=-999999,i=!0,a=[],r=(/^((?!chrome|android).)*safari/i.test(u.userAgent),Math.round,Math.pow),n=Math.sqrt,o=(Math.abs,Math.floor),p=(Math.max,Math.min),f={};!function(){var t,e=["abs","acos","acosh","asin","asinh","atan","atanh","atan2","ceil","cbrt","expm1","clz32","cos","cosh","exp","floor","fround","hypot","imul","log","log1p","log2","log10","max","min","pow","random","round","sign","sin","sinh","sqrt","tan","tanh","trunc","E","LN10","LN2","LOG10E","LOG2E","PI","SQRT1_2","SQRT2"],s=e.length;for(t=0;t<s;t+=1)f[e[t]]=Math[e[t]]}(),f.random=Math.random,f.abs=function(t){if("object"===l(t)&&t.length){var e,s=E(t.length),i=t.length;for(e=0;e<i;e+=1)s[e]=Math.abs(t[e]);return s}return Math.abs(t)};var c=150,m=Math.PI/180;function g(t){t&&Math.round}function v(t,e,s,i){this.type=t,this.currentTime=e,this.totalTime=s,this.direction=i<0?-1:1}function y(t,e,s){this.type=t,this.direction=e<0?-1:1,this.fps=s||0}function _(t,e,s,i,a){this.type=t,this.currentLoop=s,this.totalLoops=e,this.direction=i<0?-1:1,this.fps=a||0}function b(t,e,s){this.type=t,this.firstFrame=e,this.totalFrames=s}function x(t,e){this.type=t,this.target=e}function k(t,e){this.type="renderFrameError",this.nativeError=t,this.currentTime=e}function D(t){this.type="configError",this.nativeError=t}g(!1);var C,S=(C=0,function(){return"__lottie_element_"+ ++C});function w(t,e,s){var i,a,r,n,o,h,l,p;switch(h=s*(1-e),l=s*(1-(o=6*t-(n=Math.floor(6*t)))*e),p=s*(1-(1-o)*e),n%6){case 0:i=s,a=p,r=h;break;case 1:i=l,a=s,r=h;break;case 2:i=h,a=s,r=p;break;case 3:i=h,a=l,r=s;break;case 4:i=p,a=h,r=s;break;case 5:i=s,a=h,r=l}return[i,a,r]}function T(t,e,s){var i,a=Math.max(t,e,s),r=Math.min(t,e,s),n=a-r,o=0===a?0:n/a,h=a/255;switch(a){case r:i=0;break;case t:i=e-s+n*(e<s?6:0),i/=6*n;break;case e:i=s-t+2*n,i/=6*n;break;case s:i=t-e+4*n,i/=6*n}return[i,o,h]}function M(t,e){var s=T(255*t[0],255*t[1],255*t[2]);return s[1]+=e,s[1]>1?s[1]=1:s[1]<=0&&(s[1]=0),w(s[0],s[1],s[2])}function F(t,e){var s=T(255*t[0],255*t[1],255*t[2]);return s[2]+=e,s[2]>1?s[2]=1:s[2]<0&&(s[2]=0),w(s[0],s[1],s[2])}function A(t,e){var s=T(255*t[0],255*t[1],255*t[2]);return s[0]+=e/360,s[0]>1?s[0]-=1:s[0]<0&&(s[0]+=1),w(s[0],s[1],s[2])}function L(){}!function(){var t,e,s=[];for(t=0;t<256;t+=1)e=t.toString(16),s[t]=1==e.length?"0"+e:e}(),L.prototype={triggerEvent:function(t,e){if(this._cbs[t])for(var s=this._cbs[t].length,i=0;i<s;i++)this._cbs[t][i](e)},addEventListener:function(t,e){return this._cbs[t]||(this._cbs[t]=[]),this._cbs[t].push(e),function(){this.removeEventListener(t,e)}.bind(this)},removeEventListener:function(t,e){if(e){if(this._cbs[t]){for(var s=0,i=this._cbs[t].length;s<i;)this._cbs[t][s]===e&&(this._cbs[t].splice(s,1),s-=1,i-=1),s+=1;this._cbs[t].length||(this._cbs[t]=null)}}else this._cbs[t]=null}};var I="function"==typeof Uint8ClampedArray&&"function"==typeof Float32Array?function(t,e){return"float32"===t?new Float32Array(e):"int16"===t?new Int16Array(e):"uint8c"===t?new Uint8ClampedArray(e):void 0}:function(t,e){var s,i=0,a=[];switch(t){case"int16":case"uint8c":s=1;break;default:s=1.1}for(i=0;i<e;i+=1)a.push(s);return a};function E(t){return Array.apply(null,{length:t})}function O(t){return d.createElement(t)}function N(){}N.prototype={addDynamicProperty:function(t){-1===this.dynamicProperties.indexOf(t)&&(this.dynamicProperties.push(t),this.container.addDynamicProperty(this),this._isAnimated=!0)},iterateDynamicProperties:function(){this._mdf=!1;var t,e=this.dynamicProperties.length;for(t=0;t<e;t+=1)this.dynamicProperties[t].getValue(),this.dynamicProperties[t]._mdf&&(this._mdf=!0)},initDynamicPropertyContainer:function(t){this.container=t,this.dynamicProperties=[],this._mdf=!1,this._isAnimated=!1}};var R,z=(R={0:"source-over",1:"multiply",2:"screen",3:"overlay",4:"darken",5:"lighten",6:"color-dodge",7:"color-burn",8:"hard-light",9:"soft-light",10:"difference",11:"exclusion",12:"hue",13:"saturation",14:"color",15:"luminosity"},function(t){return R[t]||""}),V=function(){var t=Math.cos,e=Math.sin,s=Math.tan,i=Math.round;function a(){return this.props[0]=1,this.props[1]=0,this.props[2]=0,this.props[3]=0,this.props[4]=0,this.props[5]=1,this.props[6]=0,this.props[7]=0,this.props[8]=0,this.props[9]=0,this.props[10]=1,this.props[11]=0,this.props[12]=0,this.props[13]=0,this.props[14]=0,this.props[15]=1,this}function r(s){if(0===s)return this;var i=t(s),a=e(s);return this._t(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1)}function n(s){if(0===s)return this;var i=t(s),a=e(s);return this._t(1,0,0,0,0,i,-a,0,0,a,i,0,0,0,0,1)}function o(s){if(0===s)return this;var i=t(s),a=e(s);return this._t(i,0,a,0,0,1,0,0,-a,0,i,0,0,0,0,1)}function h(s){if(0===s)return this;var i=t(s),a=e(s);return this._t(i,-a,0,0,a,i,0,0,0,0,1,0,0,0,0,1)}function l(t,e){return this._t(1,e,t,1,0,0)}function p(t,e){return this.shear(s(t),s(e))}function f(i,a){var r=t(a),n=e(a);return this._t(r,n,0,0,-n,r,0,0,0,0,1,0,0,0,0,1)._t(1,0,0,0,s(i),1,0,0,0,0,1,0,0,0,0,1)._t(r,-n,0,0,n,r,0,0,0,0,1,0,0,0,0,1)}function c(t,e,s){return s||0===s||(s=1),1===t&&1===e&&1===s?this:this._t(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1)}function m(t,e,s,i,a,r,n,o,h,l,p,f,c,m,d,u){return this.props[0]=t,this.props[1]=e,this.props[2]=s,this.props[3]=i,this.props[4]=a,this.props[5]=r,this.props[6]=n,this.props[7]=o,this.props[8]=h,this.props[9]=l,this.props[10]=p,this.props[11]=f,this.props[12]=c,this.props[13]=m,this.props[14]=d,this.props[15]=u,this}function d(t,e,s){return s=s||0,0!==t||0!==e||0!==s?this._t(1,0,0,0,0,1,0,0,0,0,1,0,t,e,s,1):this}function u(t,e,s,i,a,r,n,o,h,l,p,f,c,m,d,u){var g=this.props;if(1===t&&0===e&&0===s&&0===i&&0===a&&1===r&&0===n&&0===o&&0===h&&0===l&&1===p&&0===f)return g[12]=g[12]*t+g[15]*c,g[13]=g[13]*r+g[15]*m,g[14]=g[14]*p+g[15]*d,g[15]=g[15]*u,this._identityCalculated=!1,this;var v=g[0],y=g[1],_=g[2],b=g[3],x=g[4],k=g[5],P=g[6],D=g[7],C=g[8],S=g[9],w=g[10],T=g[11],M=g[12],F=g[13],A=g[14],L=g[15];return g[0]=v*t+y*a+_*h+b*c,g[1]=v*e+y*r+_*l+b*m,g[2]=v*s+y*n+_*p+b*d,g[3]=v*i+y*o+_*f+b*u,g[4]=x*t+k*a+P*h+D*c,g[5]=x*e+k*r+P*l+D*m,g[6]=x*s+k*n+P*p+D*d,g[7]=x*i+k*o+P*f+D*u,g[8]=C*t+S*a+w*h+T*c,g[9]=C*e+S*r+w*l+T*m,g[10]=C*s+S*n+w*p+T*d,g[11]=C*i+S*o+w*f+T*u,g[12]=M*t+F*a+A*h+L*c,g[13]=M*e+F*r+A*l+L*m,g[14]=M*s+F*n+A*p+L*d,g[15]=M*i+F*o+A*f+L*u,this._identityCalculated=!1,this}function g(){return this._identityCalculated||(this._identity=!(1!==this.props[0]||0!==this.props[1]||0!==this.props[2]||0!==this.props[3]||0!==this.props[4]||1!==this.props[5]||0!==this.props[6]||0!==this.props[7]||0!==this.props[8]||0!==this.props[9]||1!==this.props[10]||0!==this.props[11]||0!==this.props[12]||0!==this.props[13]||0!==this.props[14]||1!==this.props[15]),this._identityCalculated=!0),this._identity}function v(t){for(var e=0;e<16;){if(t.props[e]!==this.props[e])return!1;e+=1}return!0}function y(t){var e;for(e=0;e<16;e+=1)t.props[e]=this.props[e]}function _(t){var e;for(e=0;e<16;e+=1)this.props[e]=t[e]}function b(t,e,s){return{x:t*this.props[0]+e*this.props[4]+s*this.props[8]+this.props[12],y:t*this.props[1]+e*this.props[5]+s*this.props[9]+this.props[13],z:t*this.props[2]+e*this.props[6]+s*this.props[10]+this.props[14]}}function x(t,e,s){return t*this.props[0]+e*this.props[4]+s*this.props[8]+this.props[12]}function k(t,e,s){return t*this.props[1]+e*this.props[5]+s*this.props[9]+this.props[13]}function P(t,e,s){return t*this.props[2]+e*this.props[6]+s*this.props[10]+this.props[14]}function D(t){var e=this.props[0]*this.props[5]-this.props[1]*this.props[4],s=this.props[5]/e,i=-this.props[1]/e,a=-this.props[4]/e,r=this.props[0]/e,n=(this.props[4]*this.props[13]-this.props[5]*this.props[12])/e,o=-(this.props[0]*this.props[13]-this.props[1]*this.props[12])/e;return[t[0]*s+t[1]*a+n,t[0]*i+t[1]*r+o,0]}function C(t){var e,s=t.length,i=[];for(e=0;e<s;e+=1)i[e]=D(t[e]);return i}function S(t,e,s){var i=I("float32",6);if(this.isIdentity())i[0]=t[0],i[1]=t[1],i[2]=e[0],i[3]=e[1],i[4]=s[0],i[5]=s[1];else{var a=this.props[0],r=this.props[1],n=this.props[4],o=this.props[5],h=this.props[12],l=this.props[13];i[0]=t[0]*a+t[1]*n+h,i[1]=t[0]*r+t[1]*o+l,i[2]=e[0]*a+e[1]*n+h,i[3]=e[0]*r+e[1]*o+l,i[4]=s[0]*a+s[1]*n+h,i[5]=s[0]*r+s[1]*o+l}return i}function w(t,e,s){return this.isIdentity()?[t,e,s]:[t*this.props[0]+e*this.props[4]+s*this.props[8]+this.props[12],t*this.props[1]+e*this.props[5]+s*this.props[9]+this.props[13],t*this.props[2]+e*this.props[6]+s*this.props[10]+this.props[14]]}function T(t,e){if(this.isIdentity())return t+","+e;var s=this.props;return Math.round(100*(t*s[0]+e*s[4]+s[12]))/100+","+Math.round(100*(t*s[1]+e*s[5]+s[13]))/100}function M(){for(var t=0,e=this.props,s="matrix3d(";t<16;)s+=i(1e4*e[t])/1e4,s+=15===t?")":",",t+=1;return s}function F(t){return t<1e-6&&t>0||t>-1e-6&&t<0?i(1e4*t)/1e4:t}function A(){var t=this.props;return"matrix("+F(t[0])+","+F(t[1])+","+F(t[4])+","+F(t[5])+","+F(t[12])+","+F(t[13])+")"}return function(){this.reset=a,this.rotate=r,this.rotateX=n,this.rotateY=o,this.rotateZ=h,this.skew=p,this.skewFromAxis=f,this.shear=l,this.scale=c,this.setTransform=m,this.translate=d,this.transform=u,this.applyToPoint=b,this.applyToX=x,this.applyToY=k,this.applyToZ=P,this.applyToPointArray=w,this.applyToTriplePoints=S,this.applyToPointStringified=T,this.toCSS=M,this.to2dCSS=A,this.clone=y,this.cloneFromProps=_,this.equals=v,this.inversePoints=C,this.inversePoint=D,this._t=this.transform,this.isIdentity=g,this._identity=!0,this._identityCalculated=!1,this.props=I("float32",16),this.reset()}}();
/*!
         Transformation Matrix v2.0
         (c) Epistemex 2014-2015
         www.epistemex.com
         By Ken Fyrstenberg
         Contributions by leeoniya.
         License: MIT, header required.
         */!function(t,e){var s,i=this,a=256,r="random",n=e.pow(a,6),o=e.pow(2,52),h=2*o,p=255;function f(t){var e,s=t.length,i=this,r=0,n=i.i=i.j=0,o=i.S=[];for(s||(t=[s++]);r<a;)o[r]=r++;for(r=0;r<a;r++)o[r]=o[n=p&n+t[r%s]+(e=o[r])],o[n]=e;i.g=function(t){for(var e,s=0,r=i.i,n=i.j,o=i.S;t--;)e=o[r=p&r+1],s=s*a+o[p&(o[r]=o[n=p&n+e])+(o[n]=e)];return i.i=r,i.j=n,s}}function c(t,e){return e.i=t.i,e.j=t.j,e.S=t.S.slice(),e}function m(t,e){for(var s,i=t+"",a=0;a<i.length;)e[p&a]=p&(s^=19*e[p&a])+i.charCodeAt(a++);return d(e)}function d(t){return String.fromCharCode.apply(0,t)}e.seedrandom=function(p,u,g){var v=[],y=m(function t(e,s){var i,a=[],r=l(e);if(s&&"object"==r)for(i in e)try{a.push(t(e[i],s-1))}catch(t){}return a.length?a:"string"==r?e:e+"\0"}((u=!0===u?{entropy:!0}:u||{}).entropy?[p,d(t)]:null===p?function(){try{s;var e=new Uint8Array(a);return(i.crypto||i.msCrypto).getRandomValues(e),d(e)}catch(e){var r=i.navigator,n=r&&r.plugins;return[+new Date,i,n,i.screen,d(t)]}}():p,3),v),_=new f(v),b=function(){for(var t=_.g(6),e=n,s=0;t<o;)t=(t+s)*a,e*=a,s=_.g(1);for(;t>=h;)t/=2,e/=2,s>>>=1;return(t+s)/e};return b.int32=function(){return 0|_.g(4)},b.quick=function(){return _.g(4)/4294967296},b.double=b,m(d(_.S),t),(u.pass||g||function(t,s,i,a){return a&&(a.S&&c(a,_),t.state=function(){return c(_,{})}),i?(e[r]=t,s):t})(b,y,"global"in u?u.global:this==e,u.state)},m(e.random(),t)}([],f);var q=function(){var t={getBezierEasing:function(t,s,i,a,r){var n=r||("bez_"+t+"_"+s+"_"+i+"_"+a).replace(/\./g,"p");if(e[n])return e[n];var o=new l([t,s,i,a]);return e[n]=o,o}},e={},s=.1,i="function"==typeof Float32Array;function a(t,e){return 1-3*e+3*t}function r(t,e){return 3*e-6*t}function n(t){return 3*t}function o(t,e,s){return((a(e,s)*t+r(e,s))*t+n(e))*t}function h(t,e,s){return 3*a(e,s)*t*t+2*r(e,s)*t+n(e)}function l(t){this._p=t,this._mSampleValues=i?new Float32Array(11):new Array(11),this._precomputed=!1,this.get=this.get.bind(this)}return l.prototype={get:function(t){var e=this._p[0],s=this._p[1],i=this._p[2],a=this._p[3];return this._precomputed||this._precompute(),e===s&&i===a?t:0===t?0:1===t?1:o(this._getTForX(t),s,a)},_precompute:function(){var t=this._p[0],e=this._p[1],s=this._p[2],i=this._p[3];this._precomputed=!0,t===e&&s===i||this._calcSampleValues()},_calcSampleValues:function(){for(var t=this._p[0],e=this._p[2],i=0;i<11;++i)this._mSampleValues[i]=o(i*s,t,e)},_getTForX:function(t){for(var e=this._p[0],i=this._p[2],a=this._mSampleValues,r=0,n=1;10!==n&&a[n]<=t;++n)r+=s;var l=r+(t-a[--n])/(a[n+1]-a[n])*s,p=h(l,e,i);return p>=.001?function(t,e,s,i){for(var a=0;a<4;++a){var r=h(e,s,i);if(0===r)return e;e-=(o(e,s,i)-t)/r}return e}(t,l,e,i):0===p?l:function(t,e,s,i,a){var r,n,h=0;do{(r=o(n=e+(s-e)/2,i,a)-t)>0?s=n:e=n}while(Math.abs(r)>1e-7&&++h<10);return n}(t,r,r+s,e,i)}},t}();function j(t,e){var s,i,a=t.length;for(s=0;s<a;s+=1)for(var r in i=t[s].prototype)i.hasOwnProperty(r)&&(e.prototype[r]=i[r])}!function(){for(var e=0,s=["ms","moz","webkit","o"],i=0;i<s.length&&!t.requestAnimationFrame;++i)t.requestAnimationFrame=t[s[i]+"RequestAnimationFrame"],t.cancelAnimationFrame=t[s[i]+"CancelAnimationFrame"]||t[s[i]+"CancelRequestAnimationFrame"];t.requestAnimationFrame||(t.requestAnimationFrame=function(t,s){var i=(new Date).getTime(),a=Math.max(0,16-(i-e)),r=setTimeout((function(){t(i+a)}),a);return e=i+a,r}),t.cancelAnimationFrame||(t.cancelAnimationFrame=function(t){clearTimeout(t)})}();var W=function(){function t(t,e,s,i,a,r){var n=t*i+e*a+s*r-a*i-r*t-s*e;return n>-.001&&n<.001}Math;var e=function(t,e,s,i){var a,o,h,l,p,f,m=c,d=0,u=[],g=[],v=bt.newElement();for(h=s.length,a=0;a<m;a+=1){for(p=a/(m-1),f=0,o=0;o<h;o+=1)l=r(1-p,3)*t[o]+3*r(1-p,2)*p*s[o]+3*(1-p)*r(p,2)*i[o]+r(p,3)*e[o],u[o]=l,null!==g[o]&&(f+=r(u[o]-g[o],2)),g[o]=u[o];f&&(d+=f=n(f)),v.percents[a]=p,v.lengths[a]=d}return v.addedLength=d,v};function s(t){this.segmentLength=0,this.points=new Array(t)}function i(t,e){this.partialLength=t,this.point=e}var a,h=(a={},function(e,o,h,l){var p=(e[0]+"_"+e[1]+"_"+o[0]+"_"+o[1]+"_"+h[0]+"_"+h[1]+"_"+l[0]+"_"+l[1]).replace(/\./g,"p");if(!a[p]){var f,m,d,u,g,v,y,_=c,b=0,x=null;2===e.length&&(e[0]!=o[0]||e[1]!=o[1])&&t(e[0],e[1],o[0],o[1],e[0]+h[0],e[1]+h[1])&&t(e[0],e[1],o[0],o[1],o[0]+l[0],o[1]+l[1])&&(_=2);var k=new s(_);for(d=h.length,f=0;f<_;f+=1){for(y=E(d),g=f/(_-1),v=0,m=0;m<d;m+=1)u=r(1-g,3)*e[m]+3*r(1-g,2)*g*(e[m]+h[m])+3*(1-g)*r(g,2)*(o[m]+l[m])+r(g,3)*o[m],y[m]=u,null!==x&&(v+=r(y[m]-x[m],2));b+=v=n(v),k.points[f]=new i(v,y),x=y}k.segmentLength=b,a[p]=k}return a[p]});function l(t,e){var s=e.percents,i=e.lengths,a=s.length,r=o((a-1)*t),n=t*e.addedLength,h=0;if(r===a-1||0===r||n===i[r])return s[r];for(var l=i[r]>n?-1:1,p=!0;p;)if(i[r]<=n&&i[r+1]>n?(h=(n-i[r])/(i[r+1]-i[r]),p=!1):r+=l,r<0||r>=a-1){if(r===a-1)return s[r];p=!1}return s[r]+(s[r+1]-s[r])*h}var p=I("float32",8);return{getSegmentsLength:function(t){var s,i=_t.newElement(),a=t.c,r=t.v,n=t.o,o=t.i,h=t._length,l=i.lengths,p=0;for(s=0;s<h-1;s+=1)l[s]=e(r[s],r[s+1],n[s],o[s+1]),p+=l[s].addedLength;return a&&h&&(l[s]=e(r[s],r[0],n[s],o[0]),p+=l[s].addedLength),i.totalLength=p,i},getNewSegment:function(t,e,s,i,a,r,n){var o,h=l(a=a<0?0:a>1?1:a,n),f=l(r=r>1?1:r,n),c=t.length,m=1-h,d=1-f,u=m*m*m,g=h*m*m*3,v=h*h*m*3,y=h*h*h,_=m*m*d,b=h*m*d+m*h*d+m*m*f,x=h*h*d+m*h*f+h*m*f,k=h*h*f,P=m*d*d,D=h*d*d+m*f*d+m*d*f,C=h*f*d+m*f*f+h*d*f,S=h*f*f,w=d*d*d,T=f*d*d+d*f*d+d*d*f,M=f*f*d+d*f*f+f*d*f,F=f*f*f;for(o=0;o<c;o+=1)p[4*o]=Math.round(1e3*(u*t[o]+g*s[o]+v*i[o]+y*e[o]))/1e3,p[4*o+1]=Math.round(1e3*(_*t[o]+b*s[o]+x*i[o]+k*e[o]))/1e3,p[4*o+2]=Math.round(1e3*(P*t[o]+D*s[o]+C*i[o]+S*e[o]))/1e3,p[4*o+3]=Math.round(1e3*(w*t[o]+T*s[o]+M*i[o]+F*e[o]))/1e3;return p},getPointInSegment:function(t,e,s,i,a,r){var n=l(a,r),o=1-n;return[Math.round(1e3*(o*o*o*t[0]+(n*o*o+o*n*o+o*o*n)*s[0]+(n*n*o+o*n*n+n*o*n)*i[0]+n*n*n*e[0]))/1e3,Math.round(1e3*(o*o*o*t[1]+(n*o*o+o*n*o+o*o*n)*s[1]+(n*n*o+o*n*n+n*o*n)*i[1]+n*n*n*e[1]))/1e3]},buildBezierData:h,pointOnLine2D:t,pointOnLine3D:function(e,s,i,a,r,n,o,h,l){if(0===i&&0===n&&0===l)return t(e,s,a,r,o,h);var p,f=Math.sqrt(Math.pow(a-e,2)+Math.pow(r-s,2)+Math.pow(n-i,2)),c=Math.sqrt(Math.pow(o-e,2)+Math.pow(h-s,2)+Math.pow(l-i,2)),m=Math.sqrt(Math.pow(o-a,2)+Math.pow(h-r,2)+Math.pow(l-n,2));return(p=f>c?f>m?f-c-m:m-c-f:m>c?m-c-f:c-f-m)>-1e-4&&p<1e-4}}}(),B=function(){function t(t,e){for(var s=0,i=e.length;s<i;){if(e[s].id===t)return e[s].layers.__used?JSON.parse(JSON.stringify(e[s].layers)):(e[s].layers.__used=!0,e[s].layers);s+=1}}function e(t){var i,a,r;for(i=t.length-1;i>=0;i-=1)if("sh"==t[i].ty)if(t[i].ks.k.i)s(t[i].ks.k);else for(r=t[i].ks.k.length,a=0;a<r;a+=1)t[i].ks.k[a].s&&s(t[i].ks.k[a].s[0]),t[i].ks.k[a].e&&s(t[i].ks.k[a].e[0]);else"gr"==t[i].ty&&e(t[i].it)}function s(t){var e,s=t.i.length;for(e=0;e<s;e+=1)t.i[e][0]+=t.v[e][0],t.i[e][1]+=t.v[e][1],t.o[e][0]+=t.v[e][0],t.o[e][1]+=t.v[e][1]}function i(t,e){var s=e?e.split("."):[100,100,100];return t[0]>s[0]||!(s[0]>t[0])&&(t[1]>s[1]||!(s[1]>t[1])&&(t[2]>s[2]||!(s[2]>t[2])&&void 0))}var a,r=function(){var t=[4,4,14];function e(t){var e,s,i,a=t.length;for(e=0;e<a;e+=1)5===t[e].ty&&(void 0,i=(s=t[e]).t.d,s.t.d={k:[{s:i,t:0}]})}return function(s){if(i(t,s.v)&&(e(s.layers),s.assets)){var a,r=s.assets.length;for(a=0;a<r;a+=1)s.assets[a].layers&&e(s.assets[a].layers)}}}(),n=(a=[4,7,99],function(t){if(t.chars&&!i(a,t.v)){var e,r,n,o,h,l=t.chars.length;for(e=0;e<l;e+=1)if(t.chars[e].data&&t.chars[e].data.shapes)for(n=(h=t.chars[e].data.shapes[0].it).length,r=0;r<n;r+=1)(o=h[r].ks.k).__converted||(s(h[r].ks.k),o.__converted=!0)}}),o=function(){var t=[4,1,9];function e(t){var s,i,a,r=t.length;for(s=0;s<r;s+=1)if("gr"===t[s].ty)e(t[s].it);else if("fl"===t[s].ty||"st"===t[s].ty)if(t[s].c.k&&t[s].c.k[0].i)for(a=t[s].c.k.length,i=0;i<a;i+=1)t[s].c.k[i].s&&(t[s].c.k[i].s[0]/=255,t[s].c.k[i].s[1]/=255,t[s].c.k[i].s[2]/=255,t[s].c.k[i].s[3]/=255),t[s].c.k[i].e&&(t[s].c.k[i].e[0]/=255,t[s].c.k[i].e[1]/=255,t[s].c.k[i].e[2]/=255,t[s].c.k[i].e[3]/=255);else t[s].c.k[0]/=255,t[s].c.k[1]/=255,t[s].c.k[2]/=255,t[s].c.k[3]/=255}function s(t){var s,i=t.length;for(s=0;s<i;s+=1)4===t[s].ty&&e(t[s].shapes)}return function(e){if(i(t,e.v)&&(s(e.layers),e.assets)){var a,r=e.assets.length;for(a=0;a<r;a+=1)e.assets[a].layers&&s(e.assets[a].layers)}}}(),h=function(){var t=[4,4,18];function e(t){var s,i,a;for(s=t.length-1;s>=0;s-=1)if("sh"==t[s].ty)if(t[s].ks.k.i)t[s].ks.k.c=t[s].closed;else for(a=t[s].ks.k.length,i=0;i<a;i+=1)t[s].ks.k[i].s&&(t[s].ks.k[i].s[0].c=t[s].closed),t[s].ks.k[i].e&&(t[s].ks.k[i].e[0].c=t[s].closed);else"gr"==t[s].ty&&e(t[s].it)}function s(t){var s,i,a,r,n,o,h=t.length;for(i=0;i<h;i+=1){if((s=t[i]).hasMask){var l=s.masksProperties;for(r=l.length,a=0;a<r;a+=1)if(l[a].pt.k.i)l[a].pt.k.c=l[a].cl;else for(o=l[a].pt.k.length,n=0;n<o;n+=1)l[a].pt.k[n].s&&(l[a].pt.k[n].s[0].c=l[a].cl),l[a].pt.k[n].e&&(l[a].pt.k[n].e[0].c=l[a].cl)}4===s.ty&&e(s.shapes)}}return function(e){if(i(t,e.v)&&(s(e.layers),e.assets)){var a,r=e.assets.length;for(a=0;a<r;a+=1)e.assets[a].layers&&s(e.assets[a].layers)}}}();function l(t,e){0!==t.t.a.length||"m"in t.t.p||(t.singleShape=!0)}return{completeData:function(i,a){i.__complete||(o(i),r(i),n(i),h(i),function i(a,r,n){var o,h,p,f,c,m,d=a.length;for(h=0;h<d;h+=1)if("ks"in(o=a[h])&&!o.completed){if(o.completed=!0,o.tt&&(a[h-1].td=o.tt),o.hasMask){var u=o.masksProperties;for(f=u.length,p=0;p<f;p+=1)if(u[p].pt.k.i)s(u[p].pt.k);else for(m=u[p].pt.k.length,c=0;c<m;c+=1)u[p].pt.k[c].s&&s(u[p].pt.k[c].s[0]),u[p].pt.k[c].e&&s(u[p].pt.k[c].e[0])}0===o.ty?(o.layers=t(o.refId,r),i(o.layers,r,n)):4===o.ty?e(o.shapes):5==o.ty&&l(o)}}(i.layers,i.assets,a),i.__complete=!0)}}}(),H=function(){var t={w:0,size:0,shapes:[]},e=[];function s(t,e){var s=O("span");s.style.fontFamily=e;var i=O("span");i.innerHTML="giItT1WQy@!-/#",s.style.position="absolute",s.style.left="-10000px",s.style.top="-10000px",s.style.fontSize="300px",s.style.fontVariant="normal",s.style.fontStyle="normal",s.style.fontWeight="normal",s.style.letterSpacing="0",s.appendChild(i),d.body.appendChild(s);var a=i.offsetWidth;return i.style.fontFamily=t+", "+e,{node:i,w:a,parent:s}}function i(t,e){var s=createNS("text");return s.style.fontSize="100px",s.setAttribute("font-family",e.fFamily),s.setAttribute("font-style",e.fStyle),s.setAttribute("font-weight",e.fWeight),s.textContent="1",e.fClass?(s.style.fontFamily="inherit",s.setAttribute("class",e.fClass)):s.style.fontFamily=e.fFamily,t.appendChild(s),O("canvas").getContext("2d").font=e.fWeight+" "+e.fStyle+" 100px "+e.fFamily,s}e=e.concat([2304,2305,2306,2307,2362,2363,2364,2364,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2387,2388,2389,2390,2391,2402,2403]);var a=function(){this.fonts=[],this.chars=null,this.typekitLoaded=0,this.isLoaded=!1,this.initTime=Date.now()};return a.getCombinedCharacterCodes=function(){return e},a.prototype.addChars=function(t){if(t){this.chars||(this.chars=[]);var e,s,i,a=t.length,r=this.chars.length;for(e=0;e<a;e+=1){for(s=0,i=!1;s<r;)this.chars[s].style===t[e].style&&this.chars[s].fFamily===t[e].fFamily&&this.chars[s].ch===t[e].ch&&(i=!0),s+=1;i||(this.chars.push(t[e]),r+=1)}}},a.prototype.addFonts=function(t,e){if(t){if(this.chars)return this.isLoaded=!0,void(this.fonts=t.list);var a,r=t.list,n=r.length,o=n;for(a=0;a<n;a+=1){var h,l,p=!0;if(r[a].loaded=!1,r[a].monoCase=s(r[a].fFamily,"monospace"),r[a].sansCase=s(r[a].fFamily,"sans-serif"),r[a].fPath){if("p"===r[a].fOrigin||3===r[a].origin){if((h=d.querySelectorAll('style[f-forigin="p"][f-family="'+r[a].fFamily+'"], style[f-origin="3"][f-family="'+r[a].fFamily+'"]')).length>0&&(p=!1),p){var f=O("style");f.setAttribute("f-forigin",r[a].fOrigin),f.setAttribute("f-origin",r[a].origin),f.setAttribute("f-family",r[a].fFamily),f.type="text/css",f.innerHTML="@font-face {font-family: "+r[a].fFamily+"; font-style: normal; src: url('"+r[a].fPath+"');}",e.appendChild(f)}}else if("g"===r[a].fOrigin||1===r[a].origin){for(h=d.querySelectorAll('link[f-forigin="g"], link[f-origin="1"]'),l=0;l<h.length;l++)-1!==h[l].href.indexOf(r[a].fPath)&&(p=!1);if(p){var c=O("link");c.setAttribute("f-forigin",r[a].fOrigin),c.setAttribute("f-origin",r[a].origin),c.type="text/css",c.rel="stylesheet",c.href=r[a].fPath,d.body.appendChild(c)}}else if("t"===r[a].fOrigin||2===r[a].origin){for(h=d.querySelectorAll('script[f-forigin="t"], script[f-origin="2"]'),l=0;l<h.length;l++)r[a].fPath===h[l].src&&(p=!1);if(p){var m=O("link");m.setAttribute("f-forigin",r[a].fOrigin),m.setAttribute("f-origin",r[a].origin),m.setAttribute("rel","stylesheet"),m.setAttribute("href",r[a].fPath),e.appendChild(m)}}}else r[a].loaded=!0,o-=1;r[a].helper=i(e,r[a]),r[a].cache={},this.fonts.push(r[a])}0===o?this.isLoaded=!0:setTimeout(this.checkLoadedFonts.bind(this),100)}else this.isLoaded=!0},a.prototype.getCharData=function(e,s,i){for(var a=0,r=this.chars.length;a<r;){if(this.chars[a].ch===e&&this.chars[a].style===s&&this.chars[a].fFamily===i)return this.chars[a];a+=1}return("string"==typeof e&&13!==e.charCodeAt(0)||!e)&&console&&console.warn&&console.warn("Missing character from exported characters list: ",e,s,i),t},a.prototype.getFontByName=function(t){for(var e=0,s=this.fonts.length;e<s;){if(this.fonts[e].fName===t)return this.fonts[e];e+=1}return this.fonts[0]},a.prototype.measureText=function(t,e,s){var i=this.getFontByName(e),a=t.charCodeAt(0);return i.cache[a+1]*s},a.prototype.checkLoadedFonts=function(){var t,e,s,i=this.fonts.length,a=i;for(t=0;t<i;t+=1)this.fonts[t].loaded?a-=1:"n"===this.fonts[t].fOrigin||0===this.fonts[t].origin?this.fonts[t].loaded=!0:(e=this.fonts[t].monoCase.node,s=this.fonts[t].monoCase.w,e.offsetWidth!==s?(a-=1,this.fonts[t].loaded=!0):(e=this.fonts[t].sansCase.node,s=this.fonts[t].sansCase.w,e.offsetWidth!==s&&(a-=1,this.fonts[t].loaded=!0)),this.fonts[t].loaded&&(this.fonts[t].sansCase.parent.parentNode.removeChild(this.fonts[t].sansCase.parent),this.fonts[t].monoCase.parent.parentNode.removeChild(this.fonts[t].monoCase.parent)));0!==a&&Date.now()-this.initTime<5e3?setTimeout(this.checkLoadedFonts.bind(this),20):setTimeout(function(){this.isLoaded=!0}.bind(this),0)},a.prototype.loaded=function(){return this.isLoaded},a}(),X=function(){var t=s,e=Math.abs;function i(t,e){var s,i=this.offsetTime;"multidimensional"===this.propType&&(s=I("float32",this.pv.length));for(var r,n,o,h,l,p,f,c,d=e.lastIndex,u=d,g=this.keyframes.length-1,v=!0;v;){if(r=this.keyframes[u],n=this.keyframes[u+1],u===g-1&&t>=n.t-i){r.h&&(r=n),d=0;break}if(n.t-i>t){d=u;break}u<g-1?u+=1:(d=0,v=!1)}var y,_=n.t-i,b=r.t-i;if(r.to){r.bezierData||(r.bezierData=W.buildBezierData(r.s,n.s||r.e,r.to,r.ti));var x=r.bezierData;if(t>=_||t<b){var k=t>=_?x.points.length-1:0;for(h=x.points[k].point.length,o=0;o<h;o+=1)s[o]=x.points[k].point[o]}else{r.__fnct?c=r.__fnct:(c=q.getBezierEasing(r.o.x,r.o.y,r.i.x,r.i.y,r.n).get,r.__fnct=c),l=c((t-b)/(_-b));var P,D=x.segmentLength*l,C=e.lastFrame<t&&e._lastKeyframeIndex===u?e._lastAddedLength:0;for(f=e.lastFrame<t&&e._lastKeyframeIndex===u?e._lastPoint:0,v=!0,p=x.points.length;v;){if(C+=x.points[f].partialLength,0===D||0===l||f===x.points.length-1){for(h=x.points[f].point.length,o=0;o<h;o+=1)s[o]=x.points[f].point[o];break}if(D>=C&&D<C+x.points[f+1].partialLength){for(P=(D-C)/x.points[f+1].partialLength,h=x.points[f].point.length,o=0;o<h;o+=1)s[o]=x.points[f].point[o]+(x.points[f+1].point[o]-x.points[f].point[o])*P;break}f<p-1?f+=1:v=!1}e._lastPoint=f,e._lastAddedLength=C-x.points[f].partialLength,e._lastKeyframeIndex=u}}else{var S,w,T,M,F;if(g=r.s.length,y=n.s||r.e,this.sh&&1!==r.h)t>=_?(s[0]=y[0],s[1]=y[1],s[2]=y[2]):t<=b?(s[0]=r.s[0],s[1]=r.s[1],s[2]=r.s[2]):function(t,e){var s=e[0],i=e[1],a=e[2],r=e[3],n=Math.atan2(2*i*r-2*s*a,1-2*i*i-2*a*a),o=Math.asin(2*s*i+2*a*r),h=Math.atan2(2*s*r-2*i*a,1-2*s*s-2*a*a);t[0]=n/m,t[1]=o/m,t[2]=h/m}(s,function(t,e,s){var i,a,r,n,o,h=[],l=t[0],p=t[1],f=t[2],c=t[3],m=e[0],d=e[1],u=e[2],g=e[3];return(a=l*m+p*d+f*u+c*g)<0&&(a=-a,m=-m,d=-d,u=-u,g=-g),1-a>1e-6?(i=Math.acos(a),r=Math.sin(i),n=Math.sin((1-s)*i)/r,o=Math.sin(s*i)/r):(n=1-s,o=s),h[0]=n*l+o*m,h[1]=n*p+o*d,h[2]=n*f+o*u,h[3]=n*c+o*g,h}(a(r.s),a(y),(t-b)/(_-b)));else for(u=0;u<g;u+=1)1!==r.h&&(t>=_?l=1:t<b?l=0:(r.o.x.constructor===Array?(r.__fnct||(r.__fnct=[]),r.__fnct[u]?c=r.__fnct[u]:(S=void 0===r.o.x[u]?r.o.x[0]:r.o.x[u],w=void 0===r.o.y[u]?r.o.y[0]:r.o.y[u],T=void 0===r.i.x[u]?r.i.x[0]:r.i.x[u],M=void 0===r.i.y[u]?r.i.y[0]:r.i.y[u],c=q.getBezierEasing(S,w,T,M).get,r.__fnct[u]=c)):r.__fnct?c=r.__fnct:(S=r.o.x,w=r.o.y,T=r.i.x,M=r.i.y,c=q.getBezierEasing(S,w,T,M).get,r.__fnct=c),l=c((t-b)/(_-b)))),y=n.s||r.e,F=1===r.h?r.s[u]:r.s[u]+(y[u]-r.s[u])*l,"multidimensional"===this.propType?s[u]=F:s=F}return e.lastIndex=d,s}function a(t){var e=t[0]*m,s=t[1]*m,i=t[2]*m,a=Math.cos(e/2),r=Math.cos(s/2),n=Math.cos(i/2),o=Math.sin(e/2),h=Math.sin(s/2),l=Math.sin(i/2);return[o*h*n+a*r*l,o*r*n+a*h*l,a*h*n-o*r*l,a*r*n-o*h*l]}function r(){var e=this.comp.renderedFrame-this.offsetTime,s=this.keyframes[0].t-this.offsetTime,i=this.keyframes[this.keyframes.length-1].t-this.offsetTime;if(!(e===this._caching.lastFrame||this._caching.lastFrame!==t&&(this._caching.lastFrame>=i&&e>=i||this._caching.lastFrame<s&&e<s))){this._caching.lastFrame>=e&&(this._caching._lastKeyframeIndex=-1,this._caching.lastIndex=0);var a=this.interpolateValue(e,this._caching);this.pv=a}return this._caching.lastFrame=e,this.pv}function n(t){var s;if("unidimensional"===this.propType)s=t*this.mult,e(this.v-s)>1e-5&&(this.v=s,this._mdf=!0);else for(var i=0,a=this.v.length;i<a;)s=t[i]*this.mult,e(this.v[i]-s)>1e-5&&(this.v[i]=s,this._mdf=!0),i+=1}function o(){if(this.elem.globalData.frameId!==this.frameId&&this.effectsSequence.length)if(this.lock)this.setVValue(this.pv);else{this.lock=!0,this._mdf=this._isFirstFrame;var t,e=this.effectsSequence.length,s=this.kf?this.pv:this.data.k;for(t=0;t<e;t+=1)s=this.effectsSequence[t](s);this.setVValue(s),this._isFirstFrame=!1,this.lock=!1,this.frameId=this.elem.globalData.frameId}}function h(t){this.effectsSequence.push(t),this.container.addDynamicProperty(this)}function l(t,e,s,i){this.propType="unidimensional",this.mult=s||1,this.data=e,this.v=s?e.k*s:e.k,this.pv=e.k,this._mdf=!1,this.elem=t,this.container=i,this.comp=t.comp,this.k=!1,this.kf=!1,this.vel=0,this.effectsSequence=[],this._isFirstFrame=!0,this.getValue=o,this.setVValue=n,this.addEffect=h}function p(t,e,s,i){this.propType="multidimensional",this.mult=s||1,this.data=e,this._mdf=!1,this.elem=t,this.container=i,this.comp=t.comp,this.k=!1,this.kf=!1,this.frameId=-1;var a,r=e.k.length;for(this.v=I("float32",r),this.pv=I("float32",r),I("float32",r),this.vel=I("float32",r),a=0;a<r;a+=1)this.v[a]=e.k[a]*this.mult,this.pv[a]=e.k[a];this._isFirstFrame=!0,this.effectsSequence=[],this.getValue=o,this.setVValue=n,this.addEffect=h}function f(e,s,a,l){this.propType="unidimensional",this.keyframes=s.k,this.offsetTime=e.data.st,this.frameId=-1,this._caching={lastFrame:t,lastIndex:0,value:0,_lastKeyframeIndex:-1},this.k=!0,this.kf=!0,this.data=s,this.mult=a||1,this.elem=e,this.container=l,this.comp=e.comp,this.v=t,this.pv=t,this._isFirstFrame=!0,this.getValue=o,this.setVValue=n,this.interpolateValue=i,this.effectsSequence=[r.bind(this)],this.addEffect=h}function c(e,s,a,l){this.propType="multidimensional";var p,f,c,m,d,u=s.k.length;for(p=0;p<u-1;p+=1)s.k[p].to&&s.k[p].s&&s.k[p].e&&(f=s.k[p].s,c=s.k[p].e,m=s.k[p].to,d=s.k[p].ti,(2===f.length&&(f[0]!==c[0]||f[1]!==c[1])&&W.pointOnLine2D(f[0],f[1],c[0],c[1],f[0]+m[0],f[1]+m[1])&&W.pointOnLine2D(f[0],f[1],c[0],c[1],c[0]+d[0],c[1]+d[1])||3===f.length&&(f[0]!==c[0]||f[1]!==c[1]||f[2]!==c[2])&&W.pointOnLine3D(f[0],f[1],f[2],c[0],c[1],c[2],f[0]+m[0],f[1]+m[1],f[2]+m[2])&&W.pointOnLine3D(f[0],f[1],f[2],c[0],c[1],c[2],c[0]+d[0],c[1]+d[1],c[2]+d[2]))&&(s.k[p].to=null,s.k[p].ti=null),f[0]===c[0]&&f[1]===c[1]&&0===m[0]&&0===m[1]&&0===d[0]&&0===d[1]&&(2===f.length||f[2]===c[2]&&0===m[2]&&0===d[2])&&(s.k[p].to=null,s.k[p].ti=null));this.effectsSequence=[r.bind(this)],this.keyframes=s.k,this.offsetTime=e.data.st,this.k=!0,this.kf=!0,this._isFirstFrame=!0,this.mult=a||1,this.elem=e,this.container=l,this.comp=e.comp,this.getValue=o,this.setVValue=n,this.interpolateValue=i,this.frameId=-1;var g=s.k[0].s.length;for(this.v=I("float32",g),this.pv=I("float32",g),p=0;p<g;p+=1)this.v[p]=t,this.pv[p]=t;this._caching={lastFrame:t,lastIndex:0,value:I("float32",g)},this.addEffect=h}return{getProp:function(t,e,s,i,a){var r;if(e.k.length)if("number"==typeof e.k[0])r=new p(t,e,i,a);else switch(s){case 0:r=new f(t,e,i,a);break;case 1:r=new c(t,e,i,a)}else r=new l(t,e,i,a);return r.effectsSequence.length&&a.addDynamicProperty(r),r}}}(),Y=function(){function t(t,e,s){if(this.elem=t,this.frameId=-1,this.propType="transform",this.data=e,this.v=new V,this.pre=new V,this.appliedTransformations=0,this.initDynamicPropertyContainer(s||t),e.p&&e.p.s?(this.px=X.getProp(t,e.p.x,0,0,this),this.py=X.getProp(t,e.p.y,0,0,this),e.p.z&&(this.pz=X.getProp(t,e.p.z,0,0,this))):this.p=X.getProp(t,e.p||{k:[0,0,0]},1,0,this),e.rx){if(this.rx=X.getProp(t,e.rx,0,m,this),this.ry=X.getProp(t,e.ry,0,m,this),this.rz=X.getProp(t,e.rz,0,m,this),e.or.k[0].ti){var i,a=e.or.k.length;for(i=0;i<a;i+=1)e.or.k[i].to=e.or.k[i].ti=null}this.or=X.getProp(t,e.or,1,m,this),this.or.sh=!0}else this.r=X.getProp(t,e.r||{k:0},0,m,this);e.sk&&(this.sk=X.getProp(t,e.sk,0,m,this),this.sa=X.getProp(t,e.sa,0,m,this)),this.a=X.getProp(t,e.a||{k:[0,0,0]},1,0,this),this.s=X.getProp(t,e.s||{k:[100,100,100]},1,.01,this),e.o?this.o=X.getProp(t,e.o,0,.01,t):this.o={_mdf:!1,v:1},this._isDirty=!0,this.dynamicProperties.length||this.getValue(!0)}return t.prototype={applyToMatrix:function(t){var e=this._mdf;this.iterateDynamicProperties(),this._mdf=this._mdf||e,this.a&&t.translate(-this.a.v[0],-this.a.v[1],this.a.v[2]),this.s&&t.scale(this.s.v[0],this.s.v[1],this.s.v[2]),this.sk&&t.skewFromAxis(-this.sk.v,this.sa.v),this.r?t.rotate(-this.r.v):t.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]),this.data.p.s?this.data.p.z?t.translate(this.px.v,this.py.v,-this.pz.v):t.translate(this.px.v,this.py.v,0):t.translate(this.p.v[0],this.p.v[1],-this.p.v[2])},getValue:function(t){if(this.elem.globalData.frameId!==this.frameId){if(this._isDirty&&(this.precalculateMatrix(),this._isDirty=!1),this.iterateDynamicProperties(),this._mdf||t){if(this.v.cloneFromProps(this.pre.props),this.appliedTransformations<1&&this.v.translate(-this.a.v[0],-this.a.v[1],this.a.v[2]),this.appliedTransformations<2&&this.v.scale(this.s.v[0],this.s.v[1],this.s.v[2]),this.sk&&this.appliedTransformations<3&&this.v.skewFromAxis(-this.sk.v,this.sa.v),this.r&&this.appliedTransformations<4?this.v.rotate(-this.r.v):!this.r&&this.appliedTransformations<4&&this.v.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]),this.autoOriented){var e,s,i=this.elem.globalData.frameRate;if(this.p&&this.p.keyframes&&this.p.getValueAtTime)this.p._caching.lastFrame+this.p.offsetTime<=this.p.keyframes[0].t?(e=this.p.getValueAtTime((this.p.keyframes[0].t+.01)/i,0),s=this.p.getValueAtTime(this.p.keyframes[0].t/i,0)):this.p._caching.lastFrame+this.p.offsetTime>=this.p.keyframes[this.p.keyframes.length-1].t?(e=this.p.getValueAtTime(this.p.keyframes[this.p.keyframes.length-1].t/i,0),s=this.p.getValueAtTime((this.p.keyframes[this.p.keyframes.length-1].t-.05)/i,0)):(e=this.p.pv,s=this.p.getValueAtTime((this.p._caching.lastFrame+this.p.offsetTime-.01)/i,this.p.offsetTime));else if(this.px&&this.px.keyframes&&this.py.keyframes&&this.px.getValueAtTime&&this.py.getValueAtTime){e=[],s=[];var a=this.px,r=this.py;a._caching.lastFrame+a.offsetTime<=a.keyframes[0].t?(e[0]=a.getValueAtTime((a.keyframes[0].t+.01)/i,0),e[1]=r.getValueAtTime((r.keyframes[0].t+.01)/i,0),s[0]=a.getValueAtTime(a.keyframes[0].t/i,0),s[1]=r.getValueAtTime(r.keyframes[0].t/i,0)):a._caching.lastFrame+a.offsetTime>=a.keyframes[a.keyframes.length-1].t?(e[0]=a.getValueAtTime(a.keyframes[a.keyframes.length-1].t/i,0),e[1]=r.getValueAtTime(r.keyframes[r.keyframes.length-1].t/i,0),s[0]=a.getValueAtTime((a.keyframes[a.keyframes.length-1].t-.01)/i,0),s[1]=r.getValueAtTime((r.keyframes[r.keyframes.length-1].t-.01)/i,0)):(e=[a.pv,r.pv],s[0]=a.getValueAtTime((a._caching.lastFrame+a.offsetTime-.01)/i,a.offsetTime),s[1]=r.getValueAtTime((r._caching.lastFrame+r.offsetTime-.01)/i,r.offsetTime))}this.v.rotate(-Math.atan2(e[1]-s[1],e[0]-s[0]))}this.data.p&&this.data.p.s?this.data.p.z?this.v.translate(this.px.v,this.py.v,-this.pz.v):this.v.translate(this.px.v,this.py.v,0):this.v.translate(this.p.v[0],this.p.v[1],-this.p.v[2])}this.frameId=this.elem.globalData.frameId}},precalculateMatrix:function(){if(!this.a.k&&(this.pre.translate(-this.a.v[0],-this.a.v[1],this.a.v[2]),this.appliedTransformations=1,!this.s.effectsSequence.length)){if(this.pre.scale(this.s.v[0],this.s.v[1],this.s.v[2]),this.appliedTransformations=2,this.sk){if(this.sk.effectsSequence.length||this.sa.effectsSequence.length)return;this.pre.skewFromAxis(-this.sk.v,this.sa.v),this.appliedTransformations=3}if(this.r){if(this.r.effectsSequence.length)return;this.pre.rotate(-this.r.v),this.appliedTransformations=4}else this.rz.effectsSequence.length||this.ry.effectsSequence.length||this.rx.effectsSequence.length||this.or.effectsSequence.length||(this.pre.rotateZ(-this.rz.v).rotateY(this.ry.v).rotateX(this.rx.v).rotateZ(-this.or.v[2]).rotateY(this.or.v[1]).rotateX(this.or.v[0]),this.appliedTransformations=4)}},autoOrient:function(){}},j([N],t),t.prototype.addDynamicProperty=function(t){this._addDynamicProperty(t),this.elem.addDynamicProperty(t),this._isDirty=!0},t.prototype._addDynamicProperty=N.prototype.addDynamicProperty,{getTransformProperty:function(e,s,i){return new t(e,s,i)}}}();function G(){this.c=!1,this._length=0,this._maxLength=8,this.v=E(this._maxLength),this.o=E(this._maxLength),this.i=E(this._maxLength)}G.prototype.setPathData=function(t,e){this.c=t,this.setLength(e);for(var s=0;s<e;)this.v[s]=gt.newElement(),this.o[s]=gt.newElement(),this.i[s]=gt.newElement(),s+=1},G.prototype.setLength=function(t){for(;this._maxLength<t;)this.doubleArrayLength();this._length=t},G.prototype.doubleArrayLength=function(){this.v=this.v.concat(E(this._maxLength)),this.i=this.i.concat(E(this._maxLength)),this.o=this.o.concat(E(this._maxLength)),this._maxLength*=2},G.prototype.setXYAt=function(t,e,s,i,a){var r;switch(this._length=Math.max(this._length,i+1),this._length>=this._maxLength&&this.doubleArrayLength(),s){case"v":r=this.v;break;case"i":r=this.i;break;case"o":r=this.o}(!r[i]||r[i]&&!a)&&(r[i]=gt.newElement()),r[i][0]=t,r[i][1]=e},G.prototype.setTripleAt=function(t,e,s,i,a,r,n,o){this.setXYAt(t,e,"v",n,o),this.setXYAt(s,i,"o",n,o),this.setXYAt(a,r,"i",n,o)},G.prototype.reverse=function(){var t=new G;t.setPathData(this.c,this._length);var e=this.v,s=this.o,i=this.i,a=0;this.c&&(t.setTripleAt(e[0][0],e[0][1],i[0][0],i[0][1],s[0][0],s[0][1],0,!1),a=1);var r,n=this._length-1,o=this._length;for(r=a;r<o;r+=1)t.setTripleAt(e[n][0],e[n][1],i[n][0],i[n][1],s[n][0],s[n][1],r,!1),n-=1;return t};var U,J,K=function(){var t=-999999;function e(t,e,s){var i,a,r,n,o,h,l,p,f,c=s.lastIndex,m=this.keyframes;if(t<m[0].t-this.offsetTime)i=m[0].s[0],r=!0,c=0;else if(t>=m[m.length-1].t-this.offsetTime)i=m[m.length-1].s?m[m.length-1].s[0]:m[m.length-2].e[0],r=!0;else{for(var d,u,g=c,v=m.length-1,y=!0;y&&(d=m[g],!((u=m[g+1]).t-this.offsetTime>t));)g<v-1?g+=1:y=!1;if(c=g,!(r=1===d.h)){if(t>=u.t-this.offsetTime)p=1;else if(t<d.t-this.offsetTime)p=0;else{var _;d.__fnct?_=d.__fnct:(_=q.getBezierEasing(d.o.x,d.o.y,d.i.x,d.i.y).get,d.__fnct=_),p=_((t-(d.t-this.offsetTime))/(u.t-this.offsetTime-(d.t-this.offsetTime)))}a=u.s?u.s[0]:d.e[0]}i=d.s[0]}for(h=e._length,l=i.i[0].length,s.lastIndex=c,n=0;n<h;n+=1)for(o=0;o<l;o+=1)f=r?i.i[n][o]:i.i[n][o]+(a.i[n][o]-i.i[n][o])*p,e.i[n][o]=f,f=r?i.o[n][o]:i.o[n][o]+(a.o[n][o]-i.o[n][o])*p,e.o[n][o]=f,f=r?i.v[n][o]:i.v[n][o]+(a.v[n][o]-i.v[n][o])*p,e.v[n][o]=f}function s(){var e=this.comp.renderedFrame-this.offsetTime,s=this.keyframes[0].t-this.offsetTime,i=this.keyframes[this.keyframes.length-1].t-this.offsetTime,a=this._caching.lastFrame;return a!==t&&(a<s&&e<s||a>i&&e>i)||(this._caching.lastIndex=a<e?this._caching.lastIndex:0,this.interpolateShape(e,this.pv,this._caching)),this._caching.lastFrame=e,this.pv}function i(){this.paths=this.localShapeCollection}function a(t){(function(t,e){if(t._length!==e._length||t.c!==e.c)return!1;var s,i=t._length;for(s=0;s<i;s+=1)if(t.v[s][0]!==e.v[s][0]||t.v[s][1]!==e.v[s][1]||t.o[s][0]!==e.o[s][0]||t.o[s][1]!==e.o[s][1]||t.i[s][0]!==e.i[s][0]||t.i[s][1]!==e.i[s][1])return!1;return!0})(this.v,t)||(this.v=vt.clone(t),this.localShapeCollection.releaseShapes(),this.localShapeCollection.addShape(this.v),this._mdf=!0,this.paths=this.localShapeCollection)}function r(){if(this.elem.globalData.frameId!==this.frameId)if(this.effectsSequence.length)if(this.lock)this.setVValue(this.pv);else{this.lock=!0,this._mdf=!1;var t,e=this.kf?this.pv:this.data.ks?this.data.ks.k:this.data.pt.k,s=this.effectsSequence.length;for(t=0;t<s;t+=1)e=this.effectsSequence[t](e);this.setVValue(e),this.lock=!1,this.frameId=this.elem.globalData.frameId}else this._mdf=!1}function n(t,e,s){this.propType="shape",this.comp=t.comp,this.container=t,this.elem=t,this.data=e,this.k=!1,this.kf=!1,this._mdf=!1;var a=3===s?e.pt.k:e.ks.k;this.v=vt.clone(a),this.pv=vt.clone(this.v),this.localShapeCollection=yt.newShapeCollection(),this.paths=this.localShapeCollection,this.paths.addShape(this.v),this.reset=i,this.effectsSequence=[]}function o(t){this.effectsSequence.push(t),this.container.addDynamicProperty(this)}function h(e,a,r){this.propType="shape",this.comp=e.comp,this.elem=e,this.container=e,this.offsetTime=e.data.st,this.keyframes=3===r?a.pt.k:a.ks.k,this.k=!0,this.kf=!0;var n=this.keyframes[0].s[0].i.length;this.keyframes[0].s[0].i[0].length,this.v=vt.newElement(),this.v.setPathData(this.keyframes[0].s[0].c,n),this.pv=vt.clone(this.v),this.localShapeCollection=yt.newShapeCollection(),this.paths=this.localShapeCollection,this.paths.addShape(this.v),this.lastFrame=t,this.reset=i,this._caching={lastFrame:t,lastIndex:0},this.effectsSequence=[s.bind(this)]}n.prototype.interpolateShape=e,n.prototype.getValue=r,n.prototype.setVValue=a,n.prototype.addEffect=o,h.prototype.getValue=r,h.prototype.interpolateShape=e,h.prototype.setVValue=a,h.prototype.addEffect=o;var l=function(){function t(t,e){this.v=vt.newElement(),this.v.setPathData(!0,4),this.localShapeCollection=yt.newShapeCollection(),this.paths=this.localShapeCollection,this.localShapeCollection.addShape(this.v),this.d=e.d,this.elem=t,this.comp=t.comp,this.frameId=-1,this.initDynamicPropertyContainer(t),this.p=X.getProp(t,e.p,1,0,this),this.s=X.getProp(t,e.s,1,0,this),this.dynamicProperties.length?this.k=!0:(this.k=!1,this.convertEllToPath())}return t.prototype={reset:i,getValue:function(){this.elem.globalData.frameId!==this.frameId&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties(),this._mdf&&this.convertEllToPath())},convertEllToPath:function(){var t=this.p.v[0],e=this.p.v[1],s=this.s.v[0]/2,i=this.s.v[1]/2,a=3!==this.d,r=this.v;r.v[0][0]=t,r.v[0][1]=e-i,r.v[1][0]=a?t+s:t-s,r.v[1][1]=e,r.v[2][0]=t,r.v[2][1]=e+i,r.v[3][0]=a?t-s:t+s,r.v[3][1]=e,r.i[0][0]=a?t-.5519*s:t+.5519*s,r.i[0][1]=e-i,r.i[1][0]=a?t+s:t-s,r.i[1][1]=e-.5519*i,r.i[2][0]=a?t+.5519*s:t-.5519*s,r.i[2][1]=e+i,r.i[3][0]=a?t-s:t+s,r.i[3][1]=e+.5519*i,r.o[0][0]=a?t+.5519*s:t-.5519*s,r.o[0][1]=e-i,r.o[1][0]=a?t+s:t-s,r.o[1][1]=e+.5519*i,r.o[2][0]=a?t-.5519*s:t+.5519*s,r.o[2][1]=e+i,r.o[3][0]=a?t-s:t+s,r.o[3][1]=e-.5519*i}},j([N],t),t}(),f=function(){function t(t,e){this.v=vt.newElement(),this.v.setPathData(!0,0),this.elem=t,this.comp=t.comp,this.data=e,this.frameId=-1,this.d=e.d,this.initDynamicPropertyContainer(t),1===e.sy?(this.ir=X.getProp(t,e.ir,0,0,this),this.is=X.getProp(t,e.is,0,.01,this),this.convertToPath=this.convertStarToPath):this.convertToPath=this.convertPolygonToPath,this.pt=X.getProp(t,e.pt,0,0,this),this.p=X.getProp(t,e.p,1,0,this),this.r=X.getProp(t,e.r,0,m,this),this.or=X.getProp(t,e.or,0,0,this),this.os=X.getProp(t,e.os,0,.01,this),this.localShapeCollection=yt.newShapeCollection(),this.localShapeCollection.addShape(this.v),this.paths=this.localShapeCollection,this.dynamicProperties.length?this.k=!0:(this.k=!1,this.convertToPath())}return t.prototype={reset:i,getValue:function(){this.elem.globalData.frameId!==this.frameId&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties(),this._mdf&&this.convertToPath())},convertStarToPath:function(){var t,e,s,i,a=2*Math.floor(this.pt.v),r=2*Math.PI/a,n=!0,o=this.or.v,h=this.ir.v,l=this.os.v,p=this.is.v,f=2*Math.PI*o/(2*a),c=2*Math.PI*h/(2*a),m=-Math.PI/2;m+=this.r.v;var d=3===this.data.d?-1:1;for(this.v._length=0,t=0;t<a;t+=1){s=n?l:p,i=n?f:c;var u=(e=n?o:h)*Math.cos(m),g=e*Math.sin(m),v=0===u&&0===g?0:g/Math.sqrt(u*u+g*g),y=0===u&&0===g?0:-u/Math.sqrt(u*u+g*g);u+=+this.p.v[0],g+=+this.p.v[1],this.v.setTripleAt(u,g,u-v*i*s*d,g-y*i*s*d,u+v*i*s*d,g+y*i*s*d,t,!0),n=!n,m+=r*d}},convertPolygonToPath:function(){var t,e=Math.floor(this.pt.v),s=2*Math.PI/e,i=this.or.v,a=this.os.v,r=2*Math.PI*i/(4*e),n=-Math.PI/2,o=3===this.data.d?-1:1;for(n+=this.r.v,this.v._length=0,t=0;t<e;t+=1){var h=i*Math.cos(n),l=i*Math.sin(n),p=0===h&&0===l?0:l/Math.sqrt(h*h+l*l),f=0===h&&0===l?0:-h/Math.sqrt(h*h+l*l);h+=+this.p.v[0],l+=+this.p.v[1],this.v.setTripleAt(h,l,h-p*r*a*o,l-f*r*a*o,h+p*r*a*o,l+f*r*a*o,t,!0),n+=s*o}this.paths.length=0,this.paths[0]=this.v}},j([N],t),t}(),c=function(){function t(t,e){this.v=vt.newElement(),this.v.c=!0,this.localShapeCollection=yt.newShapeCollection(),this.localShapeCollection.addShape(this.v),this.paths=this.localShapeCollection,this.elem=t,this.comp=t.comp,this.frameId=-1,this.d=e.d,this.initDynamicPropertyContainer(t),this.p=X.getProp(t,e.p,1,0,this),this.s=X.getProp(t,e.s,1,0,this),this.r=X.getProp(t,e.r,0,0,this),this.dynamicProperties.length?this.k=!0:(this.k=!1,this.convertRectToPath())}return t.prototype={convertRectToPath:function(){var t=this.p.v[0],e=this.p.v[1],s=this.s.v[0]/2,i=this.s.v[1]/2,a=p(s,i,this.r.v),r=a*(1-.5519);this.v._length=0,2===this.d||1===this.d?(this.v.setTripleAt(t+s,e-i+a,t+s,e-i+a,t+s,e-i+r,0,!0),this.v.setTripleAt(t+s,e+i-a,t+s,e+i-r,t+s,e+i-a,1,!0),0!==a?(this.v.setTripleAt(t+s-a,e+i,t+s-a,e+i,t+s-r,e+i,2,!0),this.v.setTripleAt(t-s+a,e+i,t-s+r,e+i,t-s+a,e+i,3,!0),this.v.setTripleAt(t-s,e+i-a,t-s,e+i-a,t-s,e+i-r,4,!0),this.v.setTripleAt(t-s,e-i+a,t-s,e-i+r,t-s,e-i+a,5,!0),this.v.setTripleAt(t-s+a,e-i,t-s+a,e-i,t-s+r,e-i,6,!0),this.v.setTripleAt(t+s-a,e-i,t+s-r,e-i,t+s-a,e-i,7,!0)):(this.v.setTripleAt(t-s,e+i,t-s+r,e+i,t-s,e+i,2),this.v.setTripleAt(t-s,e-i,t-s,e-i+r,t-s,e-i,3))):(this.v.setTripleAt(t+s,e-i+a,t+s,e-i+r,t+s,e-i+a,0,!0),0!==a?(this.v.setTripleAt(t+s-a,e-i,t+s-a,e-i,t+s-r,e-i,1,!0),this.v.setTripleAt(t-s+a,e-i,t-s+r,e-i,t-s+a,e-i,2,!0),this.v.setTripleAt(t-s,e-i+a,t-s,e-i+a,t-s,e-i+r,3,!0),this.v.setTripleAt(t-s,e+i-a,t-s,e+i-r,t-s,e+i-a,4,!0),this.v.setTripleAt(t-s+a,e+i,t-s+a,e+i,t-s+r,e+i,5,!0),this.v.setTripleAt(t+s-a,e+i,t+s-r,e+i,t+s-a,e+i,6,!0),this.v.setTripleAt(t+s,e+i-a,t+s,e+i-a,t+s,e+i-r,7,!0)):(this.v.setTripleAt(t-s,e-i,t-s+r,e-i,t-s,e-i,1,!0),this.v.setTripleAt(t-s,e+i,t-s,e+i-r,t-s,e+i,2,!0),this.v.setTripleAt(t+s,e+i,t+s-r,e+i,t+s,e+i,3,!0)))},getValue:function(t){this.elem.globalData.frameId!==this.frameId&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties(),this._mdf&&this.convertRectToPath())},reset:i},j([N],t),t}();return{getShapeProp:function(t,e,s){var i;return 3===s||4===s?i=(3===s?e.pt:e.ks).k.length?new h(t,e,s):new n(t,e,s):5===s?i=new c(t,e):6===s?i=new l(t,e):7===s&&(i=new f(t,e)),i.k&&t.addDynamicProperty(i),i},getConstructorFunction:function(){return n},getKeyframedConstructorFunction:function(){return h}}}(),Z=(J={},(U={}).registerModifier=function(t,e){J[t]||(J[t]=e)},U.getModifier=function(t,e,s){return new J[t](e,s)},U);function Q(){}function $(){}function tt(){}function et(){}function st(){this._length=0,this._maxLength=4,this.shapes=E(this._maxLength)}function it(t,e,s,i){this.elem=t,this.frameId=-1,this.dataProps=E(e.length),this.renderer=s,this.k=!1,this.dashStr="",this.dashArray=I("float32",e.length?e.length-1:0),this.dashoffset=I("float32",1),this.initDynamicPropertyContainer(i);var a,r,n=e.length||0;for(a=0;a<n;a+=1)r=X.getProp(t,e[a].v,0,0,this),this.k=r.k||this.k,this.dataProps[a]={n:e[a].n,p:r};this.k||this.getValue(!0),this._isAnimated=this.k}function at(t,e,s){this.data=e,this.c=I("uint8c",4*e.p);var i=e.k.k[0].s?e.k.k[0].s.length-4*e.p:e.k.k.length-4*e.p;this.o=I("float32",i),this._cmdf=!1,this._omdf=!1,this._collapsable=this.checkCollapsable(),this._hasOpacity=i,this.initDynamicPropertyContainer(s),this.prop=X.getProp(t,e.k,1,null,this),this.k=this.prop.k,this.getValue(!0)}Q.prototype.initModifierProperties=function(){},Q.prototype.addShapeToModifier=function(){},Q.prototype.addShape=function(t){if(!this.closed){t.sh.container.addDynamicProperty(t.sh);var e={shape:t.sh,data:t,localShapeCollection:yt.newShapeCollection()};this.shapes.push(e),this.addShapeToModifier(e),this._isAnimated&&t.setAsAnimated()}},Q.prototype.init=function(t,e){this.shapes=[],this.elem=t,this.initDynamicPropertyContainer(t),this.initModifierProperties(t,e),this.frameId=s,this.closed=!1,this.k=!1,this.dynamicProperties.length?this.k=!0:this.getValue(!0)},Q.prototype.processKeys=function(){this.elem.globalData.frameId!==this.frameId&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties())},j([N],Q),j([Q],$),$.prototype.initModifierProperties=function(t,e){this.s=X.getProp(t,e.s,0,.01,this),this.e=X.getProp(t,e.e,0,.01,this),this.o=X.getProp(t,e.o,0,0,this),this.sValue=0,this.eValue=0,this.getValue=this.processKeys,this.m=e.m,this._isAnimated=!!this.s.effectsSequence.length||!!this.e.effectsSequence.length||!!this.o.effectsSequence.length},$.prototype.addShapeToModifier=function(t){t.pathsData=[]},$.prototype.calculateShapeEdges=function(t,e,s,i,a){var r=[];e<=1?r.push({s:t,e:e}):t>=1?r.push({s:t-1,e:e-1}):(r.push({s:t,e:1}),r.push({s:0,e:e-1}));var n,o,h=[],l=r.length;for(n=0;n<l;n+=1){var p,f;(o=r[n]).e*a<i||o.s*a>i+s||(p=o.s*a<=i?0:(o.s*a-i)/s,f=o.e*a>=i+s?1:(o.e*a-i)/s,h.push([p,f]))}return h.length||h.push([0,0]),h},$.prototype.releasePathsData=function(t){var e,s=t.length;for(e=0;e<s;e+=1)_t.release(t[e]);return t.length=0,t},$.prototype.processShapes=function(t){var e,s,i;if(this._mdf||t){var a=this.o.v%360/360;if(a<0&&(a+=1),(e=(this.s.v>1?1:this.s.v<0?0:this.s.v)+a)>(s=(this.e.v>1?1:this.e.v<0?0:this.e.v)+a)){var r=e;e=s,s=r}e=1e-4*Math.round(1e4*e),s=1e-4*Math.round(1e4*s),this.sValue=e,this.eValue=s}else e=this.sValue,s=this.eValue;var n,o,h,l,p,f,c=this.shapes.length,m=0;if(s===e)for(n=0;n<c;n+=1)this.shapes[n].localShapeCollection.releaseShapes(),this.shapes[n].shape._mdf=!0,this.shapes[n].shape.paths=this.shapes[n].localShapeCollection;else if(1===s&&0===e||0===s&&1===e){if(this._mdf)for(n=0;n<c;n+=1)this.shapes[n].pathsData.length=0,this.shapes[n].shape._mdf=!0}else{var d,u,g=[];for(n=0;n<c;n+=1)if((d=this.shapes[n]).shape._mdf||this._mdf||t||2===this.m){if(h=(i=d.shape.paths)._length,f=0,!d.shape._mdf&&d.pathsData.length)f=d.totalShapeLength;else{for(l=this.releasePathsData(d.pathsData),o=0;o<h;o+=1)p=W.getSegmentsLength(i.shapes[o]),l.push(p),f+=p.totalLength;d.totalShapeLength=f,d.pathsData=l}m+=f,d.shape._mdf=!0}else d.shape.paths=d.localShapeCollection;var v,y=e,_=s,b=0;for(n=c-1;n>=0;n-=1)if((d=this.shapes[n]).shape._mdf){for((u=d.localShapeCollection).releaseShapes(),2===this.m&&c>1?(v=this.calculateShapeEdges(e,s,d.totalShapeLength,b,m),b+=d.totalShapeLength):v=[[y,_]],h=v.length,o=0;o<h;o+=1){y=v[o][0],_=v[o][1],g.length=0,_<=1?g.push({s:d.totalShapeLength*y,e:d.totalShapeLength*_}):y>=1?g.push({s:d.totalShapeLength*(y-1),e:d.totalShapeLength*(_-1)}):(g.push({s:d.totalShapeLength*y,e:d.totalShapeLength}),g.push({s:0,e:d.totalShapeLength*(_-1)}));var x=this.addShapes(d,g[0]);if(g[0].s!==g[0].e){if(g.length>1)if(d.shape.paths.shapes[d.shape.paths._length-1].c){var k=x.pop();this.addPaths(x,u),x=this.addShapes(d,g[1],k)}else this.addPaths(x,u),x=this.addShapes(d,g[1]);this.addPaths(x,u)}}d.shape.paths=u}}},$.prototype.addPaths=function(t,e){var s,i=t.length;for(s=0;s<i;s+=1)e.addShape(t[s])},$.prototype.addSegment=function(t,e,s,i,a,r,n){a.setXYAt(e[0],e[1],"o",r),a.setXYAt(s[0],s[1],"i",r+1),n&&a.setXYAt(t[0],t[1],"v",r),a.setXYAt(i[0],i[1],"v",r+1)},$.prototype.addSegmentFromArray=function(t,e,s,i){e.setXYAt(t[1],t[5],"o",s),e.setXYAt(t[2],t[6],"i",s+1),i&&e.setXYAt(t[0],t[4],"v",s),e.setXYAt(t[3],t[7],"v",s+1)},$.prototype.addShapes=function(t,e,s){var i,a,r,n,o,h,l,p,f=t.pathsData,c=t.shape.paths.shapes,m=t.shape.paths._length,d=0,u=[],g=!0;for(s?(o=s._length,p=s._length):(s=vt.newElement(),o=0,p=0),u.push(s),i=0;i<m;i+=1){for(h=f[i].lengths,s.c=c[i].c,r=c[i].c?h.length:h.length+1,a=1;a<r;a+=1)if(d+(n=h[a-1]).addedLength<e.s)d+=n.addedLength,s.c=!1;else{if(d>e.e){s.c=!1;break}e.s<=d&&e.e>=d+n.addedLength?(this.addSegment(c[i].v[a-1],c[i].o[a-1],c[i].i[a],c[i].v[a],s,o,g),g=!1):(l=W.getNewSegment(c[i].v[a-1],c[i].v[a],c[i].o[a-1],c[i].i[a],(e.s-d)/n.addedLength,(e.e-d)/n.addedLength,h[a-1]),this.addSegmentFromArray(l,s,o,g),g=!1,s.c=!1),d+=n.addedLength,o+=1}if(c[i].c&&h.length){if(n=h[a-1],d<=e.e){var v=h[a-1].addedLength;e.s<=d&&e.e>=d+v?(this.addSegment(c[i].v[a-1],c[i].o[a-1],c[i].i[0],c[i].v[0],s,o,g),g=!1):(l=W.getNewSegment(c[i].v[a-1],c[i].v[0],c[i].o[a-1],c[i].i[0],(e.s-d)/v,(e.e-d)/v,h[a-1]),this.addSegmentFromArray(l,s,o,g),g=!1,s.c=!1)}else s.c=!1;d+=n.addedLength,o+=1}if(s._length&&(s.setXYAt(s.v[p][0],s.v[p][1],"i",p),s.setXYAt(s.v[s._length-1][0],s.v[s._length-1][1],"o",s._length-1)),d>e.e)break;i<m-1&&(s=vt.newElement(),g=!0,u.push(s),o=0)}return u},Z.registerModifier("tm",$),j([Q],tt),tt.prototype.initModifierProperties=function(t,e){this.getValue=this.processKeys,this.rd=X.getProp(t,e.r,0,null,this),this._isAnimated=!!this.rd.effectsSequence.length},tt.prototype.processPath=function(t,e){var s=vt.newElement();s.c=t.c;var i,a,r,n,o,h,l,p,f,c,m,d,u,g=t._length,v=0;for(i=0;i<g;i+=1)a=t.v[i],n=t.o[i],r=t.i[i],a[0]===n[0]&&a[1]===n[1]&&a[0]===r[0]&&a[1]===r[1]?0!==i&&i!==g-1||t.c?(o=0===i?t.v[g-1]:t.v[i-1],l=(h=Math.sqrt(Math.pow(a[0]-o[0],2)+Math.pow(a[1]-o[1],2)))?Math.min(h/2,e)/h:0,p=d=a[0]+(o[0]-a[0])*l,f=u=a[1]-(a[1]-o[1])*l,c=p-.5519*(p-a[0]),m=f-.5519*(f-a[1]),s.setTripleAt(p,f,c,m,d,u,v),v+=1,o=i===g-1?t.v[0]:t.v[i+1],l=(h=Math.sqrt(Math.pow(a[0]-o[0],2)+Math.pow(a[1]-o[1],2)))?Math.min(h/2,e)/h:0,p=c=a[0]+(o[0]-a[0])*l,f=m=a[1]+(o[1]-a[1])*l,d=p-.5519*(p-a[0]),u=f-.5519*(f-a[1]),s.setTripleAt(p,f,c,m,d,u,v),v+=1):(s.setTripleAt(a[0],a[1],n[0],n[1],r[0],r[1],v),v+=1):(s.setTripleAt(t.v[i][0],t.v[i][1],t.o[i][0],t.o[i][1],t.i[i][0],t.i[i][1],v),v+=1);return s},tt.prototype.processShapes=function(t){var e,s,i,a,r,n,o=this.shapes.length,h=this.rd.v;if(0!==h)for(s=0;s<o;s+=1){if((r=this.shapes[s]).shape.paths,n=r.localShapeCollection,r.shape._mdf||this._mdf||t)for(n.releaseShapes(),r.shape._mdf=!0,e=r.shape.paths.shapes,a=r.shape.paths._length,i=0;i<a;i+=1)n.addShape(this.processPath(e[i],h));r.shape.paths=r.localShapeCollection}this.dynamicProperties.length||(this._mdf=!1)},Z.registerModifier("rd",tt),j([Q],et),et.prototype.initModifierProperties=function(t,e){this.getValue=this.processKeys,this.c=X.getProp(t,e.c,0,null,this),this.o=X.getProp(t,e.o,0,null,this),this.tr=Y.getTransformProperty(t,e.tr,this),this.so=X.getProp(t,e.tr.so,0,.01,this),this.eo=X.getProp(t,e.tr.eo,0,.01,this),this.data=e,this.dynamicProperties.length||this.getValue(!0),this._isAnimated=!!this.dynamicProperties.length,this.pMatrix=new V,this.rMatrix=new V,this.sMatrix=new V,this.tMatrix=new V,this.matrix=new V},et.prototype.applyTransforms=function(t,e,s,i,a,r){var n=r?-1:1,o=i.s.v[0]+(1-i.s.v[0])*(1-a),h=i.s.v[1]+(1-i.s.v[1])*(1-a);t.translate(i.p.v[0]*n*a,i.p.v[1]*n*a,i.p.v[2]),e.translate(-i.a.v[0],-i.a.v[1],i.a.v[2]),e.rotate(-i.r.v*n*a),e.translate(i.a.v[0],i.a.v[1],i.a.v[2]),s.translate(-i.a.v[0],-i.a.v[1],i.a.v[2]),s.scale(r?1/o:o,r?1/h:h),s.translate(i.a.v[0],i.a.v[1],i.a.v[2])},et.prototype.init=function(t,e,s,i){for(this.elem=t,this.arr=e,this.pos=s,this.elemsData=i,this._currentCopies=0,this._elements=[],this._groups=[],this.frameId=-1,this.initDynamicPropertyContainer(t),this.initModifierProperties(t,e[s]);s>0;)s-=1,this._elements.unshift(e[s]);this.dynamicProperties.length?this.k=!0:this.getValue(!0)},et.prototype.resetElements=function(t){var e,s=t.length;for(e=0;e<s;e+=1)t[e]._processed=!1,"gr"===t[e].ty&&this.resetElements(t[e].it)},et.prototype.cloneElements=function(t){t.length;var e=JSON.parse(JSON.stringify(t));return this.resetElements(e),e},et.prototype.changeGroupRender=function(t,e){var s,i=t.length;for(s=0;s<i;s+=1)t[s]._render=e,"gr"===t[s].ty&&this.changeGroupRender(t[s].it,e)},et.prototype.processShapes=function(t){var e,s,i,a,r;if(this._mdf||t){var n,o=Math.ceil(this.c.v);if(this._groups.length<o){for(;this._groups.length<o;){var h={it:this.cloneElements(this._elements),ty:"gr"};h.it.push({a:{a:0,ix:1,k:[0,0]},nm:"Transform",o:{a:0,ix:7,k:100},p:{a:0,ix:2,k:[0,0]},r:{a:1,ix:6,k:[{s:0,e:0,t:0},{s:0,e:0,t:1}]},s:{a:0,ix:3,k:[100,100]},sa:{a:0,ix:5,k:0},sk:{a:0,ix:4,k:0},ty:"tr"}),this.arr.splice(0,0,h),this._groups.splice(0,0,h),this._currentCopies+=1}this.elem.reloadShapes()}for(r=0,i=0;i<=this._groups.length-1;i+=1)n=r<o,this._groups[i]._render=n,this.changeGroupRender(this._groups[i].it,n),r+=1;this._currentCopies=o;var l=this.o.v,p=l%1,f=l>0?Math.floor(l):Math.ceil(l),c=(this.tr.v.props,this.pMatrix.props),m=this.rMatrix.props,d=this.sMatrix.props;this.pMatrix.reset(),this.rMatrix.reset(),this.sMatrix.reset(),this.tMatrix.reset(),this.matrix.reset();var u,g,v=0;if(l>0){for(;v<f;)this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,1,!1),v+=1;p&&(this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,p,!1),v+=p)}else if(l<0){for(;v>f;)this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,1,!0),v-=1;p&&(this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,-p,!0),v-=p)}for(i=1===this.data.m?0:this._currentCopies-1,a=1===this.data.m?1:-1,r=this._currentCopies;r;){if(g=(s=(e=this.elemsData[i].it)[e.length-1].transform.mProps.v.props).length,e[e.length-1].transform.mProps._mdf=!0,e[e.length-1].transform.op._mdf=!0,e[e.length-1].transform.op.v=this.so.v+(this.eo.v-this.so.v)*(i/(this._currentCopies-1)),0!==v){for((0!==i&&1===a||i!==this._currentCopies-1&&-1===a)&&this.applyTransforms(this.pMatrix,this.rMatrix,this.sMatrix,this.tr,1,!1),this.matrix.transform(m[0],m[1],m[2],m[3],m[4],m[5],m[6],m[7],m[8],m[9],m[10],m[11],m[12],m[13],m[14],m[15]),this.matrix.transform(d[0],d[1],d[2],d[3],d[4],d[5],d[6],d[7],d[8],d[9],d[10],d[11],d[12],d[13],d[14],d[15]),this.matrix.transform(c[0],c[1],c[2],c[3],c[4],c[5],c[6],c[7],c[8],c[9],c[10],c[11],c[12],c[13],c[14],c[15]),u=0;u<g;u+=1)s[u]=this.matrix.props[u];this.matrix.reset()}else for(this.matrix.reset(),u=0;u<g;u+=1)s[u]=this.matrix.props[u];v+=1,r-=1,i+=a}}else for(r=this._currentCopies,i=0,a=1;r;)s=(e=this.elemsData[i].it)[e.length-1].transform.mProps.v.props,e[e.length-1].transform.mProps._mdf=!1,e[e.length-1].transform.op._mdf=!1,r-=1,i+=a},et.prototype.addShape=function(){},Z.registerModifier("rp",et),st.prototype.addShape=function(t){this._length===this._maxLength&&(this.shapes=this.shapes.concat(E(this._maxLength)),this._maxLength*=2),this.shapes[this._length]=t,this._length+=1},st.prototype.releaseShapes=function(){var t;for(t=0;t<this._length;t+=1)vt.release(this.shapes[t]);this._length=0},it.prototype.getValue=function(t){if((this.elem.globalData.frameId!==this.frameId||t)&&(this.frameId=this.elem.globalData.frameId,this.iterateDynamicProperties(),this._mdf=this._mdf||t,this._mdf)){var e=0,s=this.dataProps.length;for(e=0;e<s;e+=1)"o"!=this.dataProps[e].n?this.dashArray[e]=this.dataProps[e].p.v:this.dashoffset[0]=this.dataProps[e].p.v}},j([N],it),at.prototype.comparePoints=function(t,e){for(var s=0,i=this.o.length/2;s<i;){if(Math.abs(t[4*s]-t[4*e+2*s])>.01)return!1;s+=1}return!0},at.prototype.checkCollapsable=function(){if(this.o.length/2!=this.c.length/4)return!1;if(this.data.k.k[0].s)for(var t=0,e=this.data.k.k.length;t<e;){if(!this.comparePoints(this.data.k.k[t].s,this.data.p))return!1;t+=1}else if(!this.comparePoints(this.data.k.k,this.data.p))return!1;return!0},at.prototype.getValue=function(t){if(this.prop.getValue(),this._mdf=!1,this._cmdf=!1,this._omdf=!1,this.prop._mdf||t){var e,s,i,a=4*this.data.p;for(e=0;e<a;e+=1)s=e%4==0?100:255,i=Math.round(this.prop.v[e]*s),this.c[e]!==i&&(this.c[e]=i,this._cmdf=!t);if(this.o.length)for(a=this.prop.v.length,e=4*this.data.p;e<a;e+=1)s=e%2==0?100:1,i=e%2==0?Math.round(100*this.prop.v[e]):this.prop.v[e],this.o[e-4*this.data.p]!==i&&(this.o[e-4*this.data.p]=i,this._omdf=!t);this._mdf=!t}},j([N],at);var rt=function(t,e,s,i){if(0===e)return"";var a,r=t.o,n=t.i,o=t.v,h=" M"+i.applyToPointStringified(o[0][0],o[0][1]);for(a=1;a<e;a+=1)h+=" C"+i.applyToPointStringified(r[a-1][0],r[a-1][1])+" "+i.applyToPointStringified(n[a][0],n[a][1])+" "+i.applyToPointStringified(o[a][0],o[a][1]);return s&&e&&(h+=" C"+i.applyToPointStringified(r[a-1][0],r[a-1][1])+" "+i.applyToPointStringified(n[0][0],n[0][1])+" "+i.applyToPointStringified(o[0][0],o[0][1]),h+="z"),h},nt=function(){var t=function(){var t=O("canvas");t.width=1,t.height=1;var e=t.getContext("2d");return e.fillStyle="rgba(0,0,0,0)",e.fillRect(0,0,1,1),t}();function e(){this.loadedAssets+=1,this.loadedAssets===this.totalImages&&this.imagesLoadedCb&&this.imagesLoadedCb(null)}function s(e){var s=function(t,e,s){var i="";if(t.e)i=t.p;else if(e){var a=t.p;-1!==a.indexOf("images/")&&(a=a.split("/")[1]),i=e+a}else i=t.p.includes("base64")?"":s,i+=t.u?t.u:"",i+=t.p;return i}(e,this.assetsPath,this.path),i=O("img");i.crossOrigin="anonymous",i.addEventListener("load",this._imageLoaded.bind(this),!1),i.addEventListener("error",function(){a.img=t,this._imageLoaded()}.bind(this),!1),i.src=s;var a={img:i,assetData:e};return a}function i(t,e){this.imagesLoadedCb=e;var s,i=t.length;for(s=0;s<i;s+=1)t[s].layers||(this.totalImages+=1,this.images.push(this._createImageData(t[s])))}function a(t){this.path=t||""}function r(t){this.assetsPath=t||""}function n(t){for(var e=0,s=this.images.length;e<s;){if(this.images[e].assetData===t)return this.images[e].img;e+=1}}function o(){this.imagesLoadedCb=null,this.images.length=0}function h(){return this.totalImages===this.loadedAssets}return function(){this.loadAssets=i,this.setAssetsPath=r,this.setPath=a,this.loaded=h,this.destroy=o,this.getImage=n,this._createImageData=s,this._imageLoaded=e,this.assetsPath="",this.path="",this.totalImages=0,this.loadedAssets=0,this.imagesLoadedCb=null,this.images=[]}}(),ot=(/MSIE 10/i.test(u.userAgent)||/MSIE 9/i.test(u.userAgent)||/rv:11.0/i.test(u.userAgent)||/Edge\/\d./i.test(u.userAgent),function(){function t(t){return t.response&&"object"===l(t.response)?t.response:t.response&&"string"==typeof t.response?JSON.parse(t.response):t.responseText?JSON.parse(t.responseText):void 0}return{load:function(e,s,i){for(var a=0;a<ae.length;a++)if(ae[a].path===e)return void s(ae[a].data);var r,n=new P;n.open("GET",e,!0);try{n.responseType="json"}catch(t){}n.send(),n.onreadystatechange=function(){if(4==n.readyState)if(200==n.status)r=t(n),ae.push({path:e,data:r}),s(r);else try{r=t(n),ae.push({path:e,data:r}),s(r)}catch(t){i&&i(t)}}}}}());function ht(t,e,s){this._isFirstFrame=!0,this._hasMaskedPath=!1,this._frameId=-1,this._textData=t,this._renderType=e,this._elem=s,this._animatorsData=E(this._textData.a.length),this._pathData={},this._moreOptions={alignment:{}},this.renderedLetters=[],this.lettersChangedFlag=!1,this.initDynamicPropertyContainer(s)}function lt(t,e,s){var i={propType:!1},a=X.getProp,r=e.a;this.a={r:r.r?a(t,r.r,0,m,s):i,rx:r.rx?a(t,r.rx,0,m,s):i,ry:r.ry?a(t,r.ry,0,m,s):i,sk:r.sk?a(t,r.sk,0,m,s):i,sa:r.sa?a(t,r.sa,0,m,s):i,s:r.s?a(t,r.s,1,.01,s):i,a:r.a?a(t,r.a,1,0,s):i,o:r.o?a(t,r.o,0,.01,s):i,p:r.p?a(t,r.p,1,0,s):i,sw:r.sw?a(t,r.sw,0,0,s):i,sc:r.sc?a(t,r.sc,1,0,s):i,fc:r.fc?a(t,r.fc,1,0,s):i,fh:r.fh?a(t,r.fh,0,0,s):i,fs:r.fs?a(t,r.fs,0,.01,s):i,fb:r.fb?a(t,r.fb,0,.01,s):i,t:r.t?a(t,r.t,0,0,s):i},this.s=mt.getTextSelectorProp(t,e.s,s),this.s.t=e.s.t}function pt(t,e,s,i,a,r){this.o=t,this.sw=e,this.sc=s,this.fc=i,this.m=a,this.p=r,this._mdf={o:!0,sw:!!e,sc:!!s,fc:!!i,m:!0,p:!0}}function ft(t,e){this._frameId=s,this.pv="",this.v="",this.kf=!1,this._isFirstFrame=!0,this._mdf=!1,this.data=e,this.elem=t,this.comp=this.elem.comp,this.keysIndex=0,this.canResize=!1,this.minimumFontSize=1,this.effectsSequence=[],this.currentData={ascent:0,boxWidth:this.defaultBoxWidth,f:"",fStyle:"",fWeight:"",fc:"",j:"",justifyOffset:"",l:[],lh:0,lineWidths:[],ls:"",of:"",s:"",sc:"",sw:0,t:0,tr:0,sz:0,ps:null,fillColorAnim:!1,strokeColorAnim:!1,strokeWidthAnim:!1,yOffset:0,finalSize:0,finalText:[],finalLineHeight:0,__complete:!1},this.copyData(this.currentData,this.data.d.k[0].s),this.searchProperty()||this.completeTextData(this.currentData)}ht.prototype.searchProperties=function(){var t,e,s=this._textData.a.length,i=X.getProp;for(t=0;t<s;t+=1)e=this._textData.a[t],this._animatorsData[t]=new lt(this._elem,e,this);this._textData.p&&"m"in this._textData.p?(this._pathData={f:i(this._elem,this._textData.p.f,0,0,this),l:i(this._elem,this._textData.p.l,0,0,this),r:this._textData.p.r,m:this._elem.maskManager.getMaskProperty(this._textData.p.m)},this._hasMaskedPath=!0):this._hasMaskedPath=!1,this._moreOptions.alignment=i(this._elem,this._textData.m.a,1,0,this)},ht.prototype.getMeasures=function(t,e){if(this.lettersChangedFlag=e,this._mdf||this._isFirstFrame||e||this._hasMaskedPath&&this._pathData.m._mdf){this._isFirstFrame=!1;var s,i,a,r,n,o,h,l,p,f,c,m,d,u,g,v,y,_,b,x=this._moreOptions.alignment.v,k=this._animatorsData,P=this._textData,D=this.mHelper,C=(this._renderType,this.renderedLetters.length),S=(this.data,t.l);if(this._hasMaskedPath){if(b=this._pathData.m,!this._pathData.n||this._pathData._mdf){var w,T=b.v;for(this._pathData.r&&(T=T.reverse()),n={tLength:0,segments:[]},r=T._length-1,v=0,a=0;a<r;a+=1)w=W.buildBezierData(T.v[a],T.v[a+1],[T.o[a][0]-T.v[a][0],T.o[a][1]-T.v[a][1]],[T.i[a+1][0]-T.v[a+1][0],T.i[a+1][1]-T.v[a+1][1]]),n.tLength+=w.segmentLength,n.segments.push(w),v+=w.segmentLength;a=r,b.v.c&&(w=W.buildBezierData(T.v[a],T.v[0],[T.o[a][0]-T.v[a][0],T.o[a][1]-T.v[a][1]],[T.i[0][0]-T.v[0][0],T.i[0][1]-T.v[0][1]]),n.tLength+=w.segmentLength,n.segments.push(w),v+=w.segmentLength),this._pathData.pi=n}if(n=this._pathData.pi,o=this._pathData.f.v,c=0,f=1,l=0,p=!0,u=n.segments,o<0&&b.v.c)for(n.tLength<Math.abs(o)&&(o=-Math.abs(o)%n.tLength),f=(d=u[c=u.length-1].points).length-1;o<0;)o+=d[f].partialLength,(f-=1)<0&&(f=(d=u[c-=1].points).length-1);m=(d=u[c].points)[f-1],g=(h=d[f]).partialLength}r=S.length,s=0,i=0;var L,I,E,O,N=1.2*t.finalSize*.714,R=!0;E=k.length;var z,V,q,j,B,H,X,Y,G,U,J,K,Z,Q=-1,$=o,tt=c,et=f,st=-1,it="",at=this.defaultPropsArray;if(2===t.j||1===t.j){var rt=0,nt=0,ot=2===t.j?-.5:-1,ht=0,lt=!0;for(a=0;a<r;a+=1)if(S[a].n){for(rt&&(rt+=nt);ht<a;)S[ht].animatorJustifyOffset=rt,ht+=1;rt=0,lt=!0}else{for(I=0;I<E;I+=1)(L=k[I].a).t.propType&&(lt&&2===t.j&&(nt+=L.t.v*ot),(z=k[I].s.getMult(S[a].anIndexes[I],P.a[I].s.totalChars)).length?rt+=L.t.v*z[0]*ot:rt+=L.t.v*z*ot);lt=!1}for(rt&&(rt+=nt);ht<a;)S[ht].animatorJustifyOffset=rt,ht+=1}for(a=0;a<r;a+=1){if(D.reset(),B=1,S[a].n)s=0,i+=t.yOffset,i+=R?1:0,o=$,R=!1,this._hasMaskedPath&&(f=et,m=(d=u[c=tt].points)[f-1],g=(h=d[f]).partialLength,l=0),Z=U=K=it="",at=this.defaultPropsArray;else{if(this._hasMaskedPath){if(st!==S[a].line){switch(t.j){case 1:o+=v-t.lineWidths[S[a].line];break;case 2:o+=(v-t.lineWidths[S[a].line])/2}st=S[a].line}Q!==S[a].ind&&(S[Q]&&(o+=S[Q].extra),o+=S[a].an/2,Q=S[a].ind),o+=x[0]*S[a].an/200;var ft=0;for(I=0;I<E;I+=1)(L=k[I].a).p.propType&&((z=k[I].s.getMult(S[a].anIndexes[I],P.a[I].s.totalChars)).length?ft+=L.p.v[0]*z[0]:ft+=L.p.v[0]*z),L.a.propType&&((z=k[I].s.getMult(S[a].anIndexes[I],P.a[I].s.totalChars)).length?ft+=L.a.v[0]*z[0]:ft+=L.a.v[0]*z);for(p=!0;p;)l+g>=o+ft||!d?(y=(o+ft-l)/h.partialLength,q=m.point[0]+(h.point[0]-m.point[0])*y,j=m.point[1]+(h.point[1]-m.point[1])*y,D.translate(-x[0]*S[a].an/200,-x[1]*N/100),p=!1):d&&(l+=h.partialLength,(f+=1)>=d.length&&(f=0,u[c+=1]?d=u[c].points:b.v.c?(f=0,d=u[c=0].points):(l-=h.partialLength,d=null)),d&&(m=h,g=(h=d[f]).partialLength));V=S[a].an/2-S[a].add,D.translate(-V,0,0)}else V=S[a].an/2-S[a].add,D.translate(-V,0,0),D.translate(-x[0]*S[a].an/200,-x[1]*N/100,0);for(S[a].l,I=0;I<E;I+=1)(L=k[I].a).t.propType&&(z=k[I].s.getMult(S[a].anIndexes[I],P.a[I].s.totalChars),0===s&&0===t.j||(this._hasMaskedPath?z.length?o+=L.t.v*z[0]:o+=L.t.v*z:z.length?s+=L.t.v*z[0]:s+=L.t.v*z));for(S[a].l,t.strokeWidthAnim&&(X=t.sw||0),t.strokeColorAnim&&(H=t.sc?[t.sc[0],t.sc[1],t.sc[2]]:[0,0,0]),t.fillColorAnim&&t.fc&&(Y=[t.fc[0],t.fc[1],t.fc[2]]),I=0;I<E;I+=1)(L=k[I].a).a.propType&&((z=k[I].s.getMult(S[a].anIndexes[I],P.a[I].s.totalChars)).length?D.translate(-L.a.v[0]*z[0],-L.a.v[1]*z[1],L.a.v[2]*z[2]):D.translate(-L.a.v[0]*z,-L.a.v[1]*z,L.a.v[2]*z));for(I=0;I<E;I+=1)(L=k[I].a).s.propType&&((z=k[I].s.getMult(S[a].anIndexes[I],P.a[I].s.totalChars)).length?D.scale(1+(L.s.v[0]-1)*z[0],1+(L.s.v[1]-1)*z[1],1):D.scale(1+(L.s.v[0]-1)*z,1+(L.s.v[1]-1)*z,1));for(I=0;I<E;I+=1){if(L=k[I].a,z=k[I].s.getMult(S[a].anIndexes[I],P.a[I].s.totalChars),L.sk.propType&&(z.length?D.skewFromAxis(-L.sk.v*z[0],L.sa.v*z[1]):D.skewFromAxis(-L.sk.v*z,L.sa.v*z)),L.r.propType&&(z.length?D.rotateZ(-L.r.v*z[2]):D.rotateZ(-L.r.v*z)),L.ry.propType&&(z.length?D.rotateY(L.ry.v*z[1]):D.rotateY(L.ry.v*z)),L.rx.propType&&(z.length?D.rotateX(L.rx.v*z[0]):D.rotateX(L.rx.v*z)),L.o.propType&&(z.length?B+=(L.o.v*z[0]-B)*z[0]:B+=(L.o.v*z-B)*z),t.strokeWidthAnim&&L.sw.propType&&(z.length?X+=L.sw.v*z[0]:X+=L.sw.v*z),t.strokeColorAnim&&L.sc.propType)for(G=0;G<3;G+=1)z.length?H[G]=H[G]+(L.sc.v[G]-H[G])*z[0]:H[G]=H[G]+(L.sc.v[G]-H[G])*z;if(t.fillColorAnim&&t.fc){if(L.fc.propType)for(G=0;G<3;G+=1)z.length?Y[G]=Y[G]+(L.fc.v[G]-Y[G])*z[0]:Y[G]=Y[G]+(L.fc.v[G]-Y[G])*z;L.fh.propType&&(Y=z.length?A(Y,L.fh.v*z[0]):A(Y,L.fh.v*z)),L.fs.propType&&(Y=z.length?M(Y,L.fs.v*z[0]):M(Y,L.fs.v*z)),L.fb.propType&&(Y=z.length?F(Y,L.fb.v*z[0]):F(Y,L.fb.v*z))}}for(I=0;I<E;I+=1)(L=k[I].a).p.propType&&(z=k[I].s.getMult(S[a].anIndexes[I],P.a[I].s.totalChars),this._hasMaskedPath?z.length?D.translate(0,L.p.v[1]*z[0],-L.p.v[2]*z[1]):D.translate(0,L.p.v[1]*z,-L.p.v[2]*z):z.length?D.translate(L.p.v[0]*z[0],L.p.v[1]*z[1],-L.p.v[2]*z[2]):D.translate(L.p.v[0]*z,L.p.v[1]*z,-L.p.v[2]*z));if(t.strokeWidthAnim&&(U=X<0?0:X),t.strokeColorAnim&&(J="rgb("+Math.round(255*H[0])+","+Math.round(255*H[1])+","+Math.round(255*H[2])+")"),t.fillColorAnim&&t.fc&&(K="rgb("+Math.round(255*Y[0])+","+Math.round(255*Y[1])+","+Math.round(255*Y[2])+")"),this._hasMaskedPath){if(D.translate(0,-t.ls),D.translate(0,x[1]*N/100+i,0),P.p.p){_=(h.point[1]-m.point[1])/(h.point[0]-m.point[0]);var ct=180*Math.atan(_)/Math.PI;h.point[0]<m.point[0]&&(ct+=180),D.rotate(-ct*Math.PI/180)}D.translate(q,j,0),o-=x[0]*S[a].an/200,S[a+1]&&Q!==S[a+1].ind&&(o+=S[a].an/2,o+=t.tr/1e3*t.finalSize)}else{switch(D.translate(s,i,0),t.ps&&D.translate(t.ps[0],t.ps[1]+t.ascent,0),t.j){case 1:D.translate(S[a].animatorJustifyOffset+t.justifyOffset+(t.boxWidth-t.lineWidths[S[a].line]),0,0);break;case 2:D.translate(S[a].animatorJustifyOffset+t.justifyOffset+(t.boxWidth-t.lineWidths[S[a].line])/2,0,0)}D.translate(0,-t.ls),D.translate(V,0,0),D.translate(x[0]*S[a].an/200,x[1]*N/100,0),s+=S[a].l+t.tr/1e3*t.finalSize}at=[D.props[0],D.props[1],D.props[2],D.props[3],D.props[4],D.props[5],D.props[6],D.props[7],D.props[8],D.props[9],D.props[10],D.props[11],D.props[12],D.props[13],D.props[14],D.props[15]],Z=B}C<=a?(O=new pt(Z,U,J,K,it,at),this.renderedLetters.push(O),C+=1,this.lettersChangedFlag=!0):(O=this.renderedLetters[a],this.lettersChangedFlag=O.update(Z,U,J,K,it,at)||this.lettersChangedFlag)}}},ht.prototype.getValue=function(){this._elem.globalData.frameId!==this._frameId&&(this._frameId=this._elem.globalData.frameId,this.iterateDynamicProperties())},ht.prototype.mHelper=new V,ht.prototype.defaultPropsArray=[],j([N],ht),pt.prototype.update=function(t,e,s,i,a,r){this._mdf.o=!1,this._mdf.sw=!1,this._mdf.sc=!1,this._mdf.fc=!1,this._mdf.m=!1,this._mdf.p=!1;var n=!1;return this.o!==t&&(this.o=t,this._mdf.o=!0,n=!0),this.sw!==e&&(this.sw=e,this._mdf.sw=!0,n=!0),this.sc!==s&&(this.sc=s,this._mdf.sc=!0,n=!0),this.fc!==i&&(this.fc=i,this._mdf.fc=!0,n=!0),this.m!==a&&(this.m=a,this._mdf.m=!0,n=!0),!r.length||this.p[0]===r[0]&&this.p[1]===r[1]&&this.p[4]===r[4]&&this.p[5]===r[5]&&this.p[12]===r[12]&&this.p[13]===r[13]||(this.p=r,this._mdf.p=!0,n=!0),n},ft.prototype.defaultBoxWidth=[0,0],ft.prototype.copyData=function(t,e){for(var s in e)e.hasOwnProperty(s)&&(t[s]=e[s]);return t},ft.prototype.setCurrentData=function(t){t.__complete||this.completeTextData(t),this.currentData=t,this.currentData.boxWidth=this.currentData.boxWidth||this.defaultBoxWidth,this._mdf=!0},ft.prototype.searchProperty=function(){return this.searchKeyframes()},ft.prototype.searchKeyframes=function(){return this.kf=this.data.d.k.length>1,this.kf&&this.addEffect(this.getKeyframeValue.bind(this)),this.kf},ft.prototype.addEffect=function(t){this.effectsSequence.push(t),this.elem.addDynamicProperty(this)},ft.prototype.getValue=function(t){if(this.elem.globalData.frameId!==this.frameId&&this.effectsSequence.length||t){this.currentData.t=this.data.d.k[this.keysIndex].s.t;var e=this.currentData,s=this.keysIndex;if(this.lock)this.setCurrentData(this.currentData);else{this.lock=!0,this._mdf=!1;var i,a=this.effectsSequence.length,r=t||this.data.d.k[this.keysIndex].s;for(i=0;i<a;i+=1)r=s!==this.keysIndex?this.effectsSequence[i](r,r.t):this.effectsSequence[i](this.currentData,r.t);e!==r&&this.setCurrentData(r),this.pv=this.v=this.currentData,this.lock=!1,this.frameId=this.elem.globalData.frameId}}},ft.prototype.getKeyframeValue=function(){for(var t=this.data.d.k,e=this.elem.comp.renderedFrame,s=0,i=t.length;s<=i-1&&(t[s].s,!(s===i-1||t[s+1].t>e));)s+=1;return this.keysIndex!==s&&(this.keysIndex=s),this.data.d.k[this.keysIndex].s},ft.prototype.buildFinalText=function(t){for(var e,s=H.getCombinedCharacterCodes(),i=[],a=0,r=t.length;a<r;)e=t.charCodeAt(a),-1!==s.indexOf(e)?i[i.length-1]+=t.charAt(a):e>=55296&&e<=56319&&(e=t.charCodeAt(a+1))>=56320&&e<=57343?(i.push(t.substr(a,2)),++a):i.push(t.charAt(a)),a+=1;return i},ft.prototype.completeTextData=function(t){t.__complete=!0;var e,s,i,a,r,n,o,h=this.elem.globalData.fontManager,l=this.data,p=[],f=0,c=l.m.g,m=0,d=0,u=0,g=[],v=0,y=0,_=h.getFontByName(t.f),b=0,x=_.fStyle?_.fStyle.split(" "):[],k="normal",P="normal";for(s=x.length,e=0;e<s;e+=1)switch(x[e].toLowerCase()){case"italic":P="italic";break;case"bold":k="700";break;case"black":k="900";break;case"medium":k="500";break;case"regular":case"normal":k="400";break;case"light":case"thin":k="200"}t.fWeight=_.fWeight||k,t.fStyle=P,t.finalSize=t.s,t.finalText=this.buildFinalText(t.t),s=t.finalText.length,t.finalLineHeight=t.lh;var D,C=t.tr/1e3*t.finalSize;if(t.sz)for(var S,w,T=!0,M=t.sz[0],F=t.sz[1];T;){S=0,v=0,s=(w=this.buildFinalText(t.t)).length,C=t.tr/1e3*t.finalSize;var A=-1;for(e=0;e<s;e+=1)D=w[e].charCodeAt(0),i=!1," "===w[e]?A=e:13!==D&&3!==D||(v=0,i=!0,S+=t.finalLineHeight||1.2*t.finalSize),h.chars?(o=h.getCharData(w[e],_.fStyle,_.fFamily),b=i?0:o.w*t.finalSize/100):b=h.measureText(w[e],t.f,t.finalSize),v+b>M&&" "!==w[e]?(-1===A?s+=1:e=A,S+=t.finalLineHeight||1.2*t.finalSize,w.splice(e,A===e?1:0,"\r"),A=-1,v=0):(v+=b,v+=C);S+=_.ascent*t.finalSize/100,this.canResize&&t.finalSize>this.minimumFontSize&&F<S?(t.finalSize-=1,t.finalLineHeight=t.finalSize*t.lh/t.s):(t.finalText=w,s=t.finalText.length,T=!1)}v=-C,b=0;var L,I=0;for(e=0;e<s;e+=1)if(i=!1,D=(L=t.finalText[e]).charCodeAt(0)," "===L?a=" ":13===D||3===D?(I=0,g.push(v),y=v>y?v:y,v=-2*C,a="",i=!0,u+=1):a=t.finalText[e],h.chars?(o=h.getCharData(L,_.fStyle,h.getFontByName(t.f).fFamily),b=i?0:o.w*t.finalSize/100):b=h.measureText(a,t.f,t.finalSize)," "===L?I+=b+C:(v+=b+C+I,I=0),p.push({l:b,an:b,add:m,n:i,anIndexes:[],val:a,line:u,animatorJustifyOffset:0}),2==c){if(m+=b,""===a||" "===a||e===s-1){for(""!==a&&" "!==a||(m-=b);d<=e;)p[d].an=m,p[d].ind=f,p[d].extra=b,d+=1;f+=1,m=0}}else if(3==c){if(m+=b,""===a||e===s-1){for(""===a&&(m-=b);d<=e;)p[d].an=m,p[d].ind=f,p[d].extra=b,d+=1;m=0,f+=1}}else p[f].ind=f,p[f].extra=0,f+=1;if(t.l=p,y=v>y?v:y,g.push(v),t.sz)t.boxWidth=t.sz[0],t.justifyOffset=0;else switch(t.boxWidth=y,t.j){case 1:t.justifyOffset=-t.boxWidth;break;case 2:t.justifyOffset=-t.boxWidth/2;break;default:t.justifyOffset=0}t.lineWidths=g;var E,O,N=l.a;n=N.length;var R,z,V=[];for(r=0;r<n;r+=1){for((E=N[r]).a.sc&&(t.strokeColorAnim=!0),E.a.sw&&(t.strokeWidthAnim=!0),(E.a.fc||E.a.fh||E.a.fs||E.a.fb)&&(t.fillColorAnim=!0),z=0,R=E.s.b,e=0;e<s;e+=1)(O=p[e]).anIndexes[r]=z,(1==R&&""!==O.val||2==R&&""!==O.val&&" "!==O.val||3==R&&(O.n||" "==O.val||e==s-1)||4==R&&(O.n||e==s-1))&&(1===E.s.rn&&V.push(z),z+=1);l.a[r].s.totalChars=z;var q,j=-1;if(1===E.s.rn)for(e=0;e<s;e+=1)j!=(O=p[e]).anIndexes[r]&&(j=O.anIndexes[r],q=V.splice(Math.floor(Math.random()*V.length),1)[0]),O.anIndexes[r]=q}t.yOffset=t.finalLineHeight||1.2*t.finalSize,t.ls=t.ls||0,t.ascent=_.ascent*t.finalSize/100},ft.prototype.updateDocumentData=function(t,e){e=void 0===e?this.keysIndex:e;var s=this.copyData({},this.data.d.k[e].s);s=this.copyData(s,t),this.data.d.k[e].s=s,this.recalculate(e),this.elem.addDynamicProperty(this)},ft.prototype.recalculate=function(t){var e=this.data.d.k[t].s;e.__complete=!1,this.keysIndex=0,this._isFirstFrame=!0,this.getValue(e)},ft.prototype.canResizeFont=function(t){this.canResize=t,this.recalculate(this.keysIndex),this.elem.addDynamicProperty(this)},ft.prototype.setMinimumFontSize=function(t){this.minimumFontSize=Math.floor(t)||1,this.recalculate(this.keysIndex),this.elem.addDynamicProperty(this)};var ct,mt=function(){var t=Math.max,e=Math.min,s=Math.floor;function i(t,e){this._currentTextLength=-1,this.k=!1,this.data=e,this.elem=t,this.comp=t.comp,this.finalS=0,this.finalE=0,this.initDynamicPropertyContainer(t),this.s=X.getProp(t,e.s||{k:0},0,0,this),this.e="e"in e?X.getProp(t,e.e,0,0,this):{v:100},this.o=X.getProp(t,e.o||{k:0},0,0,this),this.xe=X.getProp(t,e.xe||{k:0},0,0,this),this.ne=X.getProp(t,e.ne||{k:0},0,0,this),this.a=X.getProp(t,e.a,0,.01,this),this.dynamicProperties.length||this.getValue()}return i.prototype={getMult:function(i){this._currentTextLength!==this.elem.textProperty.currentData.l.length&&this.getValue();var a=q.getBezierEasing(this.ne.v/100,0,1-this.xe.v/100,1).get,r=0,n=this.finalS,o=this.finalE,h=this.data.sh;if(2==h)r=a(r=o===n?i>=o?1:0:t(0,e(.5/(o-n)+(i-n)/(o-n),1)));else if(3==h)r=a(r=o===n?i>=o?0:1:1-t(0,e(.5/(o-n)+(i-n)/(o-n),1)));else if(4==h)o===n?r=0:(r=t(0,e(.5/(o-n)+(i-n)/(o-n),1)))<.5?r*=2:r=1-2*(r-.5),r=a(r);else if(5==h){if(o===n)r=0;else{var l=o-n,p=-l/2+(i=e(t(0,i+.5-n),o-n)),f=l/2;r=Math.sqrt(1-p*p/(f*f))}r=a(r)}else 6==h?(o===n?r=0:(i=e(t(0,i+.5-n),o-n),r=(1+Math.cos(Math.PI+2*Math.PI*i/(o-n)))/2),r=a(r)):(i>=s(n)&&(r=i-n<0?1-(n-i):t(0,e(o-i,1))),r=a(r));return r*this.a.v},getValue:function(t){this.iterateDynamicProperties(),this._mdf=t||this._mdf,this._currentTextLength=this.elem.textProperty.currentData.l.length||0,t&&2===this.data.r&&(this.e.v=this._currentTextLength);var e=2===this.data.r?1:100/this.data.totalChars,s=this.o.v/e,i=this.s.v/e+s,a=this.e.v/e+s;if(i>a){var r=i;i=a,a=r}this.finalS=i,this.finalE=a}},j([N],i),{getTextSelectorProp:function(t,e,s){return new i(t,e,s)}}}(),dt=function(t,e,s,i){var a=0,r=t,n=E(r);return{newElement:function(){return a?n[a-=1]:e()},release:function(t){a===r&&(n=ut.double(n),r*=2),s&&s(t),n[a]=t,a+=1}}},ut={double:function(t){return t.concat(E(t.length))}},gt=dt(8,(function(){return I("float32",2)})),vt=((ct=dt(4,(function(){return new G}),(function(t){var e,s=t._length;for(e=0;e<s;e+=1)gt.release(t.v[e]),gt.release(t.i[e]),gt.release(t.o[e]),t.v[e]=null,t.i[e]=null,t.o[e]=null;t._length=0,t.c=!1}))).clone=function(t){var e,s=ct.newElement(),i=void 0===t._length?t.v.length:t._length;for(s.setLength(i),s.c=t.c,e=0;e<i;e+=1)s.setTripleAt(t.v[e][0],t.v[e][1],t.o[e][0],t.o[e][1],t.i[e][0],t.i[e][1],e);return s},ct),yt=function(){var t={newShapeCollection:function(){return e?i[e-=1]:new st},release:function(t){var a,r=t._length;for(a=0;a<r;a+=1)vt.release(t.shapes[a]);t._length=0,e===s&&(i=ut.double(i),s*=2),i[e]=t,e+=1}},e=0,s=4,i=E(s);return t}(),_t=dt(8,(function(){return{lengths:[],totalLength:0}}),(function(t){var e,s=t.lengths.length;for(e=0;e<s;e+=1)bt.release(t.lengths[e]);t.lengths.length=0})),bt=dt(8,(function(){return{addedLength:0,percents:I("float32",c),lengths:I("float32",c)}}));function xt(){}function kt(e,s){this.animationItem=e,this.renderConfig={clearAnimation:!(!s||void 0===s.clearAnimation)&&s.clearAnimation,setGlobalAlphaError:!(!s||void 0===s.setGlobalAlphaError)&&s.setGlobalAlphaError,setPreLoad:!(!s||void 0===s.setPreLoad)&&s.setPreLoad,transformPerformance:s&&void 0!==s.transformPerformance?s.transformPerformance:"default",clearCanvas:!s||void 0===s.clearCanvas||s.clearCanvas,context:s&&s.context||null,progressiveLoad:s&&s.progressiveLoad||!1,preserveAspectRatio:s&&s.preserveAspectRatio||"xMidYMid meet",imagePreserveAspectRatio:s&&s.imagePreserveAspectRatio||"xMidYMid slice",className:s&&s.className||""},this.renderConfig.dpr=s&&s.dpr||1,this.animationItem.wrapper&&(this.renderConfig.dpr=s&&s.dpr||t.devicePixelRatio||1),this.renderedFrame=-1,this.globalData={frameNum:-1,_mdf:!1,renderConfig:this.renderConfig,currentGlobalAlpha:-1},this.contextData=new qt,this.elements=[],this.pendingElements=[],this.transformMat=new V,this.completeLayers=!1,this.rendererType="canvas"}function Pt(t,s,i){this.data=t,this.element=s,this.globalData=i,this.storedData=[],this.masksProperties=this.data.masksProperties||[],this.maskElement=null;var a,r=this.globalData.defs,n=this.masksProperties?this.masksProperties.length:0;this.viewData=E(n),this.solidPath="";var o,h,l,p,f,c,m,d=this.masksProperties,u=0,g=[],v=S(),y="clipPath",_="clip-path";for(a=0;a<n;a++)if(("a"!==d[a].mode&&"n"!==d[a].mode||d[a].inv||100!==d[a].o.k||d[a].o.x)&&(y="mask",_="mask"),"s"!=d[a].mode&&"i"!=d[a].mode||0!==u?p=null:((p=createNS("rect")).setAttribute("fill","#ffffff"),p.setAttribute("width",this.element.comp.data.w||0),p.setAttribute("height",this.element.comp.data.h||0),g.push(p)),o=createNS("path"),"n"!=d[a].mode){var b;if(u+=1,o.setAttribute("fill","s"===d[a].mode?"#000000":"#ffffff"),o.setAttribute("clip-rule","nonzero"),0!==d[a].x.k?(y="mask",_="mask",m=X.getProp(this.element,d[a].x,0,null,this.element),b=S(),(f=createNS("filter")).setAttribute("id",b),(c=createNS("feMorphology")).setAttribute("operator","erode"),c.setAttribute("in","SourceGraphic"),c.setAttribute("radius","0"),f.appendChild(c),r.appendChild(f),o.setAttribute("stroke","s"===d[a].mode?"#000000":"#ffffff")):(c=null,m=null),this.storedData[a]={elem:o,x:m,expan:c,lastPath:"",lastOperator:"",filterId:b,lastRadius:0},"i"==d[a].mode){l=g.length;var x=createNS("g");for(h=0;h<l;h+=1)x.appendChild(g[h]);var k=createNS("mask");k.setAttribute("mask-type","alpha"),k.setAttribute("id",v+"_"+u),k.appendChild(o),r.appendChild(k),x.setAttribute("mask","url("+e+"#"+v+"_"+u+")"),g.length=0,g.push(x)}else g.push(o);d[a].inv&&!this.solidPath&&(this.solidPath=this.createLayerSolidPath()),this.viewData[a]={elem:o,lastPath:"",op:X.getProp(this.element,d[a].o,0,.01,this.element),prop:K.getShapeProp(this.element,d[a],3),invRect:p},this.viewData[a].prop.k||this.drawPath(d[a],this.viewData[a].prop.v,this.viewData[a])}else this.viewData[a]={op:X.getProp(this.element,d[a].o,0,.01,this.element),prop:K.getShapeProp(this.element,d[a],3),elem:o,lastPath:""},r.appendChild(o);for(this.maskElement=createNS(y),n=g.length,a=0;a<n;a+=1)this.maskElement.appendChild(g[a]);u>0&&(this.maskElement.setAttribute("id",v),this.element.maskedElement.setAttribute(_,"url("+e+"#"+v+")"),r.appendChild(this.maskElement)),this.viewData.length&&this.element.addRenderableComponent(this)}function Dt(){}function Ct(){}function St(){}function wt(){}function Tt(){}function Mt(t,e){this.elem=t,this.pos=e}function Ft(){this.sequences={},this.sequenceList=[],this.transform_key_count=0}function At(t,e,s,i){this.styledShapes=[],this.tr=[0,0,0,0,0,0];var a=4;"rc"==e.ty?a=5:"el"==e.ty?a=6:"sr"==e.ty&&(a=7),this.sh=K.getShapeProp(t,e,a,t);var r,n,o=s.length;for(r=0;r<o;r+=1)s[r].closed||(n={transforms:i.addTransformSequence(s[r].transforms),trNodes:[]},this.styledShapes.push(n),s[r].elements.push(n))}function Lt(){}function It(t,e,s){this.initFrame(),this.initBaseData(t,e,s),this.initFrame(),this.initTransform(t,e,s),this.initHierarchy()}function Et(){}function Ot(){}function Nt(){}function Rt(t,e,s){this.assetData=e.getAssetData(t.refId),this.initElement(t,e,s),this.sourceRect={top:0,left:0,width:this.assetData.w,height:this.assetData.h}}function zt(t,e,s){this.initElement(t,e,s)}function Vt(t,e,s){this.initElement(t,e,s)}function qt(){var t;for(this.saved=[],this.cArrPos=0,this.cTr=new V,this.cO=1,this.savedOp=I("float32",15),t=0;t<15;t+=1)this.saved[t]=I("float32",16);this._length=15}function jt(){}function Wt(t,e,s){this.assetData=e.getAssetData(t.refId),this.img=e.imageLoader.getImage(this.assetData),this.initElement(t,e,s)}function Bt(t,e,s){this.completeLayers=!1,this.layers=t.layers,this.pendingElements=[],this.elements=E(this.layers.length),this.initElement(t,e,s),this.tm=t.tm?X.getProp(this,t.tm,0,e.frameRate,this):{_placeholder:!0}}function Ht(t,e){this.data=t,this.element=e,this.masksProperties=this.data.masksProperties||[],this.viewData=E(this.masksProperties.length);var s,i=this.masksProperties.length,a=!1;for(s=0;s<i;s++)"n"!==this.masksProperties[s].mode&&(a=!0),this.viewData[s]=K.getShapeProp(this.element,this.masksProperties[s],3);this.hasMasks=a,a&&this.element.addRenderableComponent(this)}function Xt(t,e,s){this.shapes=[],this.shapesData=t.shapes,this.stylesList=[],this.itemsData=[],this.prevViewData=[],this.shapeModifiers=[],this.processedElements=[],this.transformsManager=new Ft,this.initElement(t,e,s)}function Yt(t,e,s){this.initElement(t,e,s)}function Gt(t,e,s){this.textSpans=[],this.yOffset=0,this.fillColorAnim=!1,this.strokeColorAnim=!1,this.strokeWidthAnim=!1,this.stroke=!1,this.fill=!1,this.justifyOffset=0,this.currentRender=null,this.renderType="canvas",this.values={fill:"rgba(0,0,0,0)",stroke:"rgba(0,0,0,0)",sWidth:0,fValue:""},this.initElement(t,e,s)}function Ut(){}xt.prototype.checkLayers=function(t){var e,s,i=this.layers.length;for(this.completeLayers=!0,e=i-1;e>=0;e--)this.elements[e]||(s=this.layers[e]).ip-s.st<=t-this.layers[e].st&&s.op-s.st>t-this.layers[e].st&&this.buildItem(e),this.completeLayers=!!this.elements[e]&&this.completeLayers;this.checkPendingElements()},xt.prototype.createItem=function(t){switch(t.ty){case 2:return this.createImage(t);case 0:return this.createComp(t);case 1:return this.createSolid(t);case 3:return this.createNull(t);case 4:return this.createShape(t);case 5:return this.createText(t);case 13:return this.createCamera(t)}return this.createNull(t)},xt.prototype.createCamera=function(){throw new Error("You're using a 3d camera. Try the html renderer.")},xt.prototype.buildAllItems=function(){var t,e=this.layers.length;for(t=0;t<e;t+=1)this.buildItem(t);this.checkPendingElements()},xt.prototype.includeLayers=function(t){this.completeLayers=!1;var e,s,i=t.length,a=this.layers.length;for(e=0;e<i;e+=1)for(s=0;s<a;){if(this.layers[s].id==t[e].id){this.layers[s]=t[e];break}s+=1}},xt.prototype.setProjectInterface=function(t){this.globalData.projectInterface=t},xt.prototype.initItems=function(){this.globalData.progressiveLoad||this.buildAllItems()},xt.prototype.buildElementParenting=function(t,e,s){for(var i=this.elements,a=this.layers,r=0,n=a.length;r<n;)a[r].ind==e&&(i[r]&&!0!==i[r]?(s.push(i[r]),i[r].setAsParent(),void 0!==a[r].parent?this.buildElementParenting(t,a[r].parent,s):t.setHierarchy(s)):(this.buildItem(r),this.addPendingElement(t))),r+=1},xt.prototype.addPendingElement=function(t){this.pendingElements.push(t)},xt.prototype.searchExtraCompositions=function(t){var e,s=t.length;for(e=0;e<s;e+=1)if(t[e].xt){var i=this.createComp(t[e]);this.globalData.projectInterface.registerComposition(i)}},xt.prototype.setupGlobalData=function(t,e){this.globalData.fontManager=new H,this.globalData.fontManager.addChars(t.chars),this.globalData.fontManager.addFonts(t.fonts,e),this.globalData.getAssetData=this.animationItem.getAssetData.bind(this.animationItem),this.globalData.getAssetsPath=this.animationItem.getAssetsPath.bind(this.animationItem),this.globalData.imageLoader=this.animationItem.imagePreloader,this.globalData.frameId=0,this.globalData.frameRate=t.fr,this.globalData.nm=t.nm,this.globalData.compSize={w:t.w,h:t.h}},j([xt],kt),kt.prototype.createShape=function(t){return new Xt(t,this.globalData,this)},kt.prototype.createText=function(t){return new Gt(t,this.globalData,this)},kt.prototype.createImage=function(t){return new Wt(t,this.globalData,this)},kt.prototype.createComp=function(t){return new Bt(t,this.globalData,this)},kt.prototype.createSolid=function(t){return new Yt(t,this.globalData,this)},kt.prototype.createNull=function(t){return new It(t,this.globalData,this)},kt.prototype.ctxTransform=function(t){if(1!==t[0]||0!==t[1]||0!==t[4]||1!==t[5]||0!==t[12]||0!==t[13])if(this.renderConfig.clearCanvas){this.transformMat.cloneFromProps(t);var e=this.contextData.cTr.props;this.transformMat.transform(e[0],e[1],e[2],e[3],e[4],e[5],e[6],e[7],e[8],e[9],e[10],e[11],e[12],e[13],e[14],e[15]),this.contextData.cTr.cloneFromProps(this.transformMat.props);var s=this.contextData.cTr.props;"high"===ee?this.canvasContext.setTransform(parseFloat(s[0].toFixed(2)),Math.round(s[1]),Math.round(s[4]),parseFloat(s[5].toFixed(2)),Math.round(s[12]),Math.round(s[13])):this.canvasContext.setTransform(s[0],s[1],s[4],s[5],s[12],s[13])}else this.canvasContext.transform(t[0],t[1],t[4],t[5],t[12],t[13])},kt.prototype.ctxOpacity=function(t){if(!this.renderConfig.clearCanvas)return this.canvasContext.globalAlpha*=t<0?0:t,void(this.globalData.currentGlobalAlpha=this.contextData.cO);this.contextData.cO*=t<0?0:t,this.globalData.currentGlobalAlpha!==this.contextData.cO&&(this.canvasContext.globalAlpha=this.contextData.cO,this.globalData.currentGlobalAlpha=this.contextData.cO)},kt.prototype.reset=function(){this.renderConfig.clearCanvas?this.contextData.reset():this.canvasContext.restore()},kt.prototype.save=function(t){if(this.renderConfig.clearCanvas){t&&this.canvasContext.save();var e=this.contextData.cTr.props;this.contextData._length<=this.contextData.cArrPos&&this.contextData.duplicate();var s,i=this.contextData.saved[this.contextData.cArrPos];for(s=0;s<16;s+=1)i[s]=e[s];this.contextData.savedOp[this.contextData.cArrPos]=this.contextData.cO,this.contextData.cArrPos+=1}else this.canvasContext.save()},kt.prototype.restore=function(t){if(this.renderConfig.clearCanvas){t&&(this.canvasContext.restore(),this.globalData.blendMode="source-over"),this.contextData.cArrPos-=1;var e,s=this.contextData.saved[this.contextData.cArrPos],i=this.contextData.cTr.props;for(e=0;e<16;e+=1)i[e]=s[e];this.canvasContext.setTransform(s[0],s[1],s[4],s[5],s[12],s[13]),s=this.contextData.savedOp[this.contextData.cArrPos],this.contextData.cO=s,this.globalData.currentGlobalAlpha!==s&&(this.canvasContext.globalAlpha=s,this.globalData.currentGlobalAlpha=s)}else this.canvasContext.restore()},kt.prototype.configAnimation=function(t){this.animationItem.wrapper?(this.animationItem.container=O("canvas"),this.animationItem.container.style.width="100%",this.animationItem.container.style.height="100%",this.animationItem.container.style.transformOrigin=this.animationItem.container.style.mozTransformOrigin=this.animationItem.container.style.webkitTransformOrigin=this.animationItem.container.style["-webkit-transform"]="0px 0px 0px",this.animationItem.wrapper.appendChild(this.animationItem.container),this.canvasContext=this.animationItem.container.getContext("2d"),this.renderConfig.className&&this.animationItem.container.setAttribute("class",this.renderConfig.className)):this.canvasContext=this.renderConfig.context,this.data=t,this.layers=t.layers,this.transformCanvas={w:t.w,h:t.h,sx:0,sy:0,tx:0,ty:0},this.setupGlobalData(t,d.body),this.globalData.canvasContext=this.canvasContext,this.globalData.renderer=this,this.globalData.isDashed=!1,this.globalData.progressiveLoad=this.renderConfig.progressiveLoad,this.globalData.transformCanvas=this.transformCanvas,this.elements=E(t.layers.length),this.updateContainerSize()},kt.prototype.updateContainerSize=function(){var t,e,s,i;if(this.reset(),this.animationItem.wrapper&&this.animationItem.container?(t=this.animationItem.wrapper.offsetWidth,e=this.animationItem.wrapper.offsetHeight,this.animationItem.container.setAttribute("width",t*this.renderConfig.dpr),this.animationItem.container.setAttribute("height",e*this.renderConfig.dpr)):(t=this.canvasContext.canvas.width*this.renderConfig.dpr,e=this.canvasContext.canvas.height*this.renderConfig.dpr),-1!==this.renderConfig.preserveAspectRatio.indexOf("meet")||-1!==this.renderConfig.preserveAspectRatio.indexOf("slice")){var a=this.renderConfig.preserveAspectRatio.split(" "),r=a[1]||"meet",n=a[0]||"xMidYMid",o=n.substr(0,4),h=n.substr(4);s=t/e,(i=this.transformCanvas.w/this.transformCanvas.h)>s&&"meet"===r||i<s&&"slice"===r?(this.transformCanvas.sx=t/(this.transformCanvas.w/this.renderConfig.dpr),this.transformCanvas.sy=t/(this.transformCanvas.w/this.renderConfig.dpr)):(this.transformCanvas.sx=e/(this.transformCanvas.h/this.renderConfig.dpr),this.transformCanvas.sy=e/(this.transformCanvas.h/this.renderConfig.dpr)),this.transformCanvas.tx="xMid"===o&&(i<s&&"meet"===r||i>s&&"slice"===r)?(t-this.transformCanvas.w*(e/this.transformCanvas.h))/2*this.renderConfig.dpr:"xMax"===o&&(i<s&&"meet"===r||i>s&&"slice"===r)?(t-this.transformCanvas.w*(e/this.transformCanvas.h))*this.renderConfig.dpr:0,this.transformCanvas.ty="YMid"===h&&(i>s&&"meet"===r||i<s&&"slice"===r)?(e-this.transformCanvas.h*(t/this.transformCanvas.w))/2*this.renderConfig.dpr:"YMax"===h&&(i>s&&"meet"===r||i<s&&"slice"===r)?(e-this.transformCanvas.h*(t/this.transformCanvas.w))*this.renderConfig.dpr:0}else"none"==this.renderConfig.preserveAspectRatio?(this.transformCanvas.sx=t/(this.transformCanvas.w/this.renderConfig.dpr),this.transformCanvas.sy=e/(this.transformCanvas.h/this.renderConfig.dpr),this.transformCanvas.tx=0,this.transformCanvas.ty=0):(this.transformCanvas.sx=this.renderConfig.dpr,this.transformCanvas.sy=this.renderConfig.dpr,this.transformCanvas.tx=0,this.transformCanvas.ty=0);this.transformCanvas.props=[this.transformCanvas.sx,0,0,0,0,this.transformCanvas.sy,0,0,0,0,1,0,this.transformCanvas.tx,this.transformCanvas.ty,0,1],this.ctxTransform(this.transformCanvas.props),this.canvasContext.beginPath(),this.canvasContext.rect(0,0,this.transformCanvas.w,this.transformCanvas.h),this.canvasContext.closePath(),this.canvasContext.clip(),this.renderFrame(this.renderedFrame,!0)},kt.prototype.destroy=function(){var t;for(this.renderConfig.clearCanvas&&(this.animationItem.wrapper.innerHTML=""),t=(this.layers?this.layers.length:0)-1;t>=0;t-=1)this.elements[t]&&this.elements[t].destroy();this.elements.length=0,this.globalData.canvasContext=null,this.animationItem.container=null,this.destroyed=!0},kt.prototype.renderFrame=function(t,e){if((this.renderedFrame!==t||!0!==this.renderConfig.clearCanvas||e)&&!this.destroyed&&-1!==t){this.renderedFrame=t,this.globalData.frameNum=t-this.animationItem._isFirstFrame,this.globalData.frameId+=1,this.globalData._mdf=!this.renderConfig.clearCanvas||e,this.globalData.projectInterface.currentFrame=t;var s,i=this.layers.length;for(this.completeLayers||this.checkLayers(t),s=0;s<i;s++)(this.completeLayers||this.elements[s])&&this.elements[s].prepareFrame(t-this.layers[s].st);if(this.globalData._mdf){for(!0===this.renderConfig.clearCanvas||this.save(),s=i-1;s>=0;s-=1)(this.completeLayers||this.elements[s])&&this.elements[s].renderFrame();!0!==this.renderConfig.clearCanvas&&this.restore()}}},kt.prototype.buildItem=function(t){var e=this.elements;if(!e[t]&&99!=this.layers[t].ty){var s=this.createItem(this.layers[t],this,this.globalData);e[t]=s}},kt.prototype.checkPendingElements=function(){for(;this.pendingElements.length;)this.pendingElements.pop().checkParenting()},kt.prototype.hide=function(){this.animationItem.container.style.display="none"},kt.prototype.show=function(){this.animationItem.container.style.display="block"},Pt.prototype.getMaskProperty=function(t){return this.viewData[t].prop},Pt.prototype.renderFrame=function(t){var s,i=this.element.finalTransform.mat,a=this.masksProperties.length;for(s=0;s<a;s++)if((this.viewData[s].prop._mdf||t)&&this.drawPath(this.masksProperties[s],this.viewData[s].prop.v,this.viewData[s]),(this.viewData[s].op._mdf||t)&&this.viewData[s].elem.setAttribute("fill-opacity",this.viewData[s].op.v),"n"!==this.masksProperties[s].mode&&(this.viewData[s].invRect&&(this.element.finalTransform.mProp._mdf||t)&&(this.viewData[s].invRect.setAttribute("x",-i.props[12]),this.viewData[s].invRect.setAttribute("y",-i.props[13])),this.storedData[s].x&&(this.storedData[s].x._mdf||t))){var r=this.storedData[s].expan;this.storedData[s].x.v<0?("erode"!==this.storedData[s].lastOperator&&(this.storedData[s].lastOperator="erode",this.storedData[s].elem.setAttribute("filter","url("+e+"#"+this.storedData[s].filterId+")")),r.setAttribute("radius",-this.storedData[s].x.v)):("dilate"!==this.storedData[s].lastOperator&&(this.storedData[s].lastOperator="dilate",this.storedData[s].elem.setAttribute("filter",null)),this.storedData[s].elem.setAttribute("stroke-width",2*this.storedData[s].x.v))}},Pt.prototype.getMaskelement=function(){return this.maskElement},Pt.prototype.createLayerSolidPath=function(){var t="M0,0 ";return t+=" h"+this.globalData.compSize.w,t+=" v"+this.globalData.compSize.h,(t+=" h-"+this.globalData.compSize.w)+" v-"+this.globalData.compSize.h+" "},Pt.prototype.drawPath=function(t,e,s){var i,a,r=" M"+e.v[0][0]+","+e.v[0][1];for(a=e._length,i=1;i<a;i+=1)r+=" C"+e.o[i-1][0]+","+e.o[i-1][1]+" "+e.i[i][0]+","+e.i[i][1]+" "+e.v[i][0]+","+e.v[i][1];if(e.c&&a>1&&(r+=" C"+e.o[i-1][0]+","+e.o[i-1][1]+" "+e.i[0][0]+","+e.i[0][1]+" "+e.v[0][0]+","+e.v[0][1]),s.lastPath!==r){var n="";s.elem&&(e.c&&(n=t.inv?this.solidPath+r:r),s.elem.setAttribute("d",n)),s.lastPath=r}},Pt.prototype.destroy=function(){this.element=null,this.globalData=null,this.maskElement=null,this.data=null,this.masksProperties=null},Dt.prototype={initHierarchy:function(){this.hierarchy=[],this._isParent=!1,this.checkParenting()},setHierarchy:function(t){this.hierarchy=t},setAsParent:function(){this._isParent=!0},checkParenting:function(){void 0!==this.data.parent&&this.comp.buildElementParenting(this,this.data.parent,[])}},Ct.prototype={initFrame:function(){this._isFirstFrame=!1,this.dynamicProperties=[],this._mdf=!1},prepareProperties:function(t,e){var s,i=this.dynamicProperties.length;for(s=0;s<i;s+=1)(e||this._isParent&&"transform"===this.dynamicProperties[s].propType)&&(this.dynamicProperties[s].getValue(),this.dynamicProperties[s]._mdf&&(this.globalData._mdf=!0,this._mdf=!0))},addDynamicProperty:function(t){-1===this.dynamicProperties.indexOf(t)&&this.dynamicProperties.push(t)}},St.prototype={initTransform:function(){this.finalTransform={mProp:this.data.ks?Y.getTransformProperty(this,this.data.ks,this):{o:0},_matMdf:!1,_opMdf:!1,mat:new V},this.data.ao&&(this.finalTransform.mProp.autoOriented=!0),this.data.ty},renderTransform:function(){if(this.finalTransform._opMdf=this.finalTransform.mProp.o._mdf||this._isFirstFrame,this.finalTransform._matMdf=this.finalTransform.mProp._mdf||this._isFirstFrame,this.hierarchy){var t,e=this.finalTransform.mat,s=0,i=this.hierarchy.length;if(!this.finalTransform._matMdf)for(;s<i;){if(this.hierarchy[s].finalTransform.mProp._mdf){this.finalTransform._matMdf=!0;break}s+=1}if(this.finalTransform._matMdf)for(t=this.finalTransform.mProp.v.props,e.cloneFromProps(t),s=0;s<i;s+=1)t=this.hierarchy[s].finalTransform.mProp.v.props,e.transform(t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8],t[9],t[10],t[11],t[12],t[13],t[14],t[15])}},globalToLocal:function(t){var e=[];e.push(this.finalTransform);for(var s=!0,i=this.comp;s;)i.finalTransform?(i.data.hasMask&&e.splice(0,0,i.finalTransform),i=i.comp):s=!1;var a,r,n=e.length;for(a=0;a<n;a+=1)r=e[a].mat.applyToPointArray(0,0,0),t=[t[0]-r[0],t[1]-r[1],0];return t},mHelper:new V},wt.prototype={initRenderable:function(){this.isInRange=!1,this.hidden=!1,this.isTransparent=!1,this.renderableComponents=[]},addRenderableComponent:function(t){-1===this.renderableComponents.indexOf(t)&&this.renderableComponents.push(t)},removeRenderableComponent:function(t){-1!==this.renderableComponents.indexOf(t)&&this.renderableComponents.splice(this.renderableComponents.indexOf(t),1)},prepareRenderableFrame:function(t){this.checkLayerLimits(t)},checkTransparency:function(){this.finalTransform.mProp.o.v<=0?!this.isTransparent&&this.globalData.renderConfig.hideOnTransparent&&(this.isTransparent=!0,this.hide()):this.isTransparent&&(this.isTransparent=!1,this.show())},checkLayerLimits:function(t){this.data.ip-this.data.st<=t&&this.data.op-this.data.st>t?!0!==this.isInRange&&(this.globalData._mdf=!0,this._mdf=!0,this.isInRange=!0,this.show()):!1!==this.isInRange&&(this.globalData._mdf=!0,this.isInRange=!1,this.hide())},renderRenderable:function(){var t,e=this.renderableComponents.length;for(t=0;t<e;t+=1)this.renderableComponents[t].renderFrame(this._isFirstFrame)},sourceRectAtTime:function(){return{top:0,left:0,width:100,height:100}},getLayerSize:function(){return 5===this.data.ty?{w:this.data.textData.width,h:this.data.textData.height}:{w:this.data.width,h:this.data.height}}},j([wt,function(t){function e(){}return e.prototype=t,e}({initElement:function(t,e,s){this.initFrame(),this.initBaseData(t,e,s),this.initTransform(t,e,s),this.initHierarchy(),this.initRenderable(),this.initRendererElement(),this.createContainerElements(),this.createRenderableComponents(),this.createContent(),this.hide()},hide:function(){this.hidden||this.isInRange&&!this.isTransparent||((this.baseElement||this.layerElement).style.display="none",this.hidden=!0)},show:function(){this.isInRange&&!this.isTransparent&&(this.data.hd||((this.baseElement||this.layerElement).style.display="block"),this.hidden=!1,this._isFirstFrame=!0)},renderFrame:function(){this.data.hd||this.hidden||(this.renderTransform(),this.renderRenderable(),this.renderElement(),this.renderInnerContent(),this._isFirstFrame&&(this._isFirstFrame=!1))},renderInnerContent:function(){},prepareFrame:function(t){this._mdf=!1,this.prepareRenderableFrame(t),this.prepareProperties(t,this.isInRange),this.checkTransparency()},destroy:function(){this.innerElem=null,this.destroyBaseElement()}})],Tt),Ft.prototype={addTransformSequence:function(t){var e,s=t.length,i="_";for(e=0;e<s;e+=1)i+=t[e].transform.key+"_";var a=this.sequences[i];return a||(a={transforms:[].concat(t),finalTransform:new V,_mdf:!1},this.sequences[i]=a,this.sequenceList.push(a)),a},processSequence:function(t,e){for(var s,i=0,a=t.transforms.length,r=e;i<a&&!e;){if(t.transforms[i].transform.mProps._mdf){r=!0;break}i+=1}if(r)for(t.finalTransform.reset(),i=a-1;i>=0;i-=1)s=t.transforms[i].transform.mProps.v.props,t.finalTransform.transform(s[0],s[1],s[2],s[3],s[4],s[5],s[6],s[7],s[8],s[9],s[10],s[11],s[12],s[13],s[14],s[15]);t._mdf=r},processSequences:function(t){var e,s=this.sequenceList.length;for(e=0;e<s;e+=1)this.processSequence(this.sequenceList[e],t)},getNewKey:function(){return"_"+this.transform_key_count++}},At.prototype.setAsAnimated=function(){this._isAnimated=!0},Lt.prototype={checkMasks:function(){if(!this.data.hasMask)return!1;for(var t=0,e=this.data.masksProperties.length;t<e;){if("n"!==this.data.masksProperties[t].mode&&!1!==this.data.masksProperties[t].cl)return!0;t+=1}return!1},initExpressions:function(){this.layerInterface=LayerExpressionInterface(this),this.data.hasMask&&this.maskManager&&this.layerInterface.registerMaskInterface(this.maskManager);var t=EffectsExpressionInterface.createEffectsInterface(this,this.layerInterface);this.layerInterface.registerEffectsInterface(t),0===this.data.ty||this.data.xt?this.compInterface=CompExpressionInterface(this):4===this.data.ty?(this.layerInterface.shapeInterface=ShapeExpressionInterface(this.shapesData,this.itemsData,this.layerInterface),this.layerInterface.content=this.layerInterface.shapeInterface):5===this.data.ty&&(this.layerInterface.textInterface=TextExpressionInterface(this),this.layerInterface.text=this.layerInterface.textInterface)},setBlendMode:function(){var t=z(this.data.bm);(this.baseElement||this.layerElement).style["mix-blend-mode"]=t},initBaseData:function(t,e,s){this.globalData=e,this.comp=s,this.data=t,this.layerId=S(),this.data.sr||(this.data.sr=1),this.effectsManager=new le(this.data,this,this.dynamicProperties)},getType:function(){return this.type},sourceRectAtTime:function(){}},It.prototype.prepareFrame=function(t){this.prepareProperties(t,!0)},It.prototype.renderFrame=function(){},It.prototype.getBaseElement=function(){return null},It.prototype.destroy=function(){},It.prototype.sourceRectAtTime=function(){},It.prototype.hide=function(){},j([Lt,St,Dt,Ct],It),Et.prototype={addShapeToModifiers:function(t){var e,s=this.shapeModifiers.length;for(e=0;e<s;e+=1)this.shapeModifiers[e].addShape(t)},isShapeInAnimatedModifiers:function(t){for(var e=this.shapeModifiers.length;0<e;)if(this.shapeModifiers[0].isAnimatedWithShape(t))return!0;return!1},renderModifiers:function(){if(this.shapeModifiers.length){var t,e=this.shapes.length;for(t=0;t<e;t+=1)this.shapes[t].sh.reset();for(t=(e=this.shapeModifiers.length)-1;t>=0;t-=1)this.shapeModifiers[t].processShapes(this._isFirstFrame)}},lcEnum:{1:"butt",2:"round",3:"square"},ljEnum:{1:"miter",2:"round",3:"bevel"},searchProcessedElement:function(t){for(var e=this.processedElements,s=0,i=e.length;s<i;){if(e[s].elem===t)return e[s].pos;s+=1}return 0},addProcessedElement:function(t,e){for(var s=this.processedElements,i=s.length;i;)if(s[i-=1].elem===t)return void(s[i].pos=e);s.push(new Mt(t,e))},prepareFrame:function(t){this.prepareRenderableFrame(t),this.prepareProperties(t,this.isInRange)}},Ot.prototype.initElement=function(t,e,s){this.lettersChangedFlag=!0,this.initFrame(),this.initBaseData(t,e,s),this.textProperty=new ft(this,t.t,this.dynamicProperties),this.textAnimator=new ht(t.t,this.renderType,this),this.initTransform(t,e,s),this.initHierarchy(),this.initRenderable(),this.initRendererElement(),this.createContainerElements(),this.createRenderableComponents(),this.createContent(),this.hide(),this.textAnimator.searchProperties(this.dynamicProperties)},Ot.prototype.prepareFrame=function(t){this._mdf=!1,this.prepareRenderableFrame(t),this.prepareProperties(t,this.isInRange),(this.textProperty._mdf||this.textProperty._isFirstFrame)&&(this.buildNewText(),this.textProperty._isFirstFrame=!1,this.textProperty._mdf=!1)},Ot.prototype.createPathShape=function(t,e){var s,i,a=e.length,r="";for(s=0;s<a;s+=1)i=e[s].ks.k,r+=rt(i,i.i.length,!0,t);return r},Ot.prototype.updateDocumentData=function(t,e){this.textProperty.updateDocumentData(t,e)},Ot.prototype.canResizeFont=function(t){this.textProperty.canResizeFont(t)},Ot.prototype.setMinimumFontSize=function(t){this.textProperty.setMinimumFontSize(t)},Ot.prototype.applyTextPropertiesToMatrix=function(t,e,s,i,a){switch(t.ps&&e.translate(t.ps[0],t.ps[1]+t.ascent,0),e.translate(0,-t.ls,0),t.j){case 1:e.translate(t.justifyOffset+(t.boxWidth-t.lineWidths[s]),0,0);break;case 2:e.translate(t.justifyOffset+(t.boxWidth-t.lineWidths[s])/2,0,0)}e.translate(i,a,0)},Ot.prototype.buildColor=function(t){return"rgb("+Math.round(255*t[0])+","+Math.round(255*t[1])+","+Math.round(255*t[2])+")"},Ot.prototype.emptyProp=new pt,Ot.prototype.destroy=function(){},j([Lt,St,Dt,Ct,Tt],Nt),Nt.prototype.initElement=function(t,e,s){this.initFrame(),this.initBaseData(t,e,s),this.initTransform(t,e,s),this.initRenderable(),this.initHierarchy(),this.initRendererElement(),this.createContainerElements(),this.createRenderableComponents(),!this.data.xt&&e.progressiveLoad||this.buildAllItems(),this.hide()},Nt.prototype.prepareFrame=function(t){if(this._mdf=!1,this.prepareRenderableFrame(t),this.prepareProperties(t,this.isInRange),this.isInRange||this.data.xt){if(this.tm._placeholder)this.renderedFrame=t/this.data.sr;else{var e=this.tm.v;e===this.data.op&&(e=this.data.op-1),this.renderedFrame=e}var s,i=this.elements.length;for(this.completeLayers||this.checkLayers(this.renderedFrame),s=i-1;s>=0;s-=1)(this.completeLayers||this.elements[s])&&(this.elements[s].prepareFrame(this.renderedFrame-this.layers[s].st),this.elements[s]._mdf&&(this._mdf=!0))}},Nt.prototype.renderInnerContent=function(){var t,e=this.layers.length;for(t=0;t<e;t+=1)(this.completeLayers||this.elements[t])&&this.elements[t].renderFrame()},Nt.prototype.setElements=function(t){this.elements=t},Nt.prototype.getElements=function(){return this.elements},Nt.prototype.destroyElements=function(){var t,e=this.layers.length;for(t=0;t<e;t+=1)this.elements[t]&&this.elements[t].destroy()},Nt.prototype.destroy=function(){this.destroyElements(),this.destroyBaseElement()},j([Lt,St,Dt,Ct,Tt],Rt),Rt.prototype.createContent=function(){var t=this.globalData.getAssetsPath(this.assetData);this.innerElem=createNS("image"),this.innerElem.setAttribute("width",this.assetData.w+"px"),this.innerElem.setAttribute("height",this.assetData.h+"px"),this.innerElem.setAttribute("preserveAspectRatio",this.assetData.pr||this.globalData.renderConfig.imagePreserveAspectRatio),this.innerElem.setAttributeNS("http://www.w3.org/1999/xlink","href",t),this.layerElement.appendChild(this.innerElem)},Rt.prototype.sourceRectAtTime=function(){return this.sourceRect},j([Rt],zt),zt.prototype.createContent=function(){var t=createNS("rect");t.setAttribute("width",this.data.sw),t.setAttribute("height",this.data.sh),t.setAttribute("fill",this.data.sc),this.layerElement.appendChild(t)},j([Lt,St,Et,Dt,Ct,Tt],Vt),qt.prototype.duplicate=function(){var t=2*this._length,e=this.savedOp;this.savedOp=I("float32",t),this.savedOp.set(e);var s=0;for(s=this._length;s<t;s+=1)this.saved[s]=I("float32",16);this._length=t},qt.prototype.reset=function(){this.cArrPos=0,this.cTr.reset(),this.cO=1},jt.prototype={createElements:function(){},initRendererElement:function(){},createContainerElements:function(){this.canvasContext=this.globalData.canvasContext,this.renderableEffectsManager=new Ut(this)},createContent:function(){},setBlendMode:function(){var t=this.globalData;if(t.blendMode!==this.data.bm){t.blendMode=this.data.bm;var e=z(this.data.bm);t.canvasContext.globalCompositeOperation=e}},createRenderableComponents:function(){this.maskManager=new Ht(this.data,this)},hideElement:function(){this.hidden||this.isInRange&&!this.isTransparent||(this.hidden=!0)},showElement:function(){this.isInRange&&!this.isTransparent&&(this.hidden=!1,this._isFirstFrame=!0,this.maskManager._isFirstFrame=!0)},renderFrame:function(){if(!this.hidden&&!this.data.hd){this.renderTransform(),this.renderRenderable(),this.setBlendMode();var t=0===this.data.ty;this.globalData.renderer.save(t),this.globalData.renderer.ctxTransform(this.finalTransform.mat.props),this.globalData.renderer.ctxOpacity(this.finalTransform.mProp.o.v),this.renderInnerContent(),this.globalData.renderer.restore(t),this.maskManager.hasMasks&&this.globalData.renderer.restore(!0),this._isFirstFrame&&(this._isFirstFrame=!1)}},destroy:function(){this.canvasContext=null,this.data=null,this.globalData=null,this.maskManager.destroy()},mHelper:new V},jt.prototype.hide=jt.prototype.hideElement,jt.prototype.show=jt.prototype.showElement,j([Lt,St,jt,Dt,Ct,wt],Wt),Wt.prototype.initElement=Vt.prototype.initElement,Wt.prototype.prepareFrame=Rt.prototype.prepareFrame,Wt.prototype.createContent=function(){},Wt.prototype.renderInnerContent=function(t){if(this.canvasContext&&this.canvasContext.drawImage&&this.canvasContext.drawImage(this.img,0,0),ne>=0&&oe>=0){var e=this.data.ind,s=this.canvasContext.getImageData(ne,oe,1,1).data;s[0]>0||s[1]>0||s[2]>0||s[3]>0?(re={index:e,name:this.data.nm},ne=-1,oe=-1):1===e&&(re=null,ne=-1,oe=-1)}},Wt.prototype.destroy=function(){this.img=null},j([kt,Nt,jt],Bt),Bt.prototype.renderInnerContent=function(){var t,e=this.canvasContext;for(e.beginPath(),e.moveTo(0,0),e.lineTo(this.data.w,0),e.lineTo(this.data.w,this.data.h),e.lineTo(0,this.data.h),e.lineTo(0,0),e.clip(),t=this.layers.length-1;t>=0;t-=1)(this.completeLayers||this.elements[t])&&this.elements[t].renderFrame()},Bt.prototype.destroy=function(){var t;for(t=this.layers.length-1;t>=0;t-=1)this.elements[t]&&this.elements[t].destroy();this.layers=null,this.elements=null},Ht.prototype.renderFrame=function(){if(this.hasMasks){var t,e,s,i,a=this.element.finalTransform.mat,r=this.element.canvasContext,n=this.masksProperties.length;for(r.beginPath(),t=0;t<n;t++)if("n"!==this.masksProperties[t].mode){this.masksProperties[t].inv&&(r.moveTo(0,0),r.lineTo(this.element.globalData.compSize.w,0),r.lineTo(this.element.globalData.compSize.w,this.element.globalData.compSize.h),r.lineTo(0,this.element.globalData.compSize.h),r.lineTo(0,0)),i=this.viewData[t].v,e=a.applyToPointArray(i.v[0][0],i.v[0][1],0),r.moveTo(e[0],e[1]);var o,h=i._length;for(o=1;o<h;o++)s=a.applyToTriplePoints(i.o[o-1],i.i[o],i.v[o]),r.bezierCurveTo(s[0],s[1],s[2],s[3],s[4],s[5]);s=a.applyToTriplePoints(i.o[o-1],i.i[0],i.v[0]),r.bezierCurveTo(s[0],s[1],s[2],s[3],s[4],s[5])}this.element.globalData.renderer.save(!0),r.clip()}},Ht.prototype.getMaskProperty=Pt.prototype.getMaskProperty,Ht.prototype.destroy=function(){this.element=null},j([Lt,St,jt,Et,Dt,Ct,wt],Xt),Xt.prototype.initElement=Tt.prototype.initElement,Xt.prototype.transformHelper={opacity:1,_opMdf:!1},Xt.prototype.dashResetter=[],Xt.prototype.createContent=function(){this.searchShapes(this.shapesData,this.itemsData,this.prevViewData,!0,[])},Xt.prototype.createStyleElement=function(t,e){var s={data:t,type:t.ty,preTransforms:this.transformsManager.addTransformSequence(e),transforms:[],elements:[],closed:!0===t.hd},i={};if("fl"==t.ty||"st"==t.ty?(i.c=X.getProp(this,t.c,1,255,this),i.c.k||(s.co="rgb("+o(i.c.v[0])+","+o(i.c.v[1])+","+o(i.c.v[2])+")")):"gf"!==t.ty&&"gs"!==t.ty||(i.s=X.getProp(this,t.s,1,null,this),i.e=X.getProp(this,t.e,1,null,this),i.h=X.getProp(this,t.h||{k:0},0,.01,this),i.a=X.getProp(this,t.a||{k:0},0,m,this),i.g=new at(this,t.g,this)),i.o=X.getProp(this,t.o,0,.01,this),"st"==t.ty||"gs"==t.ty){if(s.lc=this.lcEnum[t.lc]||"round",s.lj=this.ljEnum[t.lj]||"round",1==t.lj&&(s.ml=t.ml),i.w=X.getProp(this,t.w,0,null,this),i.w.k||(s.wi=i.w.v),t.d){var a=new it(this,t.d,"canvas",this);i.d=a,i.d.k||(s.da=i.d.dashArray,s.do=i.d.dashoffset[0])}}else s.r=2===t.r?"evenodd":"nonzero";return this.stylesList.push(s),i.style=s,i},Xt.prototype.createGroupElement=function(t){return{it:[],prevViewData:[]}},Xt.prototype.createTransformElement=function(t){return{transform:{opacity:1,_opMdf:!1,key:this.transformsManager.getNewKey(),op:X.getProp(this,t.o,0,.01,this),mProps:Y.getTransformProperty(this,t,this)}}},Xt.prototype.createShapeElement=function(t){var e=new At(this,t,this.stylesList,this.transformsManager);return this.shapes.push(e),this.addShapeToModifiers(e),e},Xt.prototype.reloadShapes=function(){this._isFirstFrame=!0;var t,e=this.itemsData.length;for(t=0;t<e;t+=1)this.prevViewData[t]=this.itemsData[t];for(this.searchShapes(this.shapesData,this.itemsData,this.prevViewData,!0,[]),e=this.dynamicProperties.length,t=0;t<e;t+=1)this.dynamicProperties[t].getValue();this.renderModifiers(),this.transformsManager.processSequences(this._isFirstFrame)},Xt.prototype.addTransformToStyleList=function(t){var e,s=this.stylesList.length;for(e=0;e<s;e+=1)this.stylesList[e].closed||this.stylesList[e].transforms.push(t)},Xt.prototype.removeTransformFromStyleList=function(){var t,e=this.stylesList.length;for(t=0;t<e;t+=1)this.stylesList[t].closed||this.stylesList[t].transforms.pop()},Xt.prototype.closeStyles=function(t){var e,s=t.length;for(e=0;e<s;e+=1)t[e].closed=!0},Xt.prototype.searchShapes=function(t,e,s,i,a){var r,n,o,h,l,p,f=t.length-1,c=[],m=[],d=[].concat(a);for(r=f;r>=0;r-=1){if((h=this.searchProcessedElement(t[r]))?e[r]=s[h-1]:t[r]._shouldRender=i,"fl"==t[r].ty||"st"==t[r].ty||"gf"==t[r].ty||"gs"==t[r].ty)h?e[r].style.closed=!1:e[r]=this.createStyleElement(t[r],d),c.push(e[r].style);else if("gr"==t[r].ty){if(h)for(o=e[r].it.length,n=0;n<o;n+=1)e[r].prevViewData[n]=e[r].it[n];else e[r]=this.createGroupElement(t[r]);this.searchShapes(t[r].it,e[r].it,e[r].prevViewData,i,d)}else"tr"==t[r].ty?(h||(p=this.createTransformElement(t[r]),e[r]=p),d.push(e[r]),this.addTransformToStyleList(e[r])):"sh"==t[r].ty||"rc"==t[r].ty||"el"==t[r].ty||"sr"==t[r].ty?h||(e[r]=this.createShapeElement(t[r])):"tm"==t[r].ty||"rd"==t[r].ty?(h?(l=e[r]).closed=!1:((l=Z.getModifier(t[r].ty)).init(this,t[r]),e[r]=l,this.shapeModifiers.push(l)),m.push(l)):"rp"==t[r].ty&&(h?(l=e[r]).closed=!0:(l=Z.getModifier(t[r].ty),e[r]=l,l.init(this,t,r,e),this.shapeModifiers.push(l),i=!1),m.push(l));this.addProcessedElement(t[r],r+1)}for(this.removeTransformFromStyleList(),this.closeStyles(c),f=m.length,r=0;r<f;r+=1)m[r].closed=!0},Xt.prototype.renderInnerContent=function(){this.transformHelper.opacity=1,this.transformHelper._opMdf=!1,this.renderModifiers(),this.transformsManager.processSequences(this._isFirstFrame),this.renderShape(this.transformHelper,this.shapesData,this.itemsData,!0)},Xt.prototype.renderShapeTransform=function(t,e){(t._opMdf||e.op._mdf||this._isFirstFrame)&&(e.opacity=t.opacity,e.opacity*=e.op.v,e._opMdf=!0)},Xt.prototype.drawLayer=function(){var t,e,s,i,a,r,n,o,h,l=this.stylesList.length,p=this.globalData.renderer,f=this.globalData.canvasContext;for(t=0;t<l;t+=1)if(("st"!==(o=(h=this.stylesList[t]).type)&&"gs"!==o||0!==h.wi)&&h.data._shouldRender&&0!==h.coOp&&0!==this.globalData.currentGlobalAlpha){for(p.save(),r=h.elements,"st"===o||"gs"===o?(f.strokeStyle="st"===o?h.co:h.grd,f.lineWidth=h.wi,f.lineCap=h.lc,f.lineJoin=h.lj,f.miterLimit=h.ml||0):f.fillStyle="fl"===o?h.co:h.grd,p.ctxOpacity(h.coOp),"st"!==o&&"gs"!==o&&f.beginPath(),p.ctxTransform(h.preTransforms.finalTransform.props),s=r.length,e=0;e<s;e+=1){for("st"!==o&&"gs"!==o||(f.beginPath(),h.da&&(f.setLineDash(h.da),f.lineDashOffset=h.do)),a=(n=r[e].trNodes).length,i=0;i<a;i+=1)"m"==n[i].t?f.moveTo(n[i].p[0],n[i].p[1]):"c"==n[i].t?f.bezierCurveTo(n[i].pts[0],n[i].pts[1],n[i].pts[2],n[i].pts[3],n[i].pts[4],n[i].pts[5]):f.closePath();"st"!==o&&"gs"!==o||(f.stroke(),h.da&&f.setLineDash(this.dashResetter))}if("st"!==o&&"gs"!==o&&f.fill(h.r),ne>=0&&oe>=0){var c=this.data.ind,m=f.getImageData(ne,oe,1,1).data;m[0]>0||m[1]>0||m[2]>0||m[3]>0?(re={index:c,name:this.data.nm},ne=-1,oe=-1):1===c&&(re=null,ne=-1,oe=-1)}p.restore()}},Xt.prototype.renderShape=function(t,e,s,i){var a,r;for(r=t,a=e.length-1;a>=0;a-=1)"tr"==e[a].ty?(r=s[a].transform,this.renderShapeTransform(t,r)):"sh"==e[a].ty||"el"==e[a].ty||"rc"==e[a].ty||"sr"==e[a].ty?this.renderPath(e[a],s[a]):"fl"==e[a].ty?this.renderFill(e[a],s[a],r):"st"==e[a].ty?this.renderStroke(e[a],s[a],r):"gf"==e[a].ty||"gs"==e[a].ty?this.renderGradientFill(e[a],s[a],r):"gr"==e[a].ty?this.renderShape(r,e[a].it,s[a].it):e[a].ty;i&&this.drawLayer()},Xt.prototype.renderStyledShape=function(t,e){if(this._isFirstFrame||e._mdf||t.transforms._mdf){var s,i,a,r=t.trNodes,n=e.paths,o=n._length;r.length=0;var h=t.transforms.finalTransform;for(a=0;a<o;a+=1){var l=n.shapes[a];if(l&&l.v){for(i=l._length,s=1;s<i;s+=1)1===s&&r.push({t:"m",p:h.applyToPointArray(l.v[0][0],l.v[0][1],0)}),r.push({t:"c",pts:h.applyToTriplePoints(l.o[s-1],l.i[s],l.v[s])});1===i&&r.push({t:"m",p:h.applyToPointArray(l.v[0][0],l.v[0][1],0)}),l.c&&i&&(r.push({t:"c",pts:h.applyToTriplePoints(l.o[s-1],l.i[0],l.v[0])}),r.push({t:"z"}))}}t.trNodes=r}},Xt.prototype.renderPath=function(t,e){if(!0!==t.hd&&t._shouldRender){var s,i=e.styledShapes.length;for(s=0;s<i;s+=1)this.renderStyledShape(e.styledShapes[s],e.sh)}},Xt.prototype.renderFill=function(t,e,s){var i=e.style;(e.c._mdf||this._isFirstFrame)&&(i.co="rgb("+o(e.c.v[0])+","+o(e.c.v[1])+","+o(e.c.v[2])+")"),(e.o._mdf||s._opMdf||this._isFirstFrame)&&(i.coOp=e.o.v*s.opacity)},Xt.prototype.renderGradientFill=function(t,e,s){var i=e.style;if(!i.grd||e.g._mdf||e.s._mdf||e.e._mdf||1!==t.t&&(e.h._mdf||e.a._mdf)){var a=this.globalData.canvasContext,r=e.s.v,n=e.e.v;if(1===t.t)c=a.createLinearGradient(r[0],r[1],n[0],n[1]);else var o=Math.sqrt(Math.pow(r[0]-n[0],2)+Math.pow(r[1]-n[1],2)),h=Math.atan2(n[1]-r[1],n[0]-r[0]),l=o*(e.h.v>=1?.99:e.h.v<=-1?-.99:e.h.v),p=Math.cos(h+e.a.v)*l+r[0],f=Math.sin(h+e.a.v)*l+r[1],c=a.createRadialGradient(p,f,0,r[0],r[1],o);var m,d=t.g.p,u=e.g.c,g=1;for(m=0;m<d;m+=1)e.g._hasOpacity&&e.g._collapsable&&(g=e.g.o[2*m+1]),c.addColorStop(u[4*m]/100,"rgba("+u[4*m+1]+","+u[4*m+2]+","+u[4*m+3]+","+g+")");i.grd=c}i.coOp=e.o.v*s.opacity},Xt.prototype.renderStroke=function(t,e,s){var i=e.style,a=e.d;a&&(a._mdf||this._isFirstFrame)&&(i.da=a.dashArray,i.do=a.dashoffset[0]),(e.c._mdf||this._isFirstFrame)&&(i.co="rgb("+o(e.c.v[0])+","+o(e.c.v[1])+","+o(e.c.v[2])+")"),(e.o._mdf||s._opMdf||this._isFirstFrame)&&(i.coOp=e.o.v*s.opacity),(e.w._mdf||this._isFirstFrame)&&(i.wi=e.w.v)},Xt.prototype.destroy=function(){this.shapesData=null,this.globalData=null,this.canvasContext=null,this.stylesList.length=0,this.itemsData.length=0},j([Lt,St,jt,Dt,Ct,wt],Yt),Yt.prototype.initElement=Vt.prototype.initElement,Yt.prototype.prepareFrame=Rt.prototype.prepareFrame,Yt.prototype.renderInnerContent=function(){var t=this.canvasContext;t.fillStyle=this.data.sc,t.fillRect(0,0,this.data.sw,this.data.sh)},j([Lt,St,jt,Dt,Ct,wt,Ot],Gt),Gt.prototype.tHelper=O("canvas").getContext("2d"),Gt.prototype.buildNewText=function(){var t=this.textProperty.currentData;this.renderedLetters=E(t.l?t.l.length:0);var e=!1;t.fc?(e=!0,this.values.fill=this.buildColor(t.fc)):this.values.fill="rgba(0,0,0,0)",this.fill=e;var s=!1;t.sc&&(s=!0,this.values.stroke=this.buildColor(t.sc),this.values.sWidth=t.sw);var i,a,r=this.globalData.fontManager.getFontByName(t.f),n=t.l,o=this.mHelper;this.stroke=s,this.values.fValue=t.finalSize+"px "+this.globalData.fontManager.getFontByName(t.f).fFamily,a=t.finalText.length;var h,l,p,f,c,m,d,u,g,v,y=this.data.singleShape,_=t.tr/1e3*t.finalSize,b=0,x=0,k=!0,P=0;for(i=0;i<a;i+=1){for(l=(h=this.globalData.fontManager.getCharData(t.finalText[i],r.fStyle,this.globalData.fontManager.getFontByName(t.f).fFamily))&&h.data||{},o.reset(),y&&n[i].n&&(b=-_,x+=t.yOffset,x+=k?1:0,k=!1),d=(c=l.shapes?l.shapes[0].it:[]).length,o.scale(t.finalSize/100,t.finalSize/100),y&&this.applyTextPropertiesToMatrix(t,o,n[i].line,b,x),g=E(d),m=0;m<d;m+=1){for(f=c[m].ks.k.i.length,u=c[m].ks.k,v=[],p=1;p<f;p+=1)1==p&&v.push(o.applyToX(u.v[0][0],u.v[0][1],0),o.applyToY(u.v[0][0],u.v[0][1],0)),v.push(o.applyToX(u.o[p-1][0],u.o[p-1][1],0),o.applyToY(u.o[p-1][0],u.o[p-1][1],0),o.applyToX(u.i[p][0],u.i[p][1],0),o.applyToY(u.i[p][0],u.i[p][1],0),o.applyToX(u.v[p][0],u.v[p][1],0),o.applyToY(u.v[p][0],u.v[p][1],0));v.push(o.applyToX(u.o[p-1][0],u.o[p-1][1],0),o.applyToY(u.o[p-1][0],u.o[p-1][1],0),o.applyToX(u.i[0][0],u.i[0][1],0),o.applyToY(u.i[0][0],u.i[0][1],0),o.applyToX(u.v[0][0],u.v[0][1],0),o.applyToY(u.v[0][0],u.v[0][1],0)),g[m]=v}y&&(b+=n[i].l,b+=_),this.textSpans[P]?this.textSpans[P].elem=g:this.textSpans[P]={elem:g},P+=1}},Gt.prototype.renderInnerContent=function(){var t,e,s,i,a,r,n=this.canvasContext;this.finalTransform.mat.props,n.font=this.values.fValue,n.lineCap="butt",n.lineJoin="miter",n.miterLimit=4,this.data.singleShape||this.textAnimator.getMeasures(this.textProperty.currentData,this.lettersChangedFlag);var o,h=this.textAnimator.renderedLetters,l=this.textProperty.currentData.l;e=l.length;var p,f,c=null,m=null,d=null;for(t=0;t<e;t+=1)if(!l[t].n){if((o=h[t])&&(this.globalData.renderer.save(),this.globalData.renderer.ctxTransform(o.p),this.globalData.renderer.ctxOpacity(o.o)),this.fill){for(o&&o.fc?c!==o.fc&&(c=o.fc,n.fillStyle=o.fc):c!==this.values.fill&&(c=this.values.fill,n.fillStyle=this.values.fill),i=(p=this.textSpans[t].elem).length,this.globalData.canvasContext.beginPath(),s=0;s<i;s+=1)for(r=(f=p[s]).length,this.globalData.canvasContext.moveTo(f[0],f[1]),a=2;a<r;a+=6)this.globalData.canvasContext.bezierCurveTo(f[a],f[a+1],f[a+2],f[a+3],f[a+4],f[a+5]);this.globalData.canvasContext.closePath(),this.globalData.canvasContext.fill()}if(this.stroke){for(o&&o.sw?d!==o.sw&&(d=o.sw,n.lineWidth=o.sw):d!==this.values.sWidth&&(d=this.values.sWidth,n.lineWidth=this.values.sWidth),o&&o.sc?m!==o.sc&&(m=o.sc,n.strokeStyle=o.sc):m!==this.values.stroke&&(m=this.values.stroke,n.strokeStyle=this.values.stroke),i=(p=this.textSpans[t].elem).length,this.globalData.canvasContext.beginPath(),s=0;s<i;s+=1)for(r=(f=p[s]).length,this.globalData.canvasContext.moveTo(f[0],f[1]),a=2;a<r;a+=6)this.globalData.canvasContext.bezierCurveTo(f[a],f[a+1],f[a+2],f[a+3],f[a+4],f[a+5]);this.globalData.canvasContext.closePath(),this.globalData.canvasContext.stroke()}o&&this.globalData.renderer.restore()}},Ut.prototype.renderFrame=function(){};var Jt=function(){var e={},s=[],i=0,a=0,r=0,n=!0,o=!1;function h(t){for(var e=0,i=t.target;e<a;)s[e].animation===i&&(s.splice(e,1),e-=1,a-=1,i.isPaused||f()),e+=1}function l(t,e){if(!t)return null;for(var i=0;i<a;){if(s[i].elem==t&&null!==s[i].elem)return s[i].animation;i+=1}var r=new he;return c(r,t),r.setData(t,e),r}function p(){r+=1,g()}function f(){r-=1,te&&(Zt[Kt]&&Zt.splice(Kt,1),Qt[Kt]&&Qt.splice(Kt,1),$t[Kt]&&$t.splice(Kt,1),s[Kt]&&h({target:s[Kt].animation}))}function c(t,e){t.addEventListener("destroy",h),t.addEventListener("_active",p),t.addEventListener("_idle",f),s.push({elem:e,animation:t}),a+=1}function m(e){for(var h=0;h<Zt.length;h+=1)Zt[h].clearRect(0,0,Qt[h],$t[h]);var l,p=e-i;for(l=0;l<a;l+=1)Kt=l,s[l]&&s[l].animation&&s[l].animation.advanceTime(p);i=e,s&&0!==s.length&&r&&!o?t.requestAnimationFrame(m):n=!0}function u(e){i=e,t.requestAnimationFrame(m)}function g(){!o&&r&&n&&(t.requestAnimationFrame(u),n=!1)}return e.registerAnimation=l,e.loadAnimation=function(t){var e=new he;return c(e,null),e.setParams(t),e},e.setSpeed=function(t,e){var i;for(i=0;i<a;i+=1)s[i].animation.setSpeed(t,e)},e.setDirection=function(t,e){var i;for(i=0;i<a;i+=1)s[i].animation.setDirection(t,e)},e.play=function(t){var e;for(e=0;e<a;e+=1)s[e].animation.play(t)},e.pause=function(t){var e;for(e=0;e<a;e+=1)s[e].animation.pause(t)},e.stop=function(t){var e;for(e=0;e<a;e+=1)s[e].animation.stop(t)},e.togglePause=function(t){var e;for(e=0;e<a;e+=1)s[e].animation.togglePause(t)},e.searchAnimations=function(t,e){var s,i=[].concat([].slice.call(d.getElementsByClassName("lottie")),[].slice.call(d.getElementsByClassName("bodymovin"))),a=i.length;for(s=0;s<a;s+=1)e&&i[s].setAttribute("data-bm-type",e),l(i[s],t)},e.resize=function(){var t;for(t=0;t<a;t+=1)s[t].animation.resize()},e.goToAndStop=function(t,e,i){var r;for(r=0;r<a;r+=1)s[r].animation.goToAndStop(t,e,i)},e.destroy=function(t){var e;for(e=a-1;e>=0;e-=1)s[e].animation.destroy(t)},e.freeze=function(){o=!0},e.unfreeze=function(){o=!1,g()},e.reset=function(){e={},s=[],i=0,a=0,r=0,n=!0,o=!1},e.getRegisteredAnimations=function(){var t,e=s.length,i=[];for(t=0;t<e;t+=1)i.push(s[t].animation);return i},e}(),Kt=0,Zt=[],Qt=[],$t=[],te=!1,ee="default",se=!1,ie=!1,ae=[],re=null,ne=-1,oe=-1,he=function(){this._cbs=[],this.name="",this.path="",this.isLoaded=!1,this.currentFrame=0,this.currentRawFrame=0,this.totalFrames=0,this.frameRate=0,this.frameMult=0,this.playSpeed=1,this.playDirection=1,this.playCount=0,this.animationData={},this.assets=[],this.isPaused=!0,this.autoplay=!1,this.loop=!0,this.renderer=null,this.animationID=S(),this.assetsPath="",this.timeCompleted=0,this.segmentPos=0,this.subframeEnabled=i,this.segments=[],this._idle=!0,this._completedLoop=!1,this.projectInterface={},this.imagePreloader=new nt,this.renderAnimationTime=0,this.renderFrameNum=0};function le(){}j([L],he),he.prototype.setParams=function(t){te=t.clearAnimation,ee=t.transformPerformance,se=t.setGlobalAlphaError,ie=t.setPreLoad,t.context&&(this.context=t.context),(t.wrapper||t.container)&&(this.wrapper=t.wrapper||t.container),this.renderer=new kt(this,t.rendererSettings),this.renderer.setProjectInterface(this.projectInterface),this.animType="canvas",""===t.loop||null===t.loop||(!1===t.loop?this.loop=!1:!0===t.loop?this.loop=!0:this.loop=parseInt(t.loop)),this.autoplay=!("autoplay"in t)||t.autoplay,this.name=t.name?t.name:"",this.autoloadSegments=!t.hasOwnProperty("autoloadSegments")||t.autoloadSegments,this.assetsPath=t.assetsPath,t.animationData?this.configAnimation(t.animationData):t.path&&(-1!==t.path.lastIndexOf("\\")?this.path=t.path.substr(0,t.path.lastIndexOf("\\")+1):this.path=t.path.substr(0,t.path.lastIndexOf("/")+1),this.fileName=t.path.substr(t.path.lastIndexOf("/")+1),this.fileName=this.fileName.substr(0,this.fileName.lastIndexOf(".json")),ot.load(t.path,this.configAnimation.bind(this),function(){this.trigger("data_failed")}.bind(this)))},he.prototype.setData=function(t,e){var s={wrapper:t,animationData:e?"object"===l(e)?e:JSON.parse(e):null},i=t.attributes;s.path=i.getNamedItem("data-animation-path")?i.getNamedItem("data-animation-path").value:i.getNamedItem("data-bm-path")?i.getNamedItem("data-bm-path").value:i.getNamedItem("bm-path")?i.getNamedItem("bm-path").value:"",s.animType=i.getNamedItem("data-anim-type")?i.getNamedItem("data-anim-type").value:i.getNamedItem("data-bm-type")?i.getNamedItem("data-bm-type").value:i.getNamedItem("bm-type")?i.getNamedItem("bm-type").value:i.getNamedItem("data-bm-renderer")?i.getNamedItem("data-bm-renderer").value:i.getNamedItem("bm-renderer")?i.getNamedItem("bm-renderer").value:"canvas";var a=i.getNamedItem("data-anim-loop")?i.getNamedItem("data-anim-loop").value:i.getNamedItem("data-bm-loop")?i.getNamedItem("data-bm-loop").value:i.getNamedItem("bm-loop")?i.getNamedItem("bm-loop").value:"";""===a||(s.loop="false"!==a&&("true"===a||parseInt(a)));var r=i.getNamedItem("data-anim-autoplay")?i.getNamedItem("data-anim-autoplay").value:i.getNamedItem("data-bm-autoplay")?i.getNamedItem("data-bm-autoplay").value:!i.getNamedItem("bm-autoplay")||i.getNamedItem("bm-autoplay").value;s.autoplay="false"!==r,s.name=i.getNamedItem("data-name")?i.getNamedItem("data-name").value:i.getNamedItem("data-bm-name")?i.getNamedItem("data-bm-name").value:i.getNamedItem("bm-name")?i.getNamedItem("bm-name").value:"","false"===(i.getNamedItem("data-anim-prerender")?i.getNamedItem("data-anim-prerender").value:i.getNamedItem("data-bm-prerender")?i.getNamedItem("data-bm-prerender").value:i.getNamedItem("bm-prerender")?i.getNamedItem("bm-prerender").value:"")&&(s.prerender=!1),this.setParams(s)},he.prototype.includeLayers=function(t){t.op>this.animationData.op&&(this.animationData.op=t.op,this.totalFrames=Math.floor(t.op-this.animationData.ip));var e,s,i=this.animationData.layers,a=i.length,r=t.layers,n=r.length;for(s=0;s<n;s+=1)for(e=0;e<a;){if(i[e].id==r[s].id){i[e]=r[s];break}e+=1}if((t.chars||t.fonts)&&(this.renderer.globalData.fontManager.addChars(t.chars),this.renderer.globalData.fontManager.addFonts(t.fonts,this.renderer.globalData.defs)),t.assets)for(a=t.assets.length,e=0;e<a;e+=1)this.animationData.assets.push(t.assets[e]);this.animationData.__complete=!1,B.completeData(this.animationData,this.renderer.globalData.fontManager),this.renderer.includeLayers(t.layers),this.loadNextSegment()},he.prototype.loadNextSegment=function(){var t=this.animationData.segments;if(!t||0===t.length||!this.autoloadSegments)return this.trigger("data_ready"),void(this.timeCompleted=this.totalFrames);var e=t.shift();this.timeCompleted=e.time*this.frameRate;var s=this.path+this.fileName+"_"+this.segmentPos+".json";this.segmentPos+=1,ot.load(s,this.includeLayers.bind(this),function(){this.trigger("data_failed")}.bind(this))},he.prototype.loadSegments=function(){this.animationData.segments||(this.timeCompleted=this.totalFrames),this.loadNextSegment()},he.prototype.imagesLoaded=function(){this.trigger("loaded_images"),this.checkLoaded()},he.prototype.preloadImages=function(){this.imagePreloader.setAssetsPath(this.assetsPath),this.imagePreloader.setPath(this.path),this.imagePreloader.loadAssets(this.animationData.assets,this.imagesLoaded.bind(this))},he.prototype.configAnimation=function(t){if(this.renderer)try{this.animationData=t,this.totalFrames=Math.floor(this.animationData.op-this.animationData.ip),this.renderer.configAnimation(t),t.assets||(t.assets=[]),this.assets=this.animationData.assets,this.frameRate=this.animationData.fr,this.firstFrame=Math.round(this.animationData.ip),this.frameMult=this.animationData.fr/1e3,this.renderer.searchExtraCompositions(t.assets),this.trigger("config_ready"),this.preloadImages(),this.loadSegments(),this.updaFrameModifier(),this.waitForFontsLoaded(),Zt.push(this.renderer.canvasContext),Qt.push(this.renderer.transformCanvas.w),$t.push(this.renderer.transformCanvas.h)}catch(t){console.error("triggerConfigError",t),this.triggerConfigError(t)}},he.prototype.waitForFontsLoaded=function(){this.renderer&&(this.renderer.globalData.fontManager.loaded()?this.checkLoaded():setTimeout(this.waitForFontsLoaded.bind(this),20))},he.prototype.checkLoaded=function(){this.isLoaded||!this.renderer.globalData.fontManager.loaded()||!this.imagePreloader.loaded()&&"canvas"===this.renderer.rendererType||(this.isLoaded=!0,B.completeData(this.animationData,this.renderer.globalData.fontManager),this.renderer.initItems(),setTimeout(function(){this.trigger("DOMLoaded")}.bind(this),0),ie||this.gotoFrame(),this.autoplay&&this.play())},he.prototype.resize=function(){this.renderer.updateContainerSize()},he.prototype.setSubframe=function(t){this.subframeEnabled=!!t},he.prototype.gotoFrame=function(){this.currentFrame=this.subframeEnabled?this.currentRawFrame:~~this.currentRawFrame,this.timeCompleted!==this.totalFrames&&this.currentFrame>this.timeCompleted&&(this.currentFrame=this.timeCompleted),se?this.currentFrame<this.timeCompleted-3&&(this.trigger("enterFrame"),this.renderFrame()):(this.trigger("enterFrame"),this.renderFrame())},he.prototype.renderFrame=function(){if(!1!==this.isLoaded)try{this.renderer.renderFrame(this.currentFrame+this.firstFrame)}catch(t){this.triggerRenderFrameError(t)}},he.prototype.play=function(t){t&&this.name!=t||!0===this.isPaused&&(this.isPaused=!1,this._idle&&(this._idle=!1,this.trigger("_active")))},he.prototype.pause=function(t){t&&this.name!=t||!1===this.isPaused&&(this.isPaused=!0,this._idle=!0,this.trigger("_idle"))},he.prototype.togglePause=function(t){t&&this.name!=t||(!0===this.isPaused?this.play():this.pause())},he.prototype.stop=function(t){t&&this.name!=t||(this.pause(),this.playCount=0,this._completedLoop=!1,this.setCurrentRawFrameValue(0))},he.prototype.goToAndStop=function(t,e,s){s&&this.name!=s||(e?this.setCurrentRawFrameValue(t):this.setCurrentRawFrameValue(t*this.frameModifier),this.pause())},he.prototype.goToAndPlay=function(t,e,s){this.goToAndStop(t,e,s),this.play()},he.prototype.advanceTime=function(t){if(!0!==this.isPaused&&!1!==this.isLoaded){this.renderAnimationTime+=Math.max(t,16),this.renderFrameNum+=1;var e=this.currentRawFrame+t*this.frameModifier,s=!1;if(e>=this.totalFrames-1&&this.frameModifier>0)if(this.loop&&this.playCount!==this.loop)if(e>=this.totalFrames){if(this.playCount+=1,!this.checkSegments(e%this.totalFrames)){var i=Math.round(this.renderFrameNum/this.renderAnimationTime*1e3);this.renderAnimationTime=0,this.renderFrameNum=0,this.setCurrentRawFrameValue(e%this.totalFrames),this._completedLoop=!0,this.trigger("loopComplete",i)}}else this.setCurrentRawFrameValue(e);else this.checkSegments(e>this.totalFrames?e%this.totalFrames:0)||(s=!0,e=this.totalFrames-1);else e<0?this.checkSegments(e%this.totalFrames)||(!this.loop||this.playCount--<=0&&!0!==this.loop?(s=!0,e=0):(this.setCurrentRawFrameValue(this.totalFrames+e%this.totalFrames),this._completedLoop?this.trigger("loopComplete"):this._completedLoop=!0)):this.setCurrentRawFrameValue(e);s&&(i=Math.round(this.renderFrameNum/this.renderAnimationTime*1e3),this.renderAnimationTime=0,this.renderFrameNum=0,this.setCurrentRawFrameValue(e),this.pause(),this.trigger("complete",i))}},he.prototype.adjustSegment=function(t,e){this.playCount=0,t[1]<t[0]?(this.frameModifier>0&&(this.playSpeed<0?this.setSpeed(-this.playSpeed):this.setDirection(-1)),this.timeCompleted=this.totalFrames=t[0]-t[1],this.firstFrame=t[1],this.setCurrentRawFrameValue(this.totalFrames-.001-e)):t[1]>t[0]&&(this.frameModifier<0&&(this.playSpeed<0?this.setSpeed(-this.playSpeed):this.setDirection(1)),this.timeCompleted=this.totalFrames=t[1]-t[0],this.firstFrame=t[0],this.setCurrentRawFrameValue(.001+e)),this.trigger("segmentStart")},he.prototype.setSegment=function(t,e){var s=-1;this.isPaused&&(this.currentRawFrame+this.firstFrame<t?s=t:this.currentRawFrame+this.firstFrame>e&&(s=e-t)),this.firstFrame=t,this.timeCompleted=this.totalFrames=e-t,-1!==s&&this.goToAndStop(s,!0)},he.prototype.playSegments=function(t,e){if(e&&(this.segments.length=0),"object"===l(t[0])){var s,i=t.length;for(s=0;s<i;s+=1)if(t[s][2]&&"object"===l(t[s][2])){var a;a=t[s][2].duration&&t[s][2].duration>0?Math.floor(t[s][2].duration*this.frameRate/Math.abs(t[s][1]-t[s][0])):t[s][2].times&&t[s][2].times>0?Math.floor(t[s][2].times):1;for(var r=0;r<a;r++)this.segments.push(t[s])}else this.segments.push(t[s])}else this.segments.push(t);this.segments.length&&e&&this.adjustSegment(this.segments.shift(),0),this.isPaused&&this.play()},he.prototype.resetSegments=function(t){this.segments.length=0,this.segments.push([this.animationData.ip,this.animationData.op]),t&&this.checkSegments(0)},he.prototype.checkSegments=function(t){return!!this.segments.length&&(this.adjustSegment(this.segments.shift(),t),!0)},he.prototype.destroy=function(t){t&&this.name!=t||!this.renderer||(this.renderer.destroy(),this.imagePreloader.destroy(),this.trigger("destroy"),this._cbs=null,this.onEnterFrame=this.onLoopComplete=this.onComplete=this.onSegmentStart=this.onDestroy=null,this.renderer=null)},he.prototype.setCurrentRawFrameValue=function(t){this.currentRawFrame=t,this.gotoFrame()},he.prototype.setSpeed=function(t){this.playSpeed=t,this.updaFrameModifier()},he.prototype.setDirection=function(t){this.playDirection=t<0?-1:1,this.updaFrameModifier()},he.prototype.updaFrameModifier=function(){this.frameModifier=this.frameMult*this.playSpeed*this.playDirection},he.prototype.getPath=function(){return this.path},he.prototype.getAssetsPath=function(t){var e="";if(t.e)e=t.p;else if(this.assetsPath){var s=t.p;-1!==s.indexOf("images/")&&(s=s.split("/")[1]),e=this.assetsPath+s}else e=t.p.includes("base64")?"":this.path,e+=t.u?t.u:"",e+=t.p;return e},he.prototype.getAssetData=function(t){for(var e=0,s=this.assets.length;e<s;){if(t==this.assets[e].id)return this.assets[e];e+=1}},he.prototype.hide=function(){this.renderer.hide()},he.prototype.show=function(){this.renderer.show()},he.prototype.getDuration=function(t){return t?this.totalFrames:this.totalFrames/this.frameRate},he.prototype.trigger=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;if(this._cbs&&this._cbs[t])switch(t){case"enterFrame":this.triggerEvent(t,new v(t,this.currentFrame,this.totalFrames,this.frameModifier));break;case"loopComplete":this.triggerEvent(t,new _(t,this.loop,this.playCount,this.frameMult,e));break;case"complete":this.triggerEvent(t,new y(t,this.frameMult,e));break;case"segmentStart":this.triggerEvent(t,new b(t,this.firstFrame,this.totalFrames));break;case"destroy":this.triggerEvent(t,new x(t,this));break;default:this.triggerEvent(t)}"DOMLoaded"===t&&this.onDOMLoaded&&this.onDOMLoaded.call(this,this),"enterFrame"===t&&this.onEnterFrame&&this.onEnterFrame.call(this,new v(t,this.currentFrame,this.totalFrames,this.frameMult)),"loopComplete"===t&&this.onLoopComplete&&this.onLoopComplete.call(this,new _(t,this.loop,this.playCount,this.frameMult,e)),"complete"===t&&this.onComplete&&this.onComplete.call(this,new y(t,this.frameMult,e)),"segmentStart"===t&&this.onSegmentStart&&this.onSegmentStart.call(this,new b(t,this.firstFrame,this.totalFrames)),"destroy"===t&&this.onDestroy&&this.onDestroy.call(this,new x(t,this))},he.prototype.triggerRenderFrameError=function(t){var e=new k(t,this.currentFrame);this.triggerEvent("error",e),this.onError&&this.onError.call(this,e)},he.prototype.triggerConfigError=function(t){var e=new D(t,this.currentFrame);this.triggerEvent("error",e),this.onError&&this.onError.call(this,e)};var pe={};function fe(){Jt.searchAnimations()}pe.addTimeline=function(t,e,s){this.animationList=t,this.delay=e},pe.playTimeline=function(){for(var t=1e3*this.delay,e=this.animationList,s=0;s<e.length;s++)!function(s){setTimeout((function(){e[s].goToAndPlay(0)}),t*s)}(s)},pe.play=Jt.play,pe.pause=Jt.pause,pe.setLocationHref=function(t){e=t},pe.togglePause=Jt.togglePause,pe.setSpeed=Jt.setSpeed,pe.setDirection=Jt.setDirection,pe.stop=Jt.stop,pe.searchAnimations=fe,pe.registerAnimation=Jt.registerAnimation,pe.loadAnimation=function(t){if(["wrapper","container"].forEach((function(e){if(e in t)throw new Error("Not support '".concat(e,"' parameter in miniprogram version of lottie."))})),"string"==typeof t.path&&!/^https?\:\/\//.test(t.path))throw new Error("The 'path' is only support http protocol.");if(!t.rendererSettings||!t.rendererSettings.context)throw new Error("Parameter 'rendererSettings.context' should be a CanvasRenderingContext2D.");return t.renderer="canvas",Jt.loadAnimation(t)},pe.setSubframeRendering=function(t){i=t},pe.resize=Jt.resize,pe.goToAndStop=Jt.goToAndStop,pe.destroy=Jt.destroy,pe.setQuality=function(t){if("string"==typeof t)switch(t){case"high":c=200;break;case"medium":c=50;break;case"low":c=10}else!isNaN(t)&&t>1&&(c=t);g(!(c>=50))},pe.inBrowser=function(){return void 0!==u},pe.installPlugin=function(t){"events"===t&&(a=["touchstart","touchmove","touchend","touchcancel","longtap"])},pe.freeze=Jt.freeze,pe.unfreeze=Jt.unfreeze,pe.reset=Jt.reset,pe.setup=h.b,pe.addEventListener=function(t,e,s){if(a&&a.includes(t)){ne=Math.floor(3*+e.x),oe=Math.floor(3*+e.y);var i=setInterval((function(){-1===ne&&-1===oe&&(clearInterval(i),s(re))}),16)}},pe.getRegisteredAnimations=Jt.getRegisteredAnimations,pe.__getFactory=function(t){switch(t){case"propertyFactory":return X;case"shapePropertyFactory":return K;case"matrix":return V}},pe.version="5.5.9";var ce=setInterval((function(){"complete"===d.readyState&&(clearInterval(ce),fe())}),100);return pe})),e.default=m.lottie}.call(this,s(4)(t))},function(t,e){t.exports=function(t){if(!t.webpackPolyfill){var e=Object.create(t);e.children||(e.children=[]),Object.defineProperty(e,"loaded",{enumerable:!0,get:function(){return e.l}}),Object.defineProperty(e,"id",{enumerable:!0,get:function(){return e.i}}),Object.defineProperty(e,"exports",{enumerable:!0}),e.webpackPolyfill=1}return e}}]))}}}; 
 			}); 
		define("_commons/14.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[14],modules:[]}; 
 			}); 
		define("_commons/15.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[15],modules:[]}; 
 			}); 
		define("_commons/16.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[16],modules:{27:function(t,r,e){t.exports=e(301)},301:function(t,r,e){!function(t){"use strict";var r=Object.prototype,e=r.hasOwnProperty,n="function"==typeof Symbol?Symbol:{},o=n.iterator||"@@iterator",i=n.asyncIterator||"@@asyncIterator",a=n.toStringTag||"@@toStringTag";function c(t,r,e,n){var o=r&&r.prototype instanceof s?r:s,i=Object.create(o.prototype),a=new E(n||[]);return i._invoke=function(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return _()}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var c=w(a,e);if(c){if(c===h)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var s=u(t,r,e);if("normal"===s.type){if(n=e.done?"completed":"suspendedYield",s.arg===h)continue;return{value:s.arg,done:e.done}}"throw"===s.type&&(n="completed",e.method="throw",e.arg=s.arg)}}}(t,e,a),i}function u(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}t.wrap=c;var h={};function s(){}function f(){}function l(){}var p={};p[o]=function(){return this};var v=Object.getPrototypeOf,y=v&&v(v(b([])));y&&y!==r&&e.call(y,o)&&(p=y);var d=l.prototype=s.prototype=Object.create(p);function g(t){["next","throw","return"].forEach((function(r){t[r]=function(t){return this._invoke(r,t)}}))}function m(t){var r;this._invoke=function(n,o){function i(){return new Promise((function(r,i){!function r(n,o,i,a){var c=u(t[n],t,o);if("throw"!==c.type){var h=c.arg,s=h.value;return s&&"object"==typeof s&&e.call(s,"__await")?Promise.resolve(s.__await).then((function(t){r("next",t,i,a)}),(function(t){r("throw",t,i,a)})):Promise.resolve(s).then((function(t){h.value=t,i(h)}),(function(t){return r("throw",t,i,a)}))}a(c.arg)}(n,o,r,i)}))}return r=r?r.then(i,i):i()}}function w(t,r){var e=t.iterator[r.method];if(void 0===e){if(r.delegate=null,"throw"===r.method){if(t.iterator.return&&(r.method="return",r.arg=void 0,w(t,r),"throw"===r.method))return h;r.method="throw",r.arg=new TypeError("The iterator does not provide a 'throw' method")}return h}var n=u(e,t.iterator,r.arg);if("throw"===n.type)return r.method="throw",r.arg=n.arg,r.delegate=null,h;var o=n.arg;return o?o.done?(r[t.resultName]=o.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,h):o:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,h)}function x(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function L(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function E(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(x,this),this.reset(!0)}function b(t){if(t){var r=t[o];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var n=-1,i=function r(){for(;++n<t.length;)if(e.call(t,n))return r.value=t[n],r.done=!1,r;return r.value=void 0,r.done=!0,r};return i.next=i}}return{next:_}}function _(){return{value:void 0,done:!0}}f.prototype=d.constructor=l,l.constructor=f,l[a]=f.displayName="GeneratorFunction",t.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===f||"GeneratorFunction"===(r.displayName||r.name))},t.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,l):(t.__proto__=l,a in t||(t[a]="GeneratorFunction")),t.prototype=Object.create(d),t},t.awrap=function(t){return{__await:t}},g(m.prototype),m.prototype[i]=function(){return this},t.AsyncIterator=m,t.async=function(r,e,n,o){var i=new m(c(r,e,n,o));return t.isGeneratorFunction(e)?i:i.next().then((function(t){return t.done?t.value:i.next()}))},g(d),d[a]="Generator",d[o]=function(){return this},d.toString=function(){return"[object Generator]"},t.keys=function(t){var r=[];for(var e in t)r.push(e);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},t.values=b,E.prototype={constructor:E,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(L),!t)for(var r in this)"t"===r.charAt(0)&&e.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function n(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return n("end");if(i.tryLoc<=this.prev){var c=e.call(i,"catchLoc"),u=e.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return n(i.catchLoc,!0);if(this.prev<i.finallyLoc)return n(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return n(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return n(i.finallyLoc)}}}},abrupt:function(t,r){for(var n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n];if(o.tryLoc<=this.prev&&e.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,h):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),h},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),L(e),h}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;L(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:b(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),h}}}(t.exports)},35:function(t,r){function e(t,r,e,n,o,i,a){try{var c=t[i](a),u=c.value}catch(t){return void e(t)}c.done?r(u):Promise.resolve(u).then(n,o)}t.exports=function(t){return function(){var r=this,n=arguments;return new Promise((function(o,i){var a=t.apply(r,n);function c(t){e(a,o,i,c,u,"next",t)}function u(t){e(a,o,i,c,u,"throw",t)}c(void 0)}))}}}}}; 
 			}); 
		define("_commons/17.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[17],modules:{22:function(e,t,r){"use strict";var i=r(7),a=r.n(i),s=r(2),n=r(0),o=r(3),c=r(1);function u(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),r.push.apply(r,i)}return r}function b(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?u(Object(r),!0).forEach((function(t){a()(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):u(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}))}return e}t.a=Behavior({data:{_triggerSubscribe:!1,previewCountdowntimer:null},methods:{previewUnsubscribe:function(){var e=this;if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==n.a.SHARE_FRIENDS_SCENE){if(!this.data._triggerSubscribe&&this.storeData.isSubscribe){this.data._triggerSubscribe=!0;var t={actionType:3,subActionType:5,reserves:1};this.addReportMMData(t);var r=this.getReqBase();r.report_data=this.getReportData(t),o.a.unsubscribeRoom(r).then((function(t){e.data._triggerSubscribe=!1;try{c.a.tipsSimple("已取消提醒",1e3),e.storeSetData({isSubscribe:!1})}catch(t){e.logError("onCancel logic error",t),e.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}})).catch((function(t){e.data._triggerSubscribe=!1,c.a.tipsSimple("取消失败")}))}}else c.a.tipsSimple("请前往小程序使用完整服务")},previewSubscribe:function(){var e=this;if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==n.a.SHARE_FRIENDS_SCENE){if(!this.data._triggerSubscribe&&!this.storeData.isSubscribe){this.data._triggerSubscribe=!0;var t={actionType:3,subActionType:7,reserves:1};this.addReportMMData(t);var r=this.liveManager.getCurrentUserInfo(),i="";r&&r.nickname&&(i={avatar:r.avatar,nickname:r.nickname,openid:r.openid,content:"订阅直播",type:"subscribe"}),o.a.setSystemTriggerBarrage(b(b({},this.getReqBase()),{},{action:"subscribe",custom_params:this.storeData.customParams,content:i,report_data:this.getReportData(t)})).then((function(t){e.data._triggerSubscribe=!1;try{c.a.tipsSimple("设置开播提醒成功",1e3),i&&t.msg_id?e.storeSetData({isSubscribe:!0,addSystemTriggerBarrage:b(b({},i),{},{msg_id:t.msg_id})}):e.storeSetData({isSubscribe:!0}),e.addReportMMData({actionType:3,subActionType:4,reserves:1})}catch(t){e.logError("onSubscribe logic error",error,i),e.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}})).catch((function(t){e.data._triggerSubscribe=!1,c.a.tipsSimple("设置失败")}))}}else c.a.tipsSimple("请前往小程序使用完整服务")},startPreviewCountdownTime:function(e){var t=this;if(e>0){var r=60;if(e<=64?r=1:e<=120?r=5:e>86400?r=1800:e>172800&&(r=-1),this.storeSetData({countdownTimeContent:s.a.formatCountTime(e)}),clearTimeout(this.data.previewCountdowntimer),r<0)return;this.data.previewCountdowntimer=setTimeout((function(){t.startPreviewCountdownTime(e-r)}),1e3*r)}else this.storeSetData({countdownTimeContent:""})}}})}}}; 
 			}); 
		define("_commons/18.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[18],modules:{23:function(t,e,o){"use strict";var r=o(19),a=o.n(r),i=o(27),n=o.n(i),s=o(35),c=o.n(s),l=o(7),y=o.n(l),h=o(2),d=o(0),p=o(3),u=o(1);function m(t,e){var o=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),o.push.apply(o,r)}return o}function L(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?m(Object(o),!0).forEach((function(e){y()(t,e,o[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):m(Object(o)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))}))}return t}var g=o(32);e.a=Behavior({methods:{createLotteryAnimation:function(){var t=this;if(this.storeData.isSupportAnimation||!this.lotteryAnimation){var e=new g.default;this.logInfo("[抽奖] createLotteryAnimation"),this.createSelectorQuery().select("#lottery__canvas").fields({size:!0,node:!0},(function(o){if(!o||!o.node)return t.logInfo("[抽奖] createLotteryAnimation no canvas node",o),t._innerCreateCnt=t._innerCreateCnt?t._innerCreateCnt+1:1,void(t._innerIsAlive&&t._innerCreateCnt<3&&t.createLotteryAnimation());var r=o.node,a=r.getContext("2d"),i=wx.getSystemInfoSync().pixelRatio;r.width=o.width*i,r.height=o.height*i,t.data.canvas=r,e.setup(r);var n=e.loadAnimation({loop:!1,autoplay:!1,renderer:"canvas",path:"https://res.wx.qq.com/wxaliveplayer/htdocs/lottery530aaa.json",rendererSettings:{context:a}});t.lotteryAnimation=n,t.logInfo("[抽奖] createLotteryAnimation finish")})).exec()}},playLotteryAnimation:function(t){var e=this;!this.data.isClearScreen&&this.lotteryAnimation&&this.storeData.isSupportAnimation&&("first-drop-lottery"===t?(this.storeSetData({isPlayLotteryAnimation:!0}),this.lotteryAnimation.playSegments([0,55],!0),this.lotteryAnimation.onComplete=function(){e.storeSetData({isPlayLotteryAnimation:!1})}):"second-drop-lottery"===t?(this.storeSetData({isPlayLotteryAnimation:!0}),this.lotteryAnimation.playSegments([[122,144],[0,55]],!0),this.lotteryAnimation.onComplete=function(){e.storeSetData({isPlayLotteryAnimation:!1})}):"open-lottery"===t&&(this.storeSetData({isPlayLotteryAnimation:!0}),this.lotteryAnimation.playSegments([[56,95,{duration:5}],[96,121]],!0),this.lotteryAnimation.onComplete=function(){e.storeSetData({isPlayLotteryAnimation:!1})}))},getCurLotteryId:function(t){try{var e=void 0,o=t.lottery_msg.list[0];if(o&&o.msg_id&&o.msg_content&&+this.liveManager.data.lotteryVersion!=+o.msg_id)this.liveManager.data.lotteryVersion=o.msg_id,e=(JSON.parse(o.msg_content)||{}).id;return void 0===e?null:e}catch(t){return null}},handleLotteryUnFinish:function(t,e){var o=e.end_time-this.liveManager.getServerTime(),r=60*e.duration-o<8;if(!isNaN(o)){this.storeData.leftLotteryTime=o;var a="",i=+e.status;i===d.a.LOTTERY_STATUS.LOTTERY_ERROR||o<=0&&i===d.a.LOTTERY_STATUS.LOTTERY_RUNNING?a="error":i===d.a.LOTTERY_STATUS.LOTTERY_RUNNING&&(a="collect");var n=this.data.showLotteryIcon;this.storeSetData({lotteryId:t,lotteryPush:e,showLotteryIcon:!0,lotteryType:a,lotteryErrorWording:"error"===a?"抽奖结果迷路了":"",showLotteryCountTime:"error"!==a}),this.logInfo("[抽奖] 状态",a,e),this.addReportMMData({actionType:4,subActionType:20,lotteryId:t,lotteryParticipateType:e.participate_type}),"error"!==a?(n?r&&this.playLotteryAnimation("second-drop-lottery"):r&&this.playLotteryAnimation("first-drop-lottery"),this.handleLotteryCountTime(t,e.end_time)):this.addReportMMData({actionType:4,subActionType:29,lotteryId:t,lotteryParticipateType:e.participate_type})}},handleLotteryCountTime:function(t,e){var o=this,r=e-this.liveManager.getServerTime();if(r<=0)this.handleOpenLottery(t,r);else{if(this.storeData.curLiveStatusCode===d.a.LIVE_STATUS.END)return this.storeSetData({showLotteryCountTime:!1,lotteryCountTime:"",showLotteryOper:!1}),void this.handleLotteryFinish(t);var a=h.a.formatDuration(r).substr(3);this.storeSetData({showLotteryCountTime:!0,lotteryCountTime:a}),clearTimeout(this.lotteryCountTime),this.lotteryCountTime=setTimeout((function(){o.handleLotteryCountTime(t,e)}),1e3)}},handleOpenLottery:function(t){var e=this,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;this.storeSetData({showLotteryCountTime:!1,lotteryCountTime:""}),this.logInfo("[抽奖倒计时结束] 关闭倒计时"),setTimeout((function(){e.storeData.lotteryId==t&&p.a.getLotteryById(L(L({},e.getReqBase()),{},{content:t})).then((function(o){try{e.logInfo("[抽奖倒计时结束] 查询结果 succ",o.status),+o.status===d.a.LOTTERY_STATUS.LOTTERY_FINISHED?(e.logInfo("[抽奖倒计时结束] getLotteryResult"),e.handleLotteryFinish(t,!0)):(e.logError("[抽奖倒计时结束] 抽奖结果迷路了"),e.storeSetData({showLotteryOper:!0,showLotteryCountTime:!1,lotteryType:"error",lotteryErrorWording:"抽奖结果迷路了"}),e.addReportMMData({actionType:4,subActionType:20,lotteryId:t,lotteryParticipateType:o.participate_type}))}catch(t){e.logError("[抽奖倒计时结束] getLotteryById logic error",t),e.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}})).catch((function(t){e.logError("[抽奖倒计时结束] 查询结果 fail",t),e.storeSetData({showLotteryIcon:!0,showLotteryOper:!0,showLotteryCountTime:!1,lotteryType:"error",lotteryErrorWording:"呀，你的网络走神了"})}))}),this.isAlreadyPlayOpenLottery||o<-1?0:5e3),this.isAlreadyPlayOpenLottery||(this.isAlreadyPlayOpenLottery=!0,o>=-1&&(this.playLotteryAnimation("open-lottery"),this.logInfo("[抽奖倒计时结束] 结束动画")))},handleLotteryFinish:function(t){var e=this,o=arguments.length>1&&void 0!==arguments[1]&&arguments[1],r=this.storeData,a=r.roomAppid,i=r.roomId,s=r.curLiveStatusCode,l=r.showLotteryOper,y=r.showRecord,h=L({},this.storeData.lotteryPush);p.a.getLotteryResult(L(L({},this.getReqBase()),{},{content:t})).then(function(){var r=c()(n.a.mark((function r(c){var m,g,T,f,S,v,_,I,w;return n.a.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(console.warn("handleLotteryFinish",c),e.logInfo("handleLotteryFinish",c),r.prev=2,e.storeSetData({showPushComment:!1,showLotteryComplete:!0,showLotteryLoading:!1,isHistoryLuck:c.is_history_luck,hasGotLotteryResult:!0}),m=e._getCurLotteryLuckMen(c.current||[],h),g=[],s!==d.a.LIVE_STATUS.END&&s!==d.a.LIVE_STATUS.REPLAY||!c.is_history_luck){r.next=12;break}return r.next=9,p.a.getLotteryResultHistory(L({},e.getReqBase()));case 9:T=r.sent,e.logInfo("getLotteryResultHistory",T),T.history&&(g=e._handletLotteryHisteryRecord(T.history||[]));case 12:s===d.a.LIVE_STATUS.LIVE||s===d.a.LIVE_STATUS.PAUSE||s===d.a.LIVE_STATUS.ERROR||h.isWinLottery||g.length>0?(t===h.id&&(f=e,S="hasShowLotteryOper-".concat(a,"-").concat(i,"-").concat(t),v=!!wx.getStorageSync(S),_=!v&&(h.isWinLottery||!h.isWinLottery&&2===h.participate_type)||o?!y:l,I={showLotteryIcon:!0,showLotteryOper:_,myLotteryTeamId:0,lotteryType:"result",lotteryPush:h,curLotteryLuckMen:m},g.length>0&&(I.historyLotteryLuckMen=g),2==+h.participate_type?(w={team_id:0,activity_id:t,type:1,extension:"1",cache_option:d.a.LIVE_STATUS.END||d.a.LIVE_STATUS.REPLAY?0:1},p.a.getLotteryTeam(L(L({},f.getReqBase()),{},{content:w})).then((function(o){var r=o&&+o.team_id||0,a=o&&o.members||[];f.storeSetData({myLotteryTeamMembers:a}),p.a.getParticipated(L(L({},f.getReqBase()),{},{content:{lottery_id:t,team_id:r}})).then((function(o){h.isParticipate=!+o,e.storeData.lotteryId>0&&e.storeData.lotteryId!=t||(f.storeSetData(I),wx.setStorageSync(S,!0))})).catch((function(t){f.storeSetData(I),wx.setStorageSync(S,!0)}))})).catch((function(t){console.warn("handleLotteryFinish getLotteryTeam fail",t),f.storeSetData(I),wx.setStorageSync(S,!0)}))):p.a.getParticipated(L(L({},f.getReqBase()),{},{content:{lottery_id:t,team_id:0}})).then((function(o){h.isParticipate=!+o,e.storeData.lotteryId>0&&e.storeData.lotteryId!=t||(f.storeSetData(I),wx.setStorageSync(S,!0))})).catch((function(t){f.storeSetData(I),wx.setStorageSync(S,!0)}))),e.addReportMMData({actionType:4,subActionType:20,lotteryId:t,lotteryParticipateType:h.participate_type})):e.storeSetData({showLotteryIcon:!1,showLotteryOper:!1}),r.next=20;break;case 15:r.prev=15,r.t0=r.catch(2),e.logError("[抽奖结果] Request.getLotteryResult logic error",r.t0),u.a.tipsSimple("异常错误，请反馈"),e.reportPerformance("LOGIC_ERROR",1,"pluginVersion");case 20:case"end":return r.stop()}}),r,null,[[2,15]])})));return function(t){return r.apply(this,arguments)}}()).catch((function(t){e.storeSetData({showPushComment:!1,showLotteryComplete:!0,showLotteryLoading:!1,lotteryType:"error",lotteryErrorWording:"呀，你的网络走神了"})}))},_getCurLotteryLuckMen:function(t,e){var o=[],r=t&&t.luckmen||[],i=this.storeData.curOpenid,n=this.liveManager.getCurrentUserInfo();e.isWinLottery=!1,e.headimg=h.a.avatarToSmall(n&&n.avatar,132)||"";var s=2==+e.participate_type;if(s)for(var c=0;c<r.length-1;c++)for(var l=c+1;l<r.length;l++)r[c].team_id===r[l].team_id&&(r.splice(c+1,0,r[l]),r.splice(l+1,1));return r.forEach((function(t){var r=L(L({},t),{},{isFillLotteryAddress:!(!t.address||!t.address.address),isFillLotteryPhone:!(!t.address||!t.address.phone),headimg:h.a.avatarToSmall(t.headimg),overTime:Date.now()/1e3-e.end_time>d.a.MAX_FILL_LOTTERY_ADDRESS_TIME});t.openid===i?(n&&n.avatar&&(r.headimg=n.avatar),o.unshift(r),r.headimg=h.a.avatarToSmall(r.headimg,132),Object.assign(e,L({isWinLottery:!0,isParticipate:!0},r))):(r.nickname=h.a.encryptNickname(r.nickname),o.push(r))})),s&&o[0]&&o[0].openid===i&&(o.forEach((function(t,e){t.team_id===o[0].team_id&&(o.splice(1,0,t),o.splice(e+1,1))})),o.splice.apply(o,[1,1].concat(a()(o.splice(0,1,o[1]))))),o.length>0&&this.logInfo("[抽奖结果]",{result:o,lotteryPush:e}),o},getLotteryHistoryRecord:function(){var t=this;p.a.getLotteryResultHistory(L({},this.getReqBase())).then((function(e){var o=t._handletLotteryHisteryRecord(e.history||[]);t.storeSetData({historyLotteryLuckMen:o})}))},_handletLotteryHisteryRecord:function(t){var e=this,o=[];return t.forEach((function(t){t.luckmen=t.luckmen||[],t.luckmen.forEach((function(r){r.openid===e.liveManager.data.curOpenid&&o.push({name:t.name,obtain_type:t.obtain_type,id:t.id,token:r.token,address:r.address,isFillLotteryAddress:!(!r.address||!r.address.address),isFillLotteryPhone:!(!r.address||!r.address.phone),overTime:Date.now()/1e3-t.end_time>d.a.MAX_FILL_LOTTERY_ADDRESS_TIME,end_time:t.end_time})}))})),o.length&&this.logInfo("[抽奖] 中奖记录",o),o},viewAddress:function(t,e){var o=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";this.storeSetData({pictureInPictureMode:"",isForbidReportEnter:!0,showLowVersionFillPhone:!1});var a={weapp_name:this.liveManager.data.weappName,address:e.address||"",district:e.district||"",phone:e.phone||"",postcode:e.postcode||"",receive_name:e.receive_name||"",isWxaMode:this.liveManager.data.isWxaMode,canModify:o,tips:r},i=this,n=(this.storeData.urlPathPrefix||"/")+"wxlive-components/ext-player/address-preview/address-preview";wx.navigateTo({url:"".concat(n,"?livePlayerOptions=").concat(encodeURIComponent(JSON.stringify(a))),events:{acceptDataFromAddressPreviewPage:function(e){i.fillLotteryAddress(e,t)}}})},fillLotteryAddress:function(t,e){var o=this;t&&t.address&&(this.storeSetData({showLowVersionFillPhone:!1}),p.a.fillLotteryAddress(L(L({},this.getReqBase()),{},{content:{lottery_id:e,address:t}})).then((function(r){var a=o.storeData,i=a.lotteryPush,n=a.historyLotteryLuckMen;if(i.id===e){var s=L(L({},i),{},{isFillLotteryAddress:!0,isFillLotteryPhone:!!t.phone,address:t});o.storeSetData({lotteryPush:s})}var c=!1,l=n.map((function(o){return o.id===e?(c=!0,L(L({},o),{},{isFillLotteryAddress:!0,isFillLotteryPhone:!!t.phone,address:t})):o}));c&&o.storeSetData({historyLotteryLuckMen:l})})).catch((function(t){u.a.tipsSimple("存储地址失败，请重试")})))},chooseAddress:function(t){var e=this;this.storeSetData({pictureInPictureMode:"",isForbidReportEnter:!0});var o=this.liveManager.data.isWxaMode?"chooseAddress":"chooseAddressForPlugin";u.a[o]().then((function(r){e.logInfo("[抽奖面板] wxapi.".concat(o," succ"),r),e.fillLotteryAddress(r,t)})).catch((function(t){"string"==typeof t&&(t.includes("cancel")||t.includes("not support"))?e.logInfo("[抽奖面板] wxapi.".concat(o," 用户取消"),t):e.logError("[抽奖面板] wxapi.".concat(o," err"),t)}))},joinLotteryTeam:function(t){var e=this,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=this;r.liveManager.getUserInfo().then((function(a){var i=r.storeData,n=i.lotteryTeamMembers,s=i.curOpenid;if(n.find((function(t){return t.openid===s})))e.getLotteryTeamInfo();else{var c={team_id:o,activity_id:t,type:1,cache_option:d.a.LIVE_STATUS.END||d.a.LIVE_STATUS.REPLAY?0:1};e.storeSetData({showLotteryComplete:!1,showLotteryLoading:!0}),clearInterval(e.getLotteryTeamTimer),p.a.joinLotteryTeam(L(L({},r.getReqBase()),{},{content:c})).then((function(e){r.getLotteryTeam(t,o)})).catch((function(e){(e&&(+e.ret||+e.err_code)||e.errMsg&&+e.errMsg.split(":")[2])===d.a.LOTTERY_TEAM.ERR_DO_NOT_JOIN_TEAM?r.getLotteryTeam(t,o):(u.a.tipsSimple("加入队伍失败"),r.storeSetData({showLotteryComplete:!0,showLotteryLoading:!1}))}))}})).catch((function(t){u.a.tipsSimple("未授权信息，加入队伍失败")}))},getLotteryTeam:function(t){var e=this,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=arguments.length>2&&void 0!==arguments[2]&&arguments[2];if(t){var a=this.storeData,i=a.isEnterLotteryTeamFromShare,n=a.curOpenid,s={team_id:o,activity_id:t,type:1,extension:i?"1":"",cache_option:d.a.LIVE_STATUS.END||d.a.LIVE_STATUS.REPLAY?0:1};clearInterval(this.getLotteryTeamTimer),p.a.getLotteryTeam(L(L({},this.getReqBase()),{},{content:s})).then((function(o){var a=o.team_id,c=o.members||[],l=c.find((function(t){return t.openid===n}))?"joined":"joinReady",y=o.extension&&JSON.parse(o.extension),d=y&&+y.team_id||0,p=y&&y.members||[];if(d===a||!i&&0===d)c.forEach((function(t){t.avatar=t.headimg?t.headimg:t.avatar,t.openid!==n?t.nickname=h.a.encryptNickname(t.nickname):l="joined"})),3===c.length&&(l="joinComplete");else if(p.length>0&&0===c.length)l=3===p.length?"joinComplete":"joined",a=d,(c=p).forEach((function(t){t.openid!==n&&(t.nickname=h.a.encryptNickname(t.nickname))})),r=!1,setTimeout((function(){u.a.tipsSimple("队伍已解散",3e3),e.logInfo("队伍已解散")}),3e3);else{if(0===p.length&&0===c.length&&i)return r=!1,setTimeout((function(){u.a.tipsSimple("队伍已解散",3e3),e.logInfo("队伍已解散")}),3e3),void e.joinLotteryTeam(t);p.length>=2&&c.length<3?l="joinOther":p.length>0&&3===c.length?l="joinWithFull":0===p.length&&3===c.length&&(l="joinNoFull")}e.storeSetData({showLotteryOper:!!r||e.storeData.showLotteryOper,showLotteryComplete:!0,showLotteryLoading:!1,lotteryTeamId:a,lotteryTeamStatus:l,lotteryTeamMembers:c}),console.warn("getLotteryTeam succ",s,o,a,l,c),e.logWarn("getLotteryTeam succ",s,o,a,l,c),e.getLotteryTeamInfo()})).catch((function(t){(t&&(+t.ret||+t.err_code)||t.errMsg&&+t.errMsg.split(":")[2])===d.a.LOTTERY_TEAM.ERR_GET_TEAM_NO_EXIST?e.storeSetData({showLotteryOper:!!r||e.storeData.showLotteryOper,showLotteryComplete:!0,showLotteryLoading:!1,lotteryTeamStatus:"joinReady",lotteryTeamId:0,lotteryTeamMembers:[]}):e.storeSetData({showLotteryOper:!!r||e.storeData.showLotteryOper,showLotteryComplete:!0,showLotteryLoading:!1})}))}},getLotteryTeamInfo:function(){var t=this,e=this.storeData,o=e.roomAppid,r=e.roomId,a=e.lotteryPush,i=e.isLotteryOpen,n=e.showLotteryOper,s=e.curLiveStatusCode,c=e.curOpenid,l=a&&2==+a.participate_type,y=this.storeData.lotteryTeamMembers||[],h=!1;y.find((function(t){return t.openid===c}))&&(h=1===y.length?!!wx.getStorageSync("isOnShare-".concat(o,"-").concat(r,"-").concat(a.id)):2===y.length),clearInterval(this.getLotteryTeamTimer),s!==d.a.LIVE_STATUS.END&&s!==d.a.LIVE_STATUS.REPLAY&&l&&(h||n&&y.length<3)&&!i&&(this.getLotteryTeamTimer=setInterval((function(){var e=t.storeData,o=e.lotteryId,r=e.lotteryTeamId;t.getLotteryTeam(o,r)}),d.a.LOTTERY_TEAM_POLLING_TIME))}}})}}}; 
 			}); 
		define("_commons/19.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[19],modules:{21:function(e,t,n){"use strict";var i=n(19),a=n.n(i),o=n(7),r=n.n(o),s=n(0),c=n(1),h=n(3),_=n(2);function u(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,i)}return n}function l(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?u(Object(n),!0).forEach((function(t){r()(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):u(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}t.a=Behavior({data:{},methods:{sendAudienceHangUp:function(){return this._sendWebSocketMsg(s.a.C2C_MSG_SUB_TYPE.VIEWER_HANGUP)},handleAudienceHangUp:function(){var e=this;clearInterval(this.storeData.linkMicLastTimer),this.logInfo("挂断，切换为非实时流",_.a.getDelayPlayUrl()),clearInterval(this.storeData.hangUpCountTimer);var t=setInterval((function(){var t=e.storeData.hangUpLinkMicCountTime-1;e.storeSetData({hangUpLinkMicCountTime:t}),0==t&&clearInterval(e.storeData.hangUpCountTimer)}),1e3);this.storeSetData({audiencePushUrl:"",playerMode:"live",minCache:1,maxCache:3,micPanelMode:s.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,showMicPanel:!1,livePlayUrl:_.a.getDelayPlayUrl(),linkMicLastTimer:null,startLinkMicTimer:!1,micTagTop:-1,micTagLeft:-1,hangUpLinkMicCountTime:5,hangUpCountTimer:t})},handleAnchorHangUp:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];this.storeData.micPanelMode===s.a.MIC_PLAYER_MODE.CONNECTING?(e&&c.a.tipsSimple("主播已结束连麦"),this.handleAudienceHangUp()):this.logInfo("recv anchor hang up, but in mode:"+this.storeData.micPanelMode+", ignore")},handleAnchorBanMic:function(){this.storeData.micPanelMode==s.a.MIC_PLAYER_MODE.CONNECTING?(c.a.tipsSimple("主播已经将你静音"),this.storeSetData({micBan:!0})):this.logInfo("recv anchor ban mic, but in mode:"+this.storeData.micPanelMode+", ignore")},handleAnchorOpenMic:function(){this.storeData.micPanelMode==s.a.MIC_PLAYER_MODE.CONNECTING?(c.a.tipsSimple("主播已取消静音"),this.storeSetData({micBan:!1})):this.logInfo("recv anchor open mic, but in mode:"+this.storeData.micPanelMode+", ignore")},sendAcceptAnchorInvition:function(e,t){return this._sendWebSocketMsg(t===s.a.LINK_MIC_TYPE.VIDEO?s.a.C2C_MSG_SUB_TYPE.VIEWER_ACCEPT:s.a.C2C_MSG_SUB_TYPE.VIEWER_VOICE_ACCEPT,e)},sendRejectAnchorInvition:function(){return clearInterval(this.storeData.linkMicConfirmTimer),this.storeData.linkMicConfirmTimer=null,this._sendWebSocketMsg(s.a.C2C_MSG_SUB_TYPE.VIEWER_REJECT)},sendViewerRecoverLinkMic:function(e,t){return this._sendWebSocketMsg(e===s.a.LINK_MIC_TYPE.AUDIO?s.a.C2C_MSG_SUB_TYPE.VIEWER_VOICE_RECOVER:s.a.C2C_MSG_SUB_TYPE.VIEWER_RECOVER,t)},sendRecoverRequest:function(){return this._sendWebSocketMsg(s.a.C2C_MSG_SUB_TYPE.VIEWER_RECOVER_REQUEST)},sendRecoverToInvitingRequest:function(){return this._sendWebSocketMsg(s.a.C2C_MSG_SUB_TYPE.RECOVER_TO_INVITING_REQ)},viewersContainMe:function(e){var t=this,n=!1;return e.forEach((function(e){e.openid==t.storeData.curOpenid&&(n=!0)})),n},getSubAnchorsRequest:function(){return this._sendWebSocketMsg(s.a.C2C_MSG_SUB_TYPE.VIEWER_GET_SUBANCHORS_REQ,{openid:this.storeData.curOpenid,nickname:this.storeData.nickname,headpic:this.storeData.avatarUrl,role_type:3})},setMicTagPosition:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t=this.storeData.commentTop-12;t-=this.storeData.linkMicType==s.a.LINK_MIC_TYPE.AUDIO||e?109:160;var n=this.storeData.windowWidth;n-=this.storeData.linkMicType==s.a.LINK_MIC_TYPE.AUDIO||e?88:120,this.logInfo("设置连麦小窗位置, top:".concat(Math.ceil(t),", left: ").concat(Math.ceil(n))),this.storeSetData({micTagTop:Math.ceil(t),micTagLeft:Math.ceil(n)})},responseCaton:function(e){return this._sendWebSocketMsg(s.a.C2C_MSG_SUB_TYPE.IS_CATON_RESP,{caton:e})},sendCaton:function(){return this._sendWebSocketMsg(s.a.C2C_MSG_SUB_TYPE.CATON)},isVerifiedResponse:function(){var e=1==this.storeData.isNameVerify;return this._sendWebSocketMsg(s.a.C2C_MSG_SUB_TYPE.IS_VERIFIED_RESP,{verified:e})},_sendWebSocketMsg:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null,n=l(l({},this.getReqBase()),{},{msgType:s.a.C2C_MSG_TYPE.LINKMIC,msgSubType:e,sendPerson:{openid:this.storeData.curOpenid,nickname:this.storeData.nickname,headpic:this.storeData.avatarUrl,role_type:3},recvPerson:[{openid:this.storeData.anchorOpenid,role_type:1,nickname:this.storeData.anchorNickname,headpic:this.storeData.anchorAvatar}].concat(a()(this.storeData.subAnchors)),body:t});return this.msgShouldDelaySend(e)?new Promise((function(e){setTimeout(e,500)})).then((function(e){return h.a.sendWebSocketMsg(n)})):h.a.sendWebSocketMsg(n)},sendViewerLeave:function(){return this._sendWebSocketMsg(s.a.C2C_MSG_SUB_TYPE.VIEWER_LEAVE)},hangUpWhenInvition:function(){this.sendRejectAnchorInvition(),clearInterval(this.storeData.linkMicConfirmTimer),this.storeData.linkMicConfirmTimer=null,this.storeSetData({micPanelMode:s.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,audiencePushUrl:"",showMicPanel:!1})},msgShouldDelaySend:function(e){return[s.a.C2C_MSG_SUB_TYPE.VIEWER_ACCEPT,s.a.C2C_MSG_SUB_TYPE.VIEWER_REJECT,s.a.C2C_MSG_SUB_TYPE.VIEWER_HANGUP,s.a.C2C_MSG_SUB_TYPE.VIEWER_VOICE_ACCEPT].indexOf(e)>-1},isAuthCameraAndMic:function(){var e=this;return new Promise((function(t,n){wx.getSetting({success:function(n){var i=n.miniprogramAuthSetting?n.miniprogramAuthSetting:n.authSetting?n.authSetting:{};return i.hasOwnProperty("scope.camera")||i.hasOwnProperty("scope.record")?i["scope.camera"]&&i["scope.record"]?(e.logInfo("getSetting success, ok:",i),void t("ok")):void(i["scope.camera"]&&!i.hasOwnProperty("scope.record")||i["scope.record"]&&!i.hasOwnProperty("scope.camera")?t("ok"):(e.logInfo("getSetting success, need-auth:",i),t("need-auth"))):(e.logInfo("getSetting success, ok:",i),void t("ok"))},fail:function(n){e.logInfo("wx.getSetting fail:",n),t("check-wxa-auth-fail")}})}))}}})}}}; 
 			}); 
		define("_commons/2.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[2],modules:[function(E,_,e){"use strict";var n=e(7),t=e.n(n),T={TEST_SPEED_REPORT_ID:{VIDEO_BITRATE:101005,AUDIO_BITRATE:101006,VIDEO_FPS:101007,NET_SPEED:101008,NET_JITTER:101009,HAS_NET_JITTER:101011,VIDEO_CATON:101012,SLOW_SPEED:101013,SETDATA_TIME:102010,LOTTIE_LIKE_ANIMATION_FPS:102014,LIVE_PLAYER_INIT_SUCC:102017,LIVE_PLAYER_INIT_ERROR:102018,LIVE_PLAYER_DECODE_ERROR:102019,LIVE_PLAYER_H265_DECODE_NOT_SUPPORT:102070,LIVE_PLAYER_ERROR:102020,STATICINFO_COST:101021,DYNAMICINFO_COST:101022,SETDATA_TWO:102025,SETDATA_ONE:102026,SIMPLESTATICINFO_COST:101028,SETDATA_TOTAL_COST:102052,SETDATA_TOTAL_OVER_500:102053,SETDATA_COMMENTS_COST:102054,SETDATA_COMMENTS_SCROLL_COST:102055,REQUEST_SUCC_COST:101048,REQUEST_SUCC_QUEUE_CNT:101034,REQUEST_FAIL_COST:101035,REQUEST_FAIL_QUEUE_CNT:101036,REQUEST_SUCC_FIRST_COST:101049,REQUEST_FAIL_FIRST_COST:101050,REQUEST_FIRST_NOT_SIMPLE:102051,CUSTOM_PARAMS_LEN:102037,COST_BEFORE_GET_URL:102040,COST_GET_URL:101041,COST_SET_URL_TO_WXML:102042,COST_PLAYER_CREAT:102066,COST_PLAYER_LINK:101059,COST_PLAYER_RENDER:101044,COST_PLAY_TOTAL:102067,PUSHSHOW_GETINFO_OLD:101068,PUSHSHOW_SETDATA:102069,ANIMATION_JSON_REQUEST_SUCC:101056,ANIMATION_JSON_REQUEST_FAIL:101057,COST_ONREADY:102071},USER_ROLE_BIT:{SUPER_ADMIN:0,ADMIN:1,ANCHOR:2,OPERATER:3,SUB_ANCHOR:63},ROOM_AUTH_TYPE_BIT:{SHARE:0,START_LIVE:1,EDIT:2,DELETE:3},PUSHER_USER_TYPE:{OTHERS:0,SUB_ANCHOR:1,ANCHOR:2},FUNC_FLAG:{LIKE:1,STORE:2,REPLAY:4,COMMENT:8,KF:512,SHARE:1024,COVER_FUZZY:2048,LINKMIC:8192,OPERATION_BAN_LINKMIC:32768,NUDGE:16384,LOTTERY:65536},LIVE_ROOM_SUB_FUNC_SWITCH:{LIKE:1,STORE:2,LOTTERY:4,COMMENT:8,COUPON:16,ASSISTANT:32,BARRAGE:64,SYSTEM_MESS:256,STAT_INFO:512,LIVEURL:1024,GOVENMENT:2048,NEW_COMMENT:4096,UPDATESVR:8192,FRIENDS:16384},MMOPEN_APP_TYPE:{BIZ:16,WEAPP:65536},WXA_APP_TYPE:{NORMAL:0,PLUGIN:1,WXSTORE:2,MERCHANT:3,GAME:4,GIFT:5,SUB_BUSINESS:6,ORIGINAL:7,MARKET:8,WXLIVE:9,WXPRODUCT:10,WXLEAGUE:11}};function O(E,_){var e=Object.keys(E);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(E);_&&(n=n.filter((function(_){return Object.getOwnPropertyDescriptor(E,_).enumerable}))),e.push.apply(e,n)}return e}function o(E){for(var _=1;_<arguments.length;_++){var e=null!=arguments[_]?arguments[_]:{};_%2?O(Object(e),!0).forEach((function(_){t()(E,_,e[_])})):Object.getOwnPropertyDescriptors?Object.defineProperties(E,Object.getOwnPropertyDescriptors(e)):O(Object(e)).forEach((function(_){Object.defineProperty(E,_,Object.getOwnPropertyDescriptor(e,_))}))}return E}_.a=o(o({},T),{},{PLUGIN_APPID:"wx2b03c6e691cd7370",ANCHOR_APPID:"wxcbbd86b156ae4441",LIVE_ROOM_FLAG:{ROOM_FLAG_NORMAL:1,ROOM_FLAG_BAN_COMMENT:2},LIVE_FORBID_FLAG:{LIVE_FORBID_FLAG_SINGLE_COMMENT:1,LIVE_FORBID_FLAG_ALL_COMMENT:2,LIVE_FORBID_FLAG_LINKMIC:4},BAN_COMMENT_WORDING:{USER_BANED:"你已被禁言",COMMENT_CLOSE:"主播已关闭评论功能",ROOM_BANED:"因涉嫌违规，直播间评论能力已关闭",GLOBAL_BANED:"系统维护中，直播间评论能力已关闭"},ROOM_TYPE:{BG_MEETING:1},LIVE_STATUS:{LIVE:101,NOT_START:102,END:103,FORBID:104,PAUSE:105,ERROR:106,EXPIRE:107,REPLAY:108},LIVE_STATUS_ZH:{101:"直播中",102:"未开始",103:"已结束",104:"禁播",105:"暂停中",106:"异常暂停",107:"过期"},LIVE_STATUS_WORDING:{103:" ",104:"因涉嫌违规，直播将禁播20分钟",105:"直播暂停，请稍候...",106:"主播暂时离开，请稍候..."},PLAY_URL_TYPE:{RTMP:1,HTTP_FLV:2,HTTPS_FLV:3,HTTP_HLS:4,HTTPS_HLS:5,HTTP_M3U8:6,RTMP_H265:7,HTTP_FLV_H265:8,HTTPS_FLV_H265:9,HTTP_HLS_H265:10,HTTPS_HLS_H265:11,REAL_TIME_RTMP:12},PLAY_SHARPNESS_SWITCH:{VIDEO_CATON_TIME_LIMIT:10,VIDEO_CATON_COUNT_LIMIT:3,VIDEO_PLAY_TIME:30},BITRATE_LEVEL:3,ROOM_ERROR_CODE:{PEOPLE_LIMIT:11009,DELETE:11006,NO_PERMISSION:11888,BIZ_INVALID_SCOPE:-12001,ROOMID:11001,END_LOTTERY:22007,EXPIRE:-9999901},ROOM_ERROR_WORDING:{11001:"传入的房间id有误",11009:"直播间已满，请稍候再来",11006:"该直播已删除",11888:"暂无观看权限","-12001":"该小程序涉嫌违规",DEFAULT:"网络异常，请重新进入房间",EXPIRE:"该直播已过期"},COUNT_DOWN_TIME:1e3,LONG_POLLING_TIME:5e3,REQUEST_DEFAULT_TIMEOUT:1e4,LIKE_GATHER_REQUEST_TIME:2e3,REPLAY_LIMIT:4999,COMMENT:{SHOW_MSG_LIMIT_NUMBER:160,NEW_SHOW_MSG_LIMIT_NUMBER:80,SHOW_NEWMSG_NUMBER:99,FRESH_TIME:900,NEW_FRESH_TIME:600,SHOW_SECOND_NUMBER:20,PUSH_COMMENT_HIT_FREQ_LIMIT:20},COMMENT_ERROR_CODE:{ERR_COMMENT_PUSH:13e3,ERR_COMMENT_HIT_KEYWORD_INTERCEPT:13001,ERR_COMMENT_HIT_FREQ_LIMIT:13002,ERR_COMMENT_IS_BAN:13004,ERR_COMMENT_HIT_KEYWORD_BUSINESS_INTERCEPT:13005,ERR_COMMENT_HIT_COMMENT_DISCARD:13006},STORE_LIST_STATUS:{LOADING:"loading",NORMAL:"normal",ERROR:"error"},GOODS_PRICE_TYPE:{PRICE_TYPE_FIXED_PRICE:1,PRICE_TYPE_RANGE:2,PRICE_TYPE_DISCOUNT:3},GOODS_FLAG:{GOODS_FLAG_NORMAL:1,GOODS_FLAG_DELETE_BY_USER:2,GOODS_FLAG_DELETE_BY_AUDIT:3},GOODS_TYPE:{FROM_WXA_SHOP:3,FROM_SHOP:4},COUPON_FLAG:{COUPON_FLAG_NORMAL:1,COUPON_FLAG_DELETE_BY_USER:2,COUPON_FLAG_DELETE_BY_AUDIT:3},LOTTERY_STATUS:{LOTTERY_NOT_PUSH:1,LOTTERY_PUSHED:2,LOTTERY_RUNNING:3,LOTTERY_FINISHED:4,LOTTERY_ERROR:5},LOTTERY_PARTIPATE_TYPE:{LOTTERY_COMMENT:0,LOTTERY_LIKE:1},LOTTERY_OBTAIN_TYPE:{LOTTERY_OBTAIN_ADDRESS:0,LOTTERY_OBTAIN:1},LOTTERY_TEAM:{ERR_GET_TEAM_NO_EXIST:32002,ERR_GET_TEAM_FAIL:33001,ERR_JOIN_TEAM_FAIL:33002,ERR_CHANGE_TEAM_FAIL:33003,ERR_DO_NOT_JOIN_TEAM:33004,ERR_JOIN_LOTTERY_FAIL:33005},LOTTERY_TEAM_POLLING_TIME:2e3,SCENE_TYPE:{SHARE:1,SUBSCRIBE:2,PREVIEW:3,SEARCH:4,RECOMMEND:5,FOLLOW:6,WECHAT_PRO:7,ADDRESS:8,QRCODE:9,CARD:10,AD:11,ACTIVITY:12,FRIENDS:13,SHOP:14,SUBSCRIBE_PERM:15,PENDANT:16,CUSTOM:17,HELP_RANK:18},MESSAGE_TYPE:{MESSAGE_TYPE_COMMENT_TEXT:1,MESSAGE_TYPE_GOODS_PUSH:2,MESSAGE_TYPE_SYSTEM:3,MESSAGE_TYPE_VIEW_GOODS:4,MESSAGE_TYPE_ENTER_ROOM:5,MESSAGE_TYPE_SHARE_ROOM:6,MESSAGE_TYPE_SUBSCRIBE_LIVE:7,MESSAGE_TYPE_UPDATE_GOODS:8,MESSAGE_TYPE_ADD_GOODS:9,MESSAGE_TYPE_DELETE_GOODS:10,MESSAGE_TYPE_TOP_GOODS:11,MESSAGE_TYPE_REPORT_COMMENT:12,MESSAGE_TYPE_REPORT_LIVE_ROOM:13,MESSAGE_TYPE_WARNING:14,MESSAGE_TYPE_ANCHOR:15,MESSAGE_TYPE_AUDIENCE:16,MESSAGE_TYPE_LOTTERY:17,MESSAGE_TYPE_START_LOTTERY:18,MESSAGE_TYPE_PUSH_LOTTERY:19,MESSAGE_TYPE_COUPON:20,MESSAGE_TYPE_PUSH_COUPON:21,MESSAGE_TYPE_COMMENT_BAN_IN_ANCHOR:27},COUPON_STATUS:{STATUS_NEW:1,STATUS_ON_SALE:2,STATUS_PUSH:3,STATUS_OFF_SALE:4,STATUS_OFF_SALE_AUTO:5,STATUS_DELETE:6},COUPON_TYPE:{COUPON_NORMAL:0,COUPON_LOCATION:1},COUPON_OBTAIN_ERROR:{COUPON_RETRY_OBTAIN:30001,COUPON_NOT_OBTAIN:30006,COUPON_NOT_LOCATION:30007},COUPON_OBTAIN_ERROR_HIT_FREQ_LIMIT:30,OPERATEWXDATA_CODE:{SYSTEM_ERROR:-1,TIMEOUT:-2,NO_CONCENT:-3},USER_ROLE:{SUPER_ADMIN:0,ADMIN:1,ANCHOR:2,OPERATER:3},USER_TYPE:{ANCHOR:1,ROOM_HELPER:2,NORMAL_USER:3,SUPERMAN:4},ACTIVITY_JUMP_TYPE:{DEFAULT:0,H5:1,MINIPROGRAM:2},BARRAGE_ANIMATION_INTERVAL:2e3,BARRAGE_LIMIT_SAVE_CNT:10,FUNC_FLAG:{LIKE:1,STORE:2,REPLAY:4,COMMENT:8,KF:512,SHARE:1024,COVER_FUZZY:2048,LINKMIC:8192,OPERATION_BAN_LINKMIC:32768,NUDGE:16384,LOTTERY:65536},INTERNAL_FUNC_FLAG:{RTX_NAME:1,IS_MIN_WINDOW:2,WATCH_UV:4,STYLE:8},NUDGE:{SELF_NUDGE_SELF:0,ANCHOR_NUDGE_AUDIENCE:1,AUDIENCE_NUDGE_AUDIENCE:2,AUDIENCE_NUDGE_ANCHOR:3},DEFAULT_AVATAR:"https://wx.qlogo.cn/mmopen/vi_32/Q0j4TwGTfTLG44I6sZyAQQQgDWiblG9lYXSkJ0gELicmEpBYWDP1kU3kM0c4I322RDVJiaNe5TesXW9hJfvqt5WIQ/46",COMMENT_MSG_KEY:{STATIC_SYSTEM_MSG_KEY:"static_system_msg",INNER_SYSTEM_MSG_KEY:"inner_system_msg"},SHARE_FRIENDS_SCENE:1154,STORE_KEY_DIFF_WHITELIST:["commentScrollIntoView","curWriteCommentContent","likeChangeCount"],MIC_PLAYER_MODE:{CHOOSE_LINK_MIC_TYPE:1,APPLYING:2,CONNECTING:3,INVITING:4},LINK_MIC_TYPE:{AUDIO:2,VIDEO:1},C2C_MSG_TYPE:{LINKMIC:1},C2C_MSG_SUB_TYPE:{ANCHOR_INVITION:1,VIEWER_ACCEPT:2,VIEWER_REJECT:3,ANCHOR_HANGUP:4,VIEWER_HANGUP:5,ANCHOR_CANCEL:6,ANCHOR_BANMIC:7,ANCHOR_OPENMIC:8,ANCHOR_VOICE_INVITION:9,VIEWER_VOICE_ACCEPT:10,ANCHOR_VOICE_RECOVER:51,ANCHOR_RECOVER:52,VIEWER_VOICE_RECOVER:53,VIEWER_RECOVER:54,VIEWER_RECOVER_REQUEST:55,VIEWER_CAN_RECOVER:56,VIEWER_CAN_NOT_RECOVER:57,VIEWER_GET_SUBANCHORS_REQ:58,SUBANCHORS_RESP:59,IS_CATON_REQ:60,IS_CATON_RESP:61,CATON:62,ANCHOR_CLOSE_LINK_MIC:63,IS_VERIFIED_REQ:64,IS_VERIFIED_RESP:65,RECOVER_TO_INVITING_REQ:66,CAN_RECOVER_TO_INVTING:67,CAN_NOT_RECOVER_TO_INVTING:68,VIEWER_LEAVE:69},ANCHOR_INVITION_TIMEROUT:60,REPORT_LINK_MIC_SCORE_INTERVAL:12,LINK_MIC_STATE:{LINKMIC_UNOPEN:0,LINKMIC_INVITE:1,LINKMIC_VOICE_INVITE:2,LINKMIC_OPEN:3,LINKMIC_VOICE_OPEN:4},LINK_MIC_BARRAGE_TYPE:{ANCHOR_OPEN_LINK_MIC:0,ANCHOR_INVITE:1,ANCHOR_CLOSE_LINK_MIC:2,VIEW_REQUEST_LINK_MIC:3},LINK_MIC_ROLE_TYPE:{ANCHOR:1,SUB_ANCHORS:2,VIEWERS:3},CATON_RESET_TIME:30,GRAY_STRATEGY_TYPE:{NEW_COMMENT_IMPL:1,WEB_SOCKET_PERCENT:2,LINK_MIC_OPEN:3,LIKE_ANIMATION_SYNC:4,HTTPS_OPEN_1_2_4:5,NEW_COMMENT_COUNT_IMPL:6},PENDANT_TYPE:{ALL:0,LIVE:1,NOT_START:2,RECORD:3,REPLAY:4},PENDANT_CODE:{NO_ROOM_FOUND:190003,VENDOR_GOODS_KEY_FAILED:190005},MAX_FILL_LOTTERY_ADDRESS_TIME:86400,NOTICE_TYPE:{SYS_NOTICE:1,COMMON_NOTICE:2},ADVANCE_TYPE:{RICH_TEXT:1,VIDEO:2,TEXT:3}})},function(E,_,e){"use strict";var n=e(7),t=e.n(n),T=e(0);function O(E,_){var e=Object.keys(E);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(E);_&&(n=n.filter((function(_){return Object.getOwnPropertyDescriptor(E,_).enumerable}))),e.push.apply(e,n)}return e}function o(E){for(var _=1;_<arguments.length;_++){var e=null!=arguments[_]?arguments[_]:{};_%2?O(Object(e),!0).forEach((function(_){t()(E,_,e[_])})):Object.getOwnPropertyDescriptors?Object.defineProperties(E,Object.getOwnPropertyDescriptors(e)):O(Object(e)).forEach((function(_){Object.defineProperty(E,_,Object.getOwnPropertyDescriptor(e,_))}))}return E}var r=null,R=null;function I(){var E=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return E&&R?R:R=wx.getSystemInfoSync&&wx.getSystemInfoSync()||{}}var S=null;var N={},A=function(E){return E||(E=Date.now()),(!N.timestamp||N.timestamp+6e4<E)&&wx.getNetworkType&&wx.getNetworkType({success:function(_){N={networkType:_.networkType||null,timestamp:E}}}),N.networkType||""};function i(E){var _=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1500;wx.showToast({title:E,icon:"none",duration:_})}function c(E){var _=E.title,e=E.content,n=void 0===e?"":e,t=E.onConfirm,T=void 0===t?null:t;!function(){try{wx.hideToast&&wx.hideToast({})}catch(E){}}(),C({title:_,content:n,confirmText:"我知道了",showCancel:!1,onConfirm:T})}function C(E){wx.showModal({title:E.title||"",content:E.content||"",confirmText:E.confirmText||"确认",confirmColor:"#576B95",showCancel:!E.hasOwnProperty("showCancel")||E.showCancel,cancelText:E.cancelText||"取消",success:function(_){_.confirm?E.onConfirm&&E.onConfirm():_.cancel&&E.onCancel&&E.onCancel()},fail:function(_){E.onCancel&&E.onCancel()}})}function s(E,_){E=E.split("."),_=_.split(".");for(var e=Math.max(E.length,_.length);E.length<e;)E.push("0");for(;_.length<e;)_.push("0");for(var n=0;n<e;n++){var t=parseInt(E[n]),T=parseInt(_[n]);if(t>T)return 1;if(t<T)return-1}return 0}function a(){return new Promise((function(E,_){u("openSetting","无法打开设置页")||_({errMsg:"not support"}),wx.openSetting({success:function(_){E(_)},fail:function(E){_(E)}})}))}function P(){return new Promise((function(E,_){u("openSettingForPlugin","无法打开设置页")||_({errMsg:"not support"}),wx.openSettingForPlugin({success:function(_){E(_)},fail:function(E){_(E)}})}))}function u(E,_){return!(!wx[E]||"function"!=typeof wx[E])||(wx.updateWeChatApp&&"function"==typeof wx.updateWeChatApp?wx.updateWeChatApp():c({title:"建议升级",content:"由于微信版本过低, "+_}),!1)}A(),_.a={getSystemInfoSync:I,getCurAppid:function(){if(r)return r;if(!wx.getAccountInfoSync||"function"!=typeof wx.getAccountInfoSync)return"";var E=wx.getAccountInfoSync();return E&&E.miniProgram&&E.miniProgram.appId?r=E.miniProgram.appId:""},getLaunchOptionsSync:function(){var E=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return E&&S?S:S=wx.getLaunchOptionsSync&&wx.getLaunchOptionsSync()||{}},getNetworkType:A,setCookies:function(E){return new Promise((function(_,e){wx.setCookies&&"function"==typeof wx.setCookies?wx.setCookies({cookies:[{key:"no_expires_".concat(E.key),value:E.value,busid:"mmbiz_report_busid_live"},{key:"expires_72_".concat(E.key),value:E.value,expires:Math.floor((Date.now()+2592e5)/1e3),busid:"mmbiz_report_busid_live_expires"}],success:function(){_()},fail:function(){e()}}):e()}))},tipsSimple:i,tipsGotIt:c,tipsRetry:function(E,_){_||console.warn("注意，tipsRetry没有声明onConfirm函数"),C({title:E,confirmText:"重试",cancelText:"取消",onConfirm:_})},tipsConfirm:C,navigateBack:function(){wx.navigateBack({delta:1})},checkWeChatVersion:function(){setTimeout((function(){var E=I(!0),_=E.platform,e=E.version,n=void 0===e?"":e;"wxwork"!==E.environment&&(("android"===_||"ios"===_)&&s(n,"7.0.7")<0||"windows"===_&&s(n,"2.7.1")<0)&&(wx.updateWeChatApp&&"function"==typeof wx.updateWeChatApp?wx.updateWeChatApp():c({title:"建议升级",content:"由于微信版本过低, 只能观看直播"}))}),1e3)},pingDomain:function(E){return new Promise((function(_,e){var n=E.split("/");n=n[2]?"".concat(n[0],"//").concat(n[2]):"",wx.request({url:n,success:function(E){_(E)},fail:function(E){e(E)}})}))},getNativeUserInfo:function(){return new Promise((function(E,_){u("getNativeUserInfo","无法打开授权弹框")||_({errMsg:"not support"}),wx.getNativeUserInfo({success:function(e){if(e&&e.respData&&e.respData.data){var n=JSON.parse(e.respData.data);n.nickName?(n.avatarUrl||(n.avatarUrl=T.a.DEFAULT_AVATAR),E(n)):_(e)}else _(e)},fail:function(E){_(E)}})}))},getUserProfile:function(E){return new Promise((function(_,e){u("getUserProfile","无法打开授权弹框")||e({errMsg:"not support"}),wx.getUserProfile({desc:E.desc,success:function(E){var e=E&&E.userInfo||{};e.avatarUrl||(e.avatarUrl=T.a.DEFAULT_AVATAR),_(e)},fail:function(E){e(E)}})}))},setPageOrientation:function(E){return new Promise((function(_,e){u("setPageOrientation","无法横屏")||e({errMsg:"not support"}),wx.setPageOrientation({orientation:E,success:function(E){_(E)},fail:function(E){e(E)}})}))},chooseAddress:function(){return new Promise((function(E,_){u("chooseAddress","无法填写地址")||_({errMsg:"not support"}),wx.chooseAddress({success:function(_){E({receive_name:_&&_.userName||"",address:_&&"".concat(_.provinceName," ").concat(_.cityName," ").concat(_.countyName)||"",district:_&&_.detailInfo||"",postcode:_&&_.postalCode||"",phone:_&&_.telNumber||""})},fail:function(E){var e=I(!0).platform||"",n=E&&E.errMsg||"";n.includes("cancel")||("ios"===e||"mac"===e)&&n.includes("auth deny")||("android"===e||"windows"===e)&&n.includes("auth denied")?_("cancel"):n.includes("not support")?_("not support"):(C({content:"需要允许小程序获取你的通信地址",confirmText:"前往设置",onConfirm:function(){a()}}),_(E))}})}))},chooseAddressForPlugin:function(){return new Promise((function(E,_){u("chooseAddressForPlugin","无法填写地址")||_({errMsg:"not support"}),wx.chooseAddressForPlugin({success:function(_){E({receive_name:_&&_.userName||"",address:_&&"".concat(_.provinceName," ").concat(_.cityName," ").concat(_.countyName)||"",district:_&&_.detailInfo||"",postcode:_&&_.postalCode||"",phone:_&&_.telNumber||""})},fail:function(E){var e=I(!0).platform||"",n=E&&E.errMsg||"";n.includes("cancel")||("ios"===e||"mac"===e)&&n.includes("auth deny")||("android"===e||"windows"===e)&&n.includes("auth denied")?_("cancel"):n.includes("not support")?_("not support"):(C({content:"需要允许小程序获取你的通信地址",confirmText:"前往设置",onConfirm:function(){P()}}),_(E))}})}))},openSettingForPlugin:P,openSetting:a,reLaunch:function(E){wx.reLaunch&&"function"==typeof wx.reLaunch&&wx.reLaunch({url:E})},reportPerformance:function(E,_){var e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[];wx.reportPerformance&&"function"==typeof wx.reportPerformance&&wx.reportPerformance(E,_,e)},offUserCaptureScreen:function(){if(wx.offUserCaptureScreen&&"function"==typeof wx.offUserCaptureScreen)try{wx.offUserCaptureScreen()}catch(E){}},offNetworkStatusChange:function(){if(wx.offNetworkStatusChange&&"function"==typeof wx.offNetworkStatusChange)try{wx.offNetworkStatusChange()}catch(E){}},setClipboardData:function(E){return new Promise((function(_,e){u("setClipboardData","无法复制")||e("not support"),wx.setClipboardData({data:E,success:function(E){_(E)},fail:function(E){i("复制失败",1500),e(E)}})}))},getLocation:function(E){return new Promise((function(_,e){u("getLocation","无法获取地址位置")||e("not support"),wx.getLocation({args:E,success:function(E){_(E)},fail:function(E){e(E)}})}))},enterContact:function(){var E=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(_,e){u("enterContactForPlugin","无法联系客服")||e("not support"),wx.enterContactForPlugin({appId:E.appId,showMessageCard:E.showMessageCard,sendMessageTitle:E.sendMessageTitle,sendMessageImg:E.sendMessageImg,sendMessagePath:E.sendMessagePath,success:function(E){_(E)},fail:function(E){e(E)}})}))},openUrl:function(E){return new Promise((function(_,e){if(wx.openUrl&&"function"==typeof wx.openUrl)wx.openUrl({url:E.url,success:function(E){_(E)},fail:function(E){e(E)}});else{wx.showModal({title:"建议升级",content:"由于微信版本过低，无法打开H5页面",showCancel:!1,confirmText:"我知道了"});e({errMsg:"not support"})}}))},showActionSheet:function(E){return new Promise((function(_,e){u("showActionSheet","无法显示操作菜单")||e("not support"),wx.showActionSheet(o(o({},E),{},{success:function(E){_(E)},fail:function(E){i("无法显示操作菜单",1500),e(E)}}))}))}}}]}; 
 			}); 
		define("_commons/20.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[20],modules:[]}; 
 			}); 
		define("_commons/21.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[21],modules:{18:function(e,s,t){var n=t(7);function o(e,s){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);s&&(n=n.filter((function(s){return Object.getOwnPropertyDescriptor(e,s).enumerable}))),t.push.apply(t,n)}return t}function p(e){for(var s=1;s<arguments.length;s++){var t=null!=arguments[s]?arguments[s]:{};s%2?o(Object(t),!0).forEach((function(s){n(e,s,t[s])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):o(Object(t)).forEach((function(s){Object.defineProperty(e,s,Object.getOwnPropertyDescriptor(t,s))}))}return e}var i=t(212),a=t(213),r=["key","old","cn","qq","en","tw","th"],h=i.map((function(e){return p({},e)})),_=h.reduce((function(e,s,t){var n=p({},e);return r.forEach((function(e){s[e]&&!n[s[e]]&&(n[s[e]]={index:t})})),n}),{}),w=a.map((function(e){return h[_[e].index]}));s.EmojiData=h,s.EmojiPanelData=w,s.EmojiDataMap=_,e.exports={EmojiData:h,EmojiPanelData:w,EmojiDataMap:_}},212:function(e,s){e.exports=[{key:"/::)",old:"/微笑",cn:"[微笑]",tw:"[微笑]",en:"[Smile]",th:"[ยิ้ม]",path:"./assets/Expression/Expression_1@2x.png",style:"we-emoji__Smile"},{key:"/::~",old:"/撇嘴",cn:"[撇嘴]",tw:"[撇嘴]",en:"[Grimace]",th:"[หน้าบูด]",path:"./assets/Expression/Expression_2@2x.png",style:"we-emoji__Grimace"},{key:"/::B",old:"/色",cn:"[色]",tw:"[色]",en:"[Drool]",th:"[น้ำลายไหล]",path:"./assets/Expression/Expression_3@2x.png",style:"we-emoji__Drool"},{key:"/::|",old:"/发呆",cn:"[发呆]",tw:"[發呆]",en:"[Scowl]",th:"[หน้าบึ้ง]",path:"./assets/Expression/Expression_4@2x.png",style:"we-emoji__Scowl"},{key:"/:8-)",old:"/得意",cn:"[得意]",tw:"[得意]",en:"[CoolGuy]",th:"[สบาย]",path:"./assets/Expression/Expression_5@2x.png",style:"we-emoji__CoolGuy"},{key:"/::<",old:"/流泪",cn:"[流泪]",tw:"[流淚]",en:"[Sob]",th:"[ร้องไห้โฮ]",path:"./assets/Expression/Expression_6@2x.png",style:"we-emoji__Sob"},{key:"/::$",old:"/害羞",cn:"[害羞]",tw:"[害羞]",en:"[Shy]",th:"[อาย]",path:"./assets/Expression/Expression_7@2x.png",style:"we-emoji__Shy"},{key:"/::X",old:"/闭嘴",cn:"[闭嘴]",tw:"[閉嘴]",en:"[Silent]",th:"[ห้ามพูด]",path:"./assets/Expression/Expression_8@2x.png",style:"we-emoji__Silent"},{key:"/::Z",old:"/睡",cn:"[睡]",tw:"[睡]",en:"[Sleep]",th:"[หลับ]",path:"./assets/Expression/Expression_9@2x.png",style:"we-emoji__Sleep"},{key:"/::'(",old:"/大哭",cn:"[大哭]",tw:"[大哭]",en:"[Cry]",th:"[ร้องไห้]",path:"./assets/Expression/Expression_10@2x.png",style:"we-emoji__Cry"},{key:"/::-|",old:"/尴尬",cn:"[尴尬]",tw:"[尷尬]",en:"[Awkward]",th:"[ลำบากใจ]",path:"./assets/Expression/Expression_11@2x.png",style:"we-emoji__Awkward"},{key:"/::@",old:"/发怒",cn:"[发怒]",tw:"[發怒]",en:"[Angry]",th:"[โกรธสุด]",path:"./assets/Expression/Expression_12@2x.png",style:"we-emoji__Angry"},{key:"/::P",old:"/调皮",cn:"[调皮]",tw:"[調皮]",en:"[Tongue]",th:"[ขยิบตา]",path:"./assets/Expression/Expression_13@2x.png",style:"we-emoji__Tongue"},{key:"/::D",old:"/呲牙",cn:"[呲牙]",tw:"[呲牙]",en:"[Grin]",th:"[ยิ้มกว้าง]",path:"./assets/Expression/Expression_14@2x.png",style:"we-emoji__Grin"},{key:"/::O",old:"/惊讶",cn:"[惊讶]",tw:"[驚訝]",en:"[Surprise]",th:"[ประหลาดใจ]",path:"./assets/Expression/Expression_15@2x.png",style:"we-emoji__Surprise"},{key:"/::(",old:"/难过",cn:"[难过]",tw:"[難過]",en:"[Frown]",th:"[เสียใจ]",path:"./assets/Expression/Expression_16@2x.png",style:"we-emoji__Frown"},{key:"/::+",old:"/酷",cn:"[酷]",tw:"[酷]",en:"[Ruthless]",th:"[เจ๋ง]",path:"./assets/Expression/Expression_17@2x.png",style:"we-emoji__Ruthless"},{key:"/:--b",old:"/冷汗",cn:"[囧]",tw:"[囧]",en:"[Blush]",th:"[Blush]",path:"./assets/Expression/Expression_18@2x.png",style:"we-emoji__Blush"},{key:"/::Q",old:"/抓狂",cn:"[抓狂]",tw:"[抓狂]",en:"[Scream]",th:"[กรีดร้อง]",path:"./assets/Expression/Expression_19@2x.png",style:"we-emoji__Scream"},{key:"/::T",old:"/吐",cn:"[吐]",tw:"[吐]",en:"[Puke]",th:"[อาเจียน]",path:"./assets/Expression/Expression_20@2x.png",style:"we-emoji__Puke"},{key:"/:,@P",old:"/偷笑",cn:"[偷笑]",tw:"[偷笑]",en:"[Chuckle]",th:"[หัวเราะหึๆ]",path:"./assets/Expression/Expression_21@2x.png",style:"we-emoji__Chuckle"},{key:"/:,@-D",old:"/可爱",cn:"[愉快]",tw:"[愉快]",en:"[Joyful]",th:"[พอใจ]",path:"./assets/Expression/Expression_22@2x.png",style:"we-emoji__Joyful"},{key:"/::d",old:"/白眼",cn:"[白眼]",tw:"[白眼]",en:"[Slight]",th:"[สงสัย]",path:"./assets/Expression/Expression_23@2x.png",style:"we-emoji__Slight"},{key:"/:,@o",old:"/傲慢",cn:"[傲慢]",tw:"[傲慢]",en:"[Smug]",th:"[หยิ่ง]",path:"./assets/Expression/Expression_24@2x.png",style:"we-emoji__Smug"},{key:"/::g",old:"/饥饿",cn:"[饥饿]",tw:"[饑餓]",en:"[Hungry]",th:"[หิว]",path:"./assets/Expression/Expression_25@2x.png",style:"we-emoji__Hungry"},{key:"/:|-)",old:"/困",cn:"[困]",tw:"[累]",en:"[Drowsy]",th:"[ง่วงนอน]",path:"./assets/Expression/Expression_26@2x.png",style:"we-emoji__Drowsy"},{key:"/::!",old:"/惊恐",cn:"[惊恐]",tw:"[驚恐]",en:"[Panic]",th:"[ตกใจกลัว]",path:"./assets/Expression/Expression_27@2x.png",style:"we-emoji__Panic"},{key:"/::L",old:"/流汗",cn:"[流汗]",tw:"[流汗]",en:"[Sweat]",th:"[เหงื่อตก]",path:"./assets/Expression/Expression_28@2x.png",style:"we-emoji__Sweat"},{key:"/::>",old:"/憨笑",cn:"[憨笑]",tw:"[大笑]",en:"[Laugh]",th:"[หัวเราะ]",path:"./assets/Expression/Expression_29@2x.png",style:"we-emoji__Laugh"},{key:"/::,@",old:"/大兵",cn:"[悠闲]",tw:"[悠閑]",en:"[Commando]",th:"[ทหาร]",path:"./assets/Expression/Expression_30@2x.png",style:"we-emoji__Commando"},{key:"/:,@f",old:"/奋斗",cn:"[奋斗]",tw:"[奮鬥]",en:"[Determined]",th:"[มุ่งมั่น]",path:"./assets/Expression/Expression_31@2x.png",style:"we-emoji__Determined"},{key:"/::-S",old:"/咒骂",cn:"[咒骂]",tw:"[咒罵]",en:"[Scold]",th:"[ด่าว่าา]",path:"./assets/Expression/Expression_32@2x.png",style:"we-emoji__Scold"},{key:"/:?",old:"/疑问",cn:"[疑问]",tw:"[疑問]",en:"[Shocked]",th:"[สับสน]",path:"./assets/Expression/Expression_33@2x.png",style:"we-emoji__Shocked"},{key:"/:,@x",old:"/嘘",cn:"[嘘]",tw:"[噓]",en:"[Shhh]",th:"[จุ๊ๆ]",path:"./assets/Expression/Expression_34@2x.png",style:"we-emoji__Shhh"},{key:"/:,@@",old:"/晕",cn:"[晕]",tw:"[暈]",en:"[Dizzy]",th:"[เวียนหัว]",path:"./assets/Expression/Expression_35@2x.png",style:"we-emoji__Dizzy"},{key:"/::8",old:"/折磨",cn:"[疯了]",tw:"[瘋了]",en:"[Tormented]",th:"[ท้อแท้]",path:"./assets/Expression/Expression_36@2x.png",style:"we-emoji__Tormented"},{key:"/:,@!",old:"/衰",cn:"[衰]",tw:"[衰]",en:"[Toasted]",th:"[ชั่วร้าย]",path:"./assets/Expression/Expression_37@2x.png",style:"we-emoji__Toasted"},{key:"/:!!!",old:"/骷髅",cn:"[骷髅]",tw:"[骷髏頭]",en:"[Skull]",th:"[หัวกะโหลก]",path:"./assets/Expression/Expression_38@2x.png",style:"we-emoji__Skull"},{key:"/:xx",old:"/敲打",cn:"[敲打]",tw:"[敲打]",en:"[Hammer]",th:"[ค้อนทุบ]",path:"./assets/Expression/Expression_39@2x.png",style:"we-emoji__Hammer"},{key:"/:bye",old:"/再见",cn:"[再见]",tw:"[再見]",en:"[Wave]",th:"[บายๆ]",path:"./assets/Expression/Expression_40@2x.png",style:"we-emoji__Wave"},{key:"/:wipe",old:"/擦汗",cn:"[擦汗]",tw:"[擦汗]",en:"[Speechless]",th:"[เช็ดเหงื่อ]",path:"./assets/Expression/Expression_41@2x.png",style:"we-emoji__Speechless"},{key:"/:dig",old:"/抠鼻",cn:"[抠鼻]",tw:"[摳鼻]",en:"[NosePick]",th:"[แคะจมูก]",path:"./assets/Expression/Expression_42@2x.png",style:"we-emoji__NosePick"},{key:"/:handclap",old:"/鼓掌",cn:"[鼓掌]",tw:"[鼓掌]",en:"[Clap]",th:"[ตบมือ]",path:"./assets/Expression/Expression_43@2x.png",style:"we-emoji__Clap"},{key:"/:&-(",old:"/糗大了",cn:"[糗大了]",tw:"[羞辱]",en:"[Shame]",th:"[อับอาย]",path:"./assets/Expression/Expression_44@2x.png",style:"we-emoji__Shame"},{key:"/:B-)",old:"/坏笑",cn:"[坏笑]",tw:"[壞笑]",en:"[Trick]",th:"[กลโกง]",path:"./assets/Expression/Expression_45@2x.png",style:"we-emoji__Trick"},{key:"/:<@",old:"/左哼哼",cn:"[左哼哼]",tw:"[左哼哼]",en:"[Bah！L]",th:"[เชิดซ้าย]",path:"./assets/Expression/Expression_46@2x.png",style:"we-emoji__BahL"},{key:"/:@>",old:"/右哼哼",cn:"[右哼哼]",tw:"[右哼哼]",en:"[Bah！R]",th:"[เชิดขวา]",path:"./assets/Expression/Expression_47@2x.png",style:"we-emoji__BahR"},{key:"/::-O",old:"/哈欠",cn:"[哈欠]",tw:"[哈欠]",en:"[Yawn]",th:"[หาว]",path:"./assets/Expression/Expression_48@2x.png",style:"we-emoji__Yawn"},{key:"/:>-|",old:"/鄙视",cn:"[鄙视]",tw:"[鄙視]",en:"[Pooh-pooh]",th:"[ดูถูก]",path:"./assets/Expression/Expression_49@2x.png",style:"we-emoji__Pooh-pooh"},{key:"/:P-(",old:"/委屈",cn:"[委屈]",tw:"[委屈]",en:"[Shrunken]",th:"[ข้องใจ]",path:"./assets/Expression/Expression_50@2x.png",style:"we-emoji__Shrunken"},{key:"/::'|",old:"/快哭了",cn:"[快哭了]",tw:"[快哭了]",en:"[TearingUp]",th:"[เกือบร้องไห้]",path:"./assets/Expression/Expression_51@2x.png",style:"we-emoji__TearingUp"},{key:"/:X-)",old:"/阴险",cn:"[阴险]",tw:"[陰險]",en:"[Sly]",th:"[ขี้โกง]",path:"./assets/Expression/Expression_52@2x.png",style:"we-emoji__Sly"},{key:"/::*",old:"/亲亲",cn:"[亲亲]",tw:"[親親]",en:"[Kiss]",th:"[จุ๊บ]",path:"./assets/Expression/Expression_53@2x.png",style:"we-emoji__Kiss"},{key:"/:@x",old:"/吓",cn:"[吓]",tw:"[嚇]",en:"[Wrath]",th:"[ห๊า]",path:"./assets/Expression/Expression_54@2x.png",style:"we-emoji__Wrath"},{key:"/:8*",old:"/可怜",cn:"[可怜]",tw:"[可憐]",en:"[Whimper]",th:"[น่าสงสาร]",path:"./assets/Expression/Expression_55@2x.png",style:"we-emoji__Whimper"},{key:"/:pd",old:"/菜刀",cn:"[菜刀]",tw:"[菜刀]",en:"[Cleaver]",th:"[มีด]",path:"./assets/Expression/Expression_56@2x.png",style:"we-emoji__Cleaver"},{key:"/:<W>",old:"/西瓜",cn:"[西瓜]",tw:"[西瓜]",en:"[Watermelon]",th:"[แตงโม]",path:"./assets/Expression/Expression_57@2x.png",style:"we-emoji__Watermelon"},{key:"/:beer",old:"/啤酒",cn:"[啤酒]",tw:"[啤酒]",en:"[Beer]",th:"[เบียร์]",path:"./assets/Expression/Expression_58@2x.png",style:"we-emoji__Beer"},{key:"/:basketb",old:"/篮球",cn:"[篮球]",tw:"[籃球]",en:"[Basketball]",th:"[บาสเกตบอล]",path:"./assets/Expression/Expression_59@2x.png",style:"we-emoji__Basketball"},{key:"/:oo",old:"/乒乓",cn:"[乒乓]",tw:"[乒乓]",en:"[PingPong]",th:"[ปิงปอง]",path:"./assets/Expression/Expression_60@2x.png",style:"we-emoji__PingPong"},{key:"/:coffee",old:"/咖啡",cn:"[咖啡]",tw:"[咖啡]",en:"[Coffee]",th:"[กาแฟ]",path:"./assets/Expression/Expression_61@2x.png",style:"we-emoji__Coffee"},{key:"/:eat",old:"/饭",cn:"[饭]",tw:"[飯]",en:"[Rice]",th:"[ข้าว]",path:"./assets/Expression/Expression_62@2x.png",style:"we-emoji__Rice"},{key:"/:pig",old:"/猪头",cn:"[猪头]",tw:"[豬頭]",en:"[Pig]",th:"[หมู]",path:"./assets/Expression/Expression_63@2x.png",style:"we-emoji__Pig"},{key:"/:rose",old:"/玫瑰",cn:"[玫瑰]",tw:"[玫瑰]",en:"[Rose]",th:"[กุหลาบ]",path:"./assets/Expression/Expression_64@2x.png",style:"we-emoji__Rose"},{key:"/:fade",old:"/凋谢",cn:"[凋谢]",tw:"[枯萎]",en:"[Wilt]",th:"[ร่วงโรย]",path:"./assets/Expression/Expression_65@2x.png",style:"we-emoji__Wilt"},{key:"/:showlove",old:"/示爱",cn:"[嘴唇]",tw:"[嘴唇]",en:"[Lips]",th:"[ริมฝีปาก]",path:"./assets/Expression/Expression_66@2x.png",style:"we-emoji__Lips"},{key:"/:heart",old:"/爱心",cn:"[爱心]",tw:"[愛心]",en:"[Heart]",th:"[หัวใจ]",path:"./assets/Expression/Expression_67@2x.png",style:"we-emoji__Heart"},{key:"/:break",old:"/心碎",cn:"[心碎]",tw:"[心碎]",en:"[BrokenHeart]",th:"[ใจสลาย]",path:"./assets/Expression/Expression_68@2x.png",style:"we-emoji__BrokenHeart"},{key:"/:cake",old:"/蛋糕",cn:"[蛋糕]",tw:"[蛋糕]",en:"[Cake]",th:"[เค้ก]",path:"./assets/Expression/Expression_69@2x.png",style:"we-emoji__Cake"},{key:"/:li",old:"/闪电",cn:"[闪电]",tw:"[閃電]",en:"[Lightning]",th:"[ฟ้าผ่า]",path:"./assets/Expression/Expression_70@2x.png",style:"we-emoji__Lightning"},{key:"/:bome",old:"/炸弹",cn:"[炸弹]",tw:"[炸彈]",en:"[Bomb]",th:"[ระเบิด]",path:"./assets/Expression/Expression_71@2x.png",style:"we-emoji__Bomb"},{key:"/:kn",old:"/刀",cn:"[刀]",tw:"[刀]",en:"[Dagger]",th:"[ดาบ]",path:"./assets/Expression/Expression_72@2x.png",style:"we-emoji__Dagger"},{key:"/:footb",old:"/足球",cn:"[足球]",tw:"[足球]",en:"[Soccer]",th:"[ฟุตบอล]",path:"./assets/Expression/Expression_73@2x.png",style:"we-emoji__Soccer"},{key:"/:ladybug",old:"/瓢虫",cn:"[瓢虫]",tw:"[甲蟲]",en:"[Ladybug]",th:"[เต่าทอง]",path:"./assets/Expression/Expression_74@2x.png",style:"we-emoji__Ladybug"},{key:"/:shit",old:"/便便",cn:"[便便]",tw:"[便便]",en:"[Poop]",th:"[อุจจาระ]",path:"./assets/Expression/Expression_75@2x.png",style:"we-emoji__Poop"},{key:"/:moon",old:"/月亮",cn:"[月亮]",tw:"[月亮]",en:"[Moon]",th:"[พระจันทร์]",path:"./assets/Expression/Expression_76@2x.png",style:"we-emoji__Moon"},{key:"/:sun",old:"/太阳",cn:"[太阳]",tw:"[太陽]",en:"[Sun]",th:"[พระอาทิตย์]",path:"./assets/Expression/Expression_77@2x.png",style:"we-emoji__Sun"},{key:"/:gift",old:"/礼物",cn:"[礼物]",tw:"[禮物]",en:"[礼物]",th:"[Gift]",path:"./assets/Expression/Expression_78@2x.png",style:"we-emoji__Gift"},{key:"/:hug",old:"/拥抱",cn:"[拥抱]",tw:"[擁抱]",en:"[Hug]",th:"[กอด]",path:"./assets/Expression/Expression_79@2x.png",style:"we-emoji__Hug"},{key:"/:strong",old:"/强",cn:"[强]",tw:"[強]",en:"[ThumbsUp]",th:"[ยอดเยี่ยม]",path:"./assets/Expression/Expression_80@2x.png",style:"we-emoji__ThumbsUp"},{key:"/:weak",old:"/弱",cn:"[弱]",tw:"[弱]",en:"[ThumbsDown]",th:"[ยอดแย่]",path:"./assets/Expression/Expression_81@2x.png",style:"we-emoji__ThumbsDown"},{key:"/:share",old:"/握手",cn:"[握手]",tw:"[握手]",en:"[Shake]",th:"[จับมือ]",path:"./assets/Expression/Expression_82@2x.png",style:"we-emoji__Shake"},{key:"/:v",old:"/胜利",cn:"[胜利]",tw:"[勝利]",en:"[Peace]",th:"[สู้ตาย]",path:"./assets/Expression/Expression_83@2x.png",style:"we-emoji__Peace"},{key:"/:@)",old:"/抱拳",cn:"[抱拳]",tw:"[抱拳]",en:"[Fight]",th:"[คารวะ]",path:"./assets/Expression/Expression_84@2x.png",style:"we-emoji__Fight"},{key:"/:jj",old:"/勾引",cn:"[勾引]",tw:"[勾引]",en:"[Beckon]",th:"[เข้ามา]",path:"./assets/Expression/Expression_85@2x.png",style:"we-emoji__Beckon"},{key:"/:@@",old:"/拳头",cn:"[拳头]",tw:"[拳頭]",en:"[Fist]",th:"[กำหมัด]",path:"./assets/Expression/Expression_86@2x.png",style:"we-emoji__Fist"},{key:"/:bad",old:"/差劲",cn:"[差劲]",tw:"[差勁]",en:"[Pinky]",th:"[ดีกัน]",path:"./assets/Expression/Expression_87@2x.png",style:"we-emoji__Pinky"},{key:"/:lvu",old:"/爱你",cn:"[爱你]",tw:"[愛你]",en:"[RockOn]",th:"[ฉันรักคุณ]",path:"./assets/Expression/Expression_88@2x.png",style:"we-emoji__RockOn"},{key:"/:no",old:"/NO",cn:"[NO]",tw:"[NO]",en:"[Nuh-uh]",th:"[ไม่]",path:"./assets/Expression/Expression_89@2x.png",style:"we-emoji__Nuh-uh"},{key:"/:ok",old:"/OK",cn:"[OK]",tw:"[OK]",en:"[OK]",th:"[ตกลง]",path:"./assets/Expression/Expression_90@2x.png",style:"we-emoji__OK"},{key:"/:love",old:"/爱情",cn:"[爱情]",tw:"[愛情]",en:"[InLove]",th:"[รักกัน]",path:"./assets/Expression/Expression_91@2x.png",style:"we-emoji__InLove"},{key:"/:<L>",old:"/飞吻",cn:"[飞吻]",tw:"[飛吻]",en:"[Blowkiss]",th:"[มีรัก]",path:"./assets/Expression/Expression_92@2x.png",style:"we-emoji__Blowkiss"},{key:"/:jump",old:"/跳跳",cn:"[跳跳]",tw:"[跳跳]",en:"[Waddle]",th:"[กระโดด]",path:"./assets/Expression/Expression_93@2x.png",style:"we-emoji__Waddle"},{key:"/:shake",old:"/发抖",cn:"[发抖]",tw:"[發抖]",en:"[Tremble]",th:"[เขย่า]",path:"./assets/Expression/Expression_94@2x.png",style:"we-emoji__Tremble"},{key:"/:<O>",old:"/怄火",cn:"[怄火]",tw:"[噴火]",en:"[Aaagh!]",th:"[อ้ากส์!]",path:"./assets/Expression/Expression_95@2x.png",style:"we-emoji__Aaagh"},{key:"/:circle",old:"/转圈",cn:"[转圈]",tw:"[轉圈]",en:"[Twirl]",th:"[หมุนตัว]",path:"./assets/Expression/Expression_96@2x.png",style:"we-emoji__Twirl"},{key:"/:kotow",old:"/磕头",cn:"[磕头]",tw:"[磕頭]",en:"[Kotow]",th:"[คำนับ]",path:"./assets/Expression/Expression_97@2x.png",style:"we-emoji__Kotow"},{key:"/:turn",old:"/回头",cn:"[回头]",tw:"[回頭]",en:"[Dramatic]",th:"[เหลียวหลัง]",path:"./assets/Expression/Expression_98@2x.png",style:"we-emoji__Dramatic"},{key:"/:skip",old:"/跳绳",cn:"[跳绳]",tw:"[跳繩]",en:"[JumpRope]",th:"[กระโดด]",path:"./assets/Expression/Expression_99@2x.png",style:"we-emoji__JumpRope"},{key:"/:oY",old:"/挥手",cn:"[投降]",tw:"[投降]",en:"[Surrender]",th:"[ยอมแพ้]",path:"./assets/Expression/Expression_100@2x.png",style:"we-emoji__Surrender"},{key:"/:#-0",old:"/激动",cn:"[激动]",tw:"[激動]",en:"[Hooray]",th:"[ไชโย]",path:"./assets/Expression/Expression_101@2x.png",style:"we-emoji__Hooray"},{key:"/:hiphot",old:"/街舞",cn:"[乱舞]",tw:"[亂舞]",en:"[Meditate]",th:"[เย้เย้]",path:"./assets/Expression/Expression_102@2x.png",style:"we-emoji__Meditate"},{key:"/:kiss",old:"/献吻",cn:"[献吻]",tw:"[獻吻]",en:"[Smooch]",th:"[จูบ]",path:"./assets/Expression/Expression_103@2x.png",style:"we-emoji__Smooch"},{key:"/:<&",old:"/左太极",cn:"[左太极]",tw:"[左太極]",en:"[TaiChi L]",th:"[หญิงต่อสู้]",path:"./assets/Expression/Expression_104@2x.png",style:"we-emoji__TaiChiL"},{key:'/:&"',old:"/右太极",cn:"[右太极]",tw:"[右太極]",en:"[TaiChi R]",th:"[ชายต่อสู้]",path:"./assets/Expression/Expression_105@2x.png",style:"we-emoji__TaiChiR"},{key:"[Smirk]",cn:"[奸笑]",qq:"[奸笑]",en:"[Smirk]",tw:"[奸笑]",th:"[Smirk]",path:"./assets/newemoji/2_02.png",style:"we-emoji__Smirk"},{key:"[Hey]",cn:"[嘿哈]",qq:"[嘿哈]",en:"[Hey]",tw:"[吼嘿]",th:"[Hey]",path:"./assets/newemoji/2_04.png",style:"we-emoji__Hey"},{key:"[Facepalm]",cn:"[捂脸]",qq:"[捂脸]",en:"[Facepalm]",tw:"[掩面]",th:"[Facepalm]",path:"./assets/newemoji/2_05.png",style:"we-emoji__Facepalm"},{key:"[Smart]",cn:"[机智]",qq:"[机智]",en:"[Smart]",tw:"[機智]",th:"[Smart]",path:"./assets/newemoji/2_06.png",style:"we-emoji__Smart"},{key:"[Tea]",cn:"[茶]",qq:"[茶]",en:"[Tea]",tw:"[茶]",th:"[Tea]",path:"./assets/newemoji/2_07.png",style:"we-emoji__Tea"},{key:"[Packet]",cn:"[红包]",qq:"[红包]",en:"[Packet]",tw:"[Packet]",th:"[Packet]",path:"./assets/newemoji/2_09.png",style:"we-emoji__Packet"},{key:"[Candle]",cn:"[蜡烛]",qq:"[蜡烛]",en:"[Candle]",tw:"[蠟燭]",th:"[Candle]",path:"./assets/newemoji/2_10.png",style:"we-emoji__Candle"},{key:"[Yeah!]",cn:"[耶]",qq:"[耶]",en:"[Yeah!]",tw:"[歐耶]",th:"[Yeah!]",path:"./assets/newemoji/2_11.png",style:"we-emoji__Yeah"},{key:"[Concerned]",cn:"[皱眉]",qq:"[皱眉]",en:"[Concerned]",tw:"[皺眉]",th:"[Concerned]",path:"./assets/newemoji/2_12.png",style:"we-emoji__Concerned"},{key:"[Salute]",cn:"[抱拳]",qq:"[抱拳]",en:"[Salute]",tw:"[抱拳]",th:"[Salute]",path:"./assets/newemoji/smiley_83b.png",style:"we-emoji__Salute"},{key:"[Chick]",cn:"[鸡]",qq:"[鸡]",en:"[Chick]",tw:"[小雞]",th:"[Chick]",path:"./assets/newemoji/2_14.png",style:"we-emoji__Chick"},{key:"[Blessing]",cn:"[福]",qq:"[福]",en:"[Blessing]",tw:"[福]",th:"[Blessing]",path:"./assets/newemoji/2_15.png",style:"we-emoji__Blessing"},{key:"[Bye]",cn:"[再见]",qq:"[再见]",en:"[Bye]",tw:"[再見]",th:"[Bye]",path:"./assets/newemoji/smiley_39b.png",style:"we-emoji__Bye"},{key:"[Rich]",cn:"[發]",qq:"[發]",en:"[Rich]",tw:"[發]",th:"[Rich]",path:"./assets/newemoji/2_16.png",style:"we-emoji__Rich"},{key:"[Pup]",cn:"[小狗]",qq:"[小狗]",en:"[Pup]",tw:"[小狗]",th:"[Pup]",path:"./assets/newemoji/2_17.png",style:"we-emoji__Pup"},{key:"[Onlooker]",cn:"[吃瓜]",qq:"[吃瓜]",en:"[Onlooker]",tw:"[吃西瓜]",th:"[Onlooker]",path:"./assets/newemoji/Watermelon.png",style:"we-emoji__Onlooker"},{key:"[GoForIt]",cn:"[加油]",qq:"[加油]",en:"[GoForIt]",tw:"[加油]",th:"[GoForIt]",path:"./assets/newemoji/Addoil.png",style:"we-emoji__GoForIt"},{key:"[Sweats]",cn:"[汗]",qq:"[汗]",en:"[Sweats]",tw:"[汗]",th:"[Sweats]",path:"./assets/newemoji/Sweat.png",style:"we-emoji__Sweats"},{key:"[OMG]",cn:"[天啊]",qq:"[天啊]",en:"[OMG]",tw:"[天啊]",th:"[OMG]",path:"./assets/newemoji/Shocked.png",style:"we-emoji__OMG"},{key:"[Emm]",cn:"[Emm]",qq:"[Emm]",en:"[Emm]",tw:"[一言難盡]",th:"[Emm]",path:"./assets/newemoji/Cold.png",style:"we-emoji__Emm"},{key:"[Respect]",cn:"[社会社会]",qq:"[社会社会]",en:"[Respect]",tw:"[失敬失敬]",th:"[Respect]",path:"./assets/newemoji/Social.png",style:"we-emoji__Respect"},{key:"[Doge]",cn:"[旺柴]",qq:"[旺柴]",en:"[Doge]",tw:"[旺柴]",th:"[Doge]",path:"./assets/newemoji/Yellowdog.png",style:"we-emoji__Doge"},{key:"[NoProb]",cn:"[好的]",qq:"[好的]",en:"[NoProb]",tw:"[好的]",th:"[NoProb]",path:"./assets/newemoji/NoProb.png",style:"we-emoji__NoProb"},{key:"[MyBad]",cn:"[打脸]",qq:"[打脸]",en:"[MyBad]",tw:"[打臉]",th:"[MyBad]",path:"./assets/newemoji/Slap.png",style:"we-emoji__MyBad"},{key:"[Wow]",cn:"[哇]",qq:"[哇]",en:"[Wow]",tw:"[哇]",th:"[Wow]",path:"./assets/newemoji/Wow.png",style:"we-emoji__Wow"},{key:"[KeepFighting]",cn:"[加油加油]",qq:"[加油加油]",en:"[KeepFighting]",tw:"[加油！]",th:"[KeepFighting]",path:"./assets/newemoji/KeepFighting.png",style:"we-emoji__KeepFighting"},{key:"[Boring]",cn:"[翻白眼]",qq:"[翻白眼]",en:"[Boring]",tw:"[翻白眼]",th:"[Boring]",path:"./assets/newemoji/Boring.png",style:"we-emoji__Boring"},{key:"[666]",cn:"[666]",qq:"[666]",en:"[Awesome]",tw:"[666]",th:"[Awesome]",path:"./assets/newemoji/666.png",style:"we-emoji__Awesome"},{key:"[LetMeSee]",cn:"[让我看看]",qq:"[让我看看]",en:"[LetMeSee]",tw:"[讓我看看]",th:"[LetMeSee]",path:"./assets/newemoji/LetMeSee.png",style:"we-emoji__LetMeSee"},{key:"[Sigh]",cn:"[叹气]",qq:"[叹气]",en:"[Sigh]",tw:"[嘆息]",th:"[Sigh]",path:"./assets/newemoji/Sigh.png",style:"we-emoji__Sigh"},{key:"[Hurt]",cn:"[苦涩]",qq:"[苦涩]",en:"[Hurt]",tw:"[難受]",th:"[Hurt]",path:"./assets/newemoji/Hurt.png",style:"we-emoji__Hurt"},{key:"[Broken]",cn:"[裂开]",qq:"[裂开]",en:"[Broken]",tw:"[崩潰]",th:"[Broken]",path:"./assets/newemoji/Broken.png",style:"we-emoji__Broken"},{key:"[Flushed]",cn:"[脸红]",qq:"[脸红]",en:"[Flushed]",tw:"[臉紅]",th:"[Flushed]",path:"./assets/newemoji/Flushed.png",style:"we-emoji__Flushed"},{key:"[Happy]",cn:"[笑脸]",qq:"[笑脸]",en:"[Happy]",tw:"[笑臉]",th:"[Happy]",path:"./assets/newemoji/Happy.png",style:"we-emoji__Happy"},{key:"[Lol]",cn:"[破涕为笑]",qq:"[破涕为笑]",en:"[Lol]",tw:"[破涕為笑]",th:"[Lol]",path:"./assets/newemoji/Lol.png",style:"we-emoji__Lol"},{key:"[Fireworks]",cn:"[烟花]",qq:"[烟花]",en:"[Fireworks]",tw:"[煙花]",th:"[Fireworks]",path:"./assets/newemoji/Fireworks.png",style:"we-emoji__Fireworks"},{key:"[Party]",cn:"[庆祝]",qq:"[庆祝]",en:"[Party]",tw:"[慶祝]",th:"[Party]",path:"./assets/newemoji/Party.png",style:"we-emoji__Party"},{key:"[Terror]",cn:"[恐惧]",qq:"[恐惧]",en:"[Terror]",tw:"[恐懼]",th:"[Terror]",path:"./assets/newemoji/Terror.png",style:"we-emoji__Terror"},{key:"[Duh]",cn:"[无语]",qq:"[无语]",en:"[Duh]",tw:"[無語]",th:"[Duh]",path:"./assets/newemoji/Duh.png",style:"we-emoji__Duh"},{key:"[LetDown]",cn:"[失望]",qq:"[失望]",en:"[Let Down]",tw:"[失望]",th:"[Let Down]",path:"./assets/newemoji/LetDown.png",style:"we-emoji__LetDown"},{key:"[Sick]",cn:"[生病]",qq:"[生病]",en:"[Sick]",tw:"[生病]",th:"[Sick]",path:"./assets/newemoji/Sick.png",style:"we-emoji__Sick"},{key:"[Worship]",cn:"[合十]",qq:"[合十]",en:"[Worship]",tw:"[合十]",th:"[Worship]",path:"./assets/newemoji/Worship.png",style:"we-emoji__Worship"}]},213:function(e,s){e.exports=["/::)","/::~","/::B","/::|","/:8-)","/::<","/::$","/::X","/::Z","/::'(","/::-|","/::@","/::P","/::D","/::O","/::(","[Blush]","/::Q","/::T","/:,@P","/:,@-D","/::d","/:,@o","/:|-)","/::!","/::>","/::,@","/::-S","/:?","/:,@x","/:,@@","/:,@!","/:!!!","/:xx","[Bye]","/:wipe","/:dig","/:handclap","/:B-)","/:@>","/:>-|","/:P-(","/::'|","/:X-)","/::*","/:8*","[Happy]","[Sick]","[Flushed]","[Lol]","[Terror]","[LetDown]","[Duh]","[Hey]","[Facepalm]","[Smirk]","[Smart]","[Concerned]","[Yeah!]","[Onlooker]","[GoForIt]","[Sweats]","[OMG]","[Emm]","[Respect]","[Doge]","[NoProb]","[MyBad]","[Wow]","[Boring]","[666]","[LetMeSee]","[Sigh]","[Hurt]","[Broken]","/:showlove","/:heart","/:break","/:hug","/:strong","/:weak","/:share","/:v","[Salute]","/:jj","/:@@","/:ok","[Worship]","/:beer","/:coffee","/:cake","/:rose","/:fade","/:pd","/:bome","/:shit","/:moon","/:sun","[Party]","[Gift]","[Packet]","[Rich]","[Blessing]","[Fireworks]","/:pig","/:jump","/:shake","/:circle"]}}}; 
 			}); 
		define("_commons/22.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[22],modules:[]}; 
 			}); 
		define("_commons/23.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[23],modules:{25:function(t,e,o){"use strict";e.a=Behavior({behaviors:[],properties:{},data:{storeUiStoreBtnVerticalLeft:0,storeUiStoreBtnHorizontalLeft:0,uiPersonOperationStoreBtnVerticalLeft:0,uiPersonOperationStoreBtnHorizontalLeft:0,uiIsCouponArrowRight:!1},attached:function(){},methods:{setUiData:function(t,e){this.setData({[t]:e})},uiGetStorePosition:function(t){var e=this;this.createSelectorQuery().select("#storeBtn").boundingClientRect((function(o){if(o){var i=o.left+o.width/2;t&&"vertical"!==t||e.data.uiPersonOperationStoreBtnVerticalLeft===i?i!==e.data.uiPersonOperationStoreBtnHorizontalLeft&&(wx.setStorageSync("uiPersonOperationStoreBtnHorizontalLeft",i+30),e.setData({uiPersonOperationStoreBtnHorizontalLeft:i+30})):(wx.setStorageSync("uiPersonOperationStoreBtnVerticalLeft",i-17),wx.getSystemInfoSync().windowWidth-i<100&&e.setData({uiIsCouponArrowRight:!0}),e.setData({uiPersonOperationStoreBtnVerticalLeft:i-17}))}})).exec()}}})}}}; 
 			}); 
		define("_commons/24.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[24],modules:{26:function(e,t,a){"use strict";var n=a(7),r=a.n(n),i=a(3),s=a(0),o=a(2),l=a(1);function c(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,n)}return a}function p(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?c(Object(a),!0).forEach((function(t){r()(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):c(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}t.a=Behavior({methods:{handleHelpRank:function(e){var t=this,a=this.storeData,n=a.from,r=a.roomAppid,i=a.roomId,l=a.userInfo,c=a.curOpenid,h=a.curLiveStatusCode,d=a.showRecord,f=a.isEnterLotteryTeamFromShare,u=a.showLotteryOper,R=a.helpRankList,k=a.myRankInfo,g=e.rank_list,S=e.stat,m=S.invite_uv,v=S.invited_uv,_=S.inviterank_uv,w=g.rank_info,A=g.user_list,E=g.rank_score,I=w.end_time,D=w.gift_list,T=w.is_allow_staff,y=w.is_delete,O=w.last_time,L=w.rank_id,P=w.redeem,b=w.status,F=D.length>0?D:this.storeData.helpRankGiftList,H=F.length,x=[],M=I||this.storeData.helpRankEndTime,N=E,U=this.liveManager.getServerTime();A=A.map((function(e,a){var r=e.useruin_info&&JSON.parse(e.useruin_info)||{};if("player"===n&&r.openid!==c&&(r.nickname=o.a.encryptNickname(r.nickname)),r.headimg=o.a.avatarToSmall(r.headimg,132)||"",r.avatar=r.headimg,r.openid===c&&(e.curUser=!0,k=p(p({isExist:!0,rank:a+1},e),r),N=e.score),(1===b&&M-U<=0||2===b||h===s.a.LIVE_STATUS.END||h===s.a.LIVE_STATUS.FORBID)&&a<H){if(r.openid===c&&(k.myAwardInfo=F[a],e.extra_info)){var i=JSON.parse(e.extra_info).get_gift_info,l=JSON.parse(i.address)||{};t.storeSetData({helpRankAddress:l,isFillHelpRankAddress:!!l.address,isFillHelpRankPhone:!!l.phone})}x.push(p({useruinInfo:r,awardInfo:p({},F[a])},e))}return p({useruinInfo:r},e)})),x=x.length>0?x:this.storeData.helpRankAwardList,(1===b&&M-U<=0||2===b||h===s.a.LIVE_STATUS.END||h===s.a.LIVE_STATUS.FORBID)&&(H=H>x.length?x.length:H,d||h===s.a.LIVE_STATUS.REPLAY||!(l&&l.openid||"pusher"===n)||wx.getStorageSync("showHelpRankPanelWithEnd-".concat(r,"-").concat(i))||(k=p(p({},k),l),this.storeSetData({helpRankPanelShow:!0}),wx.setStorageSync("showHelpRankPanelWithEnd-".concat(r,"-").concat(i),!0))),this.storeSetData({helpRankEndTime:M,helpRankGiftList:F,helpRankIsAllowStaff:T,helpRankIsDelete:y,helpRankLastTime:O,helpRankLastFillAddressTime:o.a.lastFillAddressTime(Math.min(M,U)),helpRankRankId:L,helpRankRedeem:P,helpRankStatus:b,helpRankList:A.length>0?A:R,helpRankInviteUV:m,helpRankInviterankUV:_,helpRankInvitedUV:v,helpRankGiftCount:H,helpRankAwardList:x,myRankScore:N,myRankInfo:k},(function(){"player"===n&&t.data._firstEnter&&1===b&&(t.data._firstEnter=!1,f&&u||(t.storeSetData({firstReportHelpRank:!1}),t.reportHelpRank()))}))},onClickHelpRankAddress:function(){var e=this.data,t=e.isFillHelpRankAddress,a=e.helpRankAddress,n=e.helpRankEndTime,r=e.helpRankRankId;!t&&Date.now()/1e3-n>s.a.MAX_FILL_LOTTERY_ADDRESS_TIME?wx.showToast({title:"开奖已超过 24 小时，未填写寄奖地址，已视为放弃",icon:"none"}):(this.storeSetData({pictureInPictureMode:"",isForbidReportEnter:!0}),t?this.viewHelpRankAddress(r,a,Date.now()/1e3-n<s.a.MAX_FILL_LOTTERY_ADDRESS_TIME,"在"+o.a.lastFillAddressTime(n)+"之前可以修改奖品寄送地址"):this.chooseHelpRankAddress(r))},fillHelpRankAddress:function(e,t){var a=this;if(e&&e.address){var n=this.storeData.myRankInfo;this.storeSetData({showLowVersionFillPhone:!1}),i.a.fillHelpRankAddress(p(p({},this.getReqBase()),{},{content:{rank_id:t,rank:n.rank,gift_name:n.myAwardInfo.gift_name,gift_url:n.myAwardInfo.gift_url,code:n.myAwardInfo.code,phone:e.phone,address:JSON.stringify(e)}})).then((function(t){a.logInfo("填写寄件地址 succ: ",t),a.storeSetData({isFillHelpRankAddress:!0,helpRankAddress:e})})).catch((function(e){a.logError("填写寄件地址 fail: ",e),l.a.tipsSimple("填写寄件地址失败，请重试")}))}},onClickHelpRankPhone:function(){!this.data.isFillHelpRankPhone&&Date.now()/1e3-this.data.helpRankEndTime>s.a.MAX_FILL_LOTTERY_ADDRESS_TIME?wx.showToast({title:"开奖已超过 24 小时，未填写手机号，已视为放弃",icon:"none"}):("horizontal"===this.data.screenType&&this.liveManager.setPageOrientation("portrait"),this.storeSetData({isFillHelpRankPhone:!0,showLowVersionFillPhone:!0}))},chooseHelpRankAddress:function(e){var t=this;this.storeSetData({pictureInPictureMode:"",isForbidReportEnter:!0});var a=this.liveManager.data.isWxaMode?"chooseAddress":"chooseAddressForPlugin";l.a[a]().then((function(n){t.logInfo("[抽奖面板] wxapi.".concat(a," succ"),n),t.fillHelpRankAddress(n,e)})).catch((function(e){"string"==typeof e&&(e.includes("cancel")||e.includes("not support"))?t.logInfo("[抽奖面板] wxapi.".concat(a," 用户取消"),e):t.logError("[抽奖面板] wxapi.".concat(a," err"),e)}))},viewHelpRankAddress:function(e,t){var a=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";this.storeSetData({pictureInPictureMode:"",isForbidReportEnter:!0,showLowVersionFillPhone:!1});var r={weapp_name:this.liveManager.data.weappName,address:t.address||"",district:t.district||"",phone:t.phone||"",postcode:t.postcode||"",receive_name:t.receive_name||"",isWxaMode:this.liveManager.data.isWxaMode,canModify:a,tips:n},i=this,s=(this.storeData.urlPathPrefix||"/")+"wxlive-components/ext-player/address-preview/address-preview";wx.navigateTo({url:"".concat(s,"?livePlayerOptions=").concat(encodeURIComponent(JSON.stringify(r))),events:{acceptDataFromAddressPreviewPage:function(t){i.fillHelpRankAddress(t,e)}}})},reportHelpRank:function(){var e=this,t=this.liveManager.getServerTime(),a=this.storeData,n=a.curLiveStatusCode,r=a.rankOpenid,o=a.rankNickname,c=a.rankAvatar,h=a.helpRankStatus,d=a.helpRankIsAllowStaff,f=a.helpRankEndTime;if(r&&1===h&&n!==s.a.LIVE_STATUS.END&&n!==s.a.LIVE_STATUS.FORBID){if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)===s.a.SHARE_FRIENDS_SCENE)return void(f-t>=5&&l.a.tipsSimple("前往小程序进行助力"));f-t>=5?d?i.a.helpRank(p(p({},this.getReqBase()),{},{user_openid:r,user_nickname:o,user_headimg:c})).then((function(t){e.logInfo("为用户助力成功",t),e.storeSetData({helpRankSuccee:!0})})).catch((function(t){e.logError("为用户助力失败",t);var a=t.ret;1001==a?l.a.tipsSimple("自己无法给自己助力"):1002==a&&l.a.tipsSimple("已助力过，无法重复助力")})):i.a.getUserRole(p({},this.getReqBase())).then((function(t){e.logInfo("获取用户角色 succ",t),t&&t.role_list&&0===t.role_list.length?(e.storeSetData({isAudienceRole:!0}),i.a.helpRank(p(p({},e.getReqBase()),{},{user_openid:r,user_nickname:o,user_headimg:c})).then((function(t){e.logInfo("为用户助力成功",t),e.storeSetData({helpRankSuccee:!0})})).catch((function(t){e.logError("为用户助力失败",t);var a=t.ret;1001==a?l.a.tipsSimple("自己无法给自己助力"):1002==a&&l.a.tipsSimple("已助力过，无法重复助力")}))):(e.storeSetData({isAudienceRole:!1}),l.a.tipsSimple("工作人员分享行为不计入助力榜，且无法为他人助力"))})).catch((function(t){e.logError("获取用户角色 fail",t)})):l.a.tipsSimple("助力活动已结束")}},onCopy:function(e){var t=this,a=e.currentTarget.dataset.code;l.a.setClipboardData(a).then().catch((function(e){t.logError("wx.setClipboardData error",e,a)}))},toChinesNum:function(e){if(!/^\d*(\.\d*)?$/.test(e))return alert("Number is wrong!"),"Number is wrong!";for(var t=new Array("零","一","二","三","四","五","六","七","八","九"),a=new Array("","十","百","千","万","亿","点",""),n=(""+e).replace(/(^0*)/g,"").split("."),r=0,i="",s=n[0].length-1;s>=0;s--){switch(r){case 0:i=a[7]+i;break;case 4:new RegExp("0{4}\\d{"+(n[0].length-s-1)+"}$").test(n[0])||(i=a[4]+i);break;case 8:i=a[5]+i,a[7]=a[5],r=0}r%4==2&&0!=n[0].charAt(s+2)&&0==n[0].charAt(s+1)&&(i=t[0]+i),0!=n[0].charAt(s)&&(i=t[n[0].charAt(s)]+a[r%4]+i),r++}if(n.length>1){i+=a[6];for(var o=0;o<n[1].length;o++)i+=t[n[1].charAt(o)]}return e>=10&&e<=19&&(i=i.substr(1)),i}}})}}}; 
 			}); 
		define("_commons/25.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[25],modules:[]}; 
 			}); 
		define("_commons/26.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[26],modules:{24:function(e,t,i){"use strict";var o=i(0),s=i(1),a=i(2);t.a=Behavior({data:{uiScreenWithWatermarkGap:0,isHorizontalPC:!1,isAnimation:!1,isPCRequestFullScreen:!1},methods:{onResize:function(e){var t=e&&e.deviceOrientation;this.storeData.isIpad&&this.liveManager.setPageOrientation(t)},reCountSize:function(){var e=this,t=s.a.getSystemInfoSync(),i=24.14*Math.max(t.windowWidth,t.windowHeight)/100;i-this.data.screenVerticalHeight/2<8&&(i=8+this.data.screenVerticalHeight/2),this.storeSetData({isHorizontalPC:!a.a.isMobile()&&t.windowWidth>t.windowHeight,uiScreenWithWatermarkGap:i,isAnimation:!1}),setTimeout((function(){e.storeSetData({isAnimation:!0})}),200)},orignIsPushStreamObserver:function(){var e=this.storeData,t=e.orignIsPushStream,i=e.videoWidth,o=e.videoHeight;t&&i&&o&&this.getScreenVerticalHeight(i,o,!0)},getScreenVerticalHeight:function(e,t){var i=arguments.length>2&&void 0!==arguments[2]&&arguments[2],o=this.storeData,s=o.windowHeight,r=o.windowWidth,n=(o.screenVerticalHeight,o.orignIsPushStream),h=o.isMobile,c=o.isMac,d=o.isWindows,m=o.systemInfo;if(n&&e&&t&&(t!==this.videoHeight||e!==this.videoWidth)){this.logInfo("[getScreenVerticalHeight] 进入数据",{videoWidth:e,videoHeight:t,isServerInfo:i,windowHeight:s,windowWidth:r}),this.videoWidth=e,this.videoHeight=t;var l=e/t,S=!(l<=2/3)&&n,g=l>=4/3&&(h||d||c&&a.a.compareVersion(m.SDKVersion,"2.13.1")>-1),u=Math.min(s,r)/l,w={isPushStream:S,screenVerticalHeight:u,showHorizontalBtn:g};this.storeSetData(w)}},onHorizontalBtn:function(){var e=this.storeData,t=e.isPushStream,i=e.screenType,a=e.isMobile,r=e.isPC;this.closeExtComponent()||t&&"horizontal"!==i&&((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)===o.a.SHARE_FRIENDS_SCENE?s.a.tipsSimple("请前往小程序使用完整服务"):a?this.liveManager.setPageOrientation("landscape"):r&&this.storeSetData({isPCRequestFullScreen:!0}),this.addReportMMData({actionType:4,subActionType:37,reserves:1}))},closeExtComponent:function(){var e=this.storeData,t=e.showPushComment,i=e.showStorePanel,o=e.showProfileModal,s=e.showForbidUserList,a=e.showLotteryOper;return!!(t||i||o||s||a)&&(this.logInfo("点击播放层 关闭弹窗"),this.storeSetData({showPushComment:!1,showStorePanel:!1,showProfileModal:!1,showForbidUserList:!1,showLotteryOper:!1}),!0)},onClearScreen:function(e){if(!this.closeExtComponent()){var t=e.touches,i=(e.currentTarget.dataset.source,t[0].pageY),a=s.a.getSystemInfoSync(),r=this.storeData,n=r.curLiveStatusCode,h=r.isClearScreen,c=r.showVideoLoading,d=r.showRecord,m=this.data,l=m.showRoomImg,S=m.isLivePlaying;a.windowHeight-i<100&&!h||(!c&&n===o.a.LIVE_STATUS.REPLAY||!c&&d||!l&&S&&n===o.a.LIVE_STATUS.LIVE?this.storeSetData({isClearScreen:!h}):h&&this.storeSetData({isClearScreen:!1}))}},reportWatchTimeIncrement:function(e){var t=this;clearTimeout(this._reportWatchTimeIncrementTimer),"start"===e&&(this._preWatchRecordTime=Date.now());var i=0;this._preWatchRecordTime>0&&(i=Math.round((Date.now()-this._preWatchRecordTime)/1e3),(i=Math.min(i,10))&&this.addReportMMData({actionType:1,subActionType:4,reserves:Date.now(),watchTime:i})),"end"!==e&&(this._preWatchRecordTime=Date.now(),this._reportWatchTimeIncrementTimer=setTimeout((function(){t.reportWatchTimeIncrement("ing")}),5e3))}}})}}}; 
 			}); 
		define("_commons/27.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[27],modules:[]}; 
 			}); 
		define("_commons/28.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[28],modules:{33:function(t,e,i){"use strict";var a=i(2),o=wx.getSystemInfoSync();e.a=Behavior({data:{showStorePanel:!1,showHorizontalBtn:!1,replayPageContainerClass:"",playingLayerStyle:"",hideReplay:!1,showVideoLoading:!0,showVideoWaiting:!0,closePictureInPicturePop:!1,closePictureInPictureMode:!1,pictureInPicturePushMode:["push"],pictureInPictureMode:["push","pop"],disabled:!0,time:"00:00:00",duration:"00:00:00",durationSec:0,process:0,buffered:0,isHandleVideoProcessChanging:!1,roomImg:"",isPlayVideo:!0,isClearScreen:!1,isPushStream:!1,screenType:"",waterMarkBottom:0,rtxName:"",isGovernment:!1,coverFuzzy:!1,isPCFullScreen:!1,_videoCurTime:-1,_videoCurTimeSeconds:-1,_startX:0,_historyX:[],_historyT:[],_moveSec:0,_skipCurrentTime:0,_videoCurrentTimePause:-1,_handleProcess:!1,_maxDuration:0,_videoControlHeight:100,_videoControlDistance:0},lifetimes:{attached:function(){var t=this;setTimeout((function(){t.getVideoControlHeight()}),500)},detached:function(){this.storeSetData({showVideoLoading:!0})}},methods:{getVideoControlHeight:function(){var t=this;this.getWxmlClientRect("video-control").then((function(e){if(e){var i=e.top;t.setData({_videoControlHeight:i})}}))},getWxmlClientRect:function(t){var e=this;return new Promise((function(i){e.createSelectorQuery().select("#".concat(t)).boundingClientRect((function(t){i(t)})).exec()}))},onVideoProgress:function(t){this.storeSetData({buffered:Math.min(t.detail.buffered,100)})},onVideoWaiting:function(t){this.logInfo("[回放] onVideoWaiting",t),this.storeSetData({showVideoWaiting:!0})},onVideoError:function(t){this.logInfo("[打点] onVideoError",t)},screenTypeObserver:function(){var t=this;this.reCountSize(),setTimeout((function(){t.getVideoControlHeight()}),500)},onEnterPictureInPicture:function(t){this.logInfo("[回放] onEnterPictureInPicture",t),this.addReportMMData({actionType:1,subActionType:1,reserves:Date.now(),livePlayStatus:"start"}),this.reportWatchTimeIncrement("start")},onLeavePictureInPicture:function(t){this.setData({speedProgress:"",_handleProcess:!1}),this.logInfo("[回放] onLeavePictureInPicture",t),this.addReportMMData({actionType:1,subActionType:1,reserves:Date.now(),livePlayStatus:"end"}),this.addReportMMData({actionType:6,subActionType:2,reserves:1}),this.reportWatchTimeIncrement("end")},touchStart:function(t){var e=t.changedTouches[0].pageX,i=t.changedTouches[0].pageY;this.data.showVideoLoading||this.data.showVideoWaiting||i>this.data._videoControlHeight||this.data.showVideoDotList||(this.data._startX=e,this.data._videoCurrentTimePause=this.data._videoCurTimeSeconds,this.setData({_handleProcess:!0}))},touchEnd:function(t){var e=t.changedTouches[0].pageX;this.data._moveSec=0,this.data._historyX=[],this.data._historyT=[],this.data._videoCurrentTimePause=-1,Math.abs(e-this.data._startX)>15&&this.data._handleProcess&&(this.data._handleProcess&&this.recordVideoContext&&this.recordVideoContext.seek(this.data._skipCurrentTime),this.recordVideoContext&&this.recordVideoContext.seek(this.data._skipCurrentTime),this.replayVideoContext&&this.replayVideoContext.seek(this.data._skipCurrentTime),this.data._skipCurrentTime=0),this.setData({speedProgress:"",_handleProcess:!1})},touchMove:function(t){if(!this.data.showVideoLoading&&!this.data.showVideoWaiting&&this.data._handleProcess&&!this.data.showVideoDotList){var e=t.changedTouches[0].pageX;this.adjust(e,(new Date).getTime())}},adjust:function(t,e){this.data._historyX.push(t),this.data._historyT.push(e);var i=this.data._historyT.length,s=this._computeVelocity(this.data._historyX,this.data._historyT);if(0!==s){var r=Math.abs(t-this.data._startX)/(500/Math.ceil(s/100));r=r+this.data._moveSec||0,this.data._moveSec=r;var n="vertical"===this.data.screenType?o.screenWidth:o.screenHeight,h=(r=r>=0?Math.min(r,Math.round((t-this.data._startX)/n*this.data._maxDuration)):Math.max(r,Math.round((t-this.data._startX)/n*this.data._maxDuration)))+this.data._videoCurrentTimePause;h=Math.floor(Math.min(Math.max(h+r,0),Math.floor(this.data.durationSec))),this.data._skipCurrentTime=h,this.data._historyT[i-1]-this.data._historyT[0]>150&&this.setData({process:h,time:a.a.formatDuration(h),speedProgress:a.a.formatDurationV2(h)})}},_computeVelocity:function(t,e){var i=0;if(t.length>2)for(var a=t.length-1,o=t[a],s=e[a];a>0;){var r=s-e[--a];r>30&&r<50&&(i=(o-t[a])/(r/1e3))}return i>1e3?i=1e3:i<-1e3&&(i=-1e3),i},getMaxDurationForProgress:function(t){return t<=180?t:t<=600?180:t<=1800?300:600},catchTouch:function(){}}})}}}; 
 			}); 
		define("_commons/29.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[29],modules:{34:function(t,e,i){"use strict";var o=i(3),n=i(1);e.a=Behavior({attached:function(){var t=wx.getStorageSync("player_isTipedAttentionGuide");void 0!==t&&this.storeSetData({isTipedAttentionGuide:!!t})},methods:{onAttention:function(t){var e=this,i=t.target.dataset.source;this._onAttentionLock?this._onAttentionLockTimer=setTimeout((function(){e._onAttentionLock=0}),2e3):(this._onAttentionLock=!0,this.storeData.isAttention?this.delAttentionApp(i):this.attentionApp(i))},delAttentionApp:function(t){var e=this,i=this,s=this.storeData.isAttention;o.a.delAttentionApp(this.getReqBase()).then((function(o){e._onAttentionLock=0,clearTimeout(e._onAttentionLockTimer),i.addReportMMData({actionType:3,subActionType:13,reserves:"card"===t?1:2}),i.logInfo("unattention succ",o),i.storeSetData({isAttention:!s}),n.a.tipsSimple("已取消订阅")})).catch((function(t){e._onAttentionLock=0,clearTimeout(e._onAttentionLockTimer),1===(t&&(+t.ret||+t.err_code)||t.errMsg&&+t.errMsg.split(":")[2])?e.storeSetData({isAttention:0}):(e.logError("unattention fail",t),n.a.tipsSimple("取消订阅失败"))}))},attentionApp:function(t){var e=this,i=this,s=this.storeData.isAttention;o.a.attentionApp(this.getReqBase()).then((function(o){e._onAttentionLock=0,clearTimeout(e._onAttentionLockTimer),i.addReportMMData({actionType:3,subActionType:12,reserves:"card"===t?1:2}),e.logInfo("attention succ",o),i.storeSetData({isAttention:!s}),i.storeData.isTipedAttentionGuide?n.a.tipsSimple(e.storeData.isRecommendShow?"订阅成功，开播时会收到提醒，也可在 发现>小程序>购物直播 查看动态。":"订阅成功，直播开始时将会收到提醒。",3e3):(i.storeSetData({showAttentionGuide:!0,isTipedAttentionGuide:1,showProfileModal:!1}),wx.setStorageSync("player_isTipedAttentionGuide",1))})).catch((function(t){e._onAttentionLock=0,clearTimeout(e._onAttentionLockTimer),120002===(t&&(+t.ret||+t.err_code)||t.errMsg&&+t.errMsg.split(":")[2])?e.storeSetData({isAttention:1}):(e.logError("attention fail",t),n.a.tipsSimple("订阅失败"))}))}}})}}}; 
 			}); 
		define("_commons/3.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[3],modules:{11:function(t,n,o){"use strict";var e=o(1),i=e.a.getSystemInfoSync(!0)||{};n.a={getSystemInfo:e.a.getSystemInfoSync,getMenuButtonBoundingPosition:function(){return wx.getMenuButtonBoundingClientRect&&wx.getMenuButtonBoundingClientRect()},getPaddingTop:function(){return e.a.getSystemInfoSync().statusBarHeight+44},isIPhoneX:function(){var t=i.model;return/iphone\sx/i.test(t)||/iphone/i.test(t)&&/unknown/.test(t)||/iphone\s11/i.test(t)||/iphone\s12/i.test(t)||/iPad\sPro/i.test(t)},setNavFontColor:function(t){wx.setNavigationBarColor&&wx.setNavigationBarColor({frontColor:"#000000",backgroundColor:t})},getScreenWidth:function(){return i.windowWidth||0},getScreenHeight:function(){return i.screenHeight||0},isIos:function(){return"ios"===i.platform},isAndroid:function(){var t=i.platform;return!(!t||!t.toLowerCase().includes("android"))},isMac:function(){var t=i.platform;return!(!t||"mac"!==t)},isIpad:function(){var t=i.model;return!(!t||!t.toLowerCase().includes("ipad"))},isPC:function(){var t=i.platform;return!(!t||"mac"!==t&&"windows"!==t)},isMobile:function(){var t=i.platform,n=i.model;return!("android"!==t&&"ios"!==t||!n||n.toLowerCase().includes("ipad"))},isDevTools:function(){var t=i.platform;return!(!t||"devtools"!==t)},isWindows:function(){var t=i.platform;return!(!t||"windows"!==t)}}}}}; 
 			}); 
		define("_commons/4.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[4],modules:{14:function(e,t,n){"use strict";var r,i=n(8),o=n.n(i),a=n(19),s=n.n(a),c=n(16),u=n.n(c),l=n(17),f=n.n(l),g=wx.getLogManager?wx.getLogManager():null,p=function(e){try{g&&g.info.apply(null,e)}catch(e){console.log("old log error",e)}},h={DEBUG:1,INFO:2,WARN:4,ERROR:8},d=1,v=2,m=1,_="",y=(r=wx.operateWXData,function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(t){var n=e.complete;return e.complete=function(e){n&&n(e),t(e)},r.call(wx,e)}))}),L=function(e,t){if("string"!=typeof e)return 0;var n,r,i,o=0;if("utf-16"===(t=t?t.toLowerCase():"utf8")||"utf16"===t)for(r=0,i=e.length;r<i;r++)o+=(n=e.charCodeAt(r))<=65535?2:4;else for(r=0,i=e.length;r<i;r++)o+=(n=e.charCodeAt(r))<=127?1:n<=2047?2:n<=65535?3:4;return o},b=null,O=!1,w=function(){function e(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};u()(this,e),this.systemInfo=wx.getSystemInfoSync(),this.opt={},this.opt.level=h.INFO,_=n.appid,this._hasNoPermission=void 0===n.hasPermission||!n.hasPermission,this.isRotate=void 0===n.isRotate||!!n.isRotate,this.msgList={},this.filterList={},this.sizeList={},this.levelList={},this._uploadList=[],this._logInfo={},this._logInfo.level=0,this._logInfo.version=2,this._logInfo.source=m,this._logInfo.platform="ios"===this.systemInfo.platform?v:d,this._logInfo.libraryVersion=this.systemInfo.SDKVersion,this._logInfo.clientVersion=this.systemInfo.version,this.exceedSizeList={},this.analyzeList={},this.MaxSize=10240,this.MaxLogCount=200,this._logCacheBeforeLogConfig=[],setTimeout((function(){t._getLogConfig()}),300)}return f()(e,[{key:"_getLogConfig",value:function(e,t){var n=this;return y({apiName:"GetUploadSetting",reqData:{},requestInQueue:!1}).then((function(r){if(r.rawData)try{var i=JSON.parse(r.rawData);n.MaxSize=1024*i.MaxLogSize,i.MaxLogCount&&(n.MaxLogCount=i.MaxLogCount),n._logInfo.id=i.UserUin,i.OpenId&&(n.traceid="".concat(i.OpenId,"_").concat(parseInt(Date.now()/1e3,10))),i.Debug&&i.Debug.MaxSize&&i.Debug.ExpireTime>Date.now()/1e3&&(n.isDebugMode=!0,n.MaxSize=1024*i.Debug.MaxSize,n.opt.level=h.DEBUG,i.Debug.MaxLogCount&&(n.MaxLogCount=i.Debug.MaxLogCount));var o=n._logCacheBeforeLogConfig||[];n._logCacheBeforeLogConfig=[],o.forEach((function(e){n._baseLog.apply(n,[e.key,e.path].concat(s()(e.args)))})),e&&n.upload(t)}catch(e){n._hasNoPermission=!0,n._logCacheBeforeLogConfig=[]}else n._hasNoPermission=!0,n._logCacheBeforeLogConfig=[];p(["GetUploadSetting success log",r])})).catch((function(e){e.errMsg&&e.errMsg.indexOf("fail invalid scope")>=0&&(n._hasNoPermission=!0,n._logCacheBeforeLogConfig=[]),console.error("getwxalogsetting err",e),n._getConfigFail=!0,p(["GetUploadSetting error",e.errMsg])}))}},{key:"_checkSize",value:function(e,t){var n=0;if(!t||!t.length)return!0;if(!e)return!0;t.forEach((function(e){n+=L(e)})),this.sizeList[e]=this.sizeList[e]||0;var r=this.sizeList[e];return r+n>this.MaxSize?n:(this.sizeList[e]=r+n,!0)}},{key:"_baseLog",value:function(e,t){try{for(var n=arguments.length,r=new Array(n>2?n-2:0),i=2;i<n;i++)r[i-2]=arguments[i];if(!r.length)return;if(this._hasNoPermission)return;if(!this._logInfo.id)return void this._logCacheBeforeLogConfig.push({key:e,path:t,args:r});var a=e,s=h[a.toUpperCase()]||0;if(s<this.opt.level)return;var c=r.map((function(e){var t,n=o()(e),r="";if("function"===n&&(t="function(){}"),"undefined"===n)t="<Undefined>";else if("object"===n){r=(r=Object.prototype.toString.call(e)).replace(/^\[object |\]$/g,"");try{t="Error"===r?e.stack:JSON.stringify(e)}catch(e){r="Error",t=e.message}}else e+="";return t||e})),u=this._checkSize(t,c);L(c.join(""));var l=this.msgList[t]||[],f=l.length>=this.MaxLogCount;f||!0!==u?this.isRotate?(this.upload(t),this._addLogMsg(c,t,s)):f?console.warn("UserLog:fail log count exceed max count ".concat(this.MaxLogCount)):(console.warn("UserLog:fail log size exceed maxsize ".concat(this.MaxSize," will be discard at page ").concat(t,".")),this.exceedSizeList[t]=this.exceedSizeList[t]||0,this.exceedSizeList[t]||this._addLogMsg(["UserLog:fail Log Size ".concat(u," Exceed.")],t,h.WARN),this.exceedSizeList[t]+=u):this._addLogMsg(c,t,s),p(c)}catch(e){console.log("log error",e)}}},{key:"_addLogMsg",value:function(e,t,n){if(!O&&n){var r=t;if(r){this.msgList[r]=this.msgList[r]||[];var i=this.msgList[r][0],o=new Date,a=Math.ceil(+o/1e3),s=[i?a-(i.t||i[0]):a,e,n,o.getMilliseconds()];if(!this.msgList[r].length){var c=(new Date).getTimezoneOffset();s.push(c)}this.msgList[r].push(s),this.levelList[r]=this.levelList[r]||0,this.levelList[r]=this.levelList[r]|n}}}},{key:"OperateWxUploadLog",value:function(e,t){if(!O)return y({apiName:"UploadByApi",reqData:{interface:"weapplog",data:JSON.stringify(e)},requestInQueue:!1}).then((function(e){t&&t(!0)})).catch((function(e){e&&1e4==+e.err_code&&(O=!0),t&&t(!1)}));console.log("Upload fail, Exceed today upload log max count.")}},{key:"stat",value:function(e){return e&&this.sizeList[e]||0}},{key:"_hasUploadInterval",value:function(){return!(this._isUploading||Date.now()-this._lastUploadTime<1e3)}},{key:"uploadAllPage",value:function(){var e=this;this&&this.msgList&&Object.keys(this.msgList).forEach((function(t){e.upload(t)}))}},{key:"upload",value:function(e){if(e){var t=this.msgList[e]||[];if(t&&t.length){this.msgList[e]=[];var n=this.levelList[e]||h.DEBUG;this.levelList[e]=0;this.sizeList[e];this.sizeList[e]=0;var r=this._logInfo;r.level=n,this.exceedSizeList[e]=0,this._logInfo.timestamp=Math.ceil(Date.now()/1e3),this._logInfo=Object.assign({},this._logInfo),r.msg=JSON.stringify(t),r.analyze=JSON.stringify(this.analyzeList[e]||{}),this.analyzeList[e]={},r.appid=_,r.url=e,this.traceid&&(r.traceid=this.traceid),r.device=this.systemInfo.model+" "+this.systemInfo.system,r.filter1=this.filterList[e]||"",this.filterList[e]="",this._hasUploadInterval()?(this._isUploading=!0,this.uploadAllMsg(r)):this._uploadList.push(r)}}}},{key:"uploadAllMsg",value:function(e){var t=this;this.OperateWxUploadLog(e,(function(e){t._isUploading=!1,t._lastUploadTime=Date.now(),e&&t._uploadList.length&&(b&&clearTimeout(b),b=setTimeout((function(){b=null,t.uploadAllMsg(t._uploadList.shift())}),1e3))}))}},{key:"setFilterMsg",value:function(e,t){return"string"!=typeof t&&(t=JSON.stringify(t)),L(t)>2048?(console.log("UserLog set fileter msg fail, exceed max size",2048),!1):(this.filterList[e]=t,!0)}},{key:"setAnalyze",value:function(e,t){this.analyzeList[e]=t}},{key:"addFilterMsg",value:function(e,t){"string"!=typeof t&&(t=JSON.stringify(t));var n=this.filterList[e]||"";this.setFilterMsg(e,n+(n?" ":"")+t)}},{key:"getTraceId",value:function(){return this.traceid||""}}]),e}(),D=null;t.a=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.page,n={debug:function(){var e;if(D){for(var n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];return(e=D)._baseLog.apply(e,["debug",t].concat(r))}},info:function(){var e;if(D){for(var n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];return(e=D)._baseLog.apply(e,["info",t].concat(r))}},infoNoConsole:function(){var e;if(D){for(var n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];return(e=D)._baseLog.apply(e,["info",t].concat(r))}},warn:function(){for(var e,n,r=arguments.length,i=new Array(r),o=0;o<r;o++)i[o]=arguments[o];if((e=console).warn.apply(e,i),D)return(n=D)._baseLog.apply(n,["warn",t].concat(i))},warnNoConsole:function(){var e;if(D){for(var n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];return(e=D)._baseLog.apply(e,["warn",t].concat(r))}},error:function(){var e;if(D){for(var n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];return(e=D)._baseLog.apply(e,["error",t].concat(r))}},errorNoConsole:function(){var e;if(D){for(var n=arguments.length,r=new Array(n),i=0;i<n;i++)r[i]=arguments[i];return(e=D)._baseLog.apply(e,["error",t].concat(r))}},stat:function(){if(D)return D.stat(t)},setFilterMsg:function(e){if(D)return D.setFilterMsg(t,e)},addFilterMsg:function(e){if(D)return D.addFilterMsg(t,e)},in:function(e){e&&e.route&&(t=e.route)},upload:function(){D&&D.upload(t)},uploadAll:function(){D&&D.uploadAllPage()},setAnalyze:function(e){D&&D.setAnalyze(t,e)}};return!D&&e&&e.appid?(D=new w({appid:e.appid,hasPermission:!0}),n):n}},2:function(e,t,n){"use strict";var r=n(7),i=n.n(r),o=n(8),a=n.n(o),s=n(0),c=n(1),u=n(11),l=n(14);function f(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function g(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?f(Object(n),!0).forEach((function(t){i()(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):f(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}console.warn("pluginVersion","1.3.2");var p=c.a.getSystemInfoSync(!0),h=c.a.getCurAppid(),d=null,v={};function m(e){return(e=e.toString())[1]?e:"0".concat(e)}function _(e){if(isNaN(e))return"-";if(e<=0)return"0";var t=e,n=parseInt(t/86400);t-=86400*n;var r=parseInt(t/3600);t-=3600*r;var i=parseInt(t/60);return t-=60*i,n>99?"99+天":n>0&&n<=99?r?"".concat(n,"天").concat(r,"小时"):"".concat(n,"天"):r>0?i?"".concat(r,"时").concat(i,"分"):"".concat(r,"时"):i>0?t?"".concat(i,"分").concat(t,"秒"):"".concat(i,"分"):"".concat(t,"秒")}function y(e,t){e=e.split("."),t=t.split(".");for(var n=Math.max(e.length,t.length);e.length<n;)e.push("0");for(;t.length<n;)t.push("0");for(var r=0;r<n;r++){var i=parseInt(e[r]),o=parseInt(t[r]);if(i>o)return 1;if(i<o)return-1}return 0}function L(e){for(var t=new Array;e>0;){var n=e%2;e=Math.floor(e/2),t.push(n)}return t.reverse(),t}function b(e){for(var t=0,n=0,r=e.length-1;r>=0;--r){1==e[r]&&(t+=Math.pow(2,n)),++n}return t}function O(e,t,n){if(e&&"object"===a()(e)&&0!==Object.keys(e).length){if(n.inner_curDataOpt||(n.inner_curDataOpt={}),n.inner_cnt?n.inner_cnt+=1:n.inner_cnt=1,e.hasOwnProperty("isPriorPlayerPerpare")&&n.liveManager.logInfo("[page] 更新isPriorPlayerPerpare",{val:e.isPriorPlayerPerpare,time:Date.now()}),Object.assign(n.inner_curDataOpt,e),t){clearTimeout(n.inner_setDataTimer);var r=n.inner_curDataOpt;return n.inner_curDataOpt={},n.inner_cnt=0,void w(r,t,n)}clearTimeout(n.inner_setDataTimer),n.inner_setDataTimer=setTimeout((function(){var e=n.inner_curDataOpt;n.inner_curDataOpt={},n.inner_cnt=0,w(e,null,n)}),10)}}function w(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null,n=arguments.length>2?arguments[2]:void 0;if(e&&"object"===a()(e)){var r=Date.now(),i=g(g({},n.data.live),e);n.setData({live:i},(function(){var i=Date.now()-r;n.liveManager.reportSetDataCostTime({costTime:i,name:"page",data:e}),t&&"function"==typeof t&&t()}))}else t&&"function"==typeof t&&t()}v=h===s.a.ANCHOR_APPID?Object(l.a)({appid:s.a.ANCHOR_APPID,page:"/pusher/log"}):Object(l.a)({appid:s.a.PLUGIN_APPID,page:"/player/log"});var D="latest";t.a=g(g({from:"pusher",systemInfo:p,pluginVersion:"1.3.2",wxaVersion:"3029",isOpenLocalSetDataLog:0,isOpenLocalReqLog:0,formatTime:function(e,t){var n=new Date(e),r=new Date(t),i=n.getMonth()+1,o=n.getDate(),a=n.getHours(),s=n.getMinutes(),c=r.getHours(),u=r.getMinutes();return"".concat(i,"月").concat(o,"日  ").concat([a,s].map(m).join(":"),"-").concat([c,u].map(m).join(":"))},formatDate:function(e){var t=new Date(1e3*e);return t.getFullYear()+"年"+m(t.getMonth()+1)+"月"+m(t.getDate())+"日 "+m(t.getHours())+":"+m(t.getMinutes())},formatDuration:function(e){var t=Math.floor(e/3600);e-=3600*t;var n=Math.floor(e/60);return[t,n,e=(e-60*n).toFixed(0)].map(m).join(":")},formatDurationV2:function(e){var t=Math.floor(e/3600);e-=3600*t;var n=Math.floor(e/60);return e=(e-60*n).toFixed(0),(t>0?[t,n,e]:[n,e]).map(m).join(":")},deepCopy:function e(t){if("object"!==a()(t))return t;if(null===t)return null;var n=t instanceof Array?[]:{};for(var r in t)a()(t[r]),n[r]=e(t[r]);return n},getFormatNumer:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;return null===(e=String(e))?"0":isNaN(e)?"-":((isNaN(t)||null===t)&&(t=1),e>9999e8?"9990亿+":e>99999499?Number((e/1e8).toFixed(t))+"亿":e>=1e4?Number((e/1e4).toFixed(t))+"万":e)},likeFormatNumber:function(e){return isNaN(e)?e:1e3<e&&e<1e4?Number(e/1e3).toFixed(1)+"k":e>=1e4?Number(e/1e4).toFixed(1)+"w":e},diffData:function(e,t){if(!e||!t)return null;var n=Object.keys(e),r=Object.keys(t);if(0===n.length||0===r.length)return null;var i=n;r.length<n.length&&(i=r);var o={};return i.forEach((function(n){!e.hasOwnProperty(n)||"object"!==a()(t[n])&&e[n]===t[n]||(o[n]=t[n])})),0===Object.keys(o).length?null:o},diffList:function(e,t){if(!e||!t||e.length!==t.length)return!0;try{for(var n=0,r=t.length;n<r;n++){if(JSON.stringify(t[n])!==JSON.stringify(e[n]))return!0}return!1}catch(e){return console.log("diffList logError",e),!0}},formatCountTime:function(e){if(isNaN(e))return"-";if(e<=0)return"0";var t=e,n=parseInt(t/86400);t-=86400*n;var r=parseInt(t/3600);t-=3600*r;var i=parseInt(t/60);return t-=60*i,n>0?r?n+"天"+r+"小时":n+"天":r>0?i?r+"小时"+i+"分钟":r+"小时":i>0?i+"分钟":t+"秒"},formatSeckillCountTime:function(e){return _(e)},formatHelpRankCountTime:function(e){return _(e)},callObserver:function(e,t){var n={},r=[],i=t.data;return Object.keys(e).forEach((function(o){if(o&&"string"==typeof o&&0!==o.length){var a=o+"Observer";t[a]&&"function"==typeof t[a]?r.push({name:a,opt:e[o]}):i.hasOwnProperty(o)&&i[o]!==e[o]&&(n[o]=e[o])}})),{syncData:0===Object.keys(n).length?null:n,funcList:r}},encryptNickname:function(e){if(!e)return"";if("[object Object]"===String(e))return"";var t=String(e),n="***";return 1===(t=t.replace(/(?:[\u2700-\u27bf]|(?:\ud83c[\udde6-\uddff]){2}|[\ud800-\udbff][\udc00-\udfff]|[\u0023-\u0039]\ufe0f?\u20e3|\u3299|\u3297|\u303d|\u3030|\u24c2|\ud83c[\udd70-\udd71]|\ud83c[\udd7e-\udd7f]|\ud83c\udd8e|\ud83c[\udd91-\udd9a]|\ud83c[\udde6-\uddff]|\ud83c[\ude01-\ude02]|\ud83c\ude1a|\ud83c\ude2f|\ud83c[\ude32-\ude3a]|\ud83c[\ude50-\ude51]|\u203c|\u2049|[\u25aa-\u25ab]|\u25b6|\u25c0|[\u25fb-\u25fe]|\u00a9|\u00ae|\u2122|\u2139|\ud83c\udc04|[\u2600-\u26FF]|\u2b05|\u2b06|\u2b07|\u2b1b|\u2b1c|\u2b50|\u2b55|\u231a|\u231b|\u2328|\u23cf|[\u23e9-\u23f3]|[\u23f8-\u23fa]|\ud83c\udccf|\u2934|\u2935|[\u2190-\u21ff])/g,"")).length?n=t:2===t.length?n="".concat(t[0],"*"):3===t.length?n="".concat(t[0],"*").concat(t[2]):t.length>=4&&(n="".concat(t[0],"**").concat(t[t.length-1])),n},compareVersion:y,avatarToSmall:function(e,t){if(e){0!==t&&46!==t&&64!==t&&96!==t&&132!==t&&(t<46||null==t?t=46:t>46&&t<64?t=64:t>64&&t<96?t=96:t>96&&t<132?t=132:t>132&&(t=0));var n="";if(0===e.indexOf("https://wx.qlogo.cn/mmopen/vi_32/")?n="https://wx.qlogo.cn/mmopen/vi_32/":0===e.indexOf("https://thirdwx.qlogo.cn/mmopen/vi_32/")&&(n="https://thirdwx.qlogo.cn/mmopen/vi_32/"),!n)return e;var r=e.slice(n.length).split("/");return+r[r.length-1]===+t?e:(r[r.length-1]=+t,n+r.join("/"))}},toHump:function(e){return e.replace(/\_(\w)/g,(function(e,t){return t.toUpperCase()}))},isSupportAnimation:function(){return"wxwork"===p.environment||"devtools"===p.platform||y(p.version,"7.0.7")>=0},base64Decode:function(e){var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",n=e.length,r=0;"="==e.charAt(n-1)&&("="==e.charAt(n-2)?(r=4,e=e.substring(0,n-2)):(r=2,e=e.substring(0,n-1)));for(var i=[],o=0,a=e.length;o<a;++o)for(var s=e.charAt(o),c=0,u=t.length;c<u;++c)if(s==t[c]){var l=L(c),f=l.length;if(6-f>0)for(var g=6-f;g>0;--g)l.unshift(0);i=i.concat(l);break}r>0&&(i=i.slice(0,i.length-r));for(var p=[],h=[],d=0,v=i.length;d<v;)if(0==i[d])p=p.concat(b(i.slice(d,d+8))),d+=8;else{for(var m=0;d<v&&1==i[d];)++m,++d;for(h=h.concat(i.slice(d+1,d+8-m)),d+=8-m;m>1;)h=h.concat(i.slice(d+2,d+8)),d+=8,--m;p=p.concat(b(h)),h=[]}new RegExp("^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{4}|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{2}==)$");var _="";return p.forEach((function(e){_+=String.fromCharCode(e)})),_},onPageObserver:function(e,t){if(e){var n=t.data.live,r={},i=[];Object.keys(e).forEach((function(o){if(o&&"string"==typeof o&&0!==o.length){var a=o+"Observer";t[a]&&"function"==typeof t[a]&&i.push({name:a,newValue:e[o],oldValue:n[o]||null}),n.hasOwnProperty(o)&&(r[o]=e[o])}})),i.forEach((function(e){try{if("object"!==a()(e.newVal)&&e.newVal===e.oldVal)return;t[e.name](e.newVal,e.oldVal)}catch(n){t.liveManager&&t.liveManager.logError("[onPageObserver] logic error",n,e),t.liveManager&&t.liveManager.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}})),O(r,null,t)}},pageSetData:O,debounce:function(e){var t,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:300,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:null;return function(i){clearTimeout(t);var o=arguments;t=setTimeout((function(){e.apply(r,o)}),n)}},formatDurationAndHideHourIfHourZero:function(e){var t=Math.floor(e/3600);e-=3600*t;var n=Math.floor(e/60);return e-=60*n,t>0?[t,n,e].map(m).join(":"):[n,e].map(m).join(":")},getDelayPlayUrl:function(){return d},setDelayPlayUrl:function(e){d=e},throttle:function(e,t){null!=t&&null!=t||(t=300);var n=null;return function(){var r=+new Date;(r-n>t||!n)&&(e.apply(this,arguments),n=r)}},lastFillAddressTime:function(e){var t=new Date(1e3*(e+s.a.MAX_FILL_LOTTERY_ADDRESS_TIME));return t.getMonth()+1+"月"+t.getDate()+"号"+m(t.getHours())+":"+m(t.getMinutes())},isSupportVideoDot:function(){return!("latest"!=D&&!isNaN(D))||D>=1001008},setPluginVersion:function(e){D=e},isSupportLinkMic:function(){return!("latest"!=D&&!isNaN(D))||D>=1002001},isSupportDrag:function(){return!isNaN(D)&&D>1002003},isSupportNotice:function(){return!("latest"!=D&&!isNaN(D))||D>=1002003},isSupportPreview:function(){return!("latest"!=D&&!isNaN(D))||D>=1002006},ceil:function(e,t){if(t<1)return e;var n=Math.pow(10,t);return Math.ceil(e*n)/n}},u.a),{},{log:v})},4:function(e,t,n){"use strict";var r=n(0),i=n(2),o=n(1),a=n(9),s=n(14),c=Object(s.a)({appid:"wx2b03c6e691cd7370",page:"sdk/api"});function u(e,t){return isNaN(e)||isNaN(t)?0:Math.min(Math.max(0,t-e),1e4)}var l=o.a.getSystemInfoSync()||{},f=l.model&&l.model.trim();function g(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;return Promise.race([p(e,t),h(e.timeout)])}function p(e,t){return new Promise((function(n,i){!function e(t,n,i,o){var s=Date.now();wx.operateWXData({apiName:"LiveRoute",reqData:i,requestInQueue:!1,success:function(e){var o=Date.now();c.infoNoConsole("[".concat(i.action,"] succ, costTime=").concat(o-s));var l=e&&e.respData&&e.respData.data||null;if(l){if("ok"!==l)try{l=JSON.parse(l)}catch(e){console.warn("api 无法解析resp")}t(l)}else n({inner_ret:r.a.OPERATEWXDATA_CODE.NO_CONTENT,errmsg:"no res.respData.data",response:e});a.a.addActionReportItem({action:i&&i.action||"no_action",bizuin:i&&i.room_appid||"",time:parseInt(s/1e3),cost_time:u(s,o),ext_msg:"succ"})},fail:function(l){var f=Date.now();if(c.errorNoConsole("[".concat(i.action,"] fail, costTime=").concat(f-s)),a.a.addActionReportItem({action:i&&i.action||"no_action",bizuin:i&&i.room_appid||"",time:parseInt(s/1e3),cost_time:u(s,f),ext_msg:"fail"}),(o-=1)>=0)setTimeout((function(){e(t,n,i,o)}),1e3);else{if(l){if(l.errMsg&&!l.err_code){var g=l.errMsg,p=r.a.ROOM_ERROR_CODE;Object.keys(p).forEach((function(e){var t=p[e];g.indexOf(t)>0&&(l.err_code=t)}))}}else l={errMsg:"response is null",err_code:-8888888,inner_ret:-8888888};n(l)}}})}(n,i,e,t)}))}function h(e){return new Promise((function(t,n){setTimeout((function(){return n({inner_ret:r.a.OPERATEWXDATA_CODE.TIMEOUT,errmsg:"wx.operateWXData timeout"})}),e||r.a.REQUEST_DEFAULT_TIMEOUT)}))}function d(e,t,n){try{var r=t.action||"no_action",o="succ"===e?c.infoNoConsole:c.errorNoConsole;i.a.isOpenLocalReqLog&&"fail"===e&&console.error("[".concat(t.action,"]"),"type=fail","req=",t," resp=",n);var a={};Object.keys(t).forEach((function(e){"report_list"===e||"report_data"===e?a.report_list="***":"report_data"===t.action&&"content"===e?a.content="***":a[e]=t[e]}));var s=JSON.stringify(n);if(s.length<400)return void o("[".concat(r,"] type=").concat(e," req="),a,"resp=",s);var u={};Object.keys(n).forEach((function(e){"comments"===e||"barrages"===e||"goods"===e||"live_info"===e||"play_url_key_list"==e?JSON.stringify(n[e]).length>100?o("[".concat(r,"] resp[").concat(e,"]="),n[e]):u[e]=n[e]:u[e]=n[e]})),o("[".concat(r,"] type=").concat(e," req="),a,"resp[...]=",u)}catch(e){console.log("[上报日志失败]",e)}}t.a={liveRoutePromise:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;return e.plugin_version=i.a.pluginVersion||"",e.phone_model=f,new Promise((function(n,i){g(e,t).then((function(t){d("succ",e,t),n(t)})).catch((function(t){if(d("fail",e,t),i(t),t.inner_ret===r.a.OPERATEWXDATA_CODE.TIMEOUT){var n=e.timeout||r.a.REQUEST_DEFAULT_TIMEOUT;a.a.addActionReportItem({action:e&&e.action||"no_action",bizuin:e&&e.room_appid||"",time:parseInt(Date.now()-n/1e3),cost_time:n,ext_msg:"fail"})}}))}))}}},9:function(e,t,n){"use strict";var r=n(2),i=n(1),o=0,a=[],s=null,c=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n]};function u(e){if(e.time=e.time||parseInt(Date.now()/1e3),a.push(e),e.cost_time&&c("addReportItem",e.action,e.cost_time),a.length>10){var t=JSON.stringify(a);c("到条数",t.length),clearTimeout(s),f()}else s||(s=setTimeout((function(){f()}),3e5))}var l={};function f(){if(a&&0!==a.length){var e=a;a=[],c("上报",e.length,e),wx.request({url:"https://cube.weixinbridge.com/cube/report/reportbizdata",data:{f:"json",report_items:e},success:function(t){t&&t.data&&0===t.data.code?c("上报-成功",e.list,e):g(t,e)},fail:function(t){g(t,e)}})}}function g(e,t){c("上报-失败",e,t),o>3||a.length<20?o=0:(o++,a.concat(t))}t.a={WEBSOCKET_BIZ_ID:1614,LINK_MIC_BIZ_ID:1813,LIVE_PUSHER_ERROR_TYPE:1,ACTION_BIZ_ID:2191,addReportItem:u,addActionReportItem:function(e){var t;if(e&&e.cost_time&&e.action)try{var n=i.a.getSystemInfoSync(!0),o=i.a.getLaunchOptionsSync(!0),a=i.a.getNetworkType(e.time),s={biz_id:2191,wechat_version:n.version||"",lib_version:n.SDKVersion||"",system:n.platform||"",system_version:(n.system||"").replace(/\w+ /,""),brand:n.brand||"",model:n.model||"",network:a||"",scene:o&&o.scene||0,weapp_version:"",plugin_version:r.a.pluginVersion||"",action:e.action||"",bizuin:e.bizuin||"",time:e.time||0,cost_time:e.cost_time||0,ext_msg:e.ext_msg||"",merge_count:1};if(c("观察",s.action,s.ext_msg),"succ"!==s.ext_msg)u(s);else{var f=e.action;if(l[f]){var g=l[f];c("观察",s.action,{newTime:s.time,oldTime:g.time}),s.time>60+g.time?(u(g),c("观察",s.action,"已超过一分钟",g),l[f]=s,t=s.time,Object.keys(l).forEach((function(e){if(l[e]&&t>60+l[e].time){var n=l[e];l[e]=null,u(n),c("观察",n.action,"已超过一分钟",n)}}))):(g.merge_count+=1,g.cost_time=Math.ceil((g.cost_time+s.cost_time)/2),c("观察",s.action,"合并计算",g.merge_count,g.cost_time))}else l[f]=s,c("观察",s.action,"存起来")}}catch(e){c("logic error",e)}},uploadAll:function(){clearTimeout(a),f()}}}}}; 
 			}); 
		define("_commons/5.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[5],modules:{117:function(t,r,n){var o=n(42);t.exports=function(t){if(Array.isArray(t))return o(t)}},118:function(t,r){t.exports=function(t){if("undefined"!=typeof Symbol&&Symbol.iterator in Object(t))return Array.from(t)}},119:function(t,r){t.exports=function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}},16:function(t,r){t.exports=function(t,r){if(!(t instanceof r))throw new TypeError("Cannot call a class as a function")}},17:function(t,r){function n(t,r){for(var n=0;n<r.length;n++){var o=r[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(t,o.key,o)}}t.exports=function(t,r,o){return r&&n(t.prototype,r),o&&n(t,o),t}},19:function(t,r,n){var o=n(117),e=n(118),i=n(43),u=n(119);t.exports=function(t){return o(t)||e(t)||i(t)||u()}},42:function(t,r){t.exports=function(t,r){(null==r||r>t.length)&&(r=t.length);for(var n=0,o=new Array(r);n<r;n++)o[n]=t[n];return o}},43:function(t,r,n){var o=n(42);t.exports=function(t,r){if(t){if("string"==typeof t)return o(t,r);var n=Object.prototype.toString.call(t).slice(8,-1);return"Object"===n&&t.constructor&&(n=t.constructor.name),"Map"===n||"Set"===n?Array.from(t):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?o(t,r):void 0}}},8:function(t,r){function n(r){return"function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?t.exports=n=function(t){return typeof t}:t.exports=n=function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},n(r)}t.exports=n}}}; 
 			}); 
		define("_commons/6.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[6],modules:{3:function(t,o,e){"use strict";var i=e(8),n=e.n(i),r=e(4),a=e(6);console.warn("[网络设置]","默认环境");var p=!1;o.a={setIsGrayHttpsOpen:function(t){p=t},getRoomStaticInfo:function(t){var o={action:"get_static_info",content:"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,os_version:t.osVersion||"",client_version:t.clientVersion||"",timestamp:Date.now(),gray_type:t.gray_type};return r.a.liveRoutePromise(o)},getRoomSimpleStaticInfo:function(t){var o={action:"get_simple_static_info",content:"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return r.a.liveRoutePromise(o)},getRoomDynamicInfo:function(t){var o={action:"get_message",content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,gray_type:t.gray_type,report_data:JSON.stringify(t.report_data),timestamp:Date.now()};return a.a.liveRouteRequest(o)},getRoomEndInfo:function(t){var o={action:"get_end_info",content:"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getLiveStatus:function(t){var o={action:"get_live_info",room_id:t.roomId,room_appid:t.roomAppid,content:"",plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},unsubscribeRoom:function(t){var o={action:"unsubscribe",room_id:t.roomId,content:"",room_appid:t.roomAppid,plugin_appid:t.pluginAppid,report_data:JSON.stringify(t.report_data),timestamp:Date.now()};return a.a.liveRouteRequest(o)},setSystemTriggerBarrage:function(t){var o=t.content;"subscribe"===t.action&&t.custom_params&&((o=o||{}).custom_params=t.custom_params);var e={action:t.action,room_id:t.roomId,content:o?JSON.stringify(o):"",room_appid:t.roomAppid,plugin_appid:t.pluginAppid,report_data:JSON.stringify(t.report_data),timestamp:Date.now()};return a.a.liveRouteRequest(e)},reportRoom:function(t){var o={action:"report_room",room_id:t.roomId,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",room_appid:t.roomAppid,plugin_appid:t.pluginAppid,report_data:JSON.stringify(t.report_data),timestamp:Date.now()};return a.a.liveRouteRequest(o)},reportComment:function(t){var o={action:"report_comment",room_id:t.roomId,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",room_appid:t.roomAppid,plugin_appid:t.pluginAppid,report_data:JSON.stringify(t.report_data),timestamp:Date.now()};return a.a.liveRouteRequest(o)},setLike:function(t){var o={action:"like",room_id:t.roomId,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",room_appid:t.roomAppid,plugin_appid:t.pluginAppid,report_data:JSON.stringify(t.report_data),timestamp:Date.now()};return a.a.liveRouteRequest(o)},pushComment:function(t){var o={action:"comment",room_id:t.roomId,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",room_appid:t.roomAppid,plugin_appid:t.pluginAppid,report_data:JSON.stringify(t.report_data),timestamp:Date.now()};return a.a.liveRouteRequest(o)},nudgeCommentReport:function(t){var o={action:"nudge",room_id:t.roomId,room_appid:t.roomAppid,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},startLottery:function(t){return new Promise((function(o,e){a.a.liveRouteRequest({action:"push_msg",content:JSON.stringify({id:parseInt(t.content),type:19}),room_id:t.roomId,room_appid:t.roomAppid}).then((function(){a.a.liveRouteRequest({action:"start_lottery",room_id:t.roomId,room_appid:t.roomAppid,content:t.content,plugin_appid:t.pluginAppid,timestamp:Date.now()}).then((function(t){o(t)})).catch((function(t){e(t)}))})).catch((function(t){e(t)}))}))},endLottery:function(t){var o={action:"end_lottery",room_id:t.roomId,content:t.content,plugin_appid:t.roomAppid,room_appid:t.roomAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},cancelLottery:function(t){var o={action:"cancel_lottery",content:t.content,room_id:t.roomId,plugin_appid:t.roomAppid,room_appid:t.roomAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getLotteryById:function(t){var o={action:"get_lottery_by_id",content:t.content,room_id:t.roomId,plugin_appid:t.pluginAppid,room_appid:t.roomAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getLotteryResult:function(t){var o={action:"get_lottery_result",content:t.content,room_id:t.roomId,plugin_appid:t.pluginAppid,room_appid:t.roomAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getLotteryResultHistory:function(t){var o={action:"get_lottery_result_history",content:t.content,room_id:t.roomId,plugin_appid:t.pluginAppid,room_appid:t.roomAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getParticipated:function(t){var o={action:"ask_participated",content:JSON.stringify(t.content),room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return r.a.liveRoutePromise(o)},fillLotteryAddress:function(t){var o={action:"fill_lottery_address",room_id:t.roomId,room_appid:t.roomAppid,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},joinLotteryTeam:function(t){var o={action:"join_group",room_id:t.roomId,room_appid:t.roomAppid,content:t.content?JSON.stringify(t.content):"",plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getLotteryTeam:function(t){var o={action:"get_group",room_id:t.roomId,room_appid:t.roomAppid,content:t.content?JSON.stringify(t.content):"",plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getReplayUrl:function(t){var o={action:"get_replay_url",content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getLiveInfo:function(t){var o={action:"get_live_info",content:"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getHistoryMsg:function(t){var o={action:"get_history_msg",content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},pushMsg:function(t){var o={action:"push_msg",room_id:t.roomId,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",room_appid:t.roomAppid,plugin_appid:t.pluginAppid,report_data:JSON.stringify(t.report_data),timestamp:Date.now()};return a.a.liveRouteRequest(o)},attentionApp:function(t){var o={action:"add_follow",room_id:t.roomId,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},delAttentionApp:function(t){var o={action:"del_follow",room_id:t.roomId,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getCoupon:function(t){var o={action:"obtain_coupon_by_objreq",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",report_data:JSON.stringify(t.report_data),timestamp:Date.now()};return r.a.liveRoutePromise(o)},addLiveTip:function(t){var o={action:"add_livetip",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",timestamp:Date.now()};return a.a.liveRouteRequest(o)},getBanUserList:function(t){var o={action:"get_ban_user_list",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,content:"",timestamp:Date.now()};return a.a.liveRouteRequest(o)},addBanUser:function(t){var o={action:"add_ban_user",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",timestamp:Date.now()};return a.a.liveRouteRequest(o)},removeBanUser:function(t){var o={action:"remove_ban_user",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",timestamp:Date.now()};return a.a.liveRouteRequest(o)},removeComment:function(t){var o={action:"remove_comment",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",timestamp:Date.now()};return a.a.liveRouteRequest(o)},goodsLike:function(t){var o={action:"goods_like",room_id:t.roomId,content:JSON.stringify({goods_id:t.goods_id,goods_id_str:t.goods_id_str,like_cnt:1}),plugin_appid:t.pluginAppid,report_data:JSON.stringify(t.report_data),timestamp:Date.now()};return a.a.liveRouteRequest(o)},getWebSocketToken:function(t){var o={action:"get_websocket_token",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},requestLinkMic:function(t){var o={action:"apply_linkmic",content:JSON.stringify({room_id:t.roomId,type:t.linkMicType,score:t.score,extra:t.extra}),room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},sendWebSocketMsg:function(t){var o={action:"c2c_send_msg",content:JSON.stringify({msg_type:t.msgType,msg_sub_type:t.msgSubType,seq:1,ack:1,recv_person:t.recvPerson,send_person:t.sendPerson,body:t.body,time_stamp:parseInt(Date.now()/1e3)}),room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return p?a.a.liveRouteRequest(o):r.a.liveRoutePromise(o)},reportLinkMicScore:function(t){var o={action:"report_linkmic_score",content:JSON.stringify({score:t.score}),room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},updateMsg:function(t){var o={action:"update_msg",content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},cancelLinkMicRequest:function(t){var o={action:"withdraw_linkmic",content:"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},changeLinkMicType:function(t){var o={action:"change_linkmic",content:JSON.stringify({type:t.linkMicType}),room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getAudiencePushUrl:function(t){var o={action:"get_user_url",content:"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return p?a.a.liveRouteRequest(o):r.a.liveRoutePromise(o)},getPosterUrl:function(t){var o={action:"get_poster_img",content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getShareImgUrl:function(t){var o={timeout:2500,action:"get_share_img_url",content:t.content?JSON.stringify(t.content):"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getLinkMicApplyBarrages:function(t){var o={action:"get_linkmic_apply_barrages",content:JSON.stringify({room_id:t.roomId}),room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getLiveCardDetail:function(t){var o={action:"get_live_card_info",content:"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},setWxaliveStorage:function(t){var o={action:"set_wxalive_storage",content:JSON.stringify({key_prefix:"wifi_tip",key_include_useruin:!0,key_include_bizuin:!1,key_include_roomid:!1,expire_time:86400,value:"0"}),room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},checkCurrentUserCanUseRoom:function(t){var o={action:"check_current_user",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,content:JSON.stringify({room_id:t.roomId}),timestamp:Date.now()};return a.a.liveRouteRequest(o)},getPluginVersion:function(t){var o={action:"get_biz_plugin_version",room_id:t.roomId,room_appid:t.roomAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getLinkmicEventList:function(t){var o={action:t.actionType?"get_linkmic_score_list":"get_linkmic_event_list",room_id:t.roomId,room_appid:t.roomAppid,needMonitor:1,timestamp:Date.now()};return a.a.liveRouteRequest(o)},inviteLinkmic:function(t){var o={action:"invite_linkmic",content:JSON.stringify({openid:t.openid,bizuin:t.bizuin,room_id:t.roomId}),room_id:t.roomId,room_appid:t.roomAppid,needMonitor:1,timestamp:Date.now()};return a.a.liveRouteRequest(o)},createCommonMixStream:function(t){var o={action:"create_common_mix_stream",content:JSON.stringify(t.content),room_appid:t.roomAppid,room_id:t.roomId,needMonitor:1,timestamp:Date.now()};return a.a.liveRouteRequest(o)},cancelCommonMixStream:function(t){var o={action:"cancel_common_mix_stream",room_appid:t.roomAppid,room_id:t.roomId,needMonitor:1,timestamp:Date.now()};return a.a.liveRouteRequest(o)},linkmicSwitch:function(t){var o={action:"linkmic_switch",content:JSON.stringify({func_switch:t.funcSwitch}),room_id:t.roomId,room_appid:t.roomAppid,needMonitor:1,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getLinMicEventByUin:function(t){var o={action:"get_linkmic_event_byUin",content:JSON.stringify({openid:t.openid}),room_id:t.roomId,room_appid:t.roomAppid,needMonitor:1,timestamp:Date.now()};return a.a.liveRouteRequest(o)},getNicknameHeadimg:function(t){var o={action:"get_nickname_headimg",content:JSON.stringify({openid:t.openid}),room_id:t.roomId,room_appid:t.roomAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},sendFollowMessage:function(t){var o={action:"send_follow_message",room_id:t.roomId,room_appid:t.roomAppid};return a.a.liveRouteRequest(o)},genGoodsDescribeVideo:function(t){var o={action:"gen_goods_describe_video",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,content:JSON.stringify(t.content),timestamp:Date.now()};return a.a.liveRouteRequest(o)},deleteGoodsDescribeVideo:function(t){var o={action:"del_goods_describe_video",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,content:String(t.goodId),timestamp:Date.now()};return a.a.liveRouteRequest(o)},startGoodsDescribeVideo:function(t){var o={action:"start_goods_describe_video",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,content:{goods_id:t.goodsId,str_goods_id:String(t.goodsId),start_time:t.startTime},timestamp:Date.now()};return a.a.liveRouteRequest(o)},changeSubAnchorWechat:function(t){var o=t.action,e=t.roomId,i=t.roomAppid,n=t.sub_anchor_wechat,r=t.old_sub_anchor_wechat,p=t.new_sub_anchor_wechat,u=t.openid,c=t.version,m={action:o,room_id:e,room_appid:i,plugin_appid:i,content:JSON.stringify({sub_anchor_wechat:n,old_sub_anchor_wechat:r,new_sub_anchor_wechat:p,openid:u,room_id:e,version:c}),timestamp:Date.now()};return a.a.liveRouteRequest(m)},getAnchorRoomList:function(){var t={action:"get_anchor_room_list",room_id:room_id,content:{start:0,limit:50,status:0,type:0},plugin_appid:room_appid,room_appid:room_appid,timestamp:Date.now()};return a.a.liveRouteRequest(t)},getNoticeStatus:function(t){var o={action:"get_notice_status",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.roomAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},pushNotice:function(t){var o={action:"push_msg",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.roomAppid,content:JSON.stringify({extend:JSON.stringify({content:t.msgcontent}),type:35}),timestamp:Date.now()};return a.a.liveRouteRequest(o)},decryptLotteryPhoneNum:function(t){var o={action:"decrypt_lottery_phone_num",content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},mmdataReport:function(t){var o={action:"report_data",content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},helpRank:function(t){var o={action:"help_rank",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,content:JSON.stringify({rank_id:t.roomId,user_openid:t.user_openid,user_nickname:t.user_nickname,user_headimg:t.user_headimg}),timestamp:Date.now()};return a.a.liveRouteRequest(o)},getUserRole:function(t){var o={action:"user_role",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},fillHelpRankAddress:function(t){var o={action:"fill_rank_gift_info",room_id:t.roomId,room_appid:t.roomAppid,content:"object"===n()(t.content)?JSON.stringify(t.content):t.content||"",plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)},reportRank:function(t){var o={action:"start_rank",room_id:t.roomId,room_appid:t.roomAppid,plugin_appid:t.pluginAppid,timestamp:Date.now()};return a.a.liveRouteRequest(o)}}},6:function(t,o,e){"use strict";e(103);var i=e(8),n=e.n(i),r=e(7),a=e.n(r),p=e(2),u=e(9),c=e(14),m=e(0),d=e(1);function s(t,o){var e=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);o&&(i=i.filter((function(o){return Object.getOwnPropertyDescriptor(t,o).enumerable}))),e.push.apply(e,i)}return e}function _(t){for(var o=1;o<arguments.length;o++){var e=null!=arguments[o]?arguments[o]:{};o%2?s(Object(e),!0).forEach((function(o){a()(t,o,e[o])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(e)):s(Object(e)).forEach((function(o){Object.defineProperty(t,o,Object.getOwnPropertyDescriptor(e,o))}))}return t}var l="appid_plugin",g=Object(c.a)({appid:m.a.PLUGIN_APPID,page:"sdk/https"}),f=d.a.getCurAppid()||"wx40f8626ddf43d362",v=function(){for(var t=arguments.length,o=new Array(t),e=0;e<t;e++)o[e]=arguments[e]};v("ENV_MODE",l);var R=function(t,o){var e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:6048e5;wx.setStorageSync&&wx.setStorageSync(t,{expire:e?e+Date.now():0,value:o})};function y(t,o){return isNaN(t)||isNaN(o)?0:Math.min(Math.max(0,o-t),1e4)}var A=function(t){R("g_request_ticket",t,648e4)},w=function(){R("g_request_ticket",null)},D=function(){return new Promise((function(t,o){var e,i,n=(e="g_request_ticket",(i=wx.getStorageSync&&wx.getStorageSync(e)||null)&&i.expire&&i.expire>=Date.now()?(v("没有过期",i.expire,Date.now(),i.value),i.value||null):null);if(n&&n.sessionid)return v("缓存的参数 cacheTicket",n),void t(n);(function(){var t=Date.now(),o=!0;return Promise.race([new Promise((function(e,i){wx.operateWXData({apiName:"getGetPasskey",reqData:{},success:function(n){o=!1;var r=Date.now(),a=n&&n.rawData||null,p=JSON.parse(a);p&&p.pass_ticket&&p.passkey&&p.uin?(e({_pass_ticket:encodeURIComponent(p.pass_ticket),_passkey:p.passkey,_uin:p.uin,appid:f}),u.a.addActionReportItem({action:"getGetPasskey",time:parseInt(t/1e3),cost_time:y(t,r),ext_msg:"succ"})):(i({ret:n.ret||-1,err_msg:"api=getGetPasskey no ticket",res:n}),u.a.addActionReportItem({action:"getGetPasskey",time:parseInt(t/1e3),cost_time:y(t,r),ext_msg:"no ticket"}))},fail:function(e){o=!1;var n=Date.now();i({ret:e.ret||-1,err_msg:"api=getGetPasskey wx.operateWXData fail",res:e}),u.a.addActionReportItem({action:"getGetPasskey",time:parseInt(t/1e3),cost_time:y(t,n),ext_msg:"getGetPasskey fail"})}})})),new Promise((function(e,i){setTimeout((function(){i({ret:500,err_msg:"api=getGetPasskey timeout"}),o&&u.a.addActionReportItem({action:"getGetPasskey",time:parseInt(t/1e3),cost_time:"5000",ext_msg:"timeout"})}),"5000")}))])})().then((function(o){return t(o)})).catch((function(t){return o(t)}))}))},q=function(t){return t._isTimeout=!0,Promise.race([I(t),new Promise((function(o,e){var i=Date.now(),n=t._reqData&&t._reqData.timeout||"5000";setTimeout((function(){e({ret:500,err_msg:"request timeout, "+n}),t._isTimeout&&u.a.addActionReportItem({action:t&&t._reqData&&t._reqData.action||"no_action",bizuin:t&&t._reqData&&t._reqData.room_appid||"",time:parseInt(i/1e3),cost_time:n,ext_msg:"timeout"})}),n)}))])},I=function(t){return new Promise((function(o,e){if(!t.url)return t._isTimeout=!1,void e({ret:-2,errmsg:"no url"});var i=Date.now();wx.request({url:t.url,data:t.data,method:t.method,header:t.header,success:function(n){t._isTimeout=!1;var r=Date.now();n.statusCode>=400?e(_(_({},n),{},{ret:n.statusCode,err_msg:"wx.request statusCode error"})):o(n),u.a.addActionReportItem({action:t&&t._reqData&&t._reqData.action||"no_action",bizuin:t&&t._reqData&&t._reqData.room_appid||"",time:parseInt(i/1e3),cost_time:y(i,r),ext_msg:n.statusCode>=400?"statusCode error":"succ"})},fail:function(o){t._isTimeout=!1;var n=Date.now();console.error("wx.request fail",o),e({ret:o&&o.statusCode||-600,err_msg:"wx.request fail"+JSON.stringify(o)}),u.a.addActionReportItem({action:t&&t._reqData&&t._reqData.action||"no_action",bizuin:t&&t._reqData&&t._reqData.room_appid||"",time:parseInt(i/1e3),cost_time:y(i,n),ext_msg:"fail"})}})}))},h=function(t,o){var e=[];0!==t.indexOf("https://")&&e.push("https://servicewechat.com"),e.push(t);var i=!1;return"?"!==t[t.length-1]&&(t.indexOf("?")<=0?e.push("?"):i=!0),o.pluginVersion=p.a.pluginVersion,Object.keys(o).forEach((function(t,n){o[t]&&((0===n&&i||n)&&e.push("&"),e.push(t+"="+o[t]))})),e.join("")},S=function t(o){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(o.url)return new Promise((function(i,n){D().then((function(r){var a=h(o.url,r);a?(v("url",a),q(_(_({},o),{},{url:a})).then((function(r){var a=r&&r.data&&r.data.base&&r.data.base.ret;null==a&&(a=-1);var p=r&&r.data&&r.data.base&&r.data.base.err_msg||"",u=r&&r.data&&r.data.base&&r.data.base.sessionid||"";if(200003===a)return v("ret = 200003"),w(),e?void n({ret:a,err_msg:"request fail by ticket expire"}):t(o,!0).then((function(t){return i(t)})).catch((function(t){return n(t)}));if(A({sessionid:u}),0===a){var c=JSON.parse(r&&r.data&&r.data.data||null)||{};i(_(_({},c),{},{ret:c.errcode||0,err_msg:""}))}else n(_(_({},r),{},{ret:a,err_msg:p}))})).catch((function(r){return e?void n(_(_({},r),{},{ret:r.ret||-600,err_msg:r.err_msg||"request fail"})):void t(o,!0).then((function(t){return i(t)})).catch((function(t){return n(t)}))}))):n({ret:-2,err_msg:"no url"})})).catch((function(r){if(!e)return w(),void t(o,!0).then((function(t){return i(t)})).catch((function(t){return n(t)}));n(_(_({},r),{},{ret:r.ret||-700,err_msg:r.err_msg||"request fail by no ticket"}))}))}));reject({ret:-2,err_msg:"no url"})},b=d.a.getSystemInfoSync()||{},O=b.model&&b.model.trim(),k=function(t){return t.content&&"object"===n()(t.content)&&(t.content=t.content?JSON.stringify(t.content):""),new Promise((function(o,e){S({url:"/wxaliveapp/live_route?",data:{req:{api_name:"LiveRoute",req_data:JSON.stringify(t)}},_reqData:t,action:t.action,method:"POST"}).then((function(t){if(0!==t.ret)e(t);else try{var i=t.resp&&t.resp.raw_data||null;"ok"===i||null===i?o({ret:0,err_msg:"ok"}):(i=JSON.parse(i),o(_(_({},i),{},{ret:0})))}catch(o){g.error("[https] livebackend parse error",{ret:t.ret,err:o}),e(_(_({},t),{},{ret:t.ret,err_msg:"livebackend parse error,",err:o}))}})).catch((function(t){e(t)}))}))};function N(t,o,e){try{var i=o.action||"no_action",n="succ"===t?g.infoNoConsole:g.errorNoConsole;p.a.isOpenLocalReqLog&&"fail"===t&&console.error("[".concat(o.action,"]"),"type=fail","req=",o," resp=",e);var r={};Object.keys(o).forEach((function(t){"report_list"===t||"report_data"===t?r.report_list="***":"report_data"===i&&"content"===t?r.content="***":r[t]=o[t]}));var a=JSON.stringify(e);if(a.length<400)return void n("[".concat(i,"] type=").concat(t," req="),r,"resp=",a);var u={};Object.keys(e).forEach((function(t){"comments"===t||"barrages"===t||"goods"===t||"live_info"===t||"play_url_key_list"==t||"play_url_list"===t?JSON.stringify(e[t]).length>100?n("[".concat(i,"] resp[").concat(t,"]="),e[t]):u[t]=e[t]:u[t]=e[t]})),n("[".concat(i,"] type=").concat(t," req="),r,"resp[...]=",u)}catch(t){console.log("[上报日志失败] err",t)}}o.a={request:S,liveRouteRequest:function(t){return t.plugin_version=p.a.pluginVersion||"",t.phone_model=O,t.client_version=t.client_version||b.version,new Promise((function(o,e){k(t).then((function(e){o(e),N("succ",t,e)})).catch((function(o){e(o),N("fail",t,o)}))}))}}}}}; 
 			}); 
		define("_commons/7.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[7],modules:{103:function(t,r,n){var e=n(139),o=n(140),i=n(43),a=n(141);t.exports=function(t,r){return e(t)||o(t,r)||i(t,r)||a()}},139:function(t,r){t.exports=function(t){if(Array.isArray(t))return t}},140:function(t,r){t.exports=function(t,r){if("undefined"!=typeof Symbol&&Symbol.iterator in Object(t)){var n=[],e=!0,o=!1,i=void 0;try{for(var a,u=t[Symbol.iterator]();!(e=(a=u.next()).done)&&(n.push(a.value),!r||n.length!==r);e=!0);}catch(t){o=!0,i=t}finally{try{e||null==u.return||u.return()}finally{if(o)throw i}}return n}}},141:function(t,r){t.exports=function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}}}}; 
 			}); 
		define("_commons/8.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[8],modules:{12:function(e,t,o){"use strict";var a={};o.r(a),o.d(a,"init",(function(){return L})),o.d(a,"close",(function(){return w})),o.d(a,"onNewMsg",(function(){return D})),o.d(a,"offNewMsg",(function(){return M})),o.d(a,"containMsgCallback",(function(){return A})),o.d(a,"isWebSocketOpen",(function(){return k})),o.d(a,"bindSocketOpenCallbacks",(function(){return b})),o.d(a,"setLogFunction",(function(){return N}));var i=o(7),r=o.n(i),n=o(3),s=o(2),c=o(9),l={wait:{managestatus:"wait",showHangOutIcon:!0},refuse:{managestatus:"refuse",showHangOutIcon:!0},cancel:{managestatus:"cancel",showHangOutIcon:!0},success:{managestatus:"success",showHangOutIcon:!1},VIEWER_REJECT:{managestatus:"VIEWER_REJECT",showHangOutIcon:!0}},h={ANCHOR_INVITION:1,VIEWER_ACCEPT:2,VIEWER_REJECT:3,ANCHOR_HANGUP:4,VIEWER_HANGUP:5,ANCHOR_CANCEL:6,ANCHOR_BANMIC:7,ANCHOR_OPENMIC:8,ANCHOR_VOICE_INVITION:9,VIEWER_VOICE_ACCEPT:10,ANCHOR_VOICE_RECOVER:51,ANCHOR_RECOVER:52,VIEWER_VOICE_RECOVER:53,VIEWER_RECOVER:54,VIEWER_RECOVER_REQUEST:55,VIEWER_CAN_RECOVER:56,VIEWER_CAN_NOT_RECOVER:57,VIEWER_GET_SUBANCHORS_REQ:58,SUBANCHORS_RESP:59,IS_CATON_REQ:60,IS_CATON_RESP:61,CATON:62,IS_VERIFIED:65,VIEWER_RECOVER_INVITE_REQUEST:66,VIEWER_CAN_RECOVER_INVITE:67,VIEWER_CAN_NOT_RECOVER_INVITE:68,LINKMIC_SUBTYPE_VIEWER_LEAVE:69},p=!1,u=!1,d=null,m="",g=null,f=0,_=null,y=null,v=!1,S=null,I=0,T=[],R=[],E=null,P=0,L=function e(t,o){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;if(g=o,p&&y&&y.roomId!=t.roomId&&d){V("[websocket] 存在不同roomid的wss，结束之前的。旧:",y.roomId,", 新: ",t.roomId);try{d&&d.close()}catch(e){V("[websocket] close socket catch error: ".concat(e))}}V("[websocket] >>>>init web socket");var i=Date.now()-P;u&&i<2e3||p?V("[websocket] init fail, "+(p?"connected":"connecting")):(u=!0,t?(y=t,P=Date.now(),n.a.getWebSocketToken({roomId:t.roomId,roomAppid:t.roomAppid,from:t.from,pluginAppid:t.pluginAppid}).then((function(o){m=o.token,V("[websocket] getWebSocketToken succeed, token: ".concat(m)),p?V("[websocket] connected, do not connectSocket any more"):(d=wx.connectSocket({url:"wss://ae.weixin.qq.com",header:{"content-type":"application/json"},fail:function(o){if(a>0)return V("[websocket] connectSocket fail, retry, err:",o),e(t,g,a-1);V("[websocket] connectSocket fail",o),u=!1,p=!1,d=null,c.a.addReportItem({biz_id:c.a.WEBSOCKET_BIZ_ID,error_code:-1}),t.fail&&t.fail(o),t.complete&&t.complete(o)},success:function(e){V("[websocket] >>>>>connect socket succeed",e),c.a.addReportItem({biz_id:c.a.WEBSOCKET_BIZ_ID,error_code:0}),t.success&&t.success(e),t.complete&&t.complete(e)}}),O(d))})).catch((function(o){if(u=!1,p=!1,a>0)return V("[websocket] getWebSocketToken catch error, retry, err:",o),e(t,g,a-1);V("[websocket] getWebSocketToken catch error:",o),c.a.addReportItem({biz_id:c.a.WEBSOCKET_BIZ_ID,error_code:-1}),t.fail&&t.fail(o),t.complete&&t.complete(o)}))):V("[websocket]opts null, init websocket fail"))},w=function(){if(p=!1,u=!1,V("[websocket] close socket by user"),S&&(clearInterval(S),S=null),d){v=!0;try{d.close({})}catch(e){V("[websocket] close socket catch error",e)}d=null,c.a.addReportItem({biz_id:c.a.WEBSOCKET_BIZ_ID,error_code:1e3}),c.a.uploadAll()}},O=function(e){e.onMessage((function(e){var t=JSON.parse(e.data),o=t.content;if(V("[websocket] onMessage, base64 decode之前",t),"base64"===t.encoding){if(V("[websocket] onMessage, decode后:",o=JSON.parse(s.a.base64Decode(o))),g)switch(o.msg_sub_type){case h.VIEWER_ACCEPT:case h.VIEWER_VOICE_ACCEPT:case h.VIEWER_VOICE_RECOVER:case h.VIEWER_RECOVER:g.createCommonMixStream(o.body.url);break;case h.VIEWER_REJECT:g.data.linkMicManageStatus===l.wait.managestatus&&(g.changeManageStatus({detail:{linkMicManageStatus:l.VIEWER_REJECT.managestatus}}),wx.showToast({title:"观众拒绝了连麦",icon:"none",duration:3e3}));break;case h.ANCHOR_HANGUP:case h.VIEWER_HANGUP:g.changeManageStatus({detail:{linkMicManageStatus:l.refuse.managestatus,from:"viewer"}}),wx.showToast({title:4===o.msg_sub_type?"主播挂断连麦":"对方已挂断",icon:"none",duration:3e3});break;case h.VIEWER_RECOVER_REQUEST:g.askLinkMicStatus(o.send_person);break;case h.IS_CATON_RESP:case h.CATON:g.setCaTon(o.body.caton);break;case h.VIEWER_GET_SUBANCHORS_REQ:g.getDepList(o.body);break;case h.IS_VERIFIED:console.log("content.msg_sub_type is ------",o.msg_sub_type),g.initLinkMicFromComment(o.body);break;case h.VIEWER_RECOVER_INVITE_REQUEST:g.askLinkMicInviteStatus(o.send_person);break;case h.LINKMIC_SUBTYPE_VIEWER_LEAVE:g.setViwerStatus(o.send_person)}T.forEach((function(e){e&&e(o)}))}})),e.onOpen((function(t){var o="token=".concat(m,"&appid=").concat(y.roomAppid,"&openid=").concat(y.openId,"&roomid=").concat(y.roomId);V("[websocket]socket open, ".concat(o+=g?"&device=0":"&device=1")),e.send({data:JSON.stringify({cmd:0,product:6001,seq:123456,http:{method:"POST",path:"/cgi-bin/mmbizwxaliveapp-bin/userwebsocketlogin",header:{HOST:"ae.weixin.qq.com"},query:o},content:""}),success:function(t){p=!0,V("[websocket] socket send init msg succeed, res: ".concat(t,", ").concat((new Date).toLocaleTimeString())),f=0,I=Date.now(),clearInterval(S),S=setInterval((function(){V("[websocket] socket send heartbeat",(new Date).toLocaleTimeString()),I=Date.now(),e.send({data:JSON.stringify({cmd:0,product:6001,seq:123456,http:{method:"GET",path:"/cgi-bin/mmbizwxaliveapp-bin/userwebsocketlogin",header:{HOST:"ae.weixin.qq.com"},query:"heartbeat=1"},content:""})})}),25e4),R&&(R.forEach((function(e){e&&e()})),R=[])},fail:function(e){V("[websocket] socket send init msg fail, err:",e)}})})),e.onClose((function(t){if(p=!1,u=!1,V("[websocket] socket close",t),clearInterval(S),e=null,R=[],T=[],v)v=!1;else{var o=t.code,a=t.reason;c.a.addReportItem({biz_id:c.a.WEBSOCKET_BIZ_ID,error_code:o,reason:a}),C()}})),e.onError((function(e){p=!1,u=!1,V("[websocket] socket error",e)}))},C=function(){clearTimeout(_),f<6?(_=setTimeout((function(){V("[websocket] reconnect:".concat(f,", max:").concat(6)),L(y,g)}),1e3),f++):V("[websocket] reconnect reach max time")},D=function(e){if("function"==typeof e){var t=!1;T.forEach((function(o){o===e&&(t=!0)})),t||T.push(e)}},M=function(e){var t=-1;T.forEach((function(o,a){o===e&&(t=a)})),t>=0&&T.splice(t,1)},A=function(e){if(!e)return!1;var t=!1;return T.forEach((function(o){o==e&&(t=!0)})),t},k=function(){var e=Date.now();if(I>0&&p&&e-I>31e4){p=!1,u=!1;try{V("[websocket] close socket cause heart timeout, last hearbeat:".concat(I,", now:").concat(e)),d&&d.close({})}catch(e){V("[websocket] close socket catch error: ".concat(e))}}return p},b=function(e){if("function"==typeof e){R||(R=[]);var t=!1;R.forEach((function(o){o==e&&(t=!0)})),t||R.push(e)}},N=function(e){E=e};function V(e){for(var t=arguments.length,o=new Array(t>1?t-1:0),a=1;a<t;a++)o[a-1]=arguments[a];E&&E.apply(void 0,[e].concat(o))}function U(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,a)}return o}var F=a;t.a=function(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?U(Object(o),!0).forEach((function(t){r()(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):U(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}({},F)},36:function(e,t,o){"use strict";var a=o(7),i=o.n(a),r=o(16),n=o.n(r),s=o(17),c=o.n(s),l=o(3),h=o(0),p=o(1),u=o(2);function d(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,a)}return o}function m(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?d(Object(o),!0).forEach((function(t){i()(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):d(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}var g={onLoad:function(e){this.pageLifeStatus="onLoad";var t=Date.now();this.performanceData.onLoad_start=t,this._pageOnLoadTime=t,this.logInfo("[liveManger] onLoad",m({pageId:this.pageId,time:t},e)),console.warn("[preloadNextPageView onLoad]"),this.getRoomSimpleInfo(),this._initLoadData(e),this.store.syncReady(),this.performanceData.onLoad_end=Date.now()},onShow:function(){var e=this;this.performanceData.page_onShow=Date.now(),this.logInfo("[liveManger] onShow",{pageId:this.pageId,time:this.performanceData.page_onShow}),"onLoad"!==this.pageLifeStatus?this.getRoomDynamicInfo():this.getRoomStaticInfo(),this.data.preWatchRecordTime=Date.now(),this.pageLifeStatus="onShow",this.setData({pictureInPictureMode:["push","pop"]}),this.onUserCaptureScreen(),setTimeout((function(){e.reportEnterRoom()}),2e3)},onReady:function(){this.performanceData.page_onReady=Date.now();var e=this.performanceData.page_onReady-this.performanceData.onLoad;console.warn("[preloadNextPageView onReady]"),e&&!this.performanceData.has_leave&&(this.reportPerformance("PAGE_ONREADY",e,"pluginVersion"),this.addReportMMData({actionType:5,subActionType:8,reserves:e}))},onHide:function(){this.logInfo("[liveManger] onHide",{pageId:this.pageId,time:Date.now()}),this.pageLifeStatus="onHide",this._beforeLeave(),p.a.offUserCaptureScreen()},onUnload:function(){this.pageLifeStatus="onUnload";var e=this.pageId;this.logInfo("[liveManger] onUnload",{pageId:this.pageId,time:Date.now()}),this._beforeLeave(),p.a.offUserCaptureScreen(),this.destroyByPageId(e)},getReqBase:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t={roomId:this.data.roomId,roomAppid:this.data.roomAppid,pluginAppid:this.data.pluginAppid,livePlayId:this.data.livePlayId||"",from:"player"};return e&&(t.gray_type=[h.a.GRAY_STRATEGY_TYPE.NEW_COMMENT_IMPL,h.a.GRAY_STRATEGY_TYPE.WEB_SOCKET_PERCENT,h.a.GRAY_STRATEGY_TYPE.LINK_MIC_OPEN,h.a.GRAY_STRATEGY_TYPE.LIKE_ANIMATION_SYNC,h.a.GRAY_STRATEGY_TYPE.HTTPS_OPEN_1_2_4,h.a.GRAY_STRATEGY_TYPE.NEW_COMMENT_COUNT_IMPL]),t},onClickShareAppMessageForFakeNative:function(e){this.pageThis&&"function"==typeof this.pageThis.onClickShareAppMessageForFakeNative&&this.pageThis.onClickShareAppMessageForFakeNative(e)},_initLoadData:function(e){var t=this._getCacheDataBeforeStart();this.logInfo("onLoad cached",t);var o=this._initOptions(e),a=this._initUISize();this.logInfo("onLoad uisize",a);var i=m({},this.store.data);Object.assign(i,t,o,a),this._initCurLiveStatusCode(i),i.curLiveStatusCode!==h.a.LIVE_STATUS.REPLAY&&i.curLiveStatusCode!==h.a.LIVE_STATUS.END||this.getReplayUrl(),this.setData(m({},i)),wx.showShareMenu({withShareTicket:!!i.openShareTicket}),i.curOpenid&&this.createLivePlayId(i.curOpenid),0!==Object.keys(t).length&&this.addReportMMData({actionType:5,subActionType:11})},_initCurLiveStatusCode:function(e){if(e.curLiveStatusCode===h.a.LIVE_STATUS.REPLAY||e.curLiveStatusCode===h.a.LIVE_STATUS.END)return e.replayUrlList&&e.replayUrlList.length>0?e.isGetReplayUrl=1:(e.isGetReplayUrl=0,e.replayUrlList=[]),void(!e.hideReplay&&e.isAutoReplay&&e.isGetReplayUrl?Object.assign(e,{curLiveStatusCode:h.a.LIVE_STATUS.REPLAY,showReplay:!0}):Object.assign(e,{curLiveStatusCode:h.a.LIVE_STATUS.END,showReplay:!1}));e.curLiveStatusCode=""},createLivePlayId:function(e){if(e||(e=this.data.curOpenid),e){var t=this.data.roomAppid+"&"+this.data.roomId+"&"+e+"&"+this._pageOnLoadTime;this.logInfo("[createLivePlayId] livePlayId",t),this.store.data.livePlayId=t}},_beforeLeaveSetCache:function(){wx.setStorage&&(this._beforeLeaveSetCacheForAppidInfo(),this._beforeLeaveSetCacheForRoomInfo())},_beforeLeaveSetCacheForRoomInfo:function(){var e=this,t={};["curLiveStatusCode","isConfirmUse4G","isPushStream","screenVerticalHeight","roomImg","isRoomHelper","isHideTipsRoomHelper","replayUrlList","hideReplay","isBgMeeting","curWriteCommentContent","isShowCaptureTips","watchPvTotal","commentPvTotal","likeTotal","clickPvTotal","sharePvTotal","cacheCloseNoticeMsgIdList","officeNoticeMsgIdList","cacheLotteryId","isDisableAutoReply","isShowAutoReplySettingBtn"].forEach((function(o){0===o.indexOf("is")?t[o]=e.data[o]?1:0:t[o]=e.data[o]})),t.isPushStream&&(t.screenType="vertical");try{var o={recordTime:Date.now(),info:t,linkMicScore:this.store.data.linkMicScore},a=JSON.stringify(o);wx.setStorage({key:"wxlive_"+this.data.roomAppid+"_"+this.data.roomId+"#",data:a}),this.logInfo("[liveManger] 缓存 setRoom:",o)}catch(e){this.logError("[liveManger] 缓存 setRoom error",e)}},_beforeLeaveSetCacheForAppidInfo:function(){var e=this,t={};["weappName","weappImg","curOpenid","isAuthored","userInfo","isTipsCouopnRegion","isNameVerify"].forEach((function(o){0===o.indexOf("is")?t[o]=e.data[o]?1:0:t[o]=e.data[o]}));try{var o={recordTime:Date.now(),info:t},a=JSON.stringify(o);wx.setStorage({key:"wxlive_"+this.data.roomAppid+"#",data:a}),this.logInfo("[liveManger] 缓存 setAppid:",o)}catch(e){this.logError("[liveManger] 缓存 setAppid:",e)}},_getCacheDataBeforeStart:function(){var e={};try{var t=this.data,o=t.roomAppid,a=t.roomId,i=wx.getStorageSync("wxlive_"+o+"_"+a+"#"),r=wx.getStorageSync("wxlive_"+o+"#");if(i){var n=JSON.parse(i)||null;n&&n.recordTime&&n.info&&Object.assign(e,n.info||{}),n&&n.linkMicScore&&(this.store.data.linkMicScore=n.linkMicScore)}if(r){var s=JSON.parse(r)||null;s&&s.recordTime&&s.info&&(Date.now()>s.recordTime+864e5&&(delete s.info.userInfo,s.info.isAuthored=!1),Object.assign(e,s.info||{}))}return this.logInfo("[liveManager] 缓存 get succ",e),e}catch(e){return this.logError("[liveManager] 缓存 get succ",e),{}}},_beforeLeave:function(){var e=this;this.performanceData.has_leave=1,this.addReportMMData({actionType:1,subActionType:1,livePlayStatus:"end",reserves:Date.now()}),Object.keys(this.timer).forEach((function(t){e.timer[t]&&clearTimeout(e.timer[t]),e.timer[t]=null})),this._beforeLeaveSetCache(),this.log.uploadAll(),this.report.uploadAll()},_initUISize:function(){var e=p.a.getSystemInfoSync()||{},t=u.a.isIPhoneX(),o=-177-(t?36:0),a=t?57.1984*(e.windowHeight-49)/100+6:57.1984*(e.windowHeight-21)/100,i=a+24,r=.4*o,n=e.platform||"",s=u.a.isDevTools(),c=s||u.a.compareVersion(e.version,"7.0.7")>=0,l=u.a.isMobile();return{systemInfo:e,isIPhoneX:t,isMobile:l,isHorizontalPC:!l&&e.windowWidth>e.windowHeight,isPC:"mac"===n||"windows"===n,isWindows:"windows"===n,isMac:"mac"===n,isIos:"ios"===n,isAndroid:"android"===n,isIpad:u.a.isIpad(),isDevTools:s,isSupportAnimation:c,windowHeight:e.windowHeight,windowWidth:e.windowWidth,uiStoreListHeight:a,uiEndBlockListHeight:r,uiEndBlockListBottom:i,statusBarHeight:e.statusBarHeight,uiPagePaddingTop:e.statusBarHeight+44}},_initOptions:function(e){e=e||{};var t={};Object.keys(e).forEach((function(o){var a=u.a.toHump(o);t[a]=e[o]}));var o=this.pageThis.data;Object.keys(o).forEach((function(e){if("live"!==e){var a=u.a.toHump(e);t[a]="custom_params"===e?encodeURIComponent(o[e]):o[e]}})),t.customParams&&t.customParams.length&&this.reportPerformance("CUSTOM_PARAMS_LEN",t.customParams.length);var a=t.type||0,i=a===h.a.SCENE_TYPE.FOLLOW||a===h.a.SCENE_TYPE.RECOMMEND||a===h.a.SCENE_TYPE.ACTIVITY,r=wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1;return{type:a,shareOpenid:t.shareOpenid,customParams:t.customParams,openShareTicket:t.openShareTicket,closePictureInPicturePop:!!t.closePictureInPicturePop,closePictureInPictureMode:!!t.closePictureInPictureMode,showRecord:!!t.recordUrl,recordUrl:t.recordUrl,playGoodsRecordId:t.playGoodsRecordId,isExitMiniprogram:i,showStorePanel:a===h.a.SCENE_TYPE.PREVIEW||(a===h.a.SCENE_TYPE.FOLLOW||a===h.a.SCENE_TYPE.RECOMMEND||a===h.a.SCENE_TYPE.SHOP)&&1===t.preview,isShareFriendsScene:r===h.a.SHARE_FRIENDS_SCENE,replayNavigateBack:t.replayNavigateBack,pathLotteryId:t.lotteryId,lotteryTeamId:t.lotteryTeamId,isEnterLotteryTeamFromShare:!!t.lotteryTeamId,helpRankPanelShow:a===h.a.SCENE_TYPE.HELP_RANK,rankNickname:t.rankNickname,rankOpenid:t.rankOpenid,rankAvatar:t.rankAvatar}},onUserCaptureScreen:function(){var e=this,t=this;wx.onUserCaptureScreen((function(){var o=e.data.rtxName||"";if(o){if(e.logWarn("onUserCaptureScreen",o),t.addReportMMData({actionType:4,subActionType:38,rtxName:o}),e.data.isShowCaptureTips)return;e.data.isShowCaptureTips=1,p.a.tipsGotIt({title:"截屏行为已被记录",content:"注意内容保密。截屏、录屏、复制等传播内容的行为都是禁止的。"})}}))},reportEnterRoom:function(){if(this.data.isForbidReportEnter)this.data.isForbidReportEnter=!1;else{this.data.isBgMeeting||this.setData({watchPvTotal:this.data.watchPvTotal+1});var e={actionType:1,subActionType:1,livePlayStatus:"start",reserves:Date.now()};this.addReportMMData(e),this.setSystemTriggerBarrage("enter","进入直播间",e)}},setSystemTriggerBarrage:function(e,t,o){var a=this,i=this.getCurrentUserInfo(),r="";i&&i.nickname&&(r={avatar:i.avatar||"",nickname:i.nickname||"",openid:i.openid,content:t,type:e,disable_auto_reply:"enter"===e&&this.data.disableAutoReply?1:0}),l.a.setSystemTriggerBarrage(m(m({},this.getReqBase()),{},{action:e,content:r,report_data:this.getReportData(o)})).then((function(t){if(r&&t.msg_id&&a.setData({addSystemTriggerBarrage:m(m({},r),{},{msg_id:t.msg_id})}),"enter"===e&&t.auto_reply){var o=t.auto_reply&&t.auto_reply.content||"";a.setData({isShowAutoReplySettingBtn:!0,autoReply:o,autoReplyType:"welcome"})}})).catch((function(e){}))},onShareAppMessage:function(e){var t=this;this.logInfo("[onShareAppMessage]",e),this.setData({isOnShare:!0,showPushComment:!1,isForbidReportEnter:!0});var o={actionType:3,subActionType:8,reserves:"menu"===e.from?1:2};this.addReportMMData(o),this.setSystemTriggerBarrage("share","分享直播",o);var a=this.data,i=a.roomAppid,r=a.roomId,n=a.roomTitle,s=a.anchorImg,c=a.curOpenid,d=a.curLiveStatusCode,g=a.lotteryId,f=a.lotteryTeamMembers,_=a.isLotteryOpen,y=a.helpRankStatus,v=a.helpRankLeftTime,S=a.helpRankIsAllowStaff,I=a.isAudienceRole,T=e.target&&e.target.id,R=("lottery-team-share"===T||f.find((function(e){return e.openid===c})))&&!_,E="";return R?(E="快加入我的队伍一起抽奖，中奖后人人有份。","lottery-team-share"!==T&&this.setData({isNotLotteryTeamShare:!0}),this.addReportMMData({actionType:4,subActionType:51,reserves:"menu"===e.from?1:2}),wx.setStorageSync("isOnShare-".concat(i,"-").concat(r,"-").concat(g),!0)):1===y&&v&&v>0&&(d===h.a.LIVE_STATUS.LIVE||d===h.a.LIVE_STATUS.PAUSE||d===h.a.LIVE_STATUS.ERROR)&&(S||!S&&I)?(E="我正在参与助力活动，观看直播助我上榜",this.addReportMMData({actionType:4,subActionType:53,reserves:"menu"===e.from?1:2})):E=d===h.a.LIVE_STATUS.NOT_START?"即将直播：".concat(n):d===h.a.LIVE_STATUS.END||d===h.a.LIVE_STATUS.REPLAY?n:"正在直播：".concat(n),u.a.compareVersion(this.data.systemInfo.SDKVersion,"2.12.0")>-1?(this.logInfo("分享基础库大于 2.12.0"),new Promise((function(e){("share-panel"===T?l.a.sharePromise:l.a.getShareImgUrl(m(m({},t.getReqBase()),{},{content:{pv:t.data.watchPvTotal,like:t.data.likeTotal,is_team:R?1:0}}))).then((function(o){var a=o.share_img;1===y&&v&&v>0&&(d===h.a.LIVE_STATUS.LIVE||d===h.a.LIVE_STATUS.PAUSE||d===h.a.LIVE_STATUS.ERROR)?S?(l.a.reportRank(m({},t.getReqBase())).then((function(e){t.logInfo("onShareAppMessage Request.reportRank res: ",e)})).catch((function(e){t.logError("onShareAppMessage Request.reportRank err: ",e)})),t.getUserInfo().then((function(o){e({title:E,params:t.getShareArgs(o),imageUrl:a})})).catch((function(){e({title:E,params:t.getShareArgs(),imageUrl:a})}))):l.a.getUserRole(m({},t.getReqBase())).then((function(o){t.logInfo("onShareAppMessage 获取用户角色 succ",o),o&&o.role_list&&0===o.role_list.length?(t.setData({isAudienceRole:!0}),l.a.reportRank(m({},t.getReqBase())).then((function(e){t.logInfo("onShareAppMessage Request.reportRank res: ",e)})).catch((function(e){t.logError("onShareAppMessage Request.reportRank err: ",e)})),t.getUserInfo().then((function(o){e({title:E,params:t.getShareArgs(o),imageUrl:a})})).catch((function(){e({title:E,params:t.getShareArgs(),imageUrl:a})}))):(t.setData({isAudienceRole:!1}),p.a.tipsSimple("工作人员分享行为不计入助力榜，且无法为他人助力"),e({title:E,params:t.getShareArgs(),imageUrl:a}))})).catch((function(){e({title:E,params:t.getShareArgs(),imageUrl:a})})):e({title:E,params:t.getShareArgs(),imageUrl:a})})).catch((function(o){t.logError("分享出错了呀",o),t.getUserInfo().then((function(o){e({title:E,params:t.getShareArgs(o),imageUrl:s})})).catch((function(){e({title:E,params:t.getShareArgs(),imageUrl:s})}))}))}))):(this.logInfo("分享基础库小于 2.12.0"),{title:E,params:this.getShareArgs(),imageUrl:s})},onShareTimeline:function(e){var t=this;this.logInfo("[onShareTimeline]",e),this.setData({isOnShare:!0,showPushComment:!1}),this.addReportMMData({actionType:3,subActionType:8,reserves:"menu"===e.from?1:2,shareChannel:2});var o=this.data,a=o.roomAppid,i=o.roomId,r=o.roomTitle,n=o.anchorImg,s=o.curOpenid,c=o.userInfo,u=o.curLiveStatusCode,d=o.lotteryId,g=o.lotteryTeamMembers,f=o.isLotteryOpen,_=o.helpRankStatus,y=o.helpRankLeftTime,v=o.helpRankIsAllowStaff,S=o.isAudienceRole,I=(e.target&&e.target.id,"");return g.find((function(e){return e.openid===s}))&&!f?(I="快加入我的队伍一起抽奖，中奖后人人有份。",this.setData({isNotLotteryTeamShare:!0}),this.addReportMMData({actionType:4,subActionType:52,reserves:"menu"===e.from?1:2}),wx.setStorageSync("isOnShare-".concat(a,"-").concat(i,"-").concat(d),!0)):1===_&&y&&y>0&&(u===h.a.LIVE_STATUS.LIVE||u===h.a.LIVE_STATUS.PAUSE||u===h.a.LIVE_STATUS.ERROR)&&(v||!v&&S)?(I="我正在参与助力活动，观看直播助我上榜",this.addReportMMData({actionType:4,subActionType:54,reserves:"menu"===e.from?1:2})):I=u===h.a.LIVE_STATUS.NOT_START?"即将直播：".concat(r):u===h.a.LIVE_STATUS.END||u===h.a.LIVE_STATUS.REPLAY?r:"正在直播：".concat(r),l.a.getUserRole(m({},this.getReqBase())).then((function(e){t.logInfo("onShareTimeline 获取用户角色 succ",e),e&&e.role_list&&0===e.role_list.length?t.setData({isAudienceRole:!0}):(t.setData({isAudienceRole:!1}),p.a.tipsSimple("工作人员分享行为不计入助力榜，且无法为他人助力"))})),1===_&&y&&y>0&&(u===h.a.LIVE_STATUS.LIVE||u===h.a.LIVE_STATUS.PAUSE||u===h.a.LIVE_STATUS.ERROR)?(l.a.reportRank(m({},this.getReqBase())).then((function(e){t.logInfo("onShareTimeline Request.reportRank res: ",e)})).catch((function(e){t.logError("onShareTimeline Request.reportRank err: ",e)})),{title:I,query:this.getShareArgs(c),imageUrl:n}):{title:I,query:this.getShareArgs(),imageUrl:n}},cancelPriorPlayerPerpare:function(e){this.data.isPriorPlayerPerpare&&(this.logInfo("[cancelPriorPlayerPerpare] 被调用",{curVal:this.data.isPriorPlayerPerpare,source:e}),console.warn("[preloadNextPageView] cancelPriorPlayerPerpare handleRoomStaticInfo",e),"player2007"===e?(this.performanceData.isPriorPlayer=1,this.addReportMMData({actionType:5,subActionType:10,reserves:1,reserves1:this._priorPlayerTime||0})):"hitBottomTactics"===e&&(this.reportPerformance("HIT_BOTTOM_TACTICS",1,"pluginVersion"),this.addReportMMData({actionType:5,subActionType:10,reserves:2,reserves1:this._priorPlayerTime||0})),this.timer.cancelPriorPlayerPerpare&&(clearTimeout(this.timer.cancelPriorPlayerPerpare),this.timer.cancelPriorPlayerPerpare=null),this.setData({isPriorPlayerPerpare:!1}),this._handleRoomInfoResps())},getRoomSimpleInfo:function(){var e=this;this.performanceData.simpleRequst_start=Date.now(),l.a.getRoomSimpleStaticInfo(this.getReqBase()).then((function(t){if(e.pageLifeStatus&&"onUnload"!==e.pageLifeStatus){console.warn("[preloadNextPageView getSimpleInfo res]",t),e.performanceData.simpleRequst_end=Date.now(),e._innerGetSimpeInfo="succ";try{e._handleRoomSimpleInfo(t)}catch(t){e.logError("[iveManger] [getRoomSimpleInfo] logic error",t),e.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}}})).catch((function(t){if(e.pageLifeStatus&&"onUnload"!==e.pageLifeStatus){e._innerGetSimpeInfo="fail";var o=t&&(+t.ret||+t.err_code)||t.errMsg&&+t.errMsg.split(":")[2],a=h.a.ROOM_ERROR_WORDING[o];a||(a=h.a.ROOM_ERROR_WORDING.DEFAULT,e._innerTipsSimpleReqRetry?p.a.tipsSimple("重试失败，请检查网络"):(e._innerTipsSimpleReqRetry=1,"onLoad"!==e.pageLifeStatus&&"onShow"!==e.pageLifeStatus||p.a.tipsRetry(a,(function(){e.getRoomSimpleInfo()})))),e.logInfo("[getRoomSimpleInfo] error",a),e.setData({isHideLiveRoom:!0,roomErrorWording:a})}}))},getRoomStaticInfo:function(){var e=this;console.warn("[preloadNextPageView getRoomStaticInfo]"),l.a.getRoomStaticInfo(m(m({},this.getReqBase(!0)),{},{osVersion:this.data.isAndroid||this.data.isIos?1:"",clientVersion:this.data.systemInfo.version})).then((function(t){e.pageLifeStatus&&"onUnload"!==e.pageLifeStatus&&(console.warn("[preloadNextPageView getRoomStaticInfo res]",t),e._innerGetRoomStaticInfoStatus="succ",e._priorPlayerTime=t.prior_player_time||0,e._priorPlayerType=t.prior_player_end_type||1,e._priorPlayerTime&&e.data.isPriorPlayerPerpare?(e.logInfo("[getRoomStaticInfo] succ 但需要等player",{priorPlayerTime:e._priorPlayerTime}),e._innerGetRoomStaticInfoResp=t,clearTimeout(e.timer.cancelPriorPlayerPerpare),e.timer.cancelPriorPlayerPerpare=setTimeout((function(){e.cancelPriorPlayerPerpare("hitBottomTactics")}),e._priorPlayerTime)):(e.cancelPriorPlayerPerpare("hitBottomTactics"),e.handleRoomStaticInfo(t)),e.getRoomDynamicInfo())})).catch((function(t){e.pageLifeStatus&&"onUnload"!==e.pageLifeStatus&&(e._innerGetRoomStaticInfoStatus="fail",e.logError("[getRoomStaticInfo] error",{err:t,simpleRet:e._innerGetSimpeInfo}),e.cancelPriorPlayerPerpare("hitBottomTactics"),"succ"!==e._innerGetSimpeInfo||"onLoad"!==e.pageLifeStatus&&"onShow"!==e.pageLifeStatus||p.a.tipsConfirm({title:"数据异常",content:"网络不佳导致数据异常，请允许尝试恢复",confirmText:"重试",cancelText:"结束直播",onConfirm:function(){e.logInfo("[getRoomStaticInfo] 用户点了重试"),e.getRoomStaticInfo()},onCancel:function(){e.logInfo("[getRoomStaticInfo] 用户点了取消，将退出直播间"),e.setData({isHideLiveRoom:!0,roomErrorWording:h.a.ROOM_ERROR_WORDING.DEFAULT,closePictureInPictureMode:!0}),setTimeout((function(){wx.navigateBack({detal:1})}),100)}}))}))},getRoomDynamicInfo:function(){var e=this;this.pageLifeStatus&&"onUnload"!==this.pageLifeStatus&&l.a.getRoomDynamicInfo(this._getRoomDynamicInfoReq()).then((function(t){console.warn("roomDynamicInfo",t),"onLoad"!==e.pageLifeStatus&&"onShow"!==e.pageLifeStatus||(e.logInfo("[liveManger] [action=get_message] succ"),e.data.isPriorPlayerPerpare||"succ"!==e._innerGetRoomStaticInfoStatus?(e.logInfo("[getRoomDynamicInfo] succ 但是还不能执行",{isPriorPlayerPerpare:e.data.isPriorPlayerPerpare,isStaticStatus:e._innerGetRoomStaticInfoStatus}),e._innerGetRoomDynamicInfoResp=t):e._handleRoomDynamicInfoWithStartNext(t))})).catch((function(t){if("onLoad"===e.pageLifeStatus||"onShow"===e.pageLifeStatus){e.logInfo("[liveManger] [action=get_message] error");var o=e._innerSlowLongPolingTime?e._innerSlowLongPolingTime:1e4;e._getRoomDynamicInfoNext(o)}}))},_handleRoomInfoResps:function(){this.logInfo("[_handleRoomInfoResps] 被调用"),this.data.isPriorPlayerPerpare||(this._innerGetRoomStaticInfoResp?(this.logInfo("[_handleRoomInfoResps] 处理静态接口"),console.warn("[preloadNextPageView] cancelPriorPlayerPerpare handleRoomStaticInfo"),this.handleRoomStaticInfo(this._innerGetRoomStaticInfoResp),this._innerGetRoomStaticInfoResp=null,this._innerGetRoomDynamicInfoResp&&(this.logInfo("[_handleRoomInfoResps] 处理轮询接口"),console.warn("[preloadNextPageView] cancelPriorPlayerPerpare handleRoomDynamicInfo"),this._handleRoomDynamicInfoWithStartNext(this._innerGetRoomDynamicInfoResp),this._innerGetRoomDynamicInfoResp=null)):this.logInfo("[_handleRoomInfoResps] 静态接口尚未返回"))},_handleRoomSimpleInfo:function(e){var t=this._handlePlayUrl(e.play_url_list||[]),o=t.isM3u8,a=t.livePlayUrl,i=t.livePlay264Url,r=+e.live_status;r===h.a.LIVE_STATUS.END||r===h.a.LIVE_STATUS.REPLAY?(this.logInfo("[simple] 拿到是回放、结束状态"),this.setData({roomImg:e.room_img,orignIsPushStream:!!+e.type,screenType:this.data.screenType?this.data.screenType:+e.type?"vertical":"",videoWidth:+e.video_width,videoHeight:+e.video_height}),this.getReplayUrl()):(this.logInfo("[simple] 非结束状态 设置数据"),this.setData({curLiveStatusCode:r,isM3u8:o,roomImg:e.room_img,livePlayUrl:a,livePlay264Url:i,orignIsPushStream:!!+e.type,screenType:this.data.screenType?this.data.screenType:+e.type?"vertical":"",videoWidth:+e.video_width,videoHeight:+e.video_height},!0),this.scaleLivePlayer(this.data.videoWidth,this.data.videoHeight),this.performanceData.seturl_start=Date.now()),r!==h.a.LIVE_STATUS.LIVE&&(this.performanceData.not_report=1,this.logInfo("[simple] 不是直播中,取消优先准备player",Date.now()),this.cancelPriorPlayerPerpare("notLiving"))},_getRoomDynamicInfoReq:function(){var e=0;this.data.preWatchRecordTime>0&&(e=Math.round((Date.now()-this.data.preWatchRecordTime)/1e3),e=Math.min(e,10)),this.data.preWatchRecordTime=Date.now();var t=this.data.allCommentList||[],o=t[0]||{},a=t[t.length-1]||{},i=o.official||isNaN(o.msgId)?0:o.msgId,r=a.official||isNaN(a.msgId)?0:a.msgId,n=a.timestamp?a.timestamp:0;+r>1597129930&&(r=0);var s=this._isNotFirstDynamicInfoRequest;this._isNotFirstDynamicInfoRequest=!0;var c=this.data.isRoomCommentClose||this.data.hideComment||this.data.isCommentBan||this.data.isGlobalCommentBan,l=this.data.curLiveStatusCode===h.a.LIVE_STATUS.END||this.data.curLiveStatusCode===h.a.LIVE_STATUS.REPLAY?0:1,p={comment:!s||c?0:l,last_comment_id:r,last_comment_time:n,after_msg_id:i,anchor_nudge_audience_version:this.data.anchorNudgeAudienceVersion,audience_nudge_audience_version:this.data.audienceNudgeAudienceVersion,audience_nudge_anchor_version:this.data.audienceNudgeAnchorVersion,barrage:l,room_sys_msg_version:this.data.roomSysMsgVersion,global_sys_msg_version:this.data.globalSysMsgVersion,good_version:this.data.goodsVersion,push_version:this.data.goodsPushVersion,coupon_push_version:this.data.couponPushVersion,coupon_ids:0,lottery_version:this.data.lotteryVersion,lottery_id:this.data.lotteryId,watch_time_increment:e,plugin_version:this.data.pluginVersion,notice_version:this.data.noticeInfo&&this.data.noticeInfo.msg_id||0,comm_barrages_version:this.data.maxBarrageMsgid};"RTC"!=this.store.data.playerMode&&(p.bitrate_level=this.data.bitrateLevel),this.logInfo("[liveManger] [action=get_message] req-content",m({},p));var u={actionType:1,subActionType:2,reserves:Date.now(),count:1,watchTime:e},d=this.report&&this.report.getLiveReportConfig(u);return m(m({},this.getReqBase(!0)),{},{content:p,report_data:{data_list:[d]}})},_getRoomDynamicInfoNext:function(e){var t=this;e||(e=5e3),this.data.curLiveStatusCode!==h.a.LIVE_STATUS.EXPIRE&&(this.timer.getRoomDynamicInfo&&clearTimeout(this.timer.getRoomDynamicInfo),this.setData({longPollingTime:e}),this.logInfo("[liveManger] longPollingTime interval",e),this.timer.getRoomDynamicInfo=setTimeout((function(){"onLoad"===t.pageLifeStatus||"onShow"===t.pageLifeStatus?t.getRoomDynamicInfo():t.logInfo("[liveManger] 页面被隐藏停止轮询")}),e),this.store.data.micPanelMode==h.a.MIC_PLAYER_MODE.APPLYING&&(null==this._getMessageTimes?this._getMessageTimes=0:this._getMessageTimes+1>=h.a.REPORT_LINK_MIC_SCORE_INTERVAL?(l.a.reportLinkMicScore(m(m({},this.getReqBase()),{},{score:this.store.data.linkMicScore})).then((function(e){})).catch((function(e){})),this._getMessageTimes=0):this._getMessageTimes++))},_handleStaticFuncFlag:function(e){if(isNaN(e))return{};var t=h.a.FUNC_FLAG,o=this.data.systemInfo||{};return{funcFlag:e,hideLike:(e&t.LIKE)===t.LIKE,hideStore:(e&t.STORE)===t.STORE,hideComment:(e&t.COMMENT)===t.COMMENT,hideReplay:(e&t.REPLAY)!==t.REPLAY,hideKf:(e&t.KF)!==t.KF||u.a.compareVersion(o.SDKVersion,"2.11.2")<0||this.data.isPC,hideShare:(e&t.SHARE)===t.SHARE,hideNudge:(e&t.NUDGE)===t.NUDGE,coverFuzzy:(e&t.COVER_FUZZY)===t.COVER_FUZZY}},_handleDynamicFuncFlag:function(e){if(isNaN(e))return{};var t=h.a.FUNC_FLAG,o=this.data.systemInfo||{};return{funcFlag:e,hideReplay:(e&t.REPLAY)!==t.REPLAY,hideKf:(e&t.KF)!==t.KF||u.a.compareVersion(o.SDKVersion,"2.11.2")<0||this.data.isPC,hideShare:(e&t.SHARE)===t.SHARE,anchorOpenLinkMic:(e&t.LINKMIC)===t.LINKMIC}},handleRoomStaticInfo:function(e){try{var t=e.openid||"";t||this.logError("[liveManger] roomStaticInfo no curOpenid",{roomId:this.data.roomId,roomAppid:this.data.roomAppid,time:Date.now()}),this.createLivePlayId(t);var o=this.data.closePictureInPictureMode||!+e.is_min_window||this.data.isPC,a={};["func_flag","weapp_name","weapp_img","anchor_name","anchor_img","room_title","room_img","is_subscribe","is_government","rtx_name","home_page","slow_interval","is_attention"].forEach((function(t){0===t.indexOf("is_")||0===t.indexOf("show_")?a[u.a.toHump(t)]=e[t]?1:0:e.hasOwnProperty(t)&&(a[u.a.toHump(t)]=e[t])})),a.weappImg||(a.weappImg=h.a.DEFAULT_AVATAR),a.showFollowV2=e.follow_msg_info&&e.follow_msg_info.show_follow_v2,a.isRecommendShow=e.follow_msg_info&&e.follow_msg_info.is_recommend_show;var i=this._handleStaticFuncFlag(a.funcFlag),r=this._handleFallback(e.fallback_cfg),n=this._hanleRoomHelperInfo(e.role),s=this._handleRoomPreviewInfo(e.preview),c="";e.play_url_list&&e.play_url_list.forEach((function(e){12==e.type&&(c=e.url)}));var l=this._handleGrayInfo(e.gray_strategy_info,!0),p=1;e.wxalive_storage&&void 0!==e.wxalive_storage.wifi_tip&&(p=+e.wxalive_storage.wifi_tip),void 0!==l.isUseNewCommentCount&&(l.isUseNewCommentCount=l.isUseNewCommentCount&&!e.low_phone),this.setData(m(m(m(m(m({userAvatarDropRate:r},n),a),i),{},{wifiTipsFlag:p,roomStartTime:+e.start_time,roomEndTime:+e.end_time,diffServerTime:e.timestamp-Math.round(Date.now()/1e3),isBgMeeting:+e.room_type===h.a.ROOM_TYPE.BG_MEETING?1:0,orignIsPushStream:!!e.type,screenType:this.data.screenType?this.data.screenType:+e.type?"vertical":"",curOpenid:t,anchorOpenid:e.anchor_openid,closePictureInPictureMode:o,jumpExtraData:{room_id:this.data.roomId,openid:e.openid||""},isLowPhone:!!e.low_phone,realTimePlayUrl:c},l),s)),this.store.setDataNoDiff({roomStaticInfo:e}),this.store.data.isTestWebSocket?this.logInfo("websocket灰度开关打开"):this.logInfo("websocket灰度开关关闭")}catch(e){this.logInfo("[handleRoomStaticInfo] logic error",e)}},_handlePlayUrl:function(e){var t=e.find((function(e){return e.type===h.a.PLAY_URL_TYPE.HTTP_M3U8})),o=e.find((function(e){return e.type===h.a.PLAY_URL_TYPE.HTTPS_FLV_H265})),a=e.find((function(e){return e.type===h.a.PLAY_URL_TYPE.HTTPS_FLV}));return t?{livePlayUrl:t.url,livePlay264Url:a.url,isM3u8:!0}:o&&!this.data.isWindows?{livePlayUrl:o.url,livePlay264Url:a.url,isM3u8:!1}:{livePlayUrl:a.url,livePlay264Url:a.url,isM3u8:!1}},_handleNoticeInfo:function(e){if(!e.notice_msg)return{};var t=e.notice_msg;if(!t.list||!t.list.length)return{};if(!(t=t.list[0]).msg_id)return{};var o=this.store.data.cacheCloseNoticeMsgIdList||[],a=this.store.data.officeNoticeMsgIdList||[];try{var i=JSON.parse(t.msg_content);if(2==i.type&&o.indexOf(t.msg_id)>=0)return{};if(1==i.type&&a.indexOf(t.msg_id)>=0)return{};if(i.begin_time>e.timestamp||i.end_time<e.timestamp)return{};if(2==i.type&&o.push(t.msg_id),1==i.type){if(this.store.data.showNoticeToptips&&2==this.store.data.noticeInfo.type&&this.store.data.noticeInfo.end_time>e.timestamp&&this.store.data.noticeInfo.begin_time<e.timestamp)return{};a.push(i.msg_id)}return{noticeInfo:m(m({},i),{},{msg_id:t.msg_id}),cacheCloseNoticeMsgIdList:o,showNoticeToptips:!0,officeNoticeMsgIdList:a}}catch(e){return console.error("_handleNoticeInfo err",e),{}}},_isCheckRoomEndStatus:function(e,t,o){return this.logInfo("_isCheckRoomEndStatus",{cur:e,pre:t,hide:o}),e===h.a.LIVE_STATUS.END||e===h.a.LIVE_STATUS.REPLAY?""===t?o?h.a.LIVE_STATUS.END:this.data.isAutoReplay?h.a.LIVE_STATUS.REPLAY:h.a.LIVE_STATUS.END:t===h.a.LIVE_STATUS.REPLAY?o?(p.a.tipsGotIt({title:"直播回放已被主播关闭，无法继续观看"}),h.a.LIVE_STATUS.END):h.a.LIVE_STATUS.REPLAY:e:e},_isCheckRoomExpire:function(e){var t=this.data.roomEndTime||0,o=this.getServerTime()||0;return!!(e===h.a.LIVE_STATUS.NOT_START&&t&&o&&o>t)&&(this.logWarn("[轮询] 该直播已删除",{end:t,serverTime:o}),!0)},_hanleRoomHelperInfo:function(e){var t=this.data.userRoleType,o=e&&e.role_type||h.a.USER_TYPE.NORMAL_USER,a="";return o===h.a.USER_TYPE.ROOM_HELPER?(a=e.role_nickname,this.data.isHideTipsRoomHelper||(p.a.tipsGotIt({title:"当前身份为小助手“".concat(a,"”")}),this.setData({isHideTipsRoomHelper:!0}))):t===h.a.USER_TYPE.ROOM_HELPER&&(this.setData({isHideTipsRoomHelper:!1}),p.a.tipsGotIt({title:"小助手身份已被移除"})),{userRoleType:o,roomHelperNickname:a,isRoomHelper:o===h.a.USER_TYPE.ROOM_HELPER||o===h.a.USER_TYPE.SUPERMAN}},_handleTips:function(e,t){if(!t||0===t.length)return"";var o=t[t.length-1],a=this.getServerTime();return e.status_code!==h.a.LIVE_STATUS.END&&a<=o.expire_time?(this.logInfo("[_handleTips]",m(m({},o),{},{time:a})),o.tip_word):""},_handleLiveDuration:function(e){if(!(e&&e.live_time&&e.live_time.finish_time&&e.live_time.start_time))return"-";var t=e.live_time.finish_time-e.live_time.start_time;return isNaN(t)||!t?"-":u.a.formatDuration(t)},_handleLiveData:function(e){var t=this;e=e||{};var o=["watch_pv","comment_pv","like","click_pv","shara_pv","goods_stat_list"],a={};return Object.keys(e).forEach((function(i){if(o.includes(i)){var r=u.a.toHump(i),n=e[i]||0,s=t.data[r+"Total"]||0;"like"===i&&(a.likeChangeCount=s?n-s:0),a[r]=e[i]||0,t.data.isBgMeeting&&"watch_pv"===r?a[r+"Total"]=n:a[r+"Total"]=Math.max(s,n)}})),a},_handleFallback:function(e){return e&&e.user_avatar_drop_rate||0},_handleSwitchUrl:function(e){var t=e.auto_bitrate_url||"",o=e.force_bitrate_url||"",a=!t||o&&o<t?o:t,i=this.data.livePlayUrl||"";return a?i.substr(0,i.indexOf("?"))===a.substr(0,a.indexOf("?"))?i:(this.performanceData.isSwitchUrl=1,this.logInfo("switchBitrateUrl",{switchBitrateUrl:a,oldUrl:i,autoBitrateUrl:t,forceBitrateUrl:o}),a):i},_handleRoomDynamicInfoWithStartNext:function(e){if(("onLoad"===this.pageLifeStatus||"onShow"===this.pageLifeStatus)&&!this.data.isHideLiveRoom){try{this._handleRoomDynamicInfo(e)}catch(e){this.logError("[liveManger] handleRoomDynamicInfo logic err",e)}var t=e.settings&&+e.settings.fast_interval||5,o=e.settings&&+e.settings.slow_interval||10;5===t&&10===o||this.logInfo("roomDynamicInfo.settings",{fastInterval:t,slowInterval:o}),this._innerFastLongPollingTime=Math.max(1e3*t,1e3),this._innerSlowLongPolingTime=Math.max(1e3*o,1e4),this._getRoomDynamicInfoNext(this._innerFastLongPollingTime)}},_handleRoomDynamicInfo:function(e){this._hasHandleRoomDynamicInfo||(console.warn("[preloadNextPageView] _handleRoomDynamicInfo"),this._hasHandleRoomDynamicInfo=!0);var t=e.live_info||{};if(0!==Object.keys(t).length)if(t.status_code&&!isNaN(t.status_code)){var o=+t.status_code;if(this._isCheckRoomExpire(o))return clearTimeout(this.timer.getRoomDynamicInfo),void this.setData({isHideLiveRoom:!0,curLiveStatusCode:h.a.LIVE_STATUS.EXPIRE,roomErrorWording:"该直播已删除"});var a=t.hasOwnProperty("func_flag")?t.func_flag:null,i=this._handleDynamicFuncFlag(a);void 0===this._innerPreFuncFlag?this._innerPreFuncFlag=a:this._innerPreFuncFlag!==a&&this.logInfo("[轮询] funcFlagInfo",{pre:this._innerPreFuncFlag,cur:a,info:i}),this._innerPreFuncFlag=a,o=this._isCheckRoomEndStatus(o,this.data.curLiveStatusCode,i.hideReplay),this.logInfo("[轮询] 处理后 curLiveStatusCode",o);var r=this._hanleRoomHelperInfo(e.role),n=this._handleLiveData(e.stat),s=this._handleSwitchUrl(e.bitrate_info||{});"RTC"==this.store.data.playerMode&&(s=this.store.data.livePlayUrl);var c=e.activity_info||{};o!==h.a.LIVE_STATUS.LIVE&&(c.is_show=!1);var l=this._handleFallback(e.fallback_cfg),p=this._handleNoticeInfo(e),u=this._handleGrayInfo(e.gray_strategy_info);void 0!==u.isUseNewCommentCount&&(u.isUseNewCommentCount=u.isUseNewCommentCount&&!this.data.isLowPhone),this.setData(m(m(m(m(m({diffServerTime:e.timestamp-Math.round(Date.now()/1e3),curLiveStatusCode:o,showReplay:!this.data.showRecord&&o===h.a.LIVE_STATUS.REPLAY,isUserBan:!!e.is_ban&&2==(2&e.ban_flag),activityInfo:c,lotteryParticipateNum:e.lottery_size||0,tips:this._handleTips(t,t.tips),userAvatarDropRate:l,livePlayUrl:s,liveDuration:this._handleLiveDuration(t)},n),r),i),u),p)),this.store.setDataNoDiff({roomDynamicInfo:e}),this.data.hideReplay||this.data.isGetReplayUrl||o!==h.a.LIVE_STATUS.END||this.getReplayUrl()}else this.logError("[handleRoomDynamicInfo] 没有房间状态");else this.logError("[handleRoomDynamicInfo] live_info",e.live_info)},getReplayUrl:function(){var e=this;this.pageLifeStatus&&"onUnload"!==this.pageLifeStatus&&(this.data.isGetReplayUrl||this._innerGetReplayIng||(this._innerGetReplayIng=1,l.a.getReplayUrl(m(m({},this.getReqBase()),{},{content:{offset:0,limit:h.a.REPLAY_LIMIT}})).then((function(t){if(e.pageLifeStatus&&"onUnload"!==e.pageLifeStatus){e._innerGetReplayIng=0;var o=[],a=t.MediaInfoSet;a&&a.forEach((function(e){var t=e.BasicInfo&&e.BasicInfo.MediaUrl||"";t.includes("m3u8")&&o.push(t)}));var i=!(e.data.isAutoReplay&&!e.data.hideReplay);e.logInfo("getReplayUrl isEnd",i),o.length>0?e.setData({curLiveStatusCode:i?h.a.LIVE_STATUS.END:h.a.LIVE_STATUS.REPLAY,showReplay:!i&&!e.store.data.showRecord,replayUrlList:o,isGetReplayUrl:!0,pictureInPictureMode:i?"":["push","pop"]}):e.setData({curLiveStatusCode:h.a.LIVE_STATUS.END,showReplay:!1,isGetReplayUrl:!1})}})).catch((function(t){e.pageLifeStatus&&"onUnload"!==e.pageLifeStatus&&(e._innerGetReplayIng=0,e.logError("[liveManger] 获取回放地址失败",t),e.setData({curLiveStatusCode:h.a.LIVE_STATUS.END,isGetReplayUrl:!1}),e.reportPerformance("LOGIC_ERROR",1,"pluginVersion"),"onLoad"!==e.pageLifeStatus&&"onShow"!==e.pageLifeStatus||e.getReplayUrl())}))))},setPageOrientation:function(e){var t=this,o=e||("portrait"===this.data.orientation?"landscape":"portrait");this.logInfo("[liveManger] setPageOrientation getInto",{orientation:o}),this.setData({isClearScreenWithPageOrientation:!0}),p.a.setPageOrientation(o).then((function(){t.logInfo("[liveManger] wxapi.setPageOrientation succ",{orientation:o}),t.setData({orientation:o,isPushStream:!0,screenType:"portrait"===o?"vertical":"horizontal",isClearScreenWithPageOrientation:!1})})).catch((function(e){t.logError("[liveManger] wxapi.setPageOrientation err",{err:e,orientation:o}),t.setData({isClearScreenWithPageOrientation:!1})}))},_testCreateWxaParams:function(e){},handleWxaParams:function(e){},scaleLivePlayer:function(e,t){if(!(e<=0||t<=0)){var o=this.data,a=o.videoWidthScale,i=o.videoHeightScale,r=o.isPushStream,n=o.isHorizontalPC,s=o.isIpad,c=o.systemInfo;if(a!=e||i!=t){this.logInfo("videoWidth: ".concat(e,", videoHeight: ").concat(t,", videoWidthScale: ").concat(a,", videoHeightScale: ").concat(i));var l=1,h=c.windowWidth,p=c.windowHeight;if(!r&&!n&&!s){if(0==p||0==h)return;var d=e/t;l=h/p<d?u.a.ceil(p/(h/d),3):u.a.ceil(h/(p*d),3)}this.logInfo("scale live player, rate: ".concat(l,", window: ").concat(h," * ").concat(p,", video: ").concat(e," * ").concat(t)),this.setData({videoWidthScale:e,videoHeightScale:t,scaleRate:l,useContain:!0})}}},getShareArgs:function(e){var t=this.data,o=t.curOpenid,a=t.roomId,i=t.roomAppid,r=t.customParams,n=t.openShareTicket,s=t.closePictureInPictureMode,c=t.lotteryId,l=t.lotteryTeamId,h=t.lotteryTeamMembers,p=t.helpRankStatus,u="room_id=".concat(a,"&room_appid=").concat(i,"&type=1&share_openid=").concat(o,"&custom_params=").concat(r,"&close_picture_in_picture_mode=").concat(s?1:0,"&open_share_ticket=").concat(n,"&lottery_id=").concat(c);if(h.find((function(e){return e.openid===o}))&&(u+="&lottery_team_id=".concat(l)),1===p){var d=e||{},m=d.avatar,g=d.nickname,f=d.openid;f&&(u+="&rank_avatar=".concat(m,"&rank_nickname=").concat(g,"&rank_openid=").concat(f))}return u},getUserInfo:function(){var e=this;return new Promise((function(t,o){var a=e.getCurrentUserInfo();if(!a)return e.data.isWxaMode?(console.error("小程序需要使用<button>形式授权"),void o("异常，无法授权")):void p.a.getNativeUserInfo().then((function(o){e.logInfo("[授权] succ",m({},o)),a={avatar:u.a.avatarToSmall(o.avatarUrl),nickname:o.nickName,openid:o.openid||e.data.curOpenid,avatarBig:o.avatarUrl},e.store.data.userInfo=a,t(a),e.addReportMMData({actionType:2,subActionType:1})})).catch((function(t){e.logInfo("[授权] fail",t),o(t),e.addReportMMData({actionType:2,subActionType:2})}));t(a)}))},getCurrentUserInfo:function(){return this.data.userInfo&&this.data.userInfo.openid&&this.data.userInfo.hasOwnProperty("avatar")&&this.data.userInfo.hasOwnProperty("nickname")?this.data.userInfo:null},_handleRoomPreviewInfo:function(e){if(e){var t=e.video_status,o=e.img_url,a=e.text,i=e.type,r=e.video_url,n=e.video_vid;return{previewType:i||0,previewImgUrl:o||"",previewText:a||"",previewVideoUrl:r&&r.url_info&&r.url_info[0].url||"",previewVideoVid:n||-1,previewAuditStatus:t||0}}}},f=o(14),_={isRoomCommentClose:function(){var e=this.data.roomDynamicInfo||this.data.roomStaticInfo;return!(!e||!e.live_info)&&e.live_info.flag===h.a.LIVE_ROOM_FLAG.ROOM_FLAG_BAN_COMMENT},isRoomCommentBan:function(){var e=this.data.roomDynamicInfo||this.data.roomStaticInfo;return!(!e||!e.live_info)&&e.live_info.forbid_flag&h.a.LIVE_FORBID_FLAG.LIVE_FORBID_FLAG_SINGLE_COMMENT},isGlobalCommentBan:function(){var e=this.data.roomDynamicInfo||this.data.roomStaticInfo;return!(!e||!e.live_info)&&e.live_info.forbid_flag&h.a.LIVE_FORBID_FLAG.LIVE_FORBID_FLAG_ALL_COMMENT},commentsHeight:function(){var e=this.data,t=e.screenType,o=e.windowWidth,a=e.windowHeight,i=e.keyboardHeight,r=e.showPushComment,n=e.isPushStream,s=e.showLotteryOper,c=n&&"vertical"!==t||!r||s?0:a-i-305>300?300:a-i-305<53?53:a-i-305,l=a-e.waterMarkBottom;return c?(console.log("普通状态下、有键盘"),c>73?c:73):"horizontal"===t&&l&&this.data.showRecord?(console.log("横屏，无输入评论。横屏，无输入评论"),o/2-75>58?o/2-75:58):"horizontal"===t&&l&&!this.data.showRecord?(console.log("横屏，无输入评论 有抽奖入口 和 拍一拍系统消息或其他系统消息。横屏，无输入评论 有抽奖入口 和 拍一拍系统消息或其他系统消息"),o/2-105>58?o/2-105:58):""},commentsClass:function(){var e=this.data,t=e.screenType,o=e.showHorizontalBtn,a=e.goodsPush,i=e.couponPush,r=e.showPushComment,n=e.isBgMeeting,s=e.curLiveStatusCode,c=e.from,l=e.previewAuditStatus,p=e.previewType,u=e.isReplay,d=(e.roomDynamicInfo,[]);return("player"===c&&s===h.a.LIVE_STATUS.NOT_START&&p>0&&3!==l||s===h.a.LIVE_STATUS.NOT_START&&p>0)&&d.push("comments__with-advance"),"horizontal"===t&&d.push("comments__horizontal"),"horizontal"!==t&&!u&&o&&d.push("comments__vertical"),!a&&!i||r||d.push("comments__with-active"),a&&i&&!r&&d.push("comments__with-extend-active"),n&&d.push("comments__allenLive"),d.join(" ")},commentHasExtendActive:function(){var e=this.data,t=e.goodsPush,o=e.couponPush,a=e.showPushComment;return!(!t||!o||a)},showForbidIcon:function(){return!!this.data.isRoomHelper},showStoreIcon:function(){return!(this.data.curLiveStatusCode===h.a.LIVE_STATUS.END&&!this.data.showRecord)&&(!this.data.fixHideStore&&!this.data.hideStore)}},y=o(12);function v(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,a)}return o}function S(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?v(Object(o),!0).forEach((function(t){i()(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):v(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}var I=S(S({},_),{},{navigationBtn:function(){return this.data.isShareFriendsScene?"shareFriend":this.data.curLiveStatusCode===h.a.LIVE_STATUS.REPLAY||this.data.showRecord?"back":"horizontal"!==this.data.screenType||this.data.isIpad?this.data.isExitMiniprogram?"exit":1===getCurrentPages().length&&this.data.homePage?"goHome":"back":"back"},likeTotalWording:function(){return u.a.getFormatNumer(this.data.likeTotal||0)},watchPvTotalWording:function(){return u.a.getFormatNumer(this.data.watchPvTotal||0)},commentPvTotalWording:function(){return u.a.getFormatNumer(this.data.commentPvTotal||0)},clickPvTotalWording:function(){return u.a.getFormatNumer(this.data.clickPvTotal||0)},sharePvTotalWording:function(){return u.a.getFormatNumer(this.data.sharePvTotal||0)},showLikeIcon:function(){return!((this.data.curLiveStatusCode===h.a.LIVE_STATUS.END||this.data.hideLike)&&!this.data.showRecord)},showMoreIcon:function(){return this.data.curLiveStatusCode!==h.a.LIVE_STATUS.END&&this.data.curLiveStatusCode!==h.a.LIVE_STATUS.FORBID&&!(!this.data.isRoomHelper&&this.data.hideKf&&!this.data.showLinkMicIcon&&!this.data.isShowAutoReplySettingBtn)},showLinkMicIcon:function(){return!this.data.showRecord&&!u.a.isPC()&&!u.a.isDevTools()&&y.a.isWebSocketOpen()&&this.data.isLinkMicOpen&&!this.data.isRoomLinkMicBan&&this.data.anchorOpenLinkMic&&this.data.curLiveStatusCode===h.a.LIVE_STATUS.LIVE},isCaton:function(){return Date.now()/1e3-this.data.lastSwitchBitrateTime<h.a.CATON_RESET_TIME},showCommentIcon:function(){var e=this.data,t=e.from,o=e.hideComment,a=e.screenType,i=e.isAndroid,r=e.curLiveStatusCode,n=e.showRecord;return"player"===t&&!o&&(("horizontal"!==a||!i)&&(!n&&r!==h.a.LIVE_STATUS.FORBID&&r!==h.a.LIVE_STATUS.END&&r!==h.a.LIVE_STATUS.REPLAY))},showSettingIcon:function(){return"pusher"===this.data.from&&(this.data.curLiveStatusCode===h.a.LIVE_STATUS.LIVE||this.data.curLiveStatusCode===h.a.LIVE_STATUS.NOT_START)},showBacktoLiveIcon:function(){var e=this.data,t=e.showVideoDotList,o=e.curLiveStatusCode,a=e.allLiveStatusCode,i=e.showRecord,r=e.isClearScreen;return!(t||o!==a.LIVE&&o!==a.FORBID&&o!==a.PAUSE&&o!==a.ERROR||!i||r)},showRecordListIcon:function(){var e=this.data,t=e.showVideoDotList,o=e.curLiveStatusCode,a=e.allLiveStatusCode,i=e.showRecord,r=e.isClearScreen;return!(t||o!==a.REPLAY&&o!==a.END||!i||r)},isRoomLinkMicBan:function(){var e=this.data.roomDynamicInfo||this.data.roomStaticInfo;return!(!e||!e.live_info)&&0!=(e.live_info.forbid_flag&h.a.LIVE_FORBID_FLAG.LIVE_FORBID_FLAG_LINKMIC)},isLotteryOpen:function(){var e=this.data,t=e.showLotteryCountTime,o=e.lotteryType;return!t&&("result"===o||"result-list"===o||"error"===o)},isHideStorePanelInEnd:function(){return!this.data.curLiveStatusCode||this.data.curLiveStatusCode===h.a.LIVE_STATUS.END&&0===this.data.couponList.length&&0===this.data.goodsList.length},hidePlayerGuide:function(){return this.data.showPushComment||this.data.showStorePanel||this.data.showForbidUserList},pageContainerClass:function(){var e=this.data,t=e.curLiveStatusCode,o=e.isSupportBounding,a=e.isBgMeeting,i=e.isGovernment,r=e.isPushStream,n=e.screenType,s=e.isIPhoneX,c=e.isPC,l=e.isIpad,p=e.isShareFriendsScene,u=e.showRecord,d=e.isLivePlaying,m=[];return!s||p&&t!==h.a.LIVE_STATUS.REPLAY||m.push("live-player__bottom-area-safe"),t===h.a.LIVE_STATUS.LIVE&&d&&m.push("live-player__playing"),t===h.a.LIVE_STATUS.END&&m.push("live-player__end"),t===h.a.LIVE_STATUS.REPLAY&&m.push("live-player__playing live-player__end live-player__replay__container"),i&&m.push("live-player__government"),a&&m.push("live-player__allenLive"),o&&m.push("live-player__support-bounding"),r&&"vertical"===n&&m.push("live-player__push-stream live-player__push-stream__vertical"),r&&"horizontal"===n&&m.push("live-player__push-stream live-player__push-stream__horizontal"),c&&m.push("live-player__pc"),l&&m.push("live-player__ipad"),u&&m.push("live-player__record__container"),this.showCommentIcon||m.push("live-player__no-comments"),m.join(" ")},replayPageContainerClass:function(){var e=this.data,t=e.isGovernment,o=e.isPushStream,a=e.screenType,i=e.isIPhoneX,r=e.showVideoLoading,n=e.isClearScreen,s=e.roomImg,c=[];return i&&c.push("page-live-replay__bottom-area-safe"),o&&"horizontal"===a&&c.push("page-live-replay__horizontal"),o&&(n?c.push("page-live-replay__clean-screen"):c.push("page-live-replay__cancel-clean-screen")),t&&s&&c.push("live-page-cover page-live-replay__government"),r&&c.push("page-live-replay__loading"),c.join(" ")},playingLayerStyle:function(){var e=this.data,t=e.isGovernment,o=e.isPushStream,a=e.screenType,i=e.waterMarkBottom,r=e.systemInfo,n=e.screenVerticalHeight;if(!n||!i)return"";var s=[],c=24.14*Math.max(r.windowWidth,r.screenHeight)/100;c-n/2<8&&(c=8+n/2);var l=c;if(o&&"vertical"===a){if(t)s.push("top: calc((50vh - ".concat(n/2,"px));"));else{var h=i+l-n/2;s.push("top: ".concat(h,"px;"))}s.push("height:"+n+"px;")}return s.join("")},pageCommentAreaClass:function(){var e=this.data,t=e.goodsPush,o=e.showPushComment,a=e.couponPush,i=e.showLikeIcon,r=e.showCommentIcon,n=[];return o?n.push("live-player-room__body__msg-list__with-push-comment"):(t&&n.push("live-player-room__body__msg-list__with-store"),a&&n.push("live-player-room__body__msg-list__with-coupon"),!i&&r&&n.push("live-player-room__body__msg-list__cross")),n.join(" ")},pageCommentAreaStyle:function(){var e=this.data,t=e.screenType,o=e.keyboardHeight,a=e.showPushComment,i=(e.isIphoneX,"horizontal"!==t&&a?o:0);if(i)return"margin-bottom:".concat(i,"px")},pageStoreAreaClass:function(){var e=this.data,t=e.showStorePanel,o=e.hideStore,a=e.screenType,i=e.isClearScreenWithPageOrientation,r=[];return e.isIPhoneX&&r.push("mode__store-list__iphoneX"),"horizontal"===a&&r.push("no-events"),(!t||o||i)&&r.push("component__hidden"),r.join(" ")},forUserListHeight:function(){var e=this.data,t=e.screenType,o=e.windowHeight;return"horizontal"===t?o-70:.5073*o-20},lotteryOperClass:function(){var e=this.data,t=e.lotteryType,o=e.screenType,a=e.curLotteryLuckMen,i=e.lotteryPush,r=e.isClickResultList,n=[];"error"===t&&n.push("lottery-oper__dialog__error"),"unstart"===t&&n.push("lottery-oper__dialog__unstart"),("result-list"===t||r)&&n.push("lottery-oper__dialog__large lottery-oper__dialog__rewardlist");var s=a&&a.length||0;return"result"===t&&0===s&&n.push("lottery-oper__dialog__middle lottery-oper__dialog__noparticipate"),"result"!==t||!i.isParticipate&&0===s||n.push("lottery-oper__dialog__large"),"result"===t&&s>0&&i.isParticipate&&i.isWinLottery&&n.push("lottery-oper__dialog__reward"),"result"===t&&s>0&&i.isParticipate&&!i.isWinLottery&&n.push("lottery-oper__dialog__noreward"),"horizontal"===o&&n.push("lottery-oper__dialog__horizontal"),"vertical"===o&&n.push("lottery-oper__dialog__vertical"),n.join(" ")},isHideRoomBodyContainer:function(){var e=this.data,t=e.curLiveStatusCode,o=e.isClearScreenWithPageOrientation,a=e.showStorePanel,i=e.showForbidUserList,r=e.screenType,n=e.showAttentionPanel,s=e.showVideoDotList,c=e.showRecord,l=e.showOperationPanel;return t===h.a.LIVE_STATUS.NOT_START?a||i||s:t===h.a.LIVE_STATUS.LIVE?o||104===t||s||i&&"horizontal"!==r||l&&"horizontal"!==r:!(t!==h.a.LIVE_STATUS.REPLAY&&!c)&&(o||a&&"horizontal"!==r||s||i&&"horizontal"!==r||n)},hasExtLiveRoom:function(){if(this.data.isPC)return!1;if(this.data.curLiveStatusCode===h.a.LIVE_STATUS.LIVE)return!1;var e=!1;return this.data.profileExtRoomList.forEach((function(t){t.live_status===h.a.LIVE_STATUS.LIVE&&(e=!0)})),e&&this.data.showProfileRedDot}}),T={roomId:"",roomAppid:"",longPollingTime:5e3,type:"",pluginAppid:"wx2b03c6e691cd7370",pluginVersion:u.a.pluginVersion,pluginScene:"",from:"player",isWxaMode:!1,urlPathPrefix:"",customParams:"",openShareTicket:"",isShareFriendsScene:!1,isShowCaptureTips:!1,isShareAppMessageForFakeNative:!1,roomStaticInfo:null,roomDynamicInfo:null,isNameVerify:-1,isPriorPlayerPerpare:!1,curLiveStatusCode:"",allLiveStatusCode:h.a.LIVE_STATUS,roomErrorWording:"",isHideLiveRoom:!1,liveDuration:"",wifiTipsFlag:"",navigationBtn:"",isExitMiniprogram:!1,isAutoReplay:!1,isAuthored:!1,userInfo:{},systemInfo:{},networkType:"",isConfirmUse4G:!1,isM3u8:!1,livePlayUrl:"",livePlay264Url:"",livePlayId:"",isPCRequestFullScreen:!1,roomImg:"",roomTitle:"",weappName:"",weappImg:"",anchorImg:"",anchorName:"",anchorNickname:"",anchorAvatar:"",anchorOpenid:"",curOpenid:"",shareOpenid:"",userType:0,homePage:"",roomStartTime:"",roomEndTime:"",diffServerTime:0,userRoleType:"",roomHelperNickname:"",isRoomHelper:0,rtxName:"",isHideTipsRoomHelper:!1,isUserBan:!1,slowInterval:"",funcFlag:0,hideLike:!1,hideComment:!1,fixHideStore:!1,hideStore:!1,hideReplay:!1,hideKf:!1,hideShare:!1,anchorOpenLinkMic:!1,isRoomLinkMicBan:!1,hideNudge:!1,coverFuzzy:!1,showCommentActionSheet:!1,showGobackHome:!1,showProfileModal:!1,showPushComment:!1,showStorePanel:!1,showForbidUserList:!1,showOperationPanel:!1,showStorePush:!1,showCouponPush:!1,showLotteryCountTime:!1,showLotteryIcon:!1,showEndLotteryIcon:!1,showLotteryOper:!1,showLowVersionFillPhone:!1,fillPhoneLotteryPush:"",showLivePlayer:!0,isLivePlaying:!1,showSharePanel:!1,closePictureInPictureMode:!1,pictureInPictureMode:["push","pop"],isForbidReportEnter:!1,closePictureInPicturePop:!1,isInPictureInPicture:!1,tips:"",playerTips:"",isSubscribe:!1,isAttention:!1,showFollowV2:!1,isRecommendShow:!1,showAttentionGuide:!1,isTipedAttentionGuide:!1,addSystemTriggerBarrage:null,systemTriggerBarrageList:[],barrageMsgIdMap:{},globalSysMsgVersion:0,roomSysMsgVersion:0,pushComment:null,cursorIndex:0,curWriteCommentContent:"",curCommentList:[],allCommentList:[],showEmojiInput:!1,msgIdMap:{},commentScrollIntoView:0,newNotifyCount:0,lotteryVersion:0,isScrollCommentToBottom:!0,historyCommentList:[],recordCommentList:[],recordMsgIdMap:{},recordCacheCommentList:[],isUseNewCommentCount:!1,nudgeList:[],nudgeActivityList:[],anchorNudgeAudienceVersion:0,audienceNudgeAudienceVersion:0,audienceNudgeAnchorVersion:0,userAvatarDropRate:0,lotteryPush:{},lotteryId:0,cacheLotteryId:0,pathLotteryId:0,lotteryType:"",lotteryErrorWording:"",historyLotteryLuckMen:[],curLotteryLuckMen:[],lotteryCountTime:"",leftLotteryTime:0,lotteryParticipateNum:0,isClickViewLotteryResult:!1,lastGetLotteryId:-1,isHistoryLuck:!1,isClickResultList:!1,hasGotLotteryResult:!1,storePanelStatus:h.a.STORE_LIST_STATUS.LOADING,goodsVersion:0,goodsPushVersion:0,couponPushVersion:0,goodsList:[],goodsHotList:[],couponList:[],goodsPush:null,couponPush:null,isTipsCouopnRegion:!1,goodsVideoList:[],goodsLikeList:{},goodsStatList:[],isRenderStorePackup:!1,isPlayVideo:!0,isGetReplayUrl:!1,replayUrl:"",recordUrl:"",showReplay:!1,showRecord:!1,replayUrlList:[],playGoodsRecordId:0,goodsRecordType:"",showVideoDotList:!1,goodsRecordFrom:0,g_replayVideoCurrentTime:0,replayNavigateBack:!1,videoWidth:0,videoHeight:0,videoWidthScale:0,videoHeightScale:0,orignIsPushStream:!1,isPushStream:!1,orientation:"portrait",showHorizontalBtn:!1,screenType:"",screenVerticalHeight:0,showLoading:!0,showVideoLoading:!0,preWatchRecordTime:0,isClearScreen:!1,isClearScreenWithPageOrientation:!1,activityInfo:{},jumpExtraData:{},isGovernment:!1,isBgMeeting:!1,bitrateLevel:0,isOnShare:!1,forbidGroups:[],operateCommentInfo:{},deleteCommentInfo:{},watchPv:0,commentPv:0,like:0,likeChangeCount:0,isLowPhone:!1,isGrayLikeAnimationSync:!1,clickPv:0,sharePv:0,likeNew:0,watchPvTotal:0,commentPvTotal:0,likeTotal:0,clickPvTotal:0,sharePvTotal:0,isShowAutoReplySettingBtn:!1,autoReply:"",autoReplyType:"",isShowAutoReplySettingPanel:!1,isDisableAutoReply:!1,isShowBackArrow:!1,likeTotalWording:0,watchPvTotalWording:0,commentPvTotalWording:0,clickPvTotalWording:0,sharePvTotalWording:0,showLikeIcon:!1,showMoreIcon:!1,showCommentIcon:!1,showSettingIcon:!1,showForbidIcon:!1,showStoreIcon:!1,showBacktoLiveIcon:!1,showRecordListIcon:!1,isLotteryOpen:!1,isHideStorePanelInEnd:!1,hidePlayerGuide:!1,commentHasExtendActive:!1,showLinkMicIcon:!1,pageContainerClass:"",replayPageContainerClass:"",playingLayerStyle:"",pageCommentAreaClass:"",pageStoreAreaClass:"",pageCommentAreaStyle:"",commentsHeight:"",commentsClass:"",forUserListHeight:0,isRoomCommentClose:!1,isRoomCommentBan:!1,isGlobalCommentBan:!1,lotteryOperClass:"",isIPhoneX:!1,isPC:!1,isMac:!1,isWindows:!1,isIos:!1,isIpad:!1,isMobile:!0,isAndroid:!1,isHorizontalPC:!1,isDevTools:!1,isSupportAnimation:!1,keyboardHeight:0,uiStoreListHeight:"",uiEndBlockListHeight:"",uiEndBlockListBottom:"",screenWidth:0,windowHeight:0,windowWidth:0,statusBarHeight:0,waterMarkBottom:0,uiPersonOperationStoreBtnVerticalLeft:0,uiPersonOperationStoreBtnHorizontalLeft:0,showMicPanel:!1,micPanelMode:h.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,linkMicType:0,linkMicScore:0,avatarUrl:"",nickname:"",confirmLeftTime:0,subAnchors:[],playerMode:"live",minCache:1,maxCache:3,linkMicLastTime:0,linkMicLastTimeFormat:"",canAccept:!1,audiencePushUrl:"",audiencePushEnableCamera:!1,audiencePushEnableMic:!0,micBan:!1,playUrlForPusher:"",micTagLeft:-1,micTagTop:-1,linkMicConfirmTimer:null,linkMicLastTimer:null,isLinkMicOpen:!1,isTestWebSocket:!1,realTimePlayUrl:"",showOthersMicTag:!1,othersNickname:"",othersAvatarUrl:"",othersOpenid:"",needConfirm:!0,linkMicRecover:!1,maxBarrageMsgid:0,startLinkMicTimer:!1,hasSendRecoverRequest:!1,anchorCancelInvition:!1,pusherWidth:120,pusherHeight:160,commentTop:300,addLinkMicBarrage:null,lastSwitchBitrateTime:0,isCaton:!1,hasRecoverToInviting:!1,hasSkipFirstLinkMicBarrages:!1,hangUpLinkMicCountTime:0,hangUpCountTimer:null,useContain:!1,isHideRoomBodyContainer:!1,profileExtRoomList:[],hasExtLiveRoom:!1,showProfileRedDot:!0,isNavigateToExtRoom:!1,scaleRate:1,translateX:0,translateY:0,transformDuration:!1,isHideRoomBodyContainer:!1,showNoticeToptips:!1,noticeInfo:{},cacheCloseNoticeMsgIdList:[],officeNoticeMsgIdList:[],showLotteryComplete:!1,showLotteryLoading:!0,isNotLotteryTeamShare:!1,isEnterLotteryTeamFromShare:!1,myLotteryTeamId:0,myLotteryTeamMembers:[],lotteryTeamId:0,lotteryTeamMembers:[],lotteryTeamStatus:"",previewType:0,previewImgUrl:"",previewText:"",previewVideoUrl:"",previewVideoVid:-1,previewAuditStatus:0,showAdvanceDetail:!1,countdownTimeContent:"",isPreviewFullScreen:!1,isHideLotteryOper:!1,rankOpenid:"",rankAvatar:"",rankNickname:"",hasHelpRank:!0,helpRankPanelShow:!1,helpRulePanelShow:!1,helpRankList:[],rankInfo:[],myRankInfo:{},myRankScore:0,helpRankLastFillAddressTime:"",helpRankCountTime:"",helpRankEndTime:"",helpRankGiftList:[],helpRankGiftCount:0,helpRankAwardList:[],helpRankIsAllowStaff:!0,helpRankIsDelete:0,helpRankLastTime:"",helpRankLeftTime:"",helpRankRankId:"",helpRankRedeem:1,helpRankStatus:0,helpRankSuccee:!1,helpRankInviteUV:0,helpRankInviterankUV:0,helpRankInvitedUV:0,helpRankAddress:null,isFillHelpRankAddress:!1,isFillHelpRankPhone:!1,isAudienceRole:!0,firstReportHelpRank:!0};function R(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,a)}return o}function E(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?R(Object(o),!0).forEach((function(t){i()(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):R(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}var P=function(){function e(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};n()(this,e),this.pageThis=t.pageThis,this.data=E(E({},u.a.deepCopy(T)),t.data),this.componentIDMap={pageLivePlayer:"#page-live-player",pageLiveReplay:"#page-live-replay",pageLiveRecord:"#page-live-record",storePanel:"#component-store-list",videoControl:"#component-video-control",couponPush:"#component-coupon-push",goodsPush:"#component-goods-push",barrageList:"#component-barrage-list",personOperation:"#component-person-operation",pushComment:"#component-push-comment",profileCard:"#component-profile-card",profileModal:"#component-profile-modal",subscribeCard:"#component-subscribe-card",commentActionSheet:"#component-comment-action-sheet",comments:"#component-comments",nudgeList:"#component-activity-nudge",endBlock:"#component-end-block",lottery:"#component-lottery",lotteryOper:"#component-lottery-oper",topPanel:"#component-top-player",attentionGuide:"#component-attention-guide",forbidUserList:"#component-forbid-user-list",operatePaster:"#component-operate-paster",noticeToptips:"#component-notice-toptips",micPanelPlayer:"#component-mic-panel-player",micTag:"#component-mic-tag",settingMore:"#component-setting-more",micSystemMsg:"#mic-system-msg",advance:"#component-advance",advanceDetail:"#component-advance-detail",autoReply:"#component-auto-reply",autoReplyPanel:"#component-auto-reply-panel",helpListEntr:"#component-help-list-entr",helpPanel:"#component-help-panel",helpRulePanel:"#component-help-rule-panel"},t.componentIDMap&&Object.assign(this.componentIDMap,t.componentIDMap),this.liveConfig=h.a}return c()(e,[{key:"_getSyncDataAndUpdateStore",value:function(e){var t=this,o=u.a.diffData(this.data,e);if(h.a.STORE_KEY_DIFF_WHITELIST.forEach((function(t){void 0!==e[t]&&(o||(o={}),o[t]=e[t])})),!o)return null;Object.assign(this.data,o);var a={};Object.keys(I).forEach((function(e){a[e]=I[e].bind(t)()}));var i=u.a.diffData(this.data,a);return Object.assign(this.data,i),Object.assign(o,i),u.a.deepCopy(o)}},{key:"setDataNoDiff",value:function(e){Object.assign(this.data,e),this._syncDataToAll(e)}},{key:"setData",value:function(e){var t=this._getSyncDataAndUpdateStore(e);t&&this._syncDataToAll(t)}},{key:"storeSetData",value:function(e){var t=this,o=e.curComponentName,a=e.opt,i=e.cb,r=this._getSyncDataAndUpdateStore(a);r&&Object.assign(a,r),this._syncDataToSingle(o,a,i),r&&("curPage"!==o&&this._syncDataToSingle("curPage",r),Object.keys(this.componentIDMap).forEach((function(e){e!==o&&t._syncDataToSingle(e,r)})))}},{key:"_syncDataToSingle",value:function(e,t,o){if("curPage"!==e){var a=this.componentIDMap[e||""]||null;if(a){var i=this.pageThis.selectComponent(a);if(i&&i.componentObserver)try{i.componentObserver(t,o)}catch(t){console.error("[live-store] componentObserver logic error",{componentName:e,err:t})}else i&&!i.componentObserver&&console.warn("".concat(e,"组件没有声明 componentObserver 接口, 无法同步更新数据"))}}else this.pageThis.onPageObserver&&this.pageThis.onPageObserver(t,o)}},{key:"_syncDataToAll",value:function(e){var t=this;this._syncDataToSingle("curPage",e,null),Object.keys(this.componentIDMap).forEach((function(o){t._syncDataToSingle(o,e)}))}},{key:"syncReady",value:function(){var e=this;Object.keys(this.componentIDMap).forEach((function(t){var o=e.componentIDMap[t||""]||null;if(o){var a=e.pageThis.selectComponent(o);a&&"function"==typeof a.initLiveManager&&a.initLiveManager(!0)}}))}},{key:"destroyStore",value:function(){var e=this;this.debugTimer&&clearTimeout(this.debugTimer),Object.keys(this.data).forEach((function(t){delete e.data[t]})),delete this.data,console.log("live-store destroyStore")}},{key:"getServerTime",value:function(){return Math.round(Date.now()/1e3)+(this.data&&this.data.diffServerTime)||0}}]),e}();var L=function(e){if(e&&e.pageThis&&e.data)return new P({pageThis:e.pageThis,data:e.data,componentIDMap:e.componentIDMap});console.error("createLiveStore 需要传入pageThis && data, 请检查代码",e.pageThis)},w=o(9);function O(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,a)}return o}function C(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?O(Object(o),!0).forEach((function(t){i()(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):O(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}var D=function(){function e(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};n()(this,e),this.userConfig=t.userConfig,this.store=t.store||{},this.data=this.store.data||{},this.reportFunc=t.reportFunc,this.reportActionList=[],this.reportMMDataPreTimer=0}return c()(e,[{key:"reportPerformance",value:function(e,t,o){if(!isNaN(t)&&0!=+t){"pluginVersion"===o&&(o=u.a.pluginVersion);var a=this.userConfig.MP_PERFORMANCE_ID[e];if(!a)return this._hideTips||(this._hideTips={}),void(this._hideTips[e]||(console.warn("reportPerformance 没有找到",e),this._hideTips[e]=1));var i=this.data,r=i.roomAppid,n=i.roomId;wx.reportPerformance&&"function"==typeof wx.reportPerformance&&wx.reportPerformance(a,t,o||[r+"_"+n])}}},{key:"checkUserMMDataConfig",value:function(){return this.userConfig?this.userConfig.getMmdataConfig?!!this.userConfig.MMDATA_LOGID||(console.warn("config.js 没有MMDATA_LOGID"),!1):(console.warn("config.js 没有getMmdataConfig函数"),!1):(console.warn("config.js没有传入"),!1)}},{key:"getLiveReportConfig",value:function(e){return this.checkUserMMDataConfig()?this.userConfig.getMmdataConfig(e,this.store):null}},{key:"getReportData",value:function(e){return this.checkUserMMDataConfig()?{data_list:[this.userConfig.getMmdataConfig(e,this.store)]}:null}},{key:"addReportMMData",value:function(e){if(this.checkUserMMDataConfig()){var t=C(C({},e),{},{count:e.count||1});t._keyString=JSON.stringify(C(C({},e),{},{count:1}));var o=!1;this.reportActionList.forEach((function(e){e._keyString===t._keyString&&(o=!0,e.count=(e.count||1)+(t.count||1))})),o||this.reportActionList.push(t),this.handleMmdataReportList()}}},{key:"checkNeedReqMmdataList",value:function(){return this.reportMMDataPreTimer||(this.reportMMDataPreTimer=Date.now()),this.reportActionList.length>10||this.reportMMDataPreTimer+6e4<Date.now()}},{key:"handleMmdataReportList",value:function(e){var t=this;if(e||this.checkNeedReqMmdataList()){var o=this.store,a=this.reportActionList.map((function(e){return t.userConfig.getMmdataConfig(e,o)}));this.reportActionList=[],this.reportMMDataPreTimer=Date.now();for(var i=0;i<a.length;i+=20){var r=a.slice(i,i+20);this.reportFunc(r)}}}},{key:"uploadAll",value:function(){this.handleMmdataReportList(!0),w.a.uploadAll()}}]),e}();var M=function(e){if(e&&e.store&&e.userConfig&&e.reportFunc)return new D({userConfig:e.userConfig,store:e.store,reportFunc:e.reportFunc});e.userConfig?console.error("getLiveReport 需要传入reportFunc，请检查",e.reportFunc):console.error("getLiveReport 需要传入userConfig，请检查",e.userConfig)};function A(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,a)}return o}function k(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?A(Object(o),!0).forEach((function(t){i()(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):A(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}var b={},N=function(){function e(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};n()(this,e),this._initLogic(t),this._initLogFunc(),this._constructor(t)}return c()(e,[{key:"_constructor",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.performanceData={},this.performanceData.manager_start=Date.now(),this.timer={},this.userConfig=e.userConfig,this.pageId=e.pageThis.getPageId(),this.pageThis=e.pageThis,this.performanceData.logger_start=Date.now(),this.log=Object(f.a)({appid:this.userConfig.LOG_APPID,page:this.userConfig.LOG_PATH_NAME}),this.performanceData.logger_ready=Date.now(),this.log.addFilterMsg("appid"+e.data.roomAppid),this.log.addFilterMsg("roomid"+e.data.roomId),e.data&&"player"===e.data.from&&(e.data.isPriorPlayerPerpare=!0),this.logInfo("[liveManger] 创建",k(k({},e.data),{},{pageId:this.pageId})),this.performanceData.store_start=Date.now(),this.store=L({pageThis:e.pageThis,data:e.data||{},componentIDMap:e.componentIDMap||{},liveManager:this}),this.data=this.store.data,this.performanceData.store_ready=Date.now(),this.report=M({userConfig:e.userConfig,store:this.store,reportFunc:this.mmdataReport.bind(this)}),this.performanceData.manager_ready=Date.now()}},{key:"reportPerformance",value:function(){try{var e;if(this.report&&this.report.reportPerformance)(e=this.report).reportPerformance.apply(e,arguments)}catch(e){console.error(e)}}},{key:"addReportMMData",value:function(){try{var e;if(this.report&&this.report.addReportMMData)(e=this.report).addReportMMData.apply(e,arguments)}catch(e){console.error(e)}}},{key:"getReportData",value:function(){var e;return this.report&&this.report.getReportData?(e=this.report).getReportData.apply(e,arguments):{data_list:[]}}},{key:"mmdataReport",value:function(e){var t=this;if(e&&0!==e.length){var o=k(k({},this.getReqBase()),{},{content:{data_list:e}}),a=e.map((function(e){var t=e.items;return t[20].value+"-"+t[12].value}));l.a.mmdataReport(o).then((function(e){})).catch((function(e){t.pageId,console.error("Request.mmdataReport err",{pageId:t.pageId,id:a,err:e})}))}}},{key:"setData",value:function(e){if(this.store&&this.store.setData)try{this.store.setData(e),this.data=this.store.data}catch(e){console.error("[setData] err",e)}}},{key:"destroyByPageId",value:function(e){setTimeout((function(){b[e]&&b[e].destroyManager&&(b[e].destroyManager(),b[e]=null)}),3e3)}},{key:"destroyManager",value:function(){this.performanceData={},this.userConfig={},this.data={},this.store&&this.store.destroyStore&&this.store.destroyStore(),this.store={data:{curCommentList:[]}},this.report={},this.log={}}},{key:"_handleGrayInfo",value:function(e,t){if(!e||!e.list||!e.list.length)return{};var o={};return e.list.forEach((function(e){e.gray_type===h.a.GRAY_STRATEGY_TYPE.NEW_COMMENT_IMPL?o.isUseNewCommentImpl=e.gray_result:e.gray_type===h.a.GRAY_STRATEGY_TYPE.LIKE_ANIMATION_SYNC?o.isGrayLikeAnimationSync=e.gray_result:e.gray_type===h.a.GRAY_STRATEGY_TYPE.HTTPS_OPEN_1_2_4?l.a.setIsGrayHttpsOpen(!!e.gray_result):e.gray_type===h.a.GRAY_STRATEGY_TYPE.NEW_COMMENT_COUNT_IMPL&&(o.isUseNewCommentCount=e.gray_result),t&&(e.gray_type===h.a.GRAY_STRATEGY_TYPE.WEB_SOCKET_PERCENT?o.isTestWebSocket=e.gray_result:e.gray_type===h.a.GRAY_STRATEGY_TYPE.LINK_MIC_OPEN&&(o.isLinkMicOpen=e.gray_result))})),o}},{key:"reportSetDataCostTime",value:function(e){var t=e.costTime,o=e.name,a=e.data;a.hasOwnProperty("commentList")?this.reportPerformance("SETDATA_COMMENTS_COST",t,"pluginVersion"):a.hasOwnProperty("commentScrollIntoView")&&this.reportPerformance("SETDATA_COMMENTS_SCROLL_COST",t,"pluginVersion"),this._innerSetDataOperList||(this._innerSetDataOperList=[]),this._innerSetDataOperList.push({costTime:t,name:o,data:Object.keys(a),time:Date.now()}),this._innerSetDataOperList.length>10&&(this.logInfoNoConsole("[setData耗时]",this._innerSetDataOperList),this._innerSetDataOperList=[]),u.a.isOpenLocalSetDataLog&&console.log("setData耗时",t,o,a),this.reportPerformance("SETDATA_TOTAL_COST",t,"pluginVersion"),t>500&&this.reportPerformance("SETDATA_TOTAL_OVER_500",t,"pluginVersion")}},{key:"getServerTime",value:function(){return this.store&&this.store.getServerTime()||Math.round(Date.now()/1e3)}},{key:"_initLogic",value:function(e){var t;t=g;var o=this,a=function(e){o[e]=function(){return t[e].apply(o,arguments)}};for(var i in t)a(i)}},{key:"_initLogFunc",value:function(){var e=this,t=this;["setAnalyze","info","infoNoConsole","warn","warnNoConsole","error","errorNoConsole"].forEach((function(o){var a="log"+o[0].toUpperCase()+o.slice(1);t[a]=function(){var t;e.log&&e.log[o]&&(t=e.log)[o].apply(t,arguments)}}))}},{key:"getLastCommentInfo",value:function(){for(var e=this.data.allCommentList,t=0,o=0,a=e.length-1;a>=0&&!t;a--){var i=e[a]||{},r=i.official||isNaN(i.msgId)?0:i.msgId;+r>1597129930&&(r=0),r&&(t=r),o=i.timestamp?i.timestamp:0}return{lastCommentId:t,lastCommentTime:o}}}]),e}();t.a=function(e){var t="";return e&&e.pageId?t=function(e){if("version_low"!==e)return e;var t=0;return Object.keys(b).forEach((function(e){if(isNaN(e))return null;t=Math.max(t,e)})),t}(e.pageId):e&&e.pageThis&&(e.pageThis&&e.pageThis.getPageId&&"function"==typeof e.pageThis.getPageId?t=e.pageThis.getPageId():(t=Date.now(),e.pageThis.getPageId=function(){return t})),t?b[t]?b[t]:e.data&&e.data.roomAppid&&e.data.roomId?(b[t]=new N(e),b[t]):(e.pageThis&&console.error("getLiveManager 必须直播间对应roomAppid、roomId",e),null):(e.pageThis||"version_low"===e.pageId||console.error("getLiveManager 必须传入page this对象",e),null)}},5:function(e,t,o){"use strict";var a=o(8),i=o.n(a),r=o(36),n=o(2),s=o(0),c=o(6),l=o(14),h=o(1),p=Object(l.a)({appid:"wx2b03c6e691cd7370",page:"sdk/error"});t.a=Behavior({definitionFilter:function(e){e.methods||(e.methods={}),e.methods._getStoreObservers=function(){return e.liveStore&&e.liveStore.observers||null}},lifetimes:{created:function(){this.storeData={}},attached:function(){this._initFunc(),this.componentMarkId=(this.data&&this.data.componentName||"unkown")+"_"+Date.now(),this._innerIsAlive=1,this.initLiveManager?this.initLiveManager(!1):(p.error("[attached 没有initLiveManager] this",this),p.error("[attached 没有initLiveManager] 详情",this.data.componentName,wx.getSystemInfoSync())),this._getStoreObservers&&(this._storeObservers=this._getStoreObservers())},detached:function(){this._innerIsAlive=0,clearTimeout(this._innerSetDataTimer)}},methods:{initLiveManager:function(e){if(!this.liveManager||!this.liveManager.pageId){var t="version_low";try{this.getPageId&&"function"==typeof this.getPageId&&(t=this.getPageId())}catch(e){p.error("initLiveManager getPageId error",this.data.componentName)}if(this._innerIsAlive=1,this.liveManager=Object(r.a)({pageId:t}),this.liveManager){this.logInfo("comm-behavior initLiveManager",{pageId:t,componentName:this.data.componentName}),this.storeData=this.liveManager&&this.liveManager.store.data||{},this.onBeforeDataReady&&"function"==typeof this.onBeforeDataReady&&this.onBeforeDataReady();var o=this.onDataReady&&"function"==typeof this.onDataReady?this.onDataReady.bind(this):null;this.componentObserver(this.liveManager.store.data,o),this.onStoreDataReady&&"function"==typeof this.onStoreDataReady&&this.onStoreDataReady()}else e&&p.error("initLiveManager error",this.data.componentName)}},_initFunc:function(){var e=this,t=this;["getReqBase","getReportData","addReportMMData","reportPerformance","logInfo","logInfoNoConsole","logWarn","logSetAnalyze","warn","warnNoConsole","logWarnNoConsole","error","logError","errorNoConsole"].forEach((function(o){t[o]=function(){var t;if(e.liveManager&&e.liveManager[o])return(t=e.liveManager)[o].apply(t,arguments)}}))},getServerTime:function(){return this.liveManager&&this.liveManager.store?this.liveManager.store.getServerTime():Math.round(Date.now()/1e3)},componentObserver:function(e,t){var o=this;if(e){var a=this.data,r={},n=[],s=[];Object.keys(e).forEach((function(t){t&&"string"==typeof t&&0!==t.length&&("roomStaticInfo"!==t&&"roomDynamicInfo"!==t||null!==e[t])&&(a.hasOwnProperty(t)&&(r[t]=e[t]),o[t+"Observer"]&&"function"==typeof o[t+"Observer"]&&n.push({key:t,newVal:e[t],oldVal:a.hasOwnProperty(t)?a[t]:null}),o._storeObservers&&o._storeObservers[t]&&"function"==typeof o._storeObservers[t]&&s.push({key:t,newVal:e[t],oldVal:a.hasOwnProperty(t)?a[t]:null}))})),this._innerMergeSetData(r,t),n.forEach((function(e){try{if("object"!==i()(e.newVal)&&e.newVal===e.oldVal)return;o[e.key+"Observer"](e.newVal,e.oldVal)}catch(t){console.error("!!![componentObserver - oldFuncList - 逻辑异常]",t),p.error("[componentObserver - oldFuncList - 逻辑异常]",{err:t,funcName:e.key+"Observer",componentName:o.data.componentName}),o.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}})),s.forEach((function(e){try{if("object"!==i()(e.newVal)&&e.newVal===e.oldVal)return;o._storeObservers[e.key].bind(o)(e.newVal,e.oldVal)}catch(t){console.error("[componentObserver - newFuncList - 逻辑异常]",t,{cmpName:o.data.componentName}),p.error("[componentObserver - newFuncList - 逻辑异常]",{err:t,data:e,componentName:o.data.componentName}),o.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}}))}},_getDiffData:function(e){var t=this;if(!e||"object"!==i()(e))return null;if(!this.liveManager||!this.liveManager.store)return null;var o={};return Object.keys(e).forEach((function(a){"object"!==i()(e[a])?s.a.STORE_KEY_DIFF_WHITELIST.indexOf(a)>=0?o[a]=e[a]:(t.storeData.hasOwnProperty(a)&&t.storeData[a]!==e[a]&&(o[a]=e[a]),t.data.hasOwnProperty(a)&&t.data[a]!==e[a]&&(o[a]=e[a])):o[a]=e[a]})),0===Object.keys(o).length?null:o},storeSetData:function(e,t){if(!this.liveManager||!this.liveManager.store||!this.liveManager.store.storeSetData)return this.logInfo("[storeSetData] store 不存在",this.data.componentName),void this._innerMergeSetData(e,t);var o=this._getDiffData(e);o?this.liveManager.store.storeSetData({curComponentName:this.data.componentName,opt:o,cb:t}):"function"==typeof t&&t()},storeSetDataNoSync:function(e){var t=this.liveManager&&this.liveManager.store&&this.liveManager.store.data||null;t&&Object.keys(e).forEach((function(o){t.hasOwnProperty(o)&&(t[o]=n.a.deepCopy(e[o]))}))},componentSetData:function(e,t){this.storeSetData(e,t)},_innerMergeSetData:function(e){var t=this,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;if(this._innerIsAlive&&e&&"object"===i()(e)&&0!==Object.keys(e).length){if(this._innerMergeOpt||(this._innerMergeOpt={}),this._innerMergeCnt?this._innerMergeCnt+=1:this._innerMergeCnt=1,this._innerMergeTime||(this._innerMergeTime=Date.now()),Object.assign(this._innerMergeOpt,e),o||Date.now()>this._innerMergeTime+14){clearTimeout(this._innerSetDataTimer);var a=this._innerMergeOpt;return this._innerMergeOpt={},this._innerMergeCnt=0,this._innerMergeTime=null,void this._innerSetData(a,o)}clearTimeout(this._innerSetDataTimer),this._innerSetDataTimer=setTimeout((function(){var e=t._innerMergeOpt;t._innerMergeOpt={},t._innerMergeCnt=0,t._innerMergeTime=null,t._innerSetData(e)}),10)}},_innerCheckDataNeedSet:function(e,t,o){return!!t.hasOwnProperty(e)&&(s.a.STORE_KEY_DIFF_WHITELIST.indexOf(e)>=0||("commentScrollIntoView"===e||("goodsList"===e||"goodsHotList"===e||"curCommentList"===e?0!==t[e].length||0!==o[e].length:"object"===i()(t[e])&&"object"===i()(o[e])?JSON.stringify(t[e])!==JSON.stringify(o[e]):t[e]!==o[e])))},_innerSetData:function(e,t){var o=this;if(this._innerIsAlive&&e&&"object"===i()(e)){var a=this.data,r=Object.keys(a),n=Object.keys(e);if(0!==r.length&&0!==n.length){var s=r.length<n.length?r:n,c={};if(s.forEach((function(t){o._innerCheckDataNeedSet(t,a,e)&&(c[t]=e[t])})),0!==Object.keys(c).length){var l=Date.now();this.setData(c,(function(){var e=Date.now()-l;o.liveManager&&(o.liveManager.reportSetDataCostTime({costTime:e,name:o.data.componentName,data:c}),c.livePlayUrl&&(console.warn("[preloadNextPageView setUrl end]"),o.liveManager.performanceData.seturl_end=Date.now())),t&&"function"==typeof t&&t()}))}else"function"==typeof t&&t()}else"function"==typeof t&&t()}},onGetUserInfo:function(e){var t=this,o=this;h.a.getUserProfile({desc:"获取头像信息"}).then((function(a){o.storeSetData({isAuthored:!0,userInfo:{avatar:n.a.avatarToSmall(userInfo.avatarUrl),nickname:userInfo.nickName,openid:o.storeData.curOpenid}});var i=e.currentTarget.dataset.after;t[i]&&"function"==typeof t[i]&&t[i]()})).catch((function(e){"not support"!==e&&h.a.tipsSimple("请授权")}))},checkUserNameVerify:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];(1!=this.storeData.isNameVerify||t)&&c.a.request({url:"/wxaliveapp/check_realname?",data:{},method:"POST"}).then((function(t){e.logInfo("verify succ ",t),t.name&&t.id_card?e.storeSetData({isNameVerify:1}):e.storeSetData({isNameVerify:0})})).catch((function(t){e.logInfo("verify fail",t)}))},getShareArgs:function(){return this.liveManager.getShareArgs()}}})}}}; 
 			}); 
		define("_commons/9.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports={ids:[9],modules:[]}; 
 			}); 
		define("main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("./_commons/0.js")([require("./_commons/1.js"),require("./_commons/5.js"),require("./_commons/2.js"),require("./_commons/3.js"),require("./_commons/4.js"),{ids:[32],modules:{29:function(e,n){var o={getShareParams:3,getOpenid:3,getSubscribeStatus:3},t={};e.exports={checkFreq:function(e,n){o[e]||(o[e]=3);var i="".concat(e,"_").concat(n||""),r=t[i];return r?!(Date.now()-r.time<1e3&&r.count>=o[e])&&(Date.now()-r.time>=1e3?(t[i]={time:Date.now(),count:1},!0):(t[i].count++,!0)):(t[i]={time:Date.now(),count:1},!0)},KEY_LIST:{getShareParams:"getShareParams",getOpenid:"getOpenid",getSubscribeStatus:"getSubscribeStatus",getCouponInfo:"getCouponInfo",subscribeAndObtainCoupon:"subscribeAndObtainCoupon"}}},586:function(e,n,o){"use strict";o.r(n),o.d(n,"getLiveStatus",(function(){return a})),o.d(n,"getShareParams",(function(){return _})),o.d(n,"getOpenid",(function(){return m})),o.d(n,"getSubscribeStatus",(function(){return d})),o.d(n,"getCouponInfo",(function(){return p})),o.d(n,"subscribeAndObtainCoupon",(function(){return f})),o.d(n,"getPluginVersion",(function(){return g}));var t=o(0),i=o(2),r=o(4),s=o(29),c=o(1),u=c.a.getCurAppid();function a(e){return new Promise((function(n,o){if(!e||!e.room_id||e&&0===e.room_id)o("传入的房间id有误");else{var i=e.room_id,s=+wx.getStorageSync("prevRequestTime-".concat(u,"-").concat(i))||0,c=Date.now();if(c-s>=6e4){wx.setStorageSync("prevRequestTime-".concat(u,"-").concat(i),c);var a={action:"get_live_info",room_id:i,content:"",plugin_appid:t.a.PLUGIN_APPID,timestamp:Date.now()};r.a.liveRoutePromise(a).then((function(e){n({liveStatus:+e.live_status})})).catch((function(e){if(2e4===(e&&(+e.ret||+e.err_code)||e.errMsg&&+e.errMsg.split(":")[2]))o("传入的房间id有误");else{var n=+e.inner_ret||null;n===t.a.OPERATEWXDATA_CODE.TIMEOUT?o("网络超时"):n===t.a.OPERATEWXDATA_CODE.NO_CONCENT?o("获取数据失败"):o("系统异常")}}))}}}))}function _(){return new Promise((function(e,n){var o=wx.getEnterOptionsSync&&wx.getEnterOptionsSync().path||"",i=wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1;if(o.indexOf("wx2b03c6e691cd7370/pages/live-player-plugin")>0&&[1007,1008,1014,1044,1045,1046,1047,1048,1049,1073,1154,1155].includes(i)){var s=wx.getEnterOptionsSync&&wx.getEnterOptionsSync().query||{},c=s.room_id,u=s.share_openid,a=s.custom_params,_={action:"get_static_info",content:"",room_id:c,plugin_appid:t.a.PLUGIN_APPID,timestamp:Date.now()};r.a.liveRoutePromise(_).then((function(n){e({room_id:c,openid:n.openid,share_openid:u,custom_params:a&&JSON.parse(decodeURIComponent(a))||""})})).catch((function(e){n(e)}))}else n({err:"只能获取分享卡片入口的参数"})}))}function m(e){return new Promise((function(n,o){if(!e||!e.room_id||e&&0===e.room_id)o("传入的房间id有误");else{var i={action:"get_static_info",content:"",room_id:e.room_id,plugin_appid:t.a.PLUGIN_APPID,timestamp:Date.now()};r.a.liveRoutePromise(i).then((function(e){n({openid:e.openid})})).catch((function(e){o(e)}))}}))}function d(e){return new Promise((function(n,o){if(!e||!e.room_id||e&&0===e.room_id)o("传入的房间id有误");else{var i={action:"get_static_info",content:"",room_id:e.room_id,plugin_appid:t.a.PLUGIN_APPID,timestamp:Date.now()};r.a.liveRoutePromise(i).then((function(o){n({room_id:e.room_id,openid:o.openid,is_subscribe:!!+o.is_subscribe})})).catch((function(e){o(e)}))}}))}function p(e){return new Promise((function(n,o){if(!e||!e.room_id||e&&0===e.room_id)o("传入的房间id有误");else if(Object(s.checkFreq)(s.KEY_LIST.getCouponInfo,e.room_id)){var i={action:"get_coupons_and_subscribe_info",content:"",room_id:e.room_id,plugin_appid:t.a.PLUGIN_APPID,timestamp:Date.now()};r.a.liveRoutePromise(i).then((function(e){console.log("get_coupons_and_subscribe_info res",e);var o=e.coupons||[];n({coupons:o.map((function(e){var n=e.stock&&e.stock.main_info||{};return{begin_time:n.begin_time,end_time:n.end_time,status:e.status,coupon_id:e.coupon_id,is_given:e.is_given,name:e.name}})),is_subscribe:e.is_subscribe})})).catch((function(e){o(e)}))}else o("请求过于频繁，请稍后再试")}))}function f(e){return new Promise((function(n,o){if(!e||!e.room_id||e&&0===e.room_id)o("传入的房间id有误");else if(Object(s.checkFreq)(s.KEY_LIST.subscribeAndObtainCoupon,e.room_id)){var i={action:"subscribe_and_obtain_coupon",content:JSON.stringify({coupon_id:e.coupon_id}),room_id:e.room_id,plugin_appid:t.a.PLUGIN_APPID,timestamp:Date.now()};r.a.liveRoutePromise(i).then((function(e){n(e)})).catch((function(e){o(e)}))}else o("请求过于频繁，请稍后再试")}))}function g(){return i.a.pluginVersion}n.default={getLiveStatus:a,getShareParams:_,getOpenid:m,getSubscribeStatus:d,getCouponInfo:p,subscribeAndObtainCoupon:f,getPluginVersion:g}}},entries:[[586,0,1,5,2,3,4]]}]); 
 			}); 
		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/components/pendant/pendant.js';global.__wxRouteBegin = true; 	define("components/pendant/pendant.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),{ids:[30],modules:{127:function(e,o,t){"use strict";t.r(o);var a=t(0),r=t(4),i=t(14),n=Object(i.a)({appid:a.a.PLUGIN_APPID,page:"sdk/live-player-plugin",hasPermission:!0}),s=null;Component({options:{styleIsolation:"isolated"},properties:{type:{type:Number,value:0},url:{type:String,value:""},goodsKey:{type:Array,value:[]},roomId:{type:Number,value:0},customParams:{type:String,value:""},closePictureInPictureMode:{type:Number,value:0},openShareTicket:{type:Number,value:0}},data:{showPendant:!1,showLivePlayer:!1,showLivePlayerNotStart:!1,showRecord:!1,showReplay:!1,roomImg:"",recordUrl:"",playGoodsRecordId:0,_roomId:0},attached:function(){},detached:function(){clearInterval(s)},pageLifetimes:{show:function(){clearInterval(s),this.getLivePendant()},hide:function(){clearInterval(s)}},observers:{type:function(){var e=this;setTimeout((function(){clearInterval(s),e.getLivePendant()}),100)},roomId:function(e){e>0&&(clearInterval(s),this.getLivePendant())}},methods:{getLivePendant:function(){var e=this,o=this.data,t=o.type,i=o.url,s=o.goodsKey,d=o.roomId,l={action:"get_live_pendant",content:JSON.stringify({url:i,vendor_goods_key:s,room_id:d}),room_id:1,plugin_appid:a.a.PLUGIN_APPID,timestamp:Date.now()};n.info("getLivePendant reqData",l),r.a.liveRoutePromise(l).then((function(o){if(n.info("getLivePendant succ",o),o.room_id&&o.live_info){var r=o.live_info.status_code;r===a.a.LIVE_STATUS.LIVE||r===a.a.LIVE_STATUS.PAUSE||r===a.a.LIVE_STATUS.ERROR?e.setData({showPendant:t===a.a.PENDANT_TYPE.ALL||t===a.a.PENDANT_TYPE.LIVE,showLivePlayer:t===a.a.PENDANT_TYPE.ALL||t===a.a.PENDANT_TYPE.LIVE,showLivePlayerNotStart:!1,showReplay:!1,showRecord:!1,_roomId:o.room_id,roomImg:o.room_img}):r===a.a.LIVE_STATUS.NOT_START?e.setData({showPendant:t===a.a.PENDANT_TYPE.ALL||t===a.a.PENDANT_TYPE.NOT_START,showLivePlayerNotStart:t===a.a.PENDANT_TYPE.ALL||t===a.a.PENDANT_TYPE.NOT_START,showLivePlayer:!1,showReplay:!1,showRecord:!1,_roomId:o.room_id,roomImg:o.room_img}):o.describe_video&&o.describe_video.url&&o.describe_video.goods_id?e.setData({showPendant:t===a.a.PENDANT_TYPE.ALL||t===a.a.PENDANT_TYPE.RECORD,showRecord:t===a.a.PENDANT_TYPE.ALL||t===a.a.PENDANT_TYPE.RECORD,showLivePlayer:!1,showLivePlayerNotStart:!1,showReplay:!1,_roomId:o.room_id,roomImg:o.room_img,recordUrl:o.describe_video.url,playGoodsRecordId:o.describe_video.goods_id}):r===a.a.LIVE_STATUS.END&&e.setData({showPendant:t===a.a.PENDANT_TYPE.ALL||t===a.a.PENDANT_TYPE.REPLAY,showReplay:t===a.a.PENDANT_TYPE.ALL||t===a.a.PENDANT_TYPE.REPLAY,showLivePlayer:!1,showLivePlayerNotStart:!1,showRecord:!1,_roomId:o.room_id,roomImg:o.room_img})}else e.setData({showPendant:!1});e.triggerEvent("pendant",{errCode:0,errMsg:"直播挂件成功"}),e.fastLongPollingTime=Math.max(o.settings&&1e3*o.settings.fast_interval||5e3,5e3),e.slowLongPollingTime=Math.max(o.settings&&1e3*o.settings.slow_interval||1e4,1e4),e._getLivePendantLongPolling(e.fastLongPollingTime)})).catch((function(o){n.info("getLivePendant fail",o),e.setData({showPendant:!1}),(o&&(+o.ret||+o.err_code)||o.errMsg&&+o.errMsg.split(":")[2])===a.a.PENDANT_CODE.VENDOR_GOODS_KEY_FAILED?e.triggerEvent("pendant",{errCode:-1,errMsg:"传入商品key参数有误"}):e._getLivePendantLongPolling(e.slowLongPollingTime)}))},_getLivePendantLongPolling:function(e){var o=this;clearInterval(s),s=setInterval((function(){o.getLivePendant()}),e||1e4)}}})},44:function(e,o,t){e.exports=t(127)}},entries:[[44,0,1,5,2,3,4]]}]); 
 			}); 	require("components/pendant/pendant.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/components/subscribe/subscribe.js';global.__wxRouteBegin = true; 	define("components/subscribe/subscribe.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),{ids:[31],modules:{116:function(t,e,i){"use strict";i.r(e);var a=i(4),o=i(0),r=i(1),s=i(14),n=Object(s.a)({appid:o.a.PLUGIN_APPID,page:"sdk/live-player-plugin",hasPermission:!0}),c=null;Component({properties:{roomId:{type:Number,value:0},width:{type:Number,value:120},height:{type:Number,value:41},fontSize:{type:Number,value:17},color:{type:String,value:"#FFFFFF"},backgroundColor:{type:String,value:"#6467F0"},stopPropagation:{type:Boolean,value:!1},customParams:{type:String,value:""}},data:{showSubscribe:!1,roomStaticInfo:{end_time:""},_triggerSubscribe:!1},observers:{roomId:function(t){t>0&&(c&&clearInterval(c),this.getRoomStaticInfo())}},detached:function(){c&&clearInterval(c)},pageLifetimes:{show:function(){this.getRoomStaticInfo()},hide:function(){c&&clearInterval(c)}},methods:{getRoomStaticInfo:function(){var t=this,e={action:"get_static_info",content:"",room_id:this.data.roomId,plugin_appid:o.a.PLUGIN_APPID,timestamp:Date.now()};a.a.liveRoutePromise(e).then((function(e){n.info("subscribe roomStaticInfo",e),t.data.roomStaticInfo=e,t.setData({isSubscribe:!!+e.is_subscribe}),t.getLiveStatus()})).catch((function(e){n.info("subscribe roomStaticInfo fail",e),t.setData({showSubscribe:!1})}))},getLiveStatus:function(){var t=this,e={action:"get_live_info",room_id:t.data.roomId,content:"",plugin_appid:o.a.PLUGIN_APPID,timestamp:Date.now()};a.a.liveRoutePromise(e).then((function(e){n.info("subscribe getLiveStatus",e);var i=+e.live_status;i===o.a.LIVE_STATUS.EXPIRE?(t.setData({showSubscribe:!1}),clearInterval(c)):(t.setData({showSubscribe:i===o.a.LIVE_STATUS.NOT_START}),clearInterval(c),c=setInterval((function(){t.getLiveStatus()}),6e4))})).catch((function(e){n.info("subscribe getLiveStatus fail",e),t.setData({showSubscribe:!1}),clearInterval(c),c=setInterval((function(){t.getLiveStatus()}),6e4)}))},clickSubscribe:function(){var t=this;if(!this.data._triggerSubscribe){this.data._triggerSubscribe=!0;var e=this.data.roomId,i=this.data.roomStaticInfo.openid,s=this.data.isSubscribe;if(s){var c={action:"unsubscribe",room_id:e,content:"",plugin_appid:o.a.PLUGIN_APPID,timestamp:Date.now()};n.info("[订阅组件] 取消订阅请求",c,new Date),a.a.liveRoutePromise(c).then((function(a){n.info("[订阅组件] 取消订阅成功",a,new Date),t.setData({isSubscribe:!s}),t.data._triggerSubscribe=!1,r.a.tipsSimple("已取消提醒");var o={room_id:e,openid:i,is_subscribe:!1};t.triggerEvent("subscribe",o)})).catch((function(e){n.error("[订阅组件] 取消订阅失败",e,new Date),t.data._triggerSubscribe=!1,r.a.tipsSimple("取消失败")}))}else{var u={action:"subscribe",room_id:e,content:JSON.stringify({content:"订阅直播",custom_params:this.data.customParams}),plugin_appid:o.a.PLUGIN_APPID,timestamp:Date.now()};n.info("[订阅组件] 订阅请求",u,new Date),a.a.liveRoutePromise(u).then((function(a){n.info("[订阅组件] 订阅成功",a,new Date),t.setData({isSubscribe:!s}),t.data._triggerSubscribe=!1,r.a.tipsSimple("设置开播提醒成功");var o={room_id:e,openid:i,is_subscribe:!0};t.triggerEvent("subscribe",o)})).catch((function(){n.error("[订阅组件] 订阅失败",err,new Date),t.data._triggerSubscribe=!1,r.a.tipsSimple("设置失败")}))}}}}})},41:function(t,e,i){t.exports=i(116)}},entries:[[41,0,1,5,2,3,4]]}]); 
 			}); 	require("components/subscribe/subscribe.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/miniprogram_dist/actionsheet/actionsheet.js';global.__wxRouteBegin = true; 	define("miniprogram_dist/actionsheet/actionsheet.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([{ids:[33],modules:{356:function(e,t){Component({options:{multipleSlots:!0,addGlobalClass:!0},properties:{title:{type:String,value:""},showCancel:{type:Boolean,value:!0},cancelText:{type:String,value:"取消"},maskClass:{type:String,value:""},extClass:{type:String,value:""},maskClosable:{type:Boolean,value:!0},mask:{type:Boolean,value:!0},show:{type:Boolean,value:!1},actions:{type:Array,value:[],observer:"_groupChange"}},methods:{_groupChange:function(e){e.length>0&&"string"!=typeof e[0]&&!(e[0]instanceof Array)&&this.setData({actions:[this.data.actions]})},buttonTap:function(e){var t=e.currentTarget.dataset,a=t.value,o=t.groupindex,s=t.index;this.triggerEvent("actiontap",{value:a,groupindex:o,index:s})},closeActionSheet:function(e){var t=e.currentTarget.dataset.type;(this.data.maskClosable||t)&&(this.setData({show:!1}),this.triggerEvent("close"))}}})},73:function(e,t,a){e.exports=a(356)}},entries:[[73,0]]}]); 
 			}); 	require("miniprogram_dist/actionsheet/actionsheet.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/miniprogram_dist/cell/cell.js';global.__wxRouteBegin = true; 	define("miniprogram_dist/cell/cell.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([{ids:[34],modules:{101:function(e,t,o){e.exports=o(577)},577:function(e,t){Component({options:{addGlobalClass:!0,multipleSlots:!0},properties:{hover:{type:Boolean,value:!1},link:{type:Boolean,value:!1},extClass:{type:String,value:""},iconClass:{type:String,value:""},icon:{type:String,value:""},title:{type:String,value:""},value:{type:String,value:""},showError:{type:Boolean,value:!1},prop:{type:String,value:""},url:{type:String,value:""},footerClass:{type:String,value:""},footer:{type:String,value:""},inline:{type:Boolean,value:!0}},relations:{"../form/form":{type:"ancestor"},"../cells/cells":{type:"ancestor"}},data:{inForm:!1},methods:{setError:function(e){this.setData({error:e||!1})},setInForm:function(){this.setData({inForm:!0})},setOuterClass:function(e){this.setData({outerClass:e})},navigateTo:function(){var e=this,t=this.data;t.url&&t.link&&wx.navigateTo({url:t.url,success:function(t){e.triggerEvent("navigatesuccess",t,{})},fail:function(t){e.triggerEvent("navigateerror",t,{})}})}}})}},entries:[[101,0]]}]); 
 			}); 	require("miniprogram_dist/cell/cell.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/miniprogram_dist/cells/cells.js';global.__wxRouteBegin = true; 	define("miniprogram_dist/cells/cells.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([{ids:[35],modules:{561:function(t,e){Component({options:{addGlobalClass:!0,multipleSlots:!0},properties:{title:{type:String,value:""},extClass:{type:String,value:""},footer:{type:String,value:""}},data:{firstItem:null,checkboxCount:0,checkboxIsMulti:!1},relations:{"../cell/cell":{type:"descendant",linked:function(t){this.data.firstItem||(this.data.firstItem=t),t!==this.data.firstItem&&t.setOuterClass("weui-cell_wxss")}},"../checkbox-group/checkbox-group":{type:"descendant",linked:function(t){this.setData({checkboxCount:this.data.checkboxCount+1,checkboxIsMulti:t.data.multi})},unlinked:function(t){this.setData({checkboxCount:this.data.checkboxCount-1,checkboxIsMulti:t.data.multi})}}},methods:{setCellMulti:function(t){this.setData({checkboxIsMulti:t})}}})},99:function(t,e,s){t.exports=s(561)}},entries:[[99,0]]}]); 
 			}); 	require("miniprogram_dist/cells/cells.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/miniprogram_dist/checkbox-group/checkbox-group.js';global.__wxRouteBegin = true; 	define("miniprogram_dist/checkbox-group/checkbox-group.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([{ids:[36],modules:{555:function(t,e){Component({properties:{multi:{type:Boolean,value:!0,observer:"_multiChange"},extClass:{type:String,value:""},prop:{type:String,value:""}},data:{targetList:[],parentCell:null},relations:{"../checkbox/checkbox":{type:"descendant",linked:function(t){this.data.targetList.push(t),t.setMulti(this.data.multi),this.data.firstItem||(this.data.firstItem=t),t!==this.data.firstItem&&t.setOuterClass("weui-cell_wxss")},unlinked:function(t){var e=-1;this.data.targetList.forEach((function(a,i){a===t&&(e=i)})),this.data.targetList.splice(e,1),this.data.targetList||(this.data.firstItem=null)}},"../form/form":{type:"ancestor"},"../cells/cells":{type:"ancestor",linked:function(t){this.data.parentCell||(this.data.parentCell=t)},unlinked:function(t){this.data.parentCell=null}}},methods:{checkedChange:function(t,e){if(console.log("checked change",t),this.data.multi){var a=[];this.data.targetList.forEach((function(t){t.data.checked&&a.push(t.data.value)})),this.triggerEvent("change",{value:a})}else{var i="";this.data.targetList.forEach((function(t){t===e?i=t.data.value:t.setData({checked:!1})})),this.triggerEvent("change",{value:i},{})}},_multiChange:function(t){return this.data.targetList.forEach((function(e){e.setMulti(t)})),this.data.parentCell&&this.data.parentCell.setCellMulti(t),t}}})},98:function(t,e,a){t.exports=a(555)}},entries:[[98,0]]}]); 
 			}); 	require("miniprogram_dist/checkbox-group/checkbox-group.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/miniprogram_dist/checkbox/checkbox.js';global.__wxRouteBegin = true; 	define("miniprogram_dist/checkbox/checkbox.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([{ids:[37],modules:{100:function(t,e,a){t.exports=a(569)},569:function(t,e){Component({options:{addGlobalClass:!0,multipleSlots:!0},properties:{multi:{type:Boolean,value:!0},checked:{type:Boolean,value:!1},value:{type:String,value:""},label:{type:String,value:"label"},extClass:{type:String,value:""}},data:{},relations:{"../checkbox-group/checkbox-group":{type:"ancestor",linked:function(t){this.data.group=t},unlinked:function(){this.data.group=null}}},methods:{setMulti:function(t){this.setData({multi:t})},setOuterClass:function(t){this.setData({outerClass:t})},checkedChange:function(t){if(this.data.multi){var e=!this.data.checked;this.setData({checked:e}),this.data.group&&this.data.group.checkedChange(e,this)}else{var a=this.data.checked;if(a)return;this.setData({checked:!0}),this.data.group&&this.data.group.checkedChange(a,this)}this.triggerEvent("change",{value:this.data.value,checked:this.data.checked})}}})}},entries:[[100,0]]}]); 
 			}); 	require("miniprogram_dist/checkbox/checkbox.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/miniprogram_dist/emoji/index.js';global.__wxRouteBegin = true; 	define("miniprogram_dist/emoji/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/21.js"),require("../../_commons/20.js"),require("../../_commons/27.js"),{ids:[38],modules:{268:function(e,t,o){"use strict";o.r(t);var i=o(7),n=o.n(i),r=o(18);function s(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,i)}return o}function a(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?s(Object(o),!0).forEach((function(t){n()(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):s(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}var l=[],c={},h=o.n(r).a.EmojiPanelData,u=wx.getSystemInfoSync();Component({options:{styleIsolation:"apply-shared",addGlobalClass:!0,pureDataPattern:/^_/},properties:{padding:{type:Number,value:15},backgroundColor:{type:String,value:"#EDEDED"},showSend:{type:Boolean,value:!0},showDel:{type:Boolean,value:!0},showHistory:{type:Boolean,value:!0},height:{type:Number,value:300},source:{type:String,value:""},isSendDisabled:{type:Boolean,value:!0},isShow:{type:Boolean,value:!0}},data:{history:wx.getStorageSync("wxlive_player_emoji_history")||[],tmplHistory:[],emotions:h,extraPadding:0,perLine:0,scrollTop:0,disperseSpace:0},observers:{isShow:function(e){var t=this,o="mac"===u.platform||"windows"===u.platform,i=wx.getStorageSync("wxlive_player_emoji_history")||[];o&&this.scrollTop&&this.setData({scrollTop:this.scrollTop++}),this.setData({history:i}),e&&(this.operationNodeInfo||(this.createSelectorQuery().select("#weui-emoji__operation").boundingClientRect((function(e){t.operationNodeInfo=e,t.createSelectorQuery().select("#weui-emotion_item_1").boundingClientRect((function(i){c=i,t.lineCount=Math.floor((u.windowWidth-20)/i.width),t.scrollDistance=Math.abs(e.top-i.top),o&&(t.setData({scrollTop:1}),setTimeout((function(){t.createSelectorQuery().select("#weui-emoji__operation").boundingClientRect((function(e){console.log("rect: ",e),t.operationNodeInfo=e,t.createSelectorQuery().select("#weui-emotion_item_1").boundingClientRect((function(i){console.log("emotionRect: ",i),c=i,t.lineCount=Math.floor(u.windowWidth/i.width),t.scrollDistance=Math.abs(e.top-i.top),o&&t.setData({scrollTop:2})})).exec()})).exec()}),300))})).exec()})).exec(),this.createSelectorQuery().select("#weui-emotion_item_1").boundingClientRect((function(e){t.smileyHeight=e.height})).exec()))}},lifetimes:{attached:function(){var e=this.data.padding,t=u.windowWidth,o=Math.floor((t-2*e)/49),i=Math.floor((t-2*e-40*o)/(o-1)),n=(t-40*o)/2,r=Math.ceil((120-n)/40),s=o-this.data.emotions.length%o;this.feedLastLine(s),this.setData({perLine:o,extraPadding:i,hasSafeBottom:this.hasSafeBar(),disperseSpace:n,operationOccupyEmotionNum:r}),this.feedHistory(),this.uiPlatform()}},methods:{uiPlatform:function(){var e=wx.getSystemInfoSync().platform;this.setData({uiPlatform:e})},hasSafeBar:function(){var e=wx.getSystemInfoSync().model;return/iphone\sx/i.test(e)||/iphone/i.test(e)&&/unknown/.test(e)||/iphone\s11/i.test(e)},feedHistory:function(){for(var e=this.data.history.length,t=this.data.perLine-e+1,o=[],i=0;i<t;i++)o.push({id:-999});this.setData({tmplHistory:o})},scrollComment:function(e,t){null!=t&&null!=t||(t=300);var o=null;return function(){var i=+new Date;(i-o>t||!o)&&(e.apply(this,arguments),o=i)}}((function(e){var t=this,o=e.detail,i=o.scrollTop;o.scrollHeight;if(!(i<0)){this.scrollTop=i;var n=i+this.scrollDistance,r=Math.floor(n/c.height),s=n%c.height/(c.height-this.smileyHeight/2);s>1&&r++;var l=this.data.emotions.map((function(e,o){var i=!0,n=1,l=Math.floor(o/t.lineCount)+1,c=o%t.lineCount;return c+t.data.operationOccupyEmotionNum>=t.data.perLine&&l>r&&(i=!1,n=0),c+t.data.operationOccupyEmotionNum>=t.data.perLine&&l===r+1&&(n=s>1?s-1:s),a(a({},e),{},{isShow:i,emojiOpacity:n})}));this.setData({emotions:l})}}),0),feedLastLine:function(e){for(var t=this.data.emotions,o=0;o<e;o++)t.push({id:-999});this.setData({emotions:t})},getEmojiNames:function(){return l},insertEmoji:function(e){var t=this.data,o=e.currentTarget.dataset.idx,i=t.emotions[o].cn,n=wx.getStorageSync("wxlive_player_emoji_history")||[];n=this.LRUCache(n,t.perLine,o),this.feedHistory(),this.triggerEvent("insertemoji",{emotionName:i})},deleteEmoji:function(){this.triggerEvent("delemoji")},send:function(){this.data.isSendDisabled||this.triggerEvent("send")},LRUCache:function(e,t,o){var i=e.indexOf(o);return i>=0?(e.splice(i,1),e.unshift(o)):e.length<t?e.unshift(o):e.length>=t&&(e.unshift(o),e=e.slice(0,t)),wx.setStorageSync("wxlive_player_emoji_history",e),e}}})},62:function(e,t,o){e.exports=o(268)}},entries:[[62,0,1,21,20,27]]}]); 
 			}); 	require("miniprogram_dist/emoji/index.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/miniprogram_dist/half-screen-dialog/half-screen-dialog.js';global.__wxRouteBegin = true; 	define("miniprogram_dist/half-screen-dialog/half-screen-dialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([{ids:[39],modules:{340:function(e,t){Component({options:{multipleSlots:!0,addGlobalClass:!0},properties:{closabled:{type:Boolean,value:!0},title:{type:String,value:""},subTitle:{type:String,value:""},extClass:{type:String,value:""},desc:{type:String,value:""},tips:{type:String,value:""},maskClosable:{type:Boolean,value:!0},mask:{type:Boolean,value:!0},isMaskFill:{type:Boolean,value:!1},maskZIndex:{type:Number,value:-1},show:{type:Boolean,value:!1,observer:"_showChange"},buttons:{type:Array,value:[]},screenType:{type:String,value:"vertical"}},methods:{close:function(e){var t=e.currentTarget.dataset.type;(this.data.maskClosable||"close"===t)&&(this.setData({show:!1}),this.triggerEvent("close"))},buttonTap:function(e){var t=e.currentTarget.dataset.index;this.triggerEvent("buttontap",{index:t,item:this.data.buttons[t]},{})},isHasSafeBar:function(){var e=wx.getSystemInfoSync().model;return/iphone\sx/i.test(e)||/iphone/i.test(e)&&/unknown/.test(e)||/iphone\s11/i.test(e)}},lifetimes:{attached:function(){this.setData({isIPhoneX:this.isHasSafeBar()})}}})},71:function(e,t,s){e.exports=s(340)}},entries:[[71,0]]}]); 
 			}); 	require("miniprogram_dist/half-screen-dialog/half-screen-dialog.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/miniprogram_dist/icon/icon.js';global.__wxRouteBegin = true; 	define("miniprogram_dist/icon/icon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([{ids:[40],modules:{587:function(t,e,r){"use strict";r.r(e);var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",i=function(t){var e=[0,2,1][t.length%3],r=t.charCodeAt(0)<<16|(t.length>1?t.charCodeAt(1):0)<<8|(t.length>2?t.charCodeAt(2):0);return[n.charAt(r>>>18),n.charAt(r>>>12&63),e>=2?"=":n.charAt(r>>>6&63),e>=1?"=":n.charAt(63&r)].join("")},o=global.btoa?function(t){return global.btoa(t)}:function(t){return t.replace(/[\s\S]{1,3}/g,i)},l=String.fromCharCode,c=function(t){var e;return t.length<2?(e=t.charCodeAt(0))<128?t:e<2048?l(192|e>>>6)+l(128|63&e):l(224|e>>>12&15)+l(128|e>>>6&63)+l(128|63&e):(e=65536+1024*(t.charCodeAt(0)-55296)+(t.charCodeAt(1)-56320),l(240|e>>>18&7)+l(128|e>>>12&63)+l(128|e>>>6&63)+l(128|63&e))},s=/[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,a=function(t){return"[object Uint8Array]"===Object.prototype.toString.call(t)?t.toString("base64"):o(function(t){return t.replace(s,c)}(String(t)))},g=function(t){var e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return e?a(String(t)).replace(/[+\/]/g,(function(t){return"+"==t?"-":"_"})).replace(/=/g,""):a(t)},d={error:{outline:'<?xml version="1.0" encoding="UTF-8"?><svg width="24px" height="24px" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">        <title>3.Icons/Outlined/error</title>    <desc>Created with Sketch.</desc>    <g id="3.Icons/Outlined/error" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" fill-opacity="0.9">        <g id="Icons/Tint-Color/Black" transform="translate(2.000000, 2.000000)" fill="#000000">            <path d="M10,20 C4.4771525,20 0,15.5228475 0,10 C0,4.4771525 4.4771525,0 10,0 C15.5228475,0 20,4.4771525 20,10 C20,15.5228475 15.5228475,20 10,20 Z M10,18.8 C14.8601058,18.8 18.8,14.8601058 18.8,10 C18.8,5.1398942 14.8601058,1.2 10,1.2 C5.1398942,1.2 1.2,5.1398942 1.2,10 C1.2,14.8601058 5.1398942,18.8 10,18.8 Z M9.34082031,4.43115234 L10.6591797,4.43115234 L10.5712891,11.4916992 L9.42871094,11.4916992 L9.34082031,4.43115234 Z M10,15.0732422 C9.53125,15.0732422 9.16503906,14.7070312 9.16503906,14.2382812 C9.16503906,13.762207 9.53125,13.4033203 10,13.4033203 C10.4760742,13.4033203 10.8349609,13.762207 10.8349609,14.2382812 C10.8349609,14.7070312 10.4760742,15.0732422 10,15.0732422 Z" id="图标颜色"></path>        </g>    </g></svg>',filled:'<?xml version="1.0" encoding="UTF-8"?><svg width="24px" height="24px" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">        <title>3.Icons/Filled/error</title>    <desc>Created with Sketch.</desc>    <g id="3.Icons/Filled/error" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" fill-opacity="0.9">        <g id="common_icons_info" fill="#000000">            <path d="M12,22 C6.4771525,22 2,17.5228475 2,12 C2,6.4771525 6.4771525,2 12,2 C17.5228475,2 22,6.4771525 22,12 C22,17.5228475 17.5228475,22 12,22 Z M11.2367191,6.13574219 L11.3460941,13.7324219 L12.6517582,13.7324219 L12.7611332,6.13574219 L11.2367191,6.13574219 Z M11.9955082,17.1025391 C12.5082035,17.1025391 12.8978519,16.7197266 12.8978519,16.2207031 C12.8978519,15.7216797 12.5082035,15.3388672 11.9955082,15.3388672 C11.4964848,15.3388672 11.1000004,15.7216797 11.1000004,16.2207031 C11.1000004,16.7197266 11.4964848,17.1025391 11.9955082,17.1025391 Z" id="图标颜色"></path>        </g>    </g></svg>'}},h=function(t){return"field"===t?"filled":t};Component({options:{addGlobalClass:!0},properties:{extClass:{type:String,value:""},type:{type:String,value:"outline",observer:"_genSrcByType"},icon:{type:String,value:"",observer:"_genSrcByIcon"},size:{type:Number,value:20},color:{type:String,value:"#000000"}},data:{src:"",height:20,width:20},methods:{_genSrcByIcon:function(t){this._genSrc(d[t][h(this.data.type)])},_genSrcByType:function(t){this._genSrc(d[this.data.icon][h(t)])},_genSrc:function(t){if(t){var e=g(t);this.setData({src:"data:image/svg+xml;base64,"+e})}}}})},94:function(t,e,r){t.exports=r(587)}},entries:[[94,0]]}]); 
 			}); 	require("miniprogram_dist/icon/icon.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/miniprogram_dist/msg/msg.js';global.__wxRouteBegin = true; 	define("miniprogram_dist/msg/msg.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([{ids:[41],modules:{539:function(e,t){Component({options:{addGlobalClass:!0,multipleSlots:!0},properties:{title:{type:String,value:""},paddingTop:{type:String,value:""},type:{type:String,value:""},icon:{type:String,value:""},desc:{type:String,value:""},extClass:{type:String,value:""},size:{type:Number,value:64}},data:{}})},96:function(e,t,i){e.exports=i(539)}},entries:[[96,0]]}]); 
 			}); 	require("miniprogram_dist/msg/msg.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/miniprogram_dist/navigation-bar/navigation-bar.js';global.__wxRouteBegin = true; 	define("miniprogram_dist/navigation-bar/navigation-bar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([{ids:[42],modules:{468:function(t,e){Component({options:{multipleSlots:!0,addGlobalClass:!0},properties:{extClass:{type:String,value:""},title:{type:String,value:""},background:{type:String,value:""},color:{type:String,value:""},back:{type:Boolean,value:!0},loading:{type:Boolean,value:!1},animated:{type:Boolean,value:!0},isNoCenter:{type:Boolean,value:!1},show:{type:Boolean,value:!0,observer:"_showChange"},delta:{type:Number,value:1},isExitMiniprogram:{type:Boolean,value:!1},screenType:{type:String,value:""},isReplay:{type:Boolean,value:!1},showPushComment:{type:Boolean,value:!1},liveStatus:{type:String,value:""}},data:{displayStyle:""},pageLifetimes:{resize:function(t){this.countNavigatorPaddingTop()}},observers:{screenType:function(t){this.countNavigatorPaddingTop(),setTimeout(this.countNavigatorPaddingTop.bind(this),600)}},attached:function(){this.countNavigatorPaddingTop(),setTimeout(this.countNavigatorPaddingTop.bind(this),600)},methods:{countNavigatorPaddingTopNotSupportBoundingClientRect:function(t,e){var i;i="horizontal"!==this.data.screenType||t?"horizontal"!==this.data.screenType?e.statusBarHeight-1:"horizontal"===this.data.screenType&&t&&0!==e.statusBarHeight?e.statusBarHeight-6:0:0,this.setData({ios:t,isSupportBounding:!1,statusBarHeight:i,innerWidth:"",innerPaddingRight:"",leftWidth:""})},countNavigatorPaddingTopSupportBoundingClientRect:function(t,e){var i,a=wx.getMenuButtonBoundingClientRect();a&&(i=a.top-(42-a.height)/2,this.setData({isSupportBounding:!0,ios:t,isSupportBounding:!1,statusBarHeight:i,innerWidth:"width:"+a.left+"px",innerPaddingRight:"padding-right:"+(e.windowWidth-a.left)+"px",leftWidth:"width:"+(e.windowWidth-a.left)+"px"}))},countNavigatorPaddingTop:function(){var t=!!wx.getMenuButtonBoundingClientRect,e=wx.getSystemInfoSync(),i=!!(e.system.toLowerCase().search("ios")+1);t?this.countNavigatorPaddingTopSupportBoundingClientRect(i,e):this.countNavigatorPaddingTopNotSupportBoundingClientRect(i,e)},_showChange:function(t){var e="";e=this.data.animated?"opacity: "+(t?"1":"0")+";-webkit-transition:opacity 0.5s;transition:opacity 0.5s;":"display: "+(t?"":"none"),this.setData({displayStyle:e})},back:function(){var t=wx.getSystemInfoSync()||{},e=t.model&&t.model.toLowerCase().includes("ipad"),i=this.data;(e||"horizontal"!==i.screenType&&!i.isReplay&&!i.showPushComment)&&wx.navigateBack({delta:i.delta}),this.triggerEvent("back",{delta:i.delta},{})}}})},87:function(t,e,i){t.exports=i(468)}},entries:[[87,0]]}]); 
 			}); 	require("miniprogram_dist/navigation-bar/navigation-bar.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/plugin.js';global.__wxRouteBegin = true; 	define("plugin.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("./_commons/0.js")([{ids:[44],modules:{105:function(s,e,o){s.exports=o(40)},40:function(s,e,o){}},entries:[[105,0]]}]); 
 			}); 	require("plugin.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/activity-nudge/activity-nudge.js';global.__wxRouteBegin = true; 	define("wxlive-components/activity-nudge/activity-nudge.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),{ids:[45],modules:{436:function(e,t,n){"use strict";n.r(t);var i=n(0),a=n(5);Component({behaviors:[a.a],data:{componentName:"nudgeList",screenType:"",isBgMeeting:!1,fadeIn:!1,content:"",nudgeWithMe:!1,nudgeAnimationTime:2500,nudgeInfo:{},nudgeTimer:"",nudgeSortList:[],allNudgeList:[]},detached:function(){this.clearTimer()},methods:{clearTimer:function(){clearInterval(this.data.nudgeTimer),this.data.nudgeTimer=null},roomDynamicInfoObserver:function(e){var t=this;try{var n=this.storeData,a=n.hideNudge,s=n.curLiveStatusCode,r=n.showRecord;if(a||s!==i.a.LIVE_STATUS.LIVE||r)return;var u=e.nudges&&e.nudges.list||[];u.length>0&&(u.forEach((function(e){var n=e.version,a=e.sub_action_type;a===i.a.NUDGE.ANCHOR_NUDGE_AUDIENCE?t.storeSetDataNoSync({anchorNudgeAudienceVersion:n}):a===i.a.NUDGE.AUDIENCE_NUDGE_AUDIENCE?t.storeSetDataNoSync({audienceNudgeAudienceVersion:n}):a===i.a.NUDGE.AUDIENCE_NUDGE_ANCHOR&&t.storeSetDataNoSync({audienceNudgeAnchorVersion:n})})),this.logInfo("[拍一拍弹幕列表]",u),this.updateNudgeList(u))}catch(e){this.logError("[nudges] roomDynamicInfoObserver logic error",e),this.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}},nudgeListObserver:function(e){this.updateNudgeList(e)},updateNudgeList:function(e){var t=this;this.data.allNudgeList=this.data.allNudgeList.filter((function(e){return!e.overtime&&!e.isSelfSend}));var n=this.data.nudgeSortList;e.forEach((function(e){t.data.allNudgeList.filter((function(t){return t.version===e.version&&e.sub_action_type===t.sub_action_type})).length||e.overtime||(n.push(e),t.data.allNudgeList.push(e))}));var a=n.filter((function(e){return!!e.isSelfSend})),s=n.filter((function(e){return!e.isSelfSend&&e.sub_action_type==i.a.NUDGE.ANCHOR_NUDGE_AUDIENCE})),r=n.filter((function(e){return!e.isSelfSend&&e.sub_action_type==i.a.NUDGE.AUDIENCE_NUDGE_AUDIENCE})),u=n.filter((function(e){return!e.isSelfSend&&e.sub_action_type==i.a.NUDGE.AUDIENCE_NUDGE_ANCHOR}));n=a.concat(s).concat(r).concat(u),this.data.nudgeSortList=n,n.length>0&&this.updateNudge()},updateNudge:function(){var e=this;this.data.nudgeTimer||this.data.fadeIn||this.updateInterval(),this.data.nudgeSortList&&this.data.nudgeSortList.length>0&&!this.data.nudgeTimer&&!this.data.fadeIn&&(this.clearTimer(),this.data.nudgeTimer=setInterval((function(){e.updateInterval()}),2*this.data.nudgeAnimationTime))},updateInterval:function(){var e=this.data.nudgeSortList.shift();e?this.updateNudgeInfo(e):this.clearTimer()},subname:function(e){return(e=e||"").length>5&&(e=e.substr(0,5)+"..."),e},updateNudgeInfo:function(e){var t=this,n="",a=e.sub_action_type,s=e.cnt,r=e.isSelfSend||!1,u=this.subname(e.first_user_nickname);this.storeData.userType,i.a.PUSHER_USER_TYPE.SUB_ANCHOR;if(this.setData({nudgeWithMe:!!e.nudge_me}),a===i.a.NUDGE.ANCHOR_NUDGE_AUDIENCE){var o=e.nudge_me?"我":' "'+u+'" ';this.storeData.isAnchorApp?(o=e.nudge_me?"自己":' "'+u+'" ',n=s>1?"主播拍了拍"+o+"和其他"+(s-1)+"人":"我拍了拍"+o):n=s>1?"主播拍了拍"+o+"和其他"+(s-1)+"人":"主播拍了拍"+o}else n=a===i.a.NUDGE.AUDIENCE_NUDGE_ANCHOR?s>1?e.nudge_me?'"'+u+'"和其他'+(s-1)+"人一起拍了拍我":s+"人一起拍了拍主播":r?"我拍了拍主播":e.nudge_me?'"'+u+'" 拍了拍我':'"'+u+'" 拍了拍主播':a===i.a.NUDGE.AUDIENCE_NUDGE_AUDIENCE?s>1?e.nudge_me?'"'+u+'"和其他'+(s-1)+"人一起拍了拍我":s>=3&&!e.nudge_me?s+"人一起拍了拍"+e.user_nickname:s+"人拍了拍"+e.user_nickname:r?'我拍了拍 "'+u+'"':'"'+u+'"拍了拍我':"我拍了拍自己";var d=new Date;this.logWarn("nudge content is",d.getMinutes(),":",d.getSeconds(),a,s,r,e.nudge_me,u,n),this.setData({fadeIn:!0,content:n}),setTimeout((function(){t.data.fadeIn&&(t.setData({fadeIn:!1}),t.updateNudge())}),this.data.nudgeAnimationTime)}}})},83:function(e,t,n){e.exports=n(436)}},entries:[[83,0,1,5,7,2,3,4,6,8]]}]); 
 			}); 	require("wxlive-components/activity-nudge/activity-nudge.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/advance-detail/advance-detail.js';global.__wxRouteBegin = true; 	define("wxlive-components/advance-detail/advance-detail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/17.js"),{ids:[46],modules:{460:function(e,i,o){"use strict";o.r(i);var s=o(5),r=o(22);Component({behaviors:[s.a,r.a],data:{componentName:"advanceDetail",previewType:0,previewImgUrl:"",previewText:"",previewVideoUrl:"",previewVideoVid:-1,previewAuditStatus:0,roomTitle:"",countdownTimeContent:"",isSubscribe:!1},methods:{closeAdvanceDetail:function(){this.storeSetData({showAdvanceDetail:!1})},onUnsubscribe:function(){this.previewUnsubscribe()},onSubscribe:function(){this.previewSubscribe()}}})},86:function(e,i,o){e.exports=o(460)}},entries:[[86,0,1,5,7,2,3,4,6,8,17]]}]); 
 			}); 	require("wxlive-components/advance-detail/advance-detail.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/advance/advance.js';global.__wxRouteBegin = true; 	define("wxlive-components/advance/advance.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/17.js"),{ids:[47],modules:{476:function(e,t,i){"use strict";i.r(t);var a=i(0),o=i(2),n=i(5),r=i(22);Component({behaviors:[n.a,r.a],data:{componentName:"advance",previewType:0,previewImgUrl:"",previewText:"",previewVideoUrl:"",previewVideoVid:-1,previewAuditStatus:0,roomTitle:"",countdownTimeContent:"",roomStartTime:0,isSubscribe:!1,previewVideoContext:null,isPreviewFullScreen:!1,curLiveStatusCode:"",showPushComment:!1,showStorePanel:!1,autoResume:!1,resumeSecond:0,orientaion:"landscape",from:"",textMoreThanSix:!1,pictureTextMoreThanTwo:!1,isPlaying:!1,ended:!1},lifetimes:{detached:function(){this.data.isPreviewFullScreen&&(this.data.previewVideoContext&&this.data.previewVideoContext.exitFullScreen(),this.storeSetData({isPreviewFullScreen:!1}))},ready:function(){if(this.storeData.previewType==a.a.ADVANCE_TYPE.VIDEO){var e=wx.createVideoContext("previewVideo",this);e&&(this.data.previewVideoContext=e)}else if(this.storeData.previewType==a.a.ADVANCE_TYPE.RICH_TEXT||this.storeData.previewType==a.a.ADVANCE_TYPE.TEXT){var t=wx.createSelectorQuery().in(this),i=this;setTimeout((function(){t.select("#advanceText").boundingClientRect((function(e){var t=i.storeData.previewText;if(e&&e.width){var a=i.calcLineNum(e.width,t),n=i.getDataByLineNum(i.storeData.previewType,a);i.setData(n)}else{i.logInfo("get advanceText width fail, use screenWidth - 64");var r=i.calcLineNum(o.a.getScreenWidth()-64,t),s=i.getDataByLineNum(i.storeData.previewType,r);i.setData(s)}})).exec()}),0)}}},methods:{tapMore:function(){this.storeSetData({showAdvanceDetail:!0})},roomStartTimeObserver:function(e){if(e){var t=this.liveManager.getServerTime();t>=e?this.storeSetData({countdownTimeContent:""}):this.startPreviewCountdownTime(Math.ceil(e-t))}},onUnsubscribe:function(){this.previewUnsubscribe()},onSubscribe:function(){this.previewSubscribe()},curLiveStatusCodeObserver:function(e,t){102==t&&101==e&&this.data.previewVideoContext&&(this.data.previewVideoContext.exitFullScreen(),this.storeSetData({isPreviewFullScreen:!1}))},fullScreenChange:function(e){var t=e.detail.fullScreen;this.storeSetData({isPreviewFullScreen:t})},videoPause:function(){(this.storeData.showStorePanel||this.storeData.showPushComment)&&(this.data.autoResume=!0),this.setData({isPlaying:!1})},showPushCommentObserver:function(e,t){var i=this;!e&&t&&this.data.autoResume&&(this.data.previewVideoContext&&setTimeout((function(){i.data.previewVideoContext.play(),i.data.resumeSecond>0&&i.data.previewVideoContext.seek(i.data.resumeSecond)}),100),this.data.autoResume=!1)},showStorePanelObserver:function(e,t){var i=this;!e&&t&&this.data.autoResume&&(this.data.previewVideoContext&&setTimeout((function(){i.data.previewVideoContext.play(),onsole.warn("test seek2:",i.data.resumeSecond),i.data.resumeSecond>0&&i.data.previewVideoContext.seek(i.data.resumeSecond)}),100),this.data.autoResume=!1)},timeUpdate:function(e){this.data.resumeSecond=e.detail.currentTime},loadedMetaData:function(e){var t=e.detail,i=t.width,a=t.height;this.data.orientaion=i>a?"landscape":"portrait"},bindPlay:function(){var e=this;"portrait"==this.data.orientaion&&this.data.previewVideoContext&&!this.data.isPreviewFullScreen&&setTimeout((function(){e.data.previewVideoContext.requestFullScreen(),e.storeSetData({isPreviewFullScreen:!0})}),0),this.data.ended&&0==this.data.resumeSecond&&(this.data.previewVideoContext.seek(0),this.data.previewVideoContext.play()),this.setData({isPlaying:!0}),this.data.ended=!1},calcLineNum:function(e,t){for(var i=0,a=0;a<t.length;a++)t.charCodeAt(a)>255?i+=1:10==t.charCodeAt(a)?a>0&&10==t.charCodeAt(a-1)?i+=0:i+=e/15:i+=.5;return this.logInfo("calcLineNum, width:".concat(e,", length:").concat(i,", content: ").concat(t)),i/Math.floor(e/15)},getDataByLineNum:function(e,t){var i=o.a.getScreenHeight();if(e==a.a.ADVANCE_TYPE.RICH_TEXT){if(t>2)return{pictureTextMoreThanTwo:!0}}else if(i>670){if(t>9)return{textMoreThanSix:!0}}else if(t>6)return{textMoreThanSix:!0}},clickPlayBtn:function(){this.data.previewVideoContext&&!this.data.isPlaying&&this.data.previewVideoContext.play()},videoEnded:function(){this.setData({isPlaying:!1}),this.data.resumeSecond=0,this.data.ended=!0}}})},88:function(e,t,i){e.exports=i(476)}},entries:[[88,0,1,5,7,2,3,4,6,8,17]]}]); 
 			}); 	require("wxlive-components/advance/advance.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/attention-guide/attention-guide.js';global.__wxRouteBegin = true; 	define("wxlive-components/attention-guide/attention-guide.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),{ids:[48],modules:{380:function(e,o,t){"use strict";t.r(o);var s=t(5);Component({behaviors:[s.a],data:{componentName:"attentionGuide",screenType:"",showAttentionGuide:!1,isRecommendShow:!1},methods:{isRecommendShowObserver:function(e){console.log("isRecommendShow",e)},attentionGuideOk:function(){this.addReportMMData({actionType:4,subActionType:35}),this.storeSetData({showAttentionGuide:!1,isTipedAttentionGuide:1})},onAttentionGuideClose:function(){this.storeSetData({showAttentionGuide:!1,isTipedAttentionGuide:1})}}})},76:function(e,o,t){e.exports=t(380)}},entries:[[76,0,1,5,7,2,3,4,6,8,9]]}]); 
 			}); 	require("wxlive-components/attention-guide/attention-guide.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/auto-reply-panel/auto-reply-panel.js';global.__wxRouteBegin = true; 	define("wxlive-components/auto-reply-panel/auto-reply-panel.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),{ids:[49],modules:{420:function(e,s,o){"use strict";o.r(s);var t=o(5);Component({behaviors:[t.a],properties:{},data:{componentName:"autoReplyPanel",isShowAutoReplySettingPanel:!1,isDisableAutoReply:!1,screenType:""},observers:{},methods:{onCloseEvent:function(e){e.detail.close&&this.storeSetData({isShowAutoReplySettingPanel:!1})},switch2Change:function(e){this.storeSetData({isDisableAutoReply:!this.storeData.isDisableAutoReply})}}})},81:function(e,s,o){e.exports=o(420)}},entries:[[81,0,1,5,7,2,3,4,6,8]]}]); 
 			}); 	require("wxlive-components/auto-reply-panel/auto-reply-panel.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/auto-reply/auto-reply.js';global.__wxRouteBegin = true; 	define("wxlive-components/auto-reply/auto-reply.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),{ids:[50],modules:{484:function(e,o,t){"use strict";t.r(o);var s=t(5),i=t(0),a=t(1);Component({behaviors:[s.a],data:{componentName:"autoReply",autoReply:"",autoReplyType:"",isDisableAutoReply:!1,hideKf:!1,showRecord:!1,_isShow:!1},lifetimes:{attached:function(){},detached:function(){}},liveStore:{observers:{isDisableAutoReply:function(e){console.warn("[autoReply] isDisableAutoReply",e),e&&(clearTimeout(this.timer),this.storeSetData({_isShow:!1,autoReply:""}))},autoReply:function(e){var o=this;console.warn("[autoReply] autoReply",e),e&&(this.storeData.isDisableAutoReply||this.setData({_isShow:!1},(function(){o.setData({_isShow:!0})})),clearTimeout(this.timer),this.timer=setTimeout((function(){o.storeSetData({_isShow:!1,autoReply:""})}),8e3))}}},methods:{onLongPressAutoReply:function(){var e=this,o=this;a.a.showActionSheet({itemList:["本场直播不再回复"]}).then((function(e){0===e.tapIndex&&(a.a.tipsSimple("已关闭主播回复"),o.storeSetData({isDisableAutoReply:!0}))})).catch((function(o){e.logInfo("onLongPressAutoReply catch",o)}))},onClickAutoReplyKf:function(){var e=this;if(this.logInfo("onClickAutoReplyKf"),(wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==i.a.SHARE_FRIENDS_SCENE){var o=this.storeData,t=o.roomTitle,s=o.roomImg,n=o.curOpenid,r=o.curLiveStatusCode,c=o.roomId,u=o.roomAppid,p=o.customParams,l=o.openShareTicket,m=o.closePictureInPictureMode,h="";h=r===i.a.LIVE_STATUS.NOT_START?"即将直播：".concat(t):r===i.a.LIVE_STATUS.END||r===i.a.LIVE_STATUS.REPLAY?t:"正在直播：".concat(t);var _="plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin?room_id=".concat(c,"&room_appid=").concat(u,"&type=17&share_openid=").concat(n,"&custom_params=").concat(p,"&close_picture_in_picture_mode=").concat(m?1:0,"&open_share_ticket=").concat(l);a.a.enterContact({appId:this.storeData.roomAppid,showMessageCard:!0,sendMessageTitle:h,sendMessageImg:s,sendMessagePath:_}).then((function(o){e.addReportMMData({actionType:4,subActionType:40})})).catch((function(o){"string"==typeof o&&o.includes("not support")||e.logError("onEnterContact API error",o)}))}else a.a.tipsSimple("请前往小程序使用完整服务")}}})},89:function(e,o,t){e.exports=t(484)}},entries:[[89,0,1,5,7,2,3,4,6,8,9]]}]); 
 			}); 	require("wxlive-components/auto-reply/auto-reply.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/barrage-list/barrage-list.js';global.__wxRouteBegin = true; 	define("wxlive-components/barrage-list/barrage-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/22.js"),{ids:[51],modules:{237:function(e,t,r){"use strict";r.r(t);var i=r(0),a=r(2),s=r(5);Component({behaviors:[s.a],data:{componentName:"barrageList",fadeIn:!1,systemTrig:{}},lifetimes:{attached:function(){},detached:function(){clearTimeout(this.fadeInTimer),clearTimeout(this.fadeOutTimer)}},methods:{roomDynamicInfoObserver:function(e){try{this.handleBarrageList(e)}catch(e){this.logError("[弹幕] logic error",e),this.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}},handleBarrageList:function(e){var t=this,r=e.barrages&&e.barrages.list||[],a=e.comm_barrages&&e.comm_barrages.list||[];if(0!==r.length||0!==a.length){this.logInfo("[弹幕] 后台返回列表",r);var s=this.storeData.barrageMsgIdMap,n=[],o=this.storeData.systemTriggerBarrageList;if(a.length>0&&101==this.storeData.curLiveStatusCode&&(o=this.handleLinkMicBarrageList(a,o)),this.storeData.hasSkipFirstLinkMicBarrages=!0,r.length>0&&r.forEach((function(e){try{if(s[e.msg_id])return;if(s[e.msg_id]=1,!e.msg_content||'""'===e.msg_content||!JSON.parse(e.msg_content))return;var r=JSON.parse(e.msg_content);n.push({nickname:r.nickname,openid:r.openid,content:r.content,myself:r.openid===t.storeData.curOpenid,msg_id:e.msg_id})}catch(e){t.logError("[弹幕] logic error",e),t.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}})),this.logInfo("[弹幕] 新增",n.length),o=o.concat(n),this.barrageListSort(o),o.length>i.a.BARRAGE_LIMIT_SAVE_CNT){o=o.slice(0,i.a.BARRAGE_LIMIT_SAVE_CNT);var c={};o.forEach((function(e){c[e.msg_id]=1})),this.storeData.barrageMsgIdMap=c}this.storeData.systemTriggerBarrageList=o,this.updateView()}},barrageListSort:function(e){e.sort((function(e,t){return e.myself&&t.myself?0:e.myself?-1:t.myself?1:e.linkMic&&t.linkMic?e.type-t.type:e.linkMic?"store"==t.type&&(e.type==i.a.LINK_MIC_BARRAGE_TYPE.ANCHOR_CLOSE_LINK_MIC||e.type==i.a.LINK_MIC_BARRAGE_TYPE.VIEW_REQUEST_LINK_MIC)?1:-1:t.linkMic?"store"==e.type&&(t.type==i.a.LINK_MIC_BARRAGE_TYPE.ANCHOR_CLOSE_LINK_MIC||t.type==i.a.LINK_MIC_BARRAGE_TYPE.VIEW_REQUEST_LINK_MIC)?-1:1:"store"===e.type&&"store"===t.type?0:"store"===e.type?-1:"store"===e.type?1:void 0}))},addSystemTriggerBarrageObserver:function(e){if(e&&e.openid&&e.nickname&&e.msg_id&&!this.storeData.barrageMsgIdMap[e.msg_id]){this.storeData.barrageMsgIdMap[e.msg_id]=1;var t={nickname:e.nickname,openid:e.openid,content:e.content,myself:!0,msg_id:e.msg_id};this.storeData.systemTriggerBarrageList.unshift(t),this.updateView()}},addLinkMicBarrageObserver:function(e){if(e&&e.content){var t={nickname:"",openid:"",content:e.content,myself:!1,msg_id:e.msg_id,type:i.a.LINK_MIC_BARRAGE_TYPE.VIEW_REQUEST_LINK_MIC,linkMic:!0};this.storeData.systemTriggerBarrageList.unshift(t),this.barrageListSort(this.storeData.systemTriggerBarrageList),this.updateView()}},updateView:function(){var e=this;clearTimeout(this.fadeInTimer),this.fadeInTimer=setTimeout((function(){var t=e.storeData.systemTriggerBarrageList||[];if(0!==t.length){var r=t.shift();if(r)!e.liveManager.getCurrentUserInfo()&&r.myself?e.updateView():("store"===r.type&&(r.nickname=a.a.encryptNickname(r.nickname)),r.nickname=r.nickname&&r.nickname.trim()||"",r.content=r.content&&r.content.trim()||"",e.storeSetData({fadeIn:!0,systemTrig:r},!0),clearTimeout(e.fadeOutTimer),e.fadeOutTimer=setTimeout((function(){e.storeSetData({fadeIn:!1},(function(){e.updateView()}))}),i.a.BARRAGE_ANIMATION_INTERVAL))}}),i.a.BARRAGE_ANIMATION_INTERVAL)},handleLinkMicBarrageList:function(e,t){var r=this;if(0!=e.length){this.logInfo("[连麦弹幕] 后台返回列表",e);var s=this.storeData.barrageMsgIdMap,n=[],o=!1;return e.forEach((function(e){try{if(s[e.msg_id])return;if(s[e.msg_id]=1,e.msg_id>r.storeData.maxBarrageMsgid&&(r.storeData.maxBarrageMsgid=e.msg_id),!e.msg_content||'""'===e.msg_content||!JSON.parse(e.msg_content))return;var t,c,m=JSON.parse(e.msg_content);switch(m.barrage_type){case 1:t=i.a.LINK_MIC_BARRAGE_TYPE.ANCHOR_OPEN_LINK_MIC,c="主播开启了连麦功能，快申请和主播连麦";break;case 2:t=i.a.LINK_MIC_BARRAGE_TYPE.ANCHOR_CLOSE_LINK_MIC,c="主播关闭了连麦功能";case 3:if(!m.barrage_content)break;if(o)break;o=!0,t=i.a.LINK_MIC_BARRAGE_TYPE.ANCHOR_INVITE;var g=a.a.encryptNickname(m.barrage_content);""==g&&(g="*"),c="主播邀请了"+g+"连麦"}!isNaN(t)&&r.storeData.hasSkipFirstLinkMicBarrages&&n.push({nickname:"",openid:"",content:c,myself:!1,msg_id:e.msg_id,type:t,linkMic:!0})}catch(e){r.logError("[连麦弹幕] logic error",e),r.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}})),this.logInfo("[连麦弹幕] 新增",n.length),t=t.concat(n)}}}})},58:function(e,t,r){e.exports=r(237)}},entries:[[58,0,1,5,7,2,3,4,6,8,22]]}]); 
 			}); 	require("wxlive-components/barrage-list/barrage-list.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/comment-action-sheet/comment-action-sheet.js';global.__wxRouteBegin = true; 	define("wxlive-components/comment-action-sheet/comment-action-sheet.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),{ids:[52],modules:{348:function(t,e,o){"use strict";o.r(e);var n=o(7),r=o.n(n),i=o(3),s=o(0),a=o(1),m=o(5);function c(t,e){var o=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),o.push.apply(o,n)}return o}function u(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?c(Object(o),!0).forEach((function(e){r()(t,e,o[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):c(Object(o)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))}))}return t}Component({behaviors:[m.a],properties:{},data:{componentName:"commentActionSheet",isShow:!1,forbidGroups:[]},observers:{},lifetimes:{attached:function(){},detached:function(){}},methods:{showCommentActionSheetObserver:function(t){if(t){var e=this.storeData,o=e.from,n=e.isRoomHelper,r=e.operateCommentInfo,i=r.role||{},a=i.role_type===s.a.USER_TYPE.ROOM_HELPER?i.role_nickname:r.nickname;n||"pusher"===o?this.storeSetData({isShow:!0,commentInfo:r,forbidGroups:[{text:"禁言“".concat(a,"”"),value:1},{text:"删除评论",value:2}]}):this.storeSetData({isShow:!0,commentInfo:r,forbidGroups:[{text:"投诉",value:3}]})}else this.storeSetData({isShow:!1})},onClose:function(){this.storeSetData({showCommentActionSheet:!1})},onActionsheetClick:function(t){var e=this,o=t.detail.value;this.onClose(),1===o?a.a.tipsConfirm({title:"是否确认禁言该用户",onConfirm:function(){e.onBanUser()}}):2===o?a.a.tipsConfirm({title:"是否确认删除评论",onConfirm:function(){e.onDelComment()}}):3===o&&this.onComplaintComment()},onComplaintComment:function(){this.storeSetData({pictureInPictureMode:"",isForbidReportEnter:!0}),this.addReportMMData({actionType:4,subActionType:2}),wx.navigateTo({url:(this.storeData.urlPathPrefix||"/")+"wxlive-components/ext-player/complaint-comment/complaint-comment",fail:function(t){_this.logError("wx.navigateTo complaint_comment fail",t)}})},onBanUser:function(){var t=this,e=this.storeData.roomId,o=this.storeData.operateCommentInfo;i.a.addBanUser(u(u({},this.getReqBase()),{},{content:{room:{roomId:e},user_list:{list:[{openid:o.openid}]}}})).then((function(){a.a.tipsSimple("该用户已被禁言");var e=t.storeData.allCommentList.filter((function(t){return t.openid!==o.openid})),n=t.storeData.curCommentList.filter((function(t){return t.openid!==o.openid}));t.storeSetData({allCommentList:e,curCommentList:n})})).catch((function(e){36003==(e&&(+e.ret||+e.err_code)||e.errMsg&&+e.errMsg.split(":")[2])?a.a.tipsSimple("该用户已被禁言"):a.a.tipsRetry("禁言用户失败，请重试",(function(){t.onBanUser()}))}))},onDelComment:function(){var t=this,e=this.storeData.operateCommentInfo;i.a.removeComment(u(u({},this.getReqBase()),{},{content:{msg_id:e.msgId}})).then((function(){a.a.tipsSimple("该评论已被删除"),t.storeSetData({deleteCommentInfo:e}),t.addReportMMData({actionType:3,subActionType:14,isAssitant:1})})).catch((function(e){a.a.tipsRetry("删除评论失败，请重试",(function(){t.onDelComment()}))}))}}})},72:function(t,e,o){t.exports=o(348)}},entries:[[72,0,1,5,7,2,3,4,6,8]]}]); 
 			}); 	require("wxlive-components/comment-action-sheet/comment-action-sheet.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/comments/comments.js';global.__wxRouteBegin = true; 	define("wxlive-components/comments/comments.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),require("../../_commons/17.js"),require("../../_commons/21.js"),require("../../_commons/20.js"),{ids:[53],modules:{104:function(t,e){t.exports={picBlank:"https://res.wx.qq.com/mpres/zh_CN/htmledition/comm_htmledition/images/pic/common/pic_blank.gif"}},55:function(t,e,o){t.exports=o(590)},590:function(t,e,o){"use strict";o.r(e);var n=o(7),s=o.n(n),a=o(3),i=o(0),r=o(2),m=o(1),c=o(19),h=o.n(c),l=o(18);o(104);function u(t){return!(!l.EmojiDataMap[t]||!l.EmojiData[l.EmojiDataMap[t].index])}function d(t,e,o){for(var n,s=new RegExp(e,"g");n=s.exec(t);)for(var a=n,i=a[0],r=a.index,m=o.length;m<=i.length;++m){var c=i.slice(0,m);if(u(c))return{0:c,index:r}}return null}function C(t){return function(t){for(var e,o=new RegExp(/\[[^[\]]+\]/,"g");e=o.exec(t);)if(u(e[0]))return e;return null}(t)||d(t,/\/([\u4e00-\u9fa5\w]{1,4})/,"/")||d(t,/\/(:[^/]{1,8})/,"/:")}var f=function(t,e){return function t(e){if(!e)return[];var o=C(e);if(o){var n=o[0],s=o.index,a=e.slice(0,s),i=e.slice(s+n.length),r=u(n)?{text:n,data:l.EmojiData[l.EmojiDataMap[n].index]}:n,m=[].concat(h()(t(a)),[r],h()(t(i)));return m.some((function(t){return t.text}))?m:[m.join("")]}return[e]}(t)},g=function(t,e){return t?f(t):t},S=o(22),p=o(5);function _(t,e){var o=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),o.push.apply(o,n)}return o}function v(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?_(Object(o),!0).forEach((function(e){s()(t,e,o[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):_(Object(o)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))}))}return t}Component({behaviors:[p.a,S.a],data:{componentName:"comments",isScrollCommentToBottom:!0,curCommentList:[],newNotifyCount:0,commentScrollIntoView:0,screenType:"",commentsHeight:"",commentsClass:"",commentHasExtendActive:!1,showHorizontalBtn:!1,showAnchorNudgeComment:!1,nudgeActivityList:[],nudgeActivityTime:3e3,nudgeCommentTime:3e3,nudgeCommentList:[],hideComment:!1,isClearScreen:!1,showVideoDotList:!1,_lineHeight:20,_emojiSource:"https://res.wx.qq.com/op_res/Z1NauShQq9C_l1iDgExm4t-FmOM2ZCjqefUpxiC1son6NaQVu_o6i7BIbWaubGWd"},lifetimes:{attached:function(){this.calcShowNewNotifyHeight=r.a.debounce(this.calcShowNewNotifyHeight,30,this),this.delaySetAvatar=r.a.debounce(this.delaySetAvatar,30,this)},detached:function(){clearTimeout(this.updateTimer)}},methods:{onStoreDataReady:function(){if(clearTimeout(this.updateTimer),!this.storeData.showRecord){this.initComment();var t=this;wx.createSelectorQuery().in(this).select("#componentComment").boundingClientRect((function(e){e&&t.storeSetData({commentTop:parseInt(e.top)})})).exec()}},initComment:function(){var t=this;this.storeSetData({curCommentList:this.storeData.allCommentList||[],newNotifyCount:0,isScrollCommentToBottom:!0},(function(){t.storeSetData({commentScrollIntoView:t.storeData.allCommentList&&t.storeData.allCommentList.length||0})}))},pushCommentObserver:function(t){var e=this;if(t&&t.msgId){var o=this.storeData.allCommentList||[];if((this.storeData.msgIdMap||{})[t.msgId]=1,o.push({avatar:r.a.avatarToSmall(t.avatar),nickname:t.nickname,content:t.content,parsedComment:g(t.content),openid:t.openid,msgId:t.msgId,type:t.type,role:t.role,anchor_uin:t.anchor_uin}),clearTimeout(this.updateTimer),this._innerIsAlive)if(1===t.type&&!this.data.isScrollCommentToBottom){var n=this.data.newNotifyCount||0;this.storeSetData({pushComment:null,allCommentList:o,newNotifyCount:n+1})}else this.storeSetData({pushComment:null,curCommentList:o,allCommentList:o,newNotifyCount:0,isScrollCommentToBottom:!0},(function(){e.storeSetData({commentScrollIntoView:(o||[]).length})}))}},deleteCommentInfoObserver:function(t){if(t&&t.msgId){var e=(this.storeData.allCommentList||[]).filter((function(e){return e.msgId!==t.msgId})),o=this.storeData.curCommentList||[];o=o.filter((function(e){return e.msgId!==t.msgId})),this.storeSetData({allCommentList:e,curCommentList:o,deleteCommentInfo:null})}},screenTypeObserver:function(){var t=this;this.calcShowNewNotifyHeight(),this.storeData.isScrollCommentToBottom&&setTimeout((function(){t.storeSetData({commentScrollIntoView:t.storeData.curCommentList&&t.storeData.curCommentList.length||0})}),300)},showPushCommentObserver:function(){this.calcShowNewNotifyHeight()},showLotteryOperObserver:function(){this.calcShowNewNotifyHeight()},isPushStreamObserver:function(){this.calcShowNewNotifyHeight()},isCommentEnabled:function(){var t=!this.storeData.isRoomCommentBan&&!this.storeData.isRoomCommentClose&&!this.storeData.isGlobalCommentBan;return(this.storeData.showCommentIcon||"horizontal"===this.storeData.screenType&&this.storeData.isAndroid)&&t},roomStaticInfoObserver:function(t){var e=this.storeData.curLiveStatusCode;if(e!==i.a.LIVE_STATUS.END&&e!==i.a.LIVE_STATUS.REPLAY){var o=[],n=this.storeData.msgIdMap;if(t.system_msg){this.logInfo("[评论列表] system_msg",t.system_msg);var s=JSON.parse(t.system_msg);n[i.a.COMMENT_MSG_KEY.STATIC_SYSTEM_MSG_KEY]||(n[i.a.COMMENT_MSG_KEY.STATIC_SYSTEM_MSG_KEY]=1,o.push(v(v({},s),{},{msgId:i.a.COMMENT_MSG_KEY.STATIC_SYSTEM_MSG_KEY,official:!0}))),t.rtx_name&&!n[i.a.COMMENT_MSG_KEY.INNER_SYSTEM_MSG_KEY]&&(n[i.a.COMMENT_MSG_KEY.INNER_SYSTEM_MSG_KEY]=1,o.push({avatar:s.avatar,nickname:s.nickname,msgId:i.a.COMMENT_MSG_KEY.INNER_SYSTEM_MSG_KEY,content:"注意内容保密。截屏、录屏、复制等传播内容的行为都是禁止的。",official:!0}))}var a=[];if(this.isCommentEnabled()){if((o=o.concat(this._handleComments(t.comments&&t.comments.list||[])))&&o.length){var r=o.map((function(t){return t.msgId}));this.logInfo("[评论列表] 静态接口",o.length,r)}(a=t.departure_msg&&t.departure_msg.list||[])&&a.length&&this.logInfo("[评论列表] departure_msg",a)}this.addLocalCommentList({curCommentList:o,deleteCommentList:a},!0)}},isRoomCommentBanObserver:function(t,e){t&&t!==e&&m.a.tipsSimple(i.a.BAN_COMMENT_WORDING.ROOM_BANED)},isGlobalCommentBanObserver:function(t,e){t&&t!==e&&m.a.tipsSimple(i.a.BAN_COMMENT_WORDING.GLOBAL_BANED)},roomDynamicInfoObserver:function(t){try{var e=this.storeData.curLiveStatusCode;if(e===i.a.LIVE_STATUS.REPLAY||e===i.a.LIVE_STATUS.END)return;if(!this.isCommentEnabled())return;var o=[],n=this._handleGlobalMsg(t.global_msg);n&&(this.logInfo("[评论列表] global_msg",n),o.push(n));var s=this._handleComments(t.comments&&t.comments.list||[]);if(s&&s.length){var a=s.map((function(t){return t.msgId}));this.logInfo("[评论列表] userComments",s.length,a),console.warn("userComments",s,"len",s.length)}o=o.concat(s);var r=t.departure_msg&&t.departure_msg.list||[];r&&r.length&&this.logInfo("[评论列表] departure_msg",r),this.addLocalCommentList({curCommentList:o,deleteCommentList:r})}catch(t){this.logWarn("[comments] roomDynamicInfoObserver logic error",t),this.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}},historyCommentListObserver:function(t){var e=this._handleComments(t||[]);e&&e.length&&(this.logInfo("historyCommentListObserver 条数",e.length),this.addLocalCommentList({curCommentList:e,deleteCommentList:[]},!0))},recordCommentListObserver:function(t){var e=this;if(this.storeData&&this.storeData.showRecord)if(t&&t.length){var o=this._handleComments(t||[],!0);if(o&&o.length){this.logInfo("recordCommentListObserver 条数",o.length);var n={},s=this.storeData.isUseNewCommentCount?i.a.COMMENT.NEW_SHOW_MSG_LIMIT_NUMBER:i.a.COMMENT.SHOW_MSG_LIMIT_NUMBER;if(this.storeData.isScrollCommentToBottom){var a=(this.storeData.curCommentList||[]).concat(o)||[];a=a.slice(Math.max(0,a.length-s),a.length)||[],n={recordCacheCommentList:a,curCommentList:a,newNotifyCount:0}}else{var r=this.storeData.recordCacheCommentList.concat(o);r=r.slice(Math.max(0,r.length-s),r.length)||[],n={recordCacheCommentList:r,newNotifyCount:this.storeData.isScrollCommentToBottom?0:this.storeData.newNotifyCount+o.length}}this.storeSetData(n,(function(){e.storeData.isScrollCommentToBottom&&e.storeSetData({commentScrollIntoView:n.curCommentList&&n.curCommentList.length||0})}))}}else this.clearComment()},clearComment:function(){this.storeSetData({curCommentList:[],isScrollCommentToBottom:!0,newNotifyCount:0})},showRecordObserver:function(t){t||this.initComment()},disconnectObserveCommentItem:function(){this.observerInstance&&(this.observerInstance.disconnect(),this.observerInstance=null)},observeCommentItem:function(){var t=this;this.disconnectObserveCommentItem();var e=this.showNewNotifyHeight||300;this.indexList=this.indexList||[],this.observerInstance=wx.createIntersectionObserver(this,{observeAll:!0}).relativeTo(".comments__inner",{bottom:0,top:e}).observe(".comments-item__noavatar",(function(e){t.indexList.push(e.dataset.index),t.delaySetAvatar()}))},delaySetAvatar:function(){if(this.indexList&&this.indexList.length){var t=this.storeData.curCommentList||[],e=!1,o=[];this.indexList.forEach((function(n){t[n]&&t[n].delayAvatar&&!t[n].avatar&&(t[n].avatar=t[n].delayAvatar,t[n].delayAvatar="",e=!0,o.push(n))})),e&&this.storeSetData({curCommentList:t}),this.indexList=[]}},scrollComment:function(t){var e=t.detail,o=e.scrollHeight,n=e.scrollTop,s=e.deltaY;if(!(s<0&&(Math.abs(s)>=80||Math.abs(s)<=2))){var a=this.showNewNotifyHeight||300;(this.data.showAnchorNudgeComment||this.storeData.isScrollCommentToBottom)&&o-n>a&&(this.addReportMMData({actionType:4,subActionType:3}),this.storeSetData({isScrollCommentToBottom:!1}),this.setData({showAnchorNudgeComment:!1}),this.observeCommentItem())}},onScrollBottom:function(){this.addReportMMData({actionType:4,subActionType:3}),this.storeSetData({isScrollCommentToBottom:!0}),this.disconnectObserveCommentItem(),this.updateLatestCommentData()},clickNewNotify:function(){this.addReportMMData({actionType:4,subActionType:4}),this.storeSetData({isScrollCommentToBottom:!0}),this.updateLatestCommentData()},onClickContainer:function(){var t=this.storeData,e=t.showPushComment,o=t.showStorePanel,n=t.showForbidUserList,s=t.showLotteryOper,a=t.showProfileModal;if(e||o||n||s||a)return this.logInfo("关闭其他弹窗",{showPushComment:e,showStorePanel:o,showForbidUserList:n,showLotteryOper:s,showProfileModal:a}),void this.storeSetData({showPushComment:!1,showStorePanel:!1,showForbidUserList:!1,showLotteryOper:!1,showProfileModal:!1})},onLongPress:function(t){if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==i.a.SHARE_FRIENDS_SCENE){if(!this.storeData.showCommentActionSheet&&!this.storeData.showPushComment){var e=t.currentTarget.dataset.info;e.official||1===e.type||this.storeSetData({operateCommentInfo:e,showCommentActionSheet:!0})}}else m.a.tipsSimple("请前往小程序使用完整服务")},onNudgeComment:function(t){var e=this,o=t.currentTarget.dataset.info,n=t.currentTarget.dataset.index,s=this.storeData,a=s.hideNudge,r=s.curLiveStatusCode,c=s.showRecord,h=s.screenType;if(!a&&r===i.a.LIVE_STATUS.LIVE&&!c&&"horizontal"!==h&&!o.official&&n===this.commentIndex&&t.timeStamp-this.tapStartTime<300){if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)===i.a.SHARE_FRIENDS_SCENE)return void m.a.tipsSimple("请前往小程序使用完整服务");this.liveManager.getUserInfo().then((function(o){e._onNudgeComment(t,n,o.nickname)}))}this.commentIndex=n,this.tapStartTime=t.timeStamp},_onNudgeComment:function(t,e,o){var n,s=this,a=this.storeData,r=a.userType,m=a.curOpenid,c=a.anchorOpenid,h=r===i.a.PUSHER_USER_TYPE.SUB_ANCHOR,l=this.data.curCommentList||[],u=l[e].openid,d=h?c:m;n=u==d?i.a.NUDGE.SELF_NUDGE_SELF:d==c?i.a.NUDGE.ANCHOR_NUDGE_AUDIENCE:u===c&&""===this.data.screenType?i.a.NUDGE.AUDIENCE_NUDGE_ANCHOR:i.a.NUDGE.AUDIENCE_NUDGE_AUDIENCE,wx.vibrateShort(),l[e].shakeclass=!0,this.storeSetData({curCommentList:l}),setTimeout((function(){var t=s.data.curCommentList||[];t[e].shakeclass=!1,s.storeSetData({curCommentList:t})}),1e3);var C=this.data.nudgeActivityList.filter((function(e){return e.timeStamp>t.timeStamp-s.data.nudgeActivityTime}));if(!C.find((function(t){return t.msgId===l[e].msgId}))){var f=l[e].nickname||"",g=f.length>5?"".concat(f.substr(0,5),"..."):f;this.nudgeCommentReport({sub_action_type:n,recv_openid:u,cnt:1,isSelfSend:!0,first_user_nickname:g,send_nickname:o,recv_nickname:f,end_time:Math.round(Date.now()/1e3)}),C.push({msgId:l[e].msgId,timeStamp:t.timeStamp})}this.storeSetData({nudgeActivityList:C})},nudgeCommentReport:function(t){var e=this;this.storeSetData({nudgeList:[t]});var o=t.sub_action_type;o===i.a.NUDGE.SELF_NUDGE_SELF?this.addReportMMData({actionType:4,subActionType:44,reserves:1}):o===i.a.NUDGE.AUDIENCE_NUDGE_ANCHOR?this.addReportMMData({actionType:4,subActionType:44,reserves:2}):o===i.a.NUDGE.AUDIENCE_NUDGE_AUDIENCE?this.addReportMMData({actionType:4,subActionType:44,reserves:3}):o===i.a.NUDGE.ANCHOR_NUDGE_AUDIENCE&&this.addReportMMData({actionType:4,subActionType:44,reserves:4}),o!==i.a.NUDGE.SELF_NUDGE_SELF&&a.a.nudgeCommentReport(v(v({},this.getReqBase()),{},{content:{subeventtype:t.sub_action_type,recv_openid:t.recv_openid,send_nickname:t.send_nickname,recv_nickname:t.recv_nickname}})).then((function(t){e.logInfo("拍一拍上报成功",t)})).catch((function(t){e.logWarn("拍一拍上报失败",t)}))},anchorNudgeComment:function(t){var e=this,o=this.storeData,n=o.anchorOpenid,s=o.anchorImg,i=Date.now(),r={avatar:s,nickname:"主播",content:"我拍了拍".concat(t),id:"".concat(n,"_").concat(i),msgId:"".concat(n,"_").concat(i),type:1,openid:n,anchor_uin:n};this.setData({showAnchorNudgeComment:!0}),this.storeSetData({pushComment:r}),a.a.pushComment(v(v({},this.getReqBase()),{},{content:r})).then((function(t){e.logInfo("pushComment anchorNudgeComment succ",r,t)})).catch((function(t){e.logWarn("pushComment anchorNudgeComment fail",r,t),m.a.tipsSimple("求拍失败, 请稍后再试")}))},getRandomNudgeWording:function(){var t=["刚刚","轻轻","悄悄"];return t[Math.floor(t.length*Math.random(0,1))]},updateLatestCommentData:function(){var t=this,e=(this.storeData.showRecord?this.storeData.recordCacheCommentList:this.storeData.allCommentList)||[],o=this.storeData.isUseNewCommentCount?i.a.COMMENT.NEW_SHOW_MSG_LIMIT_NUMBER:i.a.COMMENT.SHOW_MSG_LIMIT_NUMBER;e=e.slice(Math.max(0,e.length-o),e.length),this.storeData.newNotifyCount&&this.storeSetData({curCommentList:e,newNotifyCount:0},(function(){t.storeSetData({commentScrollIntoView:e.length},!0)}))},updateCommentData:function(t){var e=this,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;if(this.storeData.showRecord)this.logInfo("showRecord setTimeout ignore comment update");else{var n=this,s=o,a=this.storeData.allCommentList||[],r=a.length,m=this.storeData.isUseNewCommentCount?i.a.COMMENT.NEW_FRESH_TIME:i.a.COMMENT.FRESH_TIME,c=Math.max(1,Math.floor(this.storeData.longPollingTime/m));o+=Math.max(i.a.COMMENT.SHOW_SECOND_NUMBER/5,Math.ceil(t/c)),o=Math.min(t,o);var h=Math.max(0,n.storeData.newNotifyCount),l={};if(n.storeData.isScrollCommentToBottom){var u=this.storeData.isUseNewCommentCount?i.a.COMMENT.NEW_SHOW_MSG_LIMIT_NUMBER:i.a.COMMENT.SHOW_MSG_LIMIT_NUMBER;console.warn("showMsgLimit",u);var d=a.slice(Math.max(0,r-u),r)||[],C=d.length-t+o;d=d.slice(0,C),this.saveAvatarForDelayUpdate(d,10),l={curCommentList:d,newNotifyCount:0}}else l={newNotifyCount:h+o-s};n.storeSetData(l,(function(){n.storeData.isScrollCommentToBottom&&e.storeSetData({commentScrollIntoView:l.curCommentList&&l.curCommentList.length||0}),o<t&&(clearTimeout(e.updateTimer),e.updateTimer=setTimeout((function(){n.updateCommentData(t,o)}),m))}))}},calcShowNewNotifyHeight:function(){var t=this;this.createSelectorQuery().select("#componentComment").fields({size:!0},(function(e){if(e){var o=e.height?parseInt(e.height)+80:300;if(o!==t.showNewNotifyHeight){t.showNewNotifyHeight=o+80;var n=t.storeData.curCommentList&&t.storeData.curCommentList.length||0;t.storeData.isScrollCommentToBottom&&t.storeData.commentScrollIntoView!==n&&t.storeSetData({commentScrollIntoView:n})}}})).exec()},_handleCommentsHeight:function(){var t=this.storeData;return Math.max((t.windowHeight-t.keyboardHeight-90)/2,73)},_handleSystemMsgForPusher:function(t){var e=this;if(!t||!t.list||!t.list.length)return[];var o=[],n=this.storeData.msgIdMap||{};if(t.list.forEach((function(t){if(!n[t.msg_id]&&(n[t.msg_id]=1,t.msg_content)){var e=JSON.parse(t.msg_content);t.msg_type!==config.MESSAGE_TYPE.MESSAGE_TYPE_COMMENT_BAN_IN_ANCHOR&&(e.content="该直播过程中，"+e.content+"。请立即整改，否则将进行禁播处理。"),o.push(v(v({},e),{},{official:1,msgId:t.msg_id}))}})),o.sort((function(t,e){return t.msgId-e.msgId})),o&&o.length){this.storeSetDataNoSync({roomSysMsgVersion:o[o.length-1].msgId});var s=o[o.length-1];s&&(this.logInfo("违规提醒",s),this.addReportMMData({actiontype:4,subactiontype:5,commentcontent:s.content}),m.a.tipsGotIt({title:"违规提醒",content:s.content,onConfirm:function(){e.addReportMMData({actiontype:2,subactiontype:27,commentcontent:s.content}),e.logInfo("违规提醒，用户点击已读");var t={roomId:e.storeData.roomId,roomAppid:e.storeData.appid,from:"pusher",content:{id:s.msgId,type:s.msgType}};e.logInfo("违规提醒，用户点击已读 req",t),a.a.updateMsg(t).then((function(t){e.logInfo("违规提醒，已读存储成功",t)}))}}))}return o},_handleGlobalMsg:function(t){if(!t||!t.version)return null;var e=t.version;if(e===this.storeData.globalSysMsgVersion)return null;this.storeSetData({globalSysMsgVersion:e});var o=t.msg||"";return 0===o.length?null:v(v({},JSON.parse(o)),{},{official:!0})},_handleComments:function(t){var e=this,o=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(!t||0===t.length)return[];var n=o?this.storeData.recordMsgIdMap||{}:this.storeData.msgIdMap,s=o?{lastCommentId:0}:this.getLastCommentInfo(this.storeData.allCommentList),a=s.lastCommentId;console.warn("handleComments get lastCommentId",a,this.storeData.allCommentList);var i=[];return t.forEach((function(t){if(t.msg_content&&!(a&&t.msg_id<=a||n[t.msg_id])){n[t.msg_id]=1;var o=JSON.parse(t.msg_content),s=e.storeData.userAvatarDropRate?100*Math.random()<e.storeData.userAvatarDropRate:0;i.push({avatar:s?"":r.a.avatarToSmall(o.avatar),nickname:o.nickname,content:o.content,openid:o.openid,msgId:t.msg_id,userUin:t.user_uin,role:o.role||null,type:o.type,parsedComment:g(o.content)})}})),i.sort((function(t,e){return t.msgId-e.msgId})),i},saveAvatarForDelayUpdate:function(t,e){if(t&&t.length>e)for(var o=t.length-e,n=Math.max(o-e,0);n<o;n++){var s=t[n];s&&void 0===s.delayAvatar&&(s.delayAvatar=s.avatar,s.avatar="")}return t},addLocalCommentList:function(t){var e=this,o=arguments.length>1&&void 0!==arguments[1]&&arguments[1],n=t.curCommentList||[],s=t.deleteCommentList||[];if(0!==n.length||0!==s.length){var a={};s.forEach((function(t){a[t.msg_id]=!0}));var r=(n=n.filter((function(t){return!a[t.msgId]}))).length,m=this.storeData.allCommentList?this.storeData.allCommentList.concat(n):n,c=(m=(m=m.filter((function(t){return!a[t.msgId]})))||[]).length,h=this.storeData.isUseNewCommentCount?i.a.COMMENT.NEW_SHOW_MSG_LIMIT_NUMBER:i.a.COMMENT.SHOW_MSG_LIMIT_NUMBER;c>=h&&(m=m.slice(Math.max(0,c-h),c));var l={};m.forEach((function(t){l[t.msgId]=1})),this.storeSetData({allCommentList:m,msgIdMap:l}),this.storeData.showRecord?this.logInfo("showRecord ignore comment update"):this._innerIsAlive&&(o?(this.saveAvatarForDelayUpdate(m,30),this.storeSetData({curCommentList:m},(function(){e.storeData.isScrollCommentToBottom&&e.storeSetData({commentScrollIntoView:e.storeData.curCommentList&&e.storeData.curCommentList.length||0})}))):this.updateCommentData(r))}},getLastCommentInfo:function(t){return this.liveManager.getLastCommentInfo(t)},onCommentTap:function(){},onScrollTap:function(){var t=this.storeData,e=t.isClearScreen,o=t.isPushStream,n=t.screenType,s=t.curLiveStatusCode,a=t.showPushComment;o&&"vertical"===n||s===i.a.LIVE_STATUS.NOT_START||a||this.storeSetData({isClearScreen:!e})},_handlePreviewData:function(t){"pusher"===this.storeData.from&&t.preview&&this.storeSetData({previewType:t.preview.type,previewAuditStatus:t.preview.video_status||0})}}})}},entries:[[55,0,1,5,7,2,3,4,6,8,9,17,21,20]]}]); 
 			}); 	require("wxlive-components/comments/comments.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/coupon-push/coupon-push.js';global.__wxRouteBegin = true; 	define("wxlive-components/coupon-push/coupon-push.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/12.js"),require("../../_commons/23.js"),{ids:[54],modules:{253:function(e,t,o){"use strict";o.r(t);var r=o(7),n=o.n(r),i=o(0),s=o(1),u=o(5),a=o(15),c=o(25);function p(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,r)}return o}function h(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?p(Object(o),!0).forEach((function(t){n()(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):p(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}Component({behaviors:[u.a,a.a,c.a],data:{componentName:"couponPush",from:"pusher",screenType:"",couponPush:null,goodsPush:null,showRecord:!1,uiArrowLeftVeritical:0,uiArrowLeftHorizontal:0,showCommentIcon:!1},lifetimes:{ready:function(){this.uiGetStorePosition(this.data.screenType)}},methods:{couponPushObserver:function(){this.uiCountArrow()},showRecordObserve:function(){this.uiCountArrow()},screenTypeObserver:function(){var e=this;setTimeout((function(){e.uiCountArrow("screenType")}),300)},uiCountArrow:function(e){var t=wx.getStorageSync("uiPersonOperationStoreBtnHorizontalLeft"),o=wx.getStorageSync("uiPersonOperationStoreBtnVerticalLeft");"horizontal"===this.data.screenType&&this.data.uiArrowLeftHorizontal!==t?("screenType"!==e||"screenType"===e&&!this.data.uiArrowLeftHorizontal)&&this.setData({uiArrowLeftHorizontal:t}):"horizontal"!==this.data.screenType&&this.data.uiArrowLeftVeritical!==o&&("screenType"!==e||"screenType"===e&&!this.data.uiArrowLeftVeritical)&&this.setData({uiArrowLeftVeritical:o})},onBeforeDataReady:function(){var e=this,t=this.storeData.couponPush;if(t){var o=t.pushInterval-(this.liveManager.getServerTime()-t.timestamp);isNaN(o)&&o<=0?(this.logInfo("[飘出优惠券] [onBeforeDataReady] 推送过期",t),this.storeSetData({couponPush:null,isRenderStorePackup:!0})):(this.couponPushTimer&&clearTimeout(this.couponPushTimer),this.couponPushTimer=setTimeout((function(){e.storeSetData({couponPush:null,isRenderStorePackup:!0})}),1e3*o))}},roomDynamicInfoObserver:function(e){if(this.storeData.showStoreIcon)try{this.handleCoupon(e)}catch(e){this.logError("[飘出优惠券] roomDynamicInfoObserver logic err",e),this.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}},handleCoupon:function(e){var t=this,o=e.push_coupon&&e.push_coupon.list||[];if(0===o.length)return null;var r="",n=0;if(o.length>0&&o[0].msg_content&&(r=+JSON.parse(o[0].msg_content),n=o[0].timestamp),r&&n){var i=e.settings.push_interval,s=i-(this.liveManager.getServerTime()-n);if(s<=0)return null;var u=null;(e.coupons&&e.coupons.coupons||[]).forEach((function(e){r===+e.coupon_id&&(u=h(h({},e),{},{timestamp:n}))})),u&&(console.log("[飘出优惠券] couponPush",u),this.storeSetData({couponPush:h(h({},u),{},{timestamp:n,pushInterval:i})}),setTimeout((function(){t.storeSetData({couponPush:null,isRenderStorePackup:!0})}),1e3*s),this.addReportMMData({actionType:4,subActionType:31,reserves:1,couponId:u.coupon_id}))}},onGetCoupon:function(){if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==i.a.SHARE_FRIENDS_SCENE){var e=this.data.couponPush;(e||e.coupon_id)&&(this.logInfo("[领取优惠券][coupon-push] couponId",e.coupon_id),this.handleClickCoupon(e,"push"))}else s.a.tipsSimple("请前往小程序使用完整服务")},handleCountTime:function(){var e=this;"pusher"===this.data.from&&(this.data.countTime<=0||(clearTimeout(this.g_countTimer),this.g_countTimer=setTimeout((function(){e.setData({countTime:e.data.countTime-1}),e.handleCountTime()}),1e3)))}}})},60:function(e,t,o){e.exports=o(253)}},entries:[[60,0,1,5,7,2,3,4,6,8,12,23]]}]); 
 			}); 	require("wxlive-components/coupon-push/coupon-push.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/end-block/end-block.js';global.__wxRouteBegin = true; 	define("wxlive-components/end-block/end-block.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),{ids:[55],modules:{276:function(e,o,s){"use strict";s.r(o);var r=s(5),i=s(0);Component({behaviors:[r.a],data:{componentName:"endBlock",from:"",liveDuration:"",hideLike:!1,hideComment:!1,hideStore:!1,hideReplay:!1,isGetReplayUrl:!1,isBgMeeting:!1,isGovernment:!1,screenType:"",watchPvTotalWording:0,commentPvTotalWording:0,likeTotalWording:0,clickPvTotalWording:0,sharePvTotalWording:0},methods:{clickReplay:function(){this.storeSetData({curLiveStatusCode:i.a.LIVE_STATUS.REPLAY,showReplay:!0,allCommentList:[],msgIdMap:{},goodsRecordFrom:0,historyCommentList:[]})}}})},63:function(e,o,s){e.exports=s(276)}},entries:[[63,0,1,5,7,2,3,4,6,8,9]]}]); 
 			}); 	require("wxlive-components/end-block/end-block.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/forbid-user-list/forbid-user-list.js';global.__wxRouteBegin = true; 	define("wxlive-components/forbid-user-list/forbid-user-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),require("../../_commons/10.js"),require("../../_commons/11.js"),{ids:[59],modules:{292:function(e,r,t){"use strict";t.r(r);var o=t(7),s=t.n(o),i=t(3),n=t(1),a=t(5);function c(e,r){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);r&&(o=o.filter((function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable}))),t.push.apply(t,o)}return t}function u(e){for(var r=1;r<arguments.length;r++){var t=null!=arguments[r]?arguments[r]:{};r%2?c(Object(t),!0).forEach((function(r){s()(e,r,t[r])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):c(Object(t)).forEach((function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))}))}return e}Component({behaviors:[a.a],properties:{},data:{componentName:"forbidUserList",screenType:"",forUserListHeight:0,showForbidUserList:!1,forbidListLoading:!0,forbidList:[]},observers:{},methods:{getBanUserList:function(){var e=this;this.logInfo("getBanUserList"),this.storeSetData({forbidListLoading:!0}),i.a.getBanUserList(this.getReqBase()).then((function(r){try{var t=[];r&&r.list&&(t=r&&r.list.filter((function(e){return 2&e.flag_bit})),e.storeSetData({forbidList:t,forbidListLoading:!1})),e.addReportMMData({actionType:3,subActionType:15,isAssitant:1})}catch(r){e.logError("[forbidUserList] logic error",{func:"getBanUserList",err:r}),e.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}})).catch((function(r){e.storeSetData({forbidListLoading:!1,forbidList:[]}),n.a.tipsSimple("查看禁言列表失败，请重试")}))},onClose:function(){this.storeSetData({showForbidUserList:!1})},onRemoveUser:function(e){var r=e.currentTarget.dataset,t=r.user,o=r.index;this.logInfo("onRemoveUser",e.currentTarget.dataset),this.removeBanUser(t,o)},removeBanUser:function(e,r){var t=this;e?(this.logInfo("removeBanUser",{user:e,index:r}),i.a.removeBanUser(u(u({},this.getReqBase()),{},{content:{room:{room_id:this.storeData.roomId},user_list:{list:[{openid:e.openid}]}}})).then((function(o){t.addReportMMData({actionType:3,subActionType:16,blacklist_uin:e.userUin,reserve3:e.openid});var s=t.data.forbidList.map((function(e,t){return t===r?u(u({},e),{},{isRemove:!0}):u({},e)}));t.storeSetData({forbidList:s})})).catch((function(o){n.a.tipsRetry("移除禁言用户失败",(function(){t.removeBanUser(e,r)}))}))):this.logError("removeBanUser user==null",e,r)},showForbidUserListObserver:function(e,r){e&&this.getBanUserList()}}})},65:function(e,r,t){e.exports=t(292)}},entries:[[65,0,1,5,7,2,3,4,6,8,9,10,11]]}]); 
 			}); 	require("wxlive-components/forbid-user-list/forbid-user-list.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/goods-push/goods-push.js';global.__wxRouteBegin = true; 	define("wxlive-components/goods-push/goods-push.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/12.js"),require("../../_commons/23.js"),{ids:[60],modules:{245:function(e,t,o){"use strict";o.r(t);var s=o(7),r=o.n(s),i=o(0),n=o(5),a=o(15),u=o(25);function c(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);t&&(s=s.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,s)}return o}function h(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?c(Object(o),!0).forEach((function(t){r()(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):c(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}var d=function(){for(var e=arguments.length,t=new Array(e),o=0;o<e;o++)t[o]=arguments[o]};Component({behaviors:[n.a,a.a,u.a],data:{componentName:"goodsPush",from:"",screenType:"",goodsPush:null,showRecord:!1,uiArrowLeftVeritical:0,uiArrowLeftHorizontal:0,showCommentIcon:!1},lifetimes:{ready:function(){this.uiGetStorePosition(this.data.screenType)},attached:function(){},detached:function(){this.goodsPushTimer&&clearTimeout(this.goodsPushTimer)}},methods:{goodsPushObserver:function(e){this.uiCountArrow()},screenTypeObserver:function(){var e=this;setTimeout((function(){e.uiCountArrow("screenType")}),300)},uiCountArrow:function(e){var t=wx.getStorageSync("uiPersonOperationStoreBtnHorizontalLeft"),o=wx.getStorageSync("uiPersonOperationStoreBtnVerticalLeft");"horizontal"===this.data.screenType&&this.data.uiArrowLeftHorizontal!==t?("screenType"!==e||"screenType"===e&&!this.data.uiArrowLeftHorizontal)&&this.setData({uiArrowLeftHorizontal:t}):"horizontal"!==this.data.screenType&&this.data.uiArrowLeftVeritical!==o&&("screenType"!==e||"screenType"===e&&!this.data.uiArrowLeftVeritical)&&this.setData({uiArrowLeftVeritical:o})},onBeforeDataReady:function(){var e=this,t=this.storeData.goodsPush;if(t){var o=t.pushInterval-(this.liveManager.getServerTime()-t.timestamp);t.leftTime=o,isNaN(o)&&o<=0?(console.log("[飘出商品] [onBeforeDataReady] 推送过期",t),this.storeSetData({goodsPush:null,isRenderStorePackup:!0})):(this.goodsPushTimer&&clearTimeout(this.goodsPushTimer),this.goodsPushTimer=setTimeout((function(){e.storeSetData({goodsPush:null,isRenderStorePackup:!0},!0)}),1e3*o))}},onStoreDataReady:function(){},roomDynamicInfoObserver:function(e){if(d("roomDynamicInfoObserver",e,this.storeData.showStoreIcon),this.storeData.showStoreIcon)try{this.handleGoodsList(e),d("goodsList",this.storeData.goodsList),this.getGoodsPush(e)}catch(e){this.logError("[飘出商品] logic err",e),console.error("[飘出商品] logic err",e),this.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}},getGoodsPush:function(e){var t=this,o=this._getGoodsPushSimple(e);if(o){d("[roomDynamicInfoObserver] push_msg",{push_msg:o}),this.storeSetDataNoSync({goodsPushVersion:o.version});var s=this._getGoodsPush(o,e);s&&(d("[roomDynamicInfoObserver] 计算出的 goodsPush",s),this.storeSetData({goodsPush:s}),this.goodsPushTimer&&clearTimeout(this.goodsPushTimer),this.goodsPushTimer=setTimeout((function(){t.storeSetData({goodsPush:null,isRenderStorePackup:!0},!0)}),1e3*s.leftTime),this.addReportMMData({actionType:4,subActionType:15,reserves:1,goodsId:s.goods_id}))}},_getGoodsPushSimple:function(e){var t=e.push_msg&&e.push_msg.list||[],o={};if(t.length>0&&t[0].msg_content){var s=JSON.parse(t[0].msg_content);o={id:String(s.goods_id_str||s.goods_id),goods_id:String(s.goods_id_str||s.goods_id),goods_id_str:s.goods_id_str,third_party_tag:s.goods_source||s.third_party_tag||0,timestamp:t[0].timestamp,version:t[0].msg_id}}return o.id&&o.timestamp&&o.version?o:null},_getGoodsPush:function(e,t){var o=String(e.goods_id_str||e.id),s=e.timestamp,r=t.settings&&t.settings.push_interval||60,n=r-(this.liveManager.getServerTime()-s);if(n<=0)return d("[_getGoodsPush] 推送过期",{pushInterval:r,leftTime:n,curPushId:o,serverTime:this.liveManager.getServerTime()}),null;var a=null;return(this.storeData.goodsList||[]).forEach((function(t){String(t.goods_id_str||t.goods_id)===o&&t.flag===i.a.GOODS_FLAG.GOODS_FLAG_NORMAL&&(a=h(h({},t),{},{timestamp:s,leftTime:n,pushInterval:r}),d("[_getGoodsPush] 推送中 ",{pushInfo:e,curGoodsPushInfo:a}))})),a||null},onClickViewGoods:function(){if("player"===this.storeData.from){d("[onClickViewGoods] 推送",{info:this.storeData.goodsPush,from:this.storeData.from});var e=h({},this.storeData.goodsPush);this.handleViewGoods(e,"push")}},testGoodsPush:function(){return{goods_id:1323,cover_img_url:"http://mmbiz.qpic.cn/mmbiz_jpg/FVribAGdErI3aGQmJeGlMELIq6JibgKqolFyicjzwFtG3UoXdOW58ciaB8Ezs6QAKziaNtrlrKEnyBgnuloko9F7Rmw/0",name:"撒打发斯蒂芬",price:2,url:"/pages/index/index?query_id=test_value&room_id=4796&openid=o7esq5HWrGU7VYYjLhXkifbCINCA&custom_params=&type=&wxlive_type=",flag:1,price_type:1,price2:0,audit_status:2,audit_message:{audit_id:434966063,msg:""},create_time:1594135907,update_time:1594633902,ext_message:{urlcode:"http://mmbiz.qpic.cn/mmbiz_jpg/FVribAGdErI3aGQmJeGlMELIq6JibgKqolXFibsU0kzBWIsgHzVM6wMER7C1suskF47TbCbKHjWLcnORpl4BLftMg/0"},third_party_tag:0,on_shelves:1,timestamp:1595317538,leftTime:23,pushInterval:60}}}})},59:function(e,t,o){e.exports=o(245)}},entries:[[59,0,1,5,7,2,3,4,6,8,12,23]]}]); 
 			}); 	require("wxlive-components/goods-push/goods-push.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/help-list-entr/help-list-entr.js';global.__wxRouteBegin = true; 	define("wxlive-components/help-list-entr/help-list-entr.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),require("../../_commons/10.js"),require("../../_commons/12.js"),require("../../_commons/22.js"),{ids:[61],modules:{492:function(e,t,n){"use strict";n.r(t);var o=n(7),r=n.n(o),a=n(0),i=n(1),s=n(5),c=n(15);function u(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,o)}return n}function l(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?u(Object(n),!0).forEach((function(t){r()(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):u(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}Component({behaviors:[s.a,c.a],props:{isStatic:{type:Boolean,default:!1}},data:{componentName:"helpListEntr",from:"",myRankInfo:{},helpRankRankNickname:"",helpRankPanelShow:!1,helpRulePanelShow:!1,helpRankSuccee:!1,helpRankStatus:0,helpRankLastTime:"",helpRankLeftTime:"",helpRankLoadingPolygon:"50% 50%, 0% 0%, 0% 0%",curLiveStatusCode:"",isClearScreen:!1,_helpRankTipsCountTime:0,_helpRankTipsSuccee:!1},methods:{rankNicknameObserver:function(e){if(e){var t=e.length>3?"".concat(e.substr(0,3),"..."):e;this.setData({helpRankRankNickname:t})}},helpRankLeftTimeObserver:function(e){var t,n=e,o=this.data.helpRankLastTime,r=(t=parseInt((o-n)/o*100),Math.floor(t-t%10));this.setData({helpRankLoadingPolygon:r})},helpRankSucceeObserver:function(e){e&&this.handleHelpRankCountTime(3)},handleHelpRankCountTime:function(e){var t=this;if(e<=0)return this.storeSetData({_helpRankTipsCountTime:0,_helpRankTipsSuccee:!0}),void setTimeout((function(){t.storeSetData({_helpRankTipsSuccee:!1})}),3e3);this.storeData.curLiveStatusCode!==a.a.LIVE_STATUS.END&&(this.storeSetData({_helpRankTipsCountTime:e}),clearTimeout(this.lotteryCountTime),this.lotteryCountTime=setTimeout((function(){e--,t.handleHelpRankCountTime(e)}),1e3))},openHelpListPanel:function(){var e=this,t=this.storeData,n=(t.from,t.screenType),o=t.myRankInfo,r=t.myRankScore;this.liveManager.getUserInfo().then((function(t){"horizontal"===n&&e.liveManager.setPageOrientation("portrait"),o.isExist?e.storeSetData({helpRankPanelShow:!0}):e.storeSetData({helpRankPanelShow:!0,myRankInfo:l(l({},t),{},{score:r})})})).catch((function(e){i.a.tipsSimple("授权失败，无法打开助力榜")}))}}})},90:function(e,t,n){e.exports=n(492)}},entries:[[90,0,1,5,7,2,3,4,6,8,9,10,12,22]]}]); 
 			}); 	require("wxlive-components/help-list-entr/help-list-entr.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/help-panel/help-panel.js';global.__wxRouteBegin = true; 	define("wxlive-components/help-panel/help-panel.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/24.js"),{ids:[62],modules:{500:function(e,t,n){"use strict";n.r(t);var a=n(0),i=n(2),o=n(5),s=n(26);Component({behaviors:[o.a,s.a],data:{componentName:"helpPanel",from:"player",myRankScore:0,myRankInfo:{},helpRankPanelShow:!1,helpRulePanelShow:!1,helpRankCountTime:"",helpRankLeftTime:"",helpRankIsDelete:0,helpRankStatus:0,helpRankList:[],helpRankGiftList:[],helpRankGiftCount:0,helpRankChineseGiftCount:"",helpRankRankId:"",helpRankRedeem:1,helpRankAwardList:[],helpRankInviteUV:0,helpRankInvitedUV:0,helpRankInviterankUV:0,helpRankLastFillAddressTime:"",helpRankAddress:{},helpRankEndTime:"",isFillHelpRankAddress:!1,isFillHelpRankPhone:!1,curOpenid:"",screenType:"",curLiveStatusCode:"",_firstEnter:!0,_myRank:""},liveStore:{observers:{roomDynamicInfo:function(e){var t=this;try{var n=this.storeData,a=n.helpRankRankId,i=n.helpRankEndTime,o=e.rank_list&&e.rank_list.rank_info,s=o&&o.status,r=o&&o.end_time||i;o&&s>0&&this.handleHelpRank(e),1===s&&this.data._firstEnter&&setTimeout((function(){t.handleHelpRankCountTime(a,r)}),100)}catch(e){this.logError("[助力榜] roomDynamicInfoObserver logic error",e)}},myRankInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.rank&&e.rank<this.data.helpRankAwardList.length+1&&this.setData({_myRank:this.toChinesNum(e.rank)})},helpRankGiftCount:function(e){e&&this.setData({helpRankChineseGiftCount:this.toChinesNum(e)})}}},attached:function(){this.uiHackSafeBottom()},detached:function(){clearTimeout(this.helpRankCountTimer)},methods:{uiHackSafeBottom:function(){var e=wx.getSystemInfoSync();e.screenHeight-e.safeArea.bottom==0?this.setData({uiIsHasSafeBottom:!1}):this.setData({uiIsHasSafeBottom:!0})},handleHelpRankCountTime:function(e,t){var n=this,o=t-this.liveManager.getServerTime();if(o<=0)this.storeSetData({helpRankLeftTime:o});else if(this.storeData.curLiveStatusCode!==a.a.LIVE_STATUS.END){var s=i.a.formatHelpRankCountTime(o);this.storeSetData({helpRankCountTime:s,helpRankLeftTime:o}),clearTimeout(this.helpRankCountTimer),this.helpRankCountTimer=setTimeout((function(){n.handleHelpRankCountTime(e,t)}),1e3)}},onOpenHelpRulePanel:function(){var e=this;this.uiHackSafeBottom(),setTimeout((function(){e.storeSetData({helpRankPanelShow:!1,helpRulePanelShow:!0})}),200)},onCloseHelpRulePanel:function(){this.storeSetData({helpRankPanelShow:!1,helpRulePanelShow:!1})}}})},91:function(e,t,n){e.exports=n(500)}},entries:[[91,0,1,5,7,2,3,4,6,8,24]]}]); 
 			}); 	require("wxlive-components/help-panel/help-panel.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/help-rule-panel/help-rule-panel.js';global.__wxRouteBegin = true; 	define("wxlive-components/help-rule-panel/help-rule-panel.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),{ids:[63],modules:{516:function(e,o,s){"use strict";s.r(o);var n=s(5);Component({behaviors:[n.a],data:{componentName:"helpRulePanel",from:"player",helpRankPanelShow:!1,helpRulePanelShow:!1},methods:{onCloseHelpRulePanel:function(e){"back"===e.detail.type?this.storeSetData({helpRankPanelShow:!0,helpRulePanelShow:!1}):this.storeSetData({helpRankPanelShow:!1,helpRulePanelShow:!1})}}})},93:function(e,o,s){e.exports=s(516)}},entries:[[93,0,1,5,7,2,3,4,6,8]]}]); 
 			}); 	require("wxlive-components/help-rule-panel/help-rule-panel.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-fill-phone/lottery-fill-phone.js';global.__wxRouteBegin = true; 	define("wxlive-components/lottery-fill-phone/lottery-fill-phone.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/16.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/13.js"),require("../../_commons/18.js"),require("../../_commons/24.js"),{ids:[64],modules:{332:function(e,o,s){"use strict";s.r(o);var i=s(5),t=s(23),n=s(26),h=s(1);Component({behaviors:[i.a,t.a,n.a],data:{helpRankRankId:"",isFillHelpRankPhone:!1,showLowVersionFillPhone:!1,phone:""},lifetimes:{attached:function(){this._keyboardHeight=0}},methods:{onFocusFillPhone:function(e){this._keyboardHeight=Math.max(this._keyboardHeight,e.detail.height),this.setData({keyboardHeight:this._keyboardHeight})},onKeyboardHeightChange:function(e){this._keyboardHeight=Math.max(this._keyboardHeight,e.detail.height),this.setData({keyboardHeight:this._keyboardHeight})},onInputFillPhone:function(e){this.setData({phone:e.detail.value})},onConfirmFillPhone:function(){var e=this.data,o=e.phone,s=e.helpRankRankId,i=e.isFillHelpRankPhone,t=this.storeData.fillPhoneLotteryPush;o.length>=8&&o.length<=11?(this.storeSetData({showLowVersionFillPhone:!1}),i?this.fillHelpRankAddress({address:{},phone:o},s):this.fillLotteryAddress({address:{},phone:o},t.id)):(this.storeSetData({showLowVersionFillPhone:!0}),h.a.tipsSimple("请输入正确的手机号"))},onCloseFillPhone:function(){this.storeSetData({showLowVersionFillPhone:!1})}}})},70:function(e,o,s){e.exports=s(332)}},entries:[[70,0,1,5,7,16,2,3,4,6,8,13,18,24]]}]); 
 			}); 	require("wxlive-components/lottery-fill-phone/lottery-fill-phone.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-oper-result/lottery-oper-result.js';global.__wxRouteBegin = true; 	define("wxlive-components/lottery-oper-result/lottery-oper-result.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/16.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/10.js"),require("../../_commons/13.js"),require("../../_commons/18.js"),require("../../_commons/25.js"),{ids:[65],modules:{316:function(e,t,o){"use strict";o.r(t);var r=o(5),s=o(23),i=o(0),n=o(2);Component({behaviors:[r.a,s.a],properties:{roomId:{type:Number,value:0},roomAppid:{type:String,value:""},screenType:{type:String,value:""},lotteryPush:{type:Object,value:{}},myLotteryTeamMembers:{type:Array,value:[]},curLotteryLuckMen:{type:Array,value:[]}},data:{showLowVersionFillPhone:!1,lastFillAddressTime:"",isJoinedLotteryTeam:!1},observers:{lotteryPush:function(e){this.setData({lastFillAddressTime:n.a.lastFillAddressTime(e.end_time)})},myLotteryTeamMembers:function(e){if(e&&e.length){var t=this.data,o=t.roomAppid,r=t.roomId,s=t.lotteryPush;if(2==+s.participate_type){var i=!!wx.getStorageSync("isOnShare-".concat(o,"-").concat(r,"-").concat(s.id)),n=1!==e.length||i;this.setData({isJoinedLotteryTeam:n})}}}},methods:{onCopy:function(e){this.triggerEvent("lotteryevent",{eventName:"onCopy",token:e.currentTarget.dataset.token||""})},onClickAddress:function(){var e=this.data.lotteryPush;!e.isFillLotteryAddress&&Date.now()/1e3-e.end_time>i.a.MAX_FILL_LOTTERY_ADDRESS_TIME?wx.showToast({title:"开奖已超过 24 小时，未填写寄奖地址，已视为放弃",icon:"none"}):this.triggerEvent("lotteryevent",{eventName:"onClickLotteryAddress"})},onClickPhone:function(){var e=this.data.lotteryPush;!e.isFillLotteryPhone&&Date.now()/1e3-e.end_time>i.a.MAX_FILL_LOTTERY_ADDRESS_TIME?wx.showToast({title:"开奖已超过 24 小时，未填写手机号，已视为放弃",icon:"none"}):(this.liveManager.addReportMMData({actionType:4,subActionType:25,lotteryId:e.id,lotteryParticipateType:e.participate_type}),"horizontal"===this.data.screenType&&this.liveManager.setPageOrientation("portrait"),this.storeSetData({showLowVersionFillPhone:!0,fillPhoneLotteryPush:e,isFillHelpRankPhone:!1}))}}})},68:function(e,t,o){e.exports=o(316)}},entries:[[68,0,1,5,7,16,2,3,4,6,8,10,13,18,25]]}]); 
 			}); 	require("wxlive-components/lottery-oper-result/lottery-oper-result.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-oper-rewards/lottery-oper-rewards.js';global.__wxRouteBegin = true; 	define("wxlive-components/lottery-oper-rewards/lottery-oper-rewards.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/10.js"),require("../../_commons/25.js"),{ids:[66],modules:{324:function(e,t){Component({properties:{screenType:{type:String,value:""},curLotteryLuckMen:{type:Array,value:[]},lotteryPush:{type:Object,value:{}}},data:{rewardList:[]},observers:{curLotteryLuckMen:function(e){var t=e;if(t&&t.length)if(2==+this.data.lotteryPush.participate_type){for(var r=[],s=0;s<t.length;)t[s+2]&&t[s].team_id===t[s+2].team_id?(r.push([t[s],t[s+1],t[s+2]]),s+=3):t[s+1]&&t[s].team_id===t[s+1].team_id?(r.push([t[s],t[s+1]]),s+=2):(r.push([t[s]]),s+=1);this.setData({rewardList:r})}else this.setData({rewardList:t})}}})},69:function(e,t,r){e.exports=r(324)}},entries:[[69,0,10,25]]}]); 
 			}); 	require("wxlive-components/lottery-oper-rewards/lottery-oper-rewards.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery-oper/lottery-oper.js';global.__wxRouteBegin = true; 	define("wxlive-components/lottery-oper/lottery-oper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/16.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/10.js"),require("../../_commons/13.js"),require("../../_commons/18.js"),require("../../_commons/25.js"),require("../../_commons/24.js"),{ids:[67],modules:{308:function(t,e,o){"use strict";o.r(e);var r=o(0),i=o(1),s=o(2),a=o(5),n=o(23),c=o(26);Component({behaviors:[a.a,n.a,c.a],data:{componentName:"lotteryOper",screenType:"",lotteryId:"",lotteryPush:{},lotteryErrorWording:"",lotteryType:"",lotteryCountTime:"",showLotteryCountTime:!1,showLotteryOper:!1,showLowVersionFillPhone:!1,curLotteryLuckMen:[],historyLotteryLuckMen:[],isClickResultList:!1,lotteryOperClass:"",roomId:"",roomAppid:"",isAuthored:!1,isWxaMode:!1,isHistoryLuck:!1,hideKf:!1,showLotteryComplete:!1,showLotteryLoading:!0,lotteryTeamStatus:"",lotteryTeamMembersIdxList:[0,1,2],lotteryTeamMembers:[],myLotteryTeamMembers:[],userInfo:{},hideShare:!1,hideShareFriends:!1,isHideLotteryOper:!1},lifetimes:{detached:function(){clearInterval(this.getLotteryTeamTimer)}},methods:{hideShareObserver:function(t){t&&this.setData({hideShare:t})},roomStaticInfoObserver:function(t){var e=!+t.share_friends;s.a.compareVersion(this.storeData.systemInfo.SDKVersion,"2.11.3")>=0&&e&&this.setData({hideShareFriends:e})},showLotteryOperObserver:function(t){if(t){var e=this.storeData,o=e.showLotteryComplete,r=e.showLotteryLoading,i=e.curLotteryLuckMen,s=e.lotteryPush,a=e.lotteryId;this.setData({showLotteryComplete:o,showLotteryLoading:r}),0===i.length?this.addReportMMData({actionType:4,subActionType:30,reserves:4,lotteryId:a,lotteryParticipateType:s.participate_type}):s.isParticipate?s.isWinLottery?this.addReportMMData({actionType:4,subActionType:30,reserves:1,lotteryId:a,lotteryParticipateType:s.participate_type}):this.addReportMMData({actionType:4,subActionType:30,reserves:2,lotteryId:a,lotteryParticipateType:s.participate_type}):this.addReportMMData({actionType:4,subActionType:30,reserves:3,lotteryId:a,lotteryParticipateType:s.participate_type})}},startLottery:function(){this.triggerEvent("lotteryevent",{showLotteryOper:!0,confirmStartLottery:!0})},cancelLottery:function(){this.triggerEvent("lotteryevent",{showLotteryOper:!0,confirmCancelLottery:!0})},closeLotteryOper:function(){var t=this.storeData,e=t.isEnterLotteryTeamFromShare,o=t.firstReportHelpRank;e&&o&&(this.storeSetData({firstReportHelpRank:!1}),this.reportHelpRank()),this.storeSetData({showLotteryOper:!1,showLowVersionFillPhone:!1,isClickResultList:!1})},onClickParticipate:function(){var t=this,e=this.storeData,o=e.lotteryId,s=e.lotteryPush;this.logInfo("[onClickParticipate]",{lotteryId:o}),this.liveManager.addReportMMData({actionType:4,subActionType:22,lotteryId:o,lotteryParticipateType:s.participate_type}),this.liveManager.getUserInfo().then((function(e){if(+s.participate_type===r.a.LOTTERY_PARTIPATE_TYPE.LOTTERY_COMMENT){var o=t.storeData,a=o.isClearScreen,n=o.isRoomCommentBan,c=o.isGlobalCommentBan,d=o.isRoomCommentClose;if(a)return;if(d)i.a.tipsSimple(r.a.BAN_COMMENT_WORDING.COMMENT_CLOSE);else if(n)i.a.tipsSimple(r.a.BAN_COMMENT_WORDING.ROOM_BANED);else if(c)i.a.tipsSimple(r.a.BAN_COMMENT_WORDING.GLOBAL_BANED);else{if("horizontal"===t.data.screenType&&t.storeData.isAndroid)return void i.a.tipsSimple("横屏暂时无法评论，竖屏下进行评论。");t.storeSetData({showLotteryOper:!1,showPushComment:!0})}}else t.storeSetData({showLotteryOper:!1})})).catch((function(e){t.logError("[onClickParticipate] getUserInfo error",{lotteryId:o,err:e})}))},clickResultList:function(){this.getLotteryHistoryRecord(),this.storeSetData({isClickResultList:!0},!0),this.addReportMMData({actionType:4,subActionType:23,lotteryId:this.data.lotteryId,lotteryParticipateType:this.storeData.lotteryPush.participate_type})},onCopy:function(t){var e=this,o=t.currentTarget.dataset.token,r=this.storeData.lotteryPush;this.liveManager.addReportMMData({actionType:4,subActionType:24,lotteryId:this.data.lotteryId,lotteryParticipateType:r.participate_type}),i.a.setClipboardData(o).then().catch((function(t){e.logError("wx.setClipboardData error",t,o)}))},onClickLotteryAddress:function(t){var e=this.storeData.lotteryPush;this.logInfo("onClickLotteryAddress",e),this.addReportMMData({actionType:4,subActionType:25,lotteryId:e.id,lotteryParticipateType:e.participate_type}),this.storeSetData({pictureInPictureMode:"",isForbidReportEnter:!0}),e.address&&e.address.address?this.viewAddress(e.id,e.address,Date.now()/1e3-e.end_time<r.a.MAX_FILL_LOTTERY_ADDRESS_TIME,"在"+s.a.lastFillAddressTime(e.end_time)+"之前可以修改奖品寄送地址"):this.chooseAddress(e.id)},onClickAddress:function(t){var e=t.currentTarget.dataset.index,o=this.data.historyLotteryLuckMen[e];this.logInfo("onClickAddress",{index:e,lotteryId:o.id}),!o.isFillLotteryAddress&&Date.now()/1e3-o.end_time>r.a.MAX_FILL_LOTTERY_ADDRESS_TIME?wx.showToast({title:"开奖已超过 24 小时，未填写寄奖地址，已视为放弃",icon:"none"}):(this.addReportMMData({actionType:4,subActionType:25,lotteryId:o.id,lotteryParticipateType:o.participate_type}),this.storeSetData({pictureInPictureMode:"",isForbidReportEnter:!0}),o.address&&o.address.address?this.viewAddress(o.id,o.address,Date.now()/1e3-o.end_time<r.a.MAX_FILL_LOTTERY_ADDRESS_TIME,"在"+s.a.lastFillAddressTime(o.end_time)+"之前可以修改奖品寄送地址"):this.chooseAddress(o.id))},onClickPhone:function(t){var e=t.currentTarget.dataset.index,o=this.data.historyLotteryLuckMen[e];this.logInfo("onClickPhone",{index:e,lotteryId:o.id}),!o.isFillLotteryPhone&&Date.now()/1e3-o.end_time>r.a.MAX_FILL_LOTTERY_ADDRESS_TIME?wx.showToast({title:"开奖已超过 24 小时，未填写手机号，已视为放弃",icon:"none"}):(this.addReportMMData({actionType:4,subActionType:25,lotteryId:o.id,lotteryParticipateType:o.participate_type}),"horizontal"===this.data.screenType&&this.liveManager.setPageOrientation("portrait"),this.storeSetData({showLowVersionFillPhone:!0,fillPhoneLotteryPush:o,isFillHelpRankPhone:!1}))},onRefreshLotteryResult:function(){this.handleOpenLottery(this.data.lotteryPush.id)},clickEnterContact:function(){var t=this;if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==r.a.SHARE_FRIENDS_SCENE){var e=this.storeData,o=e.roomTitle,s=e.roomImg,a=e.curOpenid,n=e.curLiveStatusCode,c=e.roomId,d=e.roomAppid,p=e.customParams,y=e.openShareTicket,l=e.closePictureInPictureMode,h="";h=n===r.a.LIVE_STATUS.NOT_START?"即将直播：".concat(o):n===r.a.LIVE_STATUS.END||n===r.a.LIVE_STATUS.REPLAY?o:"正在直播：".concat(o);var m="plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin?room_id=".concat(c,"&room_appid=").concat(d,"&type=17&share_openid=").concat(a,"&custom_params=").concat(p,"&close_picture_in_picture_mode=").concat(l?1:0,"&open_share_ticket=").concat(y);i.a.enterContact({appId:this.storeData.roomAppid,showMessageCard:!0,sendMessageTitle:h,sendMessageImg:s,sendMessagePath:m}).then((function(e){t.addReportMMData({actionType:4,subActionType:40}),console.log("enterContact res",e)})).catch((function(e){"string"==typeof e&&e.includes("not support")||t.logError("onEnterContact API error",e)}))}else i.a.tipsSimple("请前往小程序使用完整服务")},onCreateLotteryTeam:function(){var t=this.storeData.lotteryId;this.joinLotteryTeam(t)},onJoinLotteryTeam:function(){var t=this.storeData,e=t.lotteryId,o=t.lotteryTeamId;this.joinLotteryTeam(e,o)},onViewMyLotteryTeam:function(){var t=this.storeData,e=t.lotteryId,o=t.myLotteryTeamId;this.storeSetData({lotteryTeamId:o}),this.getLotteryTeam(e,o)},onLotteryEvent:function(t){var e=t.detail.eventName;this.logInfo("[lottery-oper] onLotteryEvent",t),"onCopy"===e?this.onCopy({currentTarget:{dataset:{token:t.detail.token}}}):"onClickLotteryAddress"===e&&this.onClickLotteryAddress()}}})},67:function(t,e,o){t.exports=o(308)}},entries:[[67,0,1,5,7,16,2,3,4,6,8,10,13,18,25,24]]}]); 
 			}); 	require("wxlive-components/lottery-oper/lottery-oper.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/lottery/lottery.js';global.__wxRouteBegin = true; 	define("wxlive-components/lottery/lottery.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/16.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/13.js"),require("../../_commons/18.js"),{ids:[68],modules:{300:function(t,e,o){"use strict";o.r(e);var r=o(27),a=o.n(r),i=o(35),s=o.n(i),n=o(7),c=o.n(n),y=o(5),h=o(23),l=o(0),u=o(3),m=o(1);function L(t,e){var o=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),o.push.apply(o,r)}return o}function d(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?L(Object(o),!0).forEach((function(e){c()(t,e,o[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):L(Object(o)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))}))}return t}Component({behaviors:[y.a,h.a],data:{componentName:"lottery",canvas:"",lotteryId:"",lotteryType:"",showLotteryIcon:!1,isSupportAnimation:!1,lotteryCountTime:"",showLotteryCountTime:!1,showLotteryOper:!1,isLotteryOpen:!1,isPlayLotteryAnimation:!1,showRecord:!1,isJoinedLotteryTeam:!1,lotteryTeamMembers:[]},lifetimes:{detached:function(){clearTimeout(this.lotteryCountTime),this.lotteryAnimation=null}},methods:{onStoreDataReady:function(){var t=this;this.storeData.leftLotteryTime>0&&this.storeData.curLiveStatusCode===l.a.LIVE_STATUS.END&&(this.storeSetData({showLotteryCountTime:!1,lotteryCountTime:"",showLotteryOper:!1}),this.handleLotteryFinish(this.storeData.lotteryId)),setTimeout((function(){t.createLotteryAnimation()}),1e3)},clickLottery:function(){var t=this;if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==l.a.SHARE_FRIENDS_SCENE){var e=this.storeData,o=e.showPushComment,r=e.showStorePanel,a=e.showProfileModal,i=e.showForbidUserList,s=e.curLiveStatusCode,n=e.isClearScreen,c=e.showLotteryOper,y=e.showLotteryIcon,h=e.lotteryPush,u=e.myLotteryTeamId;if(o||r||a||i||c)return this.logInfo("点击抽奖，关闭弹窗",{showPushComment:o,showStorePanel:r,showProfileModal:a,showForbidUserList:i}),void this.storeSetData({showPushComment:!1,showStorePanel:!1,showProfileModal:!1,showForbidUserList:!1});if(!n&&!c&&y){var L=this.data,d=L.isLotteryOpen,p=L.lotteryId;2==+h.participate_type&&!d&&s!==l.a.LIVE_STATUS.END&&s!==l.a.LIVE_STATUS.REPLAY?this.liveManager.getUserInfo().then((function(e){t.joinLotteryTeam(p,u),t.storeSetData({showLotteryOper:!0})})):this.storeSetData({showLotteryOper:!0}),this.liveManager.addReportMMData({actionType:4,subActionType:21,lotteryId:p,lotteryParticipateType:h.participate_type})}}else m.a.tipsSimple("请前往小程序使用完整服务")},isNotLotteryTeamShareObserver:function(t){if(t){var e=this.storeData.lotteryId;this.joinLotteryTeam(e)}},lotteryTeamMembersObserver:function(t){if(t&&t.length){var e=this.storeData,o=e.roomAppid,r=e.roomId,a=e.curOpenid,i=e.lotteryPush,s=2==+i.participate_type,n=t.find((function(t){return t.openid===a})),c=!1;s&&n&&(c=1!==t.length||!!wx.getStorageSync("isOnShare-".concat(o,"-").concat(r,"-").concat(i.id))),this.setData({isJoinedLotteryTeam:c})}},roomDynamicInfoObserver:function(t){var e=this;try{if(!t)return;var o=this.getCurLotteryId(t),r=this.storeData.lastGetLotteryId;if(null===o||o===r)return;this.logInfo("[抽奖] lotteryId",o),u.a.getLotteryById(d(d({},this.getReqBase()),{},{content:o})).then((function(t){e.logInfo("[抽奖] lotteryPush",t);var a=2==+t.participate_type;e.handleLotteryToast(o,r,a),e.isAlreadyPlayOpenLottery=!1,e.storeSetData({showLotteryComplete:!1,showLotteryLoading:!0,lotteryId:o,lotteryPush:t,lotteryTeamMembers:[]});var i=+t.status;if(e.handleNeverGetLotteryResult(o,i),i!==l.a.LOTTERY_STATUS.LOTTERY_PUSHED&&i!==l.a.LOTTERY_STATUS.LOTTERY_NOT_PUSH&&e.storeSetData({lastGetLotteryId:o}),i===l.a.LOTTERY_STATUS.LOTTERY_FINISHED||e.liveManager.data.curLiveStatusCode===l.a.LIVE_STATUS.END)e.handleLotteryFinish(o);else if(e.ifParticipated(o,a),e.handleLotteryUnFinish(o,t),a){var s=e.storeData,n=s.isEnterLotteryTeamFromShare,c=s.pathLotteryId,y=s.lotteryTeamId,h=s.showLotteryOper;n&&o===c?e.getLotteryTeam(o,y,!0):h?e.joinLotteryTeam(o):e.getLotteryTeam(o)}else e.storeSetData({showLotteryComplete:!0,showLotteryLoading:!1})}))}catch(t){this.logError("[lottery] logic err",t),this.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}},handleLotteryToast:function(t,e,o){var r=this,a=this.storeData,i=a.curLiveStatusCode,s=a.curOpenid,n=a.pathLotteryId,c=n||this.storeData.cacheLotteryId;if(i===l.a.LIVE_STATUS.LIVE&&-1===e&&t!==c){if(this.storeSetData({cacheLotteryId:t}),0===c)return;u.a.getLotteryResult(d(d({},this.getReqBase()),{},{content:c})).then((function(e){var a=e.current&&e.current.luckmen||[],i=!1,n=r;if(a.forEach((function(e){e.openid===s&&(i=!0,setTimeout((function(){!n.storeData.showLotteryOper&&m.a.tipsSimple("请在“抽奖礼盒-中奖记录”中查看中奖信息",3e3),n.logInfo("请在“抽奖礼盒-中奖记录”中查看中奖信息",t,c)}),3e3))})),!i)if(o){var y={team_id:0,activity_id:c,type:1,extension:"1",cache_option:l.a.LIVE_STATUS.END||l.a.LIVE_STATUS.REPLAY?0:1};u.a.getLotteryTeam(d(d({},n.getReqBase()),{},{content:y})).then((function(t){var e=t&&+t.team_id||0;n.handleNotWinLotteryToast(c,e)})).catch((function(t){console.warn("handleLotteryToast getLotteryTeam fail",t)}))}else n.handleNotWinLotteryToast(c)}))}},handleNotWinLotteryToast:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,o=this;u.a.getParticipated(d(d({},this.getReqBase()),{},{content:{lottery_id:t,team_id:e}})).then((function(e){+e?setTimeout((function(){!o.storeData.showLotteryOper&&m.a.tipsSimple("上次抽奖已结束",3e3),o.logInfo("上次抽奖已结束",t)}),3e3):setTimeout((function(){!o.storeData.showLotteryOper&&m.a.tipsSimple("上次参与的抽奖已结束，很遗憾未中奖",3e3),o.logInfo("上次参与的抽奖已结束，很遗憾未中奖",t)}),3e3)}))},ifParticipated:function(t,e){var o=this;if(e){var r={team_id:0,activity_id:t,type:1,extension:"1",cache_option:l.a.LIVE_STATUS.END||l.a.LIVE_STATUS.REPLAY?0:1};u.a.getLotteryTeam(d(d({},this.getReqBase()),{},{content:r})).then((function(e){var r=e&&+e.team_id||0,a=e&&e.members||[];o.storeSetData({myLotteryTeamId:r,myLotteryTeamMembers:a}),u.a.getParticipated(d(d({},o.getReqBase()),{},{content:{lottery_id:t,team_id:r}})).then((function(t){+t||o.storeSetData({lotteryPush:d(d({},o.liveManager.data.lotteryPush),{},{isParticipate:!0})})}))})).catch((function(t){console.warn("ifParticipated getLotteryTeam fail",t)}))}else u.a.getParticipated(d(d({},this.getReqBase()),{},{content:{lottery_id:t,team_id:0}})).then((function(t){+t||o.storeSetData({lotteryPush:d(d({},o.liveManager.data.lotteryPush),{},{isParticipate:!0})})}))},handleNeverGetLotteryResult:function(t,e){var o=this;!this.storeData.hasGotLotteryResult&&e<=l.a.LOTTERY_STATUS.LOTTERY_RUNNING&&u.a.getLotteryResult(d(d({},this.getReqBase()),{},{content:t})).then(function(){var t=s()(a.a.mark((function t(e){var r,i;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o.logInfo("handleNeverGetLotteryResult, handleLotteryFinish",e),o.storeSetData({isHistoryLuck:e.is_history_luck,hasGotLotteryResult:!0}),r=[],!e.is_history_luck){t.next=9;break}return t.next=6,u.a.getLotteryResultHistory(d({},o.getReqBase()));case 6:i=t.sent,o.logInfo("getLotteryResultHistory",i),i.history&&(r=o._handletLotteryHisteryRecord(i.history||[]));case 9:r.length>0&&o.storeSetData({historyLotteryLuckMen:r});case 10:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}())}}})},66:function(t,e,o){t.exports=o(300)}},entries:[[66,0,1,5,7,16,2,3,4,6,8,13,18]]}]); 
 			}); 	require("wxlive-components/lottery/lottery.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/menu-half-pusher/menu-half-pusher.js';global.__wxRouteBegin = true; 	define("wxlive-components/menu-half-pusher/menu-half-pusher.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/9.js"),require("../../_commons/14.js"),{ids:[69],modules:{412:function(e,t,i){"use strict";i.r(t);var o=i(11);Component({options:{multipleSlots:!0,addGlobalClass:!0},properties:{closeable:{type:Boolean,value:!1},size:{type:String,value:"mini"},returnType:{type:String,value:"close"},extClass:{type:String,value:""},height:{type:String,value:""},returnType:{type:String,value:"close"},bodyStyle:{type:String,value:""},isShow:{type:Boolean,value:!0},isShowAnimation:{type:Boolean,value:!1},screenType:{type:String,value:""},isResponseHorizontal:{type:Boolean,value:!1}},observers:{size:function(){this.uiCount()},isShow:function(e){this.setData({dataIsShow:e})},screenType:function(){var e=this;this.uiCountScrollViewHeight(),setTimeout((function(){e.uiCountScrollViewHeight()}),600)}},lifetimes:{attached:function(){var e=this;this.uiCountScrollViewHeight(),setTimeout((function(){e.uiCountScrollViewHeight()}),600)}},data:{menuHeight:0,dataIsShow:!1},methods:{uiCount:function(){var e=o.a.getScreenHeight();this.setData({menuHeight:"mini"===this.data.size?36.453*e/100:e/2})},uiCountScrollViewHeight:function(){"horizontal"===this.data.screenType?this.setData({scrollViewHeight:o.a.getScreenHeight()-70}):this.setData({scrollViewHeight:.5073*o.a.getScreenHeight()-20})},closeMenuHalf:function(){var e=this;console.log("关闭面板"),this.setData({dataIsShow:!1}),this.data.isShowAnimation?setTimeout((function(){e.close()}),200):this.close()},close:function(){this.triggerEvent("closeevent",{close:!0}),this.triggerEvent("close",{close:!0})},returnMenuHalf:function(){this.triggerEvent("returnevent",{})}},lifetimes:{attached:function(){this.uiCount()}}})},80:function(e,t,i){e.exports=i(412)}},entries:[[80,0,1,2,3,9,14]]}]); 
 			}); 	require("wxlive-components/menu-half-pusher/menu-half-pusher.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/menu-half/menu-half.js';global.__wxRouteBegin = true; 	define("wxlive-components/menu-half/menu-half.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/9.js"),require("../../_commons/14.js"),{ids:[70],modules:{508:function(e,t,s){"use strict";s.r(t);var i=s(11);Component({options:{multipleSlots:!0,addGlobalClass:!0},properties:{closeable:{type:Boolean,value:!0},size:{type:String,value:"mini"},height:{type:String,value:""},returnType:{type:String,value:"close"},bodyStyle:{type:String,value:""},isShow:{type:Boolean,value:!1},isShowAnimation:{type:Boolean,value:!1},extClass:{type:String,value:""},isMaskTransparent:{type:Boolean,value:!1},screenType:{type:String,value:"vertical"},isMaskClose:{type:Boolean,value:!0}},observers:{size:function(){this.uiCount()},isShow:function(){this.setData({dataIsShow:this.data.isShow})}},data:{menuHeight:0,dataIsShow:!1},methods:{uiPlatform:function(){var e=wx.getSystemInfoSync().platform;this.setData({uiPlatform:e})},uiCount:function(){var e=i.a.getScreenHeight();this.setData({menuHeight:"mini"===this.data.size?36.453*e/100:e/2})},closeMenuHalf:function(e){var t=this,s=e.currentTarget.dataset.from;("mask"===s&&this.data.isMaskClose||"mask"!==s)&&(this.setData({dataIsShow:!1}),this.data.isShowAnimation?setTimeout((function(){t.triggerEvent("closeevent",{close:!0},{})}),200):this.triggerEvent("closeevent",{close:!0},{}))},returnMenuHalf:function(e){var t=this;this.setData({dataIsShow:!1}),this.data.isShowAnimation?setTimeout((function(){t.triggerEvent("closeevent",{close:!0,type:"back"},{})}),200):this.triggerEvent("closeevent",{close:!0,type:"back"},{})}},lifetimes:{attached:function(){this.uiCount(),this.uiPlatform()}}})},92:function(e,t,s){e.exports=s(508)}},entries:[[92,0,1,2,3,9,14]]}]); 
 			}); 	require("wxlive-components/menu-half/menu-half.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/mic-panel/mic-panel.js';global.__wxRouteBegin = true; 	define("wxlive-components/mic-panel/mic-panel.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/19.js"),{ids:[71],modules:{404:function(e,t,i){"use strict";i.r(t);var a=i(7),n=i.n(a),r=i(0),c=i(5),o=i(3),s=i(1),l=i(21),g=i(2);function p(e,t){var i=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),i.push.apply(i,a)}return i}function M(e){for(var t=1;t<arguments.length;t++){var i=null!=arguments[t]?arguments[t]:{};t%2?p(Object(i),!0).forEach((function(t){n()(e,t,i[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(i)):p(Object(i)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(i,t))}))}return e}Component({behaviors:[c.a,l.a],properties:{linkMicType:{type:Number,value:1},micPanelMode:{type:Number,value:r.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE},isShow:{type:Boolean,value:!1}},data:{componentName:"micPanelPlayer",triggerClickLinkMic:!1,triggerCancelLinkMicRequest:!1,avatarUrl:"",nickname:"",confirmLeftTime:0,triggerRejectInvition:!1,triggerAcceptInvition:!1,linkMicLastTime:0,linkMicLastTimeFormat:"",triggerClickChangeLinkMicType:!1,canAccept:!1,triggerClickHangUp:!1,needConfirm:!0,linkMicRecover:!1,anchorCancelInvition:!1,showMicPanel:!1,audiencePushEnableMic:!1,micBan:!1,isNameVerify:-1,isCaton:!1},observers:{micPanelMode:function(e){var t=this;if(e===r.a.MIC_PLAYER_MODE.INVITING){var i=this;setTimeout((function(){t.storeData.linkMicType===r.a.LINK_MIC_TYPE.VIDEO&&wx.createSelectorQuery().in(t).select("#mic-panel__video-screen").boundingClientRect((function(e){if(e){var t=parseInt(e.top),a=parseInt(e.left-12);i.storeData.micPanelMode!==r.a.MIC_PLAYER_MODE.INVITING||t==i.storeData.micTagTop&&a==i.storeData.micTagLeft||(i.logInfo("设置连麦小窗位置, top:",t,", left:",a),i.storeSetData({micTagTop:t,micTagLeft:a}))}})).exec()}),0)}}},methods:{onNavigatorSucc:function(){this.storeSetData({showMicPanel:!1})},onClickLinkMic:function(e){var t=this;if(!this.data.triggerClickLinkMic){this.data.triggerClickLinkMic=!0;var i="video"===e.currentTarget.dataset.type?r.a.LINK_MIC_TYPE.VIDEO:r.a.LINK_MIC_TYPE.AUDIO;this.liveManager.getUserInfo().then((function(e){var a=e.avatarBig||e.avatar,n=e.nickname;t.storeSetData({micPanelMode:r.a.MIC_PLAYER_MODE.APPLYING,linkMicType:i,avatarUrl:a,nickname:n}),o.a.requestLinkMic(M(M({},t.getReqBase()),{},{linkMicType:i,score:t.storeData.linkMicScore,extra:JSON.stringify({nickname:n,avatar:a,openid:t.storeData.curOpenid})})).then((function(e){t.logInfo("申请连麦 succ"),t.addReportMMData({actionType:3,subActionType:19,reserves1:i}),t.data.triggerClickLinkMic=!1,o.a.getLinkMicApplyBarrages(M({},t.getReqBase())).then((function(e){if(e.list&&e.list.length>0){var i=JSON.parse(e.list[0].msg_content).cnt;i>=2&&t.storeSetData({addLinkMicBarrage:{content:t.formatLinkMicBarrage(i),msg_id:e.list[0].msg_id}})}}))})).catch((function(e){t.logInfo("申请连麦 fail",e);var i=e&&(+e.ret||+e.err_code)||e.errMsg&&+e.errMsg.split(":")[2];1009===i||i.indexOf("1009")>-1?s.a.tipsSimple("当前申请人数过多，请稍后再试。"):s.a.tipsSimple("申请失败，请稍后重试。"),t.storeSetData({micPanelMode:r.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,showMicPanel:!0}),t.data.triggerClickLinkMic=!1}))})).catch((function(e){t.data.triggerClickLinkMic=!1,!e||e.errMsg,t.logInfo("getUserInfo error",e)}))}},cancelLinkMicRequest:function(){var e=this;this.data.triggerCancelLinkMicRequest||(this.data.triggerCancelLinkMicRequest=!0,o.a.cancelLinkMicRequest(M({},this.getReqBase())).then((function(t){s.a.tipsSimple("已取消连麦申请"),e.storeSetData({micPanelMode:r.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,showMicPanel:!1}),e.logInfo("取消连麦 成功,",t),e.data.triggerCancelLinkMicRequest=!1})).catch((function(t){e.logInfo("取消连麦 fail,",t),s.a.tipsSimple("取消失败"),e.data.triggerCancelLinkMicRequest=!1})))},onCloseEvent:function(e){e.detail.close&&this.storeSetData({showMicPanel:!1})},onClickRejectInvition:function(){var e=this;this.storeData.anchorCancelInvition?this.logInfo("主播已取消，不能拒绝"):this.data.triggerRejectInvition||(this.data.triggerRejectInvition=!0,this.sendRejectAnchorInvition().then((function(t){e.logInfo("拒绝连麦邀请 succ"),s.a.tipsSimple("已拒绝"),e.storeSetData({micPanelMode:r.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,showMicPanel:!1,audiencePushUrl:""}),e.data.triggerRejectInvition=!1})).catch((function(t){e.data.triggerRejectInvition=!1,e.logInfo("拒绝连麦邀请 fail",t)})))},onClickAcceptInvition:function(){var e=this;this.storeData.anchorCancelInvition?this.logInfo("主播已取消，不能接受"):this.storeData.canAccept?this.data.triggerAcceptInvition||(this.data.triggerAcceptInvition=!0,this.logInfo("sendAcceptAnchorInvition req, 给主播的实时流播放地址:"+this.storeData.playUrlForPusher.url),this.sendAcceptAnchorInvition(this.storeData.playUrlForPusher,this.storeData.linkMicType).then((function(t){wx.vibrateLong(),-1==e.storeData.livePlayUrl.indexOf("rtmp://")&&e.storeData.livePlayUrl&&(e.logInfo("保存非实时流",e.storeData.livePlayUrl),g.a.setDelayPlayUrl(e.storeData.livePlayUrl)),e.storeSetData({micPanelMode:r.a.MIC_PLAYER_MODE.CONNECTING,showMicPanel:!1,showOthersMicTag:!1,playerMode:"RTC",livePlayUrl:e.storeData.realTimePlayUrl,minCache:.2,maxCache:.3,linkMicLastTime:0,linkMicLastTimeFormat:"00:00",startLinkMicTimer:!0,micTagLeft:-1,micTagTop:-1}),setTimeout((function(){e.setMicTagPosition()}),0),e.logInfo("sendAcceptAnchorInvition succ, 播放实时流:",e.storeData.realTimePlayUrl),e.addReportMMData({actionType:3,subActionType:20,reserves1:e.storeData.linkMicType}),e.data.triggerAcceptInvition=!1})).catch((function(t){e.data.triggerAcceptInvition=!1,e.logInfo("sendAcceptAnchorInvition fail",t)}))):s.a.tipsSimple("请稍后重试")},onClickChangeLinkMicType:function(e){var t=this;if(!this.data.triggerClickChangeLinkMicType){this.data.triggerClickChangeLinkMicType=!0;var i=this.data.linkMicType==r.a.LINK_MIC_TYPE.VIDEO?r.a.LINK_MIC_TYPE.AUDIO:r.a.LINK_MIC_TYPE.VIDEO;o.a.changeLinkMicType(M(M({},this.getReqBase()),{},{linkMicType:i})).then((function(e){s.a.tipsSimple("切换成功"),t.storeSetData({linkMicType:i}),t.data.triggerClickChangeLinkMicType=!1,t.logInfo("切换连麦类型："+(i==r.a.LINK_MIC_TYPE.AUDIO?"音频":"视频")+" succ")})).catch((function(e){s.a.tipsSimple("切换失败"),t.data.triggerClickChangeLinkMicType=!1,t.logInfo("切换连麦类型："+(i==r.a.LINK_MIC_TYPE.AUDIO?"音频":"视频")+" fail",e)}))}},onClickHangUp:function(){var e=this;this.data.triggerClickHangUp||s.a.tipsConfirm({title:"结束连麦",onConfirm:function(){e.data.triggerClickHangUp=!0,e.sendAudienceHangUp().then((function(t){e.logInfo("挂断连麦 succ"),s.a.tipsSimple("挂断成功"),e.addReportMMData({actionType:3,subActionType:18,reserves1:e.storeData.linkMicType,reserve2:e.storeData.linkMicLastTime}),e.handleAudienceHangUp(),e.data.triggerClickHangUp=!1})).catch((function(t){e.data.triggerClickHangUp=!1,e.logInfo("挂断连麦 fail",t),s.a.tipsSimple("挂断失败")}))}})},onClickMute:function(){this.storeData.micBan?s.a.tipsSimple("主播已经将你静音"):(this.logInfo(this.storeData.audiencePushEnableMic?"静音":"取消静音"),this.storeSetData({audiencePushEnableMic:!this.storeData.audiencePushEnableMic}))},formatLinkMicBarrage:function(e){return e<=99?this.storeData.nickname+"等"+e+"人刚申请了连麦":this.storeData.nickname+"等99+人刚申请了连麦"}}})},79:function(e,t,i){e.exports=i(404)}},entries:[[79,0,1,5,7,2,3,4,6,8,19]]}]); 
 			}); 	require("wxlive-components/mic-panel/mic-panel.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/mic-system-msg/mic-system-msg.js';global.__wxRouteBegin = true; 	define("wxlive-components/mic-system-msg/mic-system-msg.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),require("../../_commons/10.js"),require("../../_commons/22.js"),{ids:[72],modules:{428:function(e,s,r){"use strict";r.r(s);var o=r(5);Component({behaviors:[o.a],properties:{micPanelMode:{type:Number,value:-1},leftTime:{type:Number,value:60}},data:{componentName:"micSystemMsg",linkMicType:0,isClearScreen:!1},methods:{onMicSystemMsgTap:function(){this.data.triggerMicMsgTap||(this.data.triggerMicMsgTap=!0,this.storeSetData({showMicPanel:!0}),this.data.triggerMicMsgTap=!1)}}})},82:function(e,s,r){e.exports=r(428)}},entries:[[82,0,1,5,7,2,3,4,6,8,9,10,22]]}]); 
 			}); 	require("wxlive-components/mic-system-msg/mic-system-msg.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/mic-tag/mic-tag.js';global.__wxRouteBegin = true; 	define("wxlive-components/mic-tag/mic-tag.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/19.js"),{ids:[73],modules:{396:function(t,a,i){"use strict";i.r(a);var s=i(0),n=i(5),o=i(1),r=i(21),c=i(2),l=i(9);Component({behaviors:[n.a,r.a],data:{componentName:"micTag",linkMicType:0,audiencePushUrl:"",audiencePushEnableCamera:!1,audiencePushEnableMic:!0,micBan:!1,pusherContext:null,micPanelMode:s.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,avatarUrl:"",nickname:"",showOthersMicTag:!1,othersNickname:"",othersAvatarUrl:"",needConfirm:!0,pusherWidth:120,pusherHeight:160,showMicPanel:!1,waitingImagePath:"https://res.wx.qq.com/op_res/7L75IqmPj9RkoGQORIvAoBx8uMekH-xvYlx5wM4dGp0PZ7QIfXl56_GnlgHn7PrU"},pageLifetimes:{hide:function(){null!==this.data.pusherContext&&(this.data.pusherContext.stop(),this.data.pusherContext=null)}},methods:{onLiveStatechange:function(e){var t=e.detail.code;if(1002==t)this.logInfo("推流成功：",t),this.data.pusherContext.stopPreview(),this.storeData.needConfirm?0==this.storeData.showMicPanel?this.storeSetData({showMicPanel:!0,canAccept:!0}):this.storeSetData({canAccept:!0}):this.sendRecoverLinkMic();else if(t<0)l.a.addReportItem({biz_id:l.a.LINK_MIC_BIZ_ID,type:l.a.LIVE_PUSHER_ERROR_TYPE,error_code:t}),this.addReportMMData({actionType:3,subActionType:21,reserves:1}),[-1307,-1313].indexOf(t)>-1&&(o.a.tipsSimple("连麦失败"),this.sendAudienceHangUp(),this.handleAudienceHangUp()),this.logInfo("onlivestatechange, 严重错误, code:",t);else{switch(t){case 1101:this.logInfo("上行带宽太小，上传数据受阻")}this.logInfo("onlivestatechange, code:",e.detail)}},onLiveError:function(e){e&&e.detail&&e.detail.errMsg&&e.detail.errMsg.indexOf("Not allowed")>-1&&(o.a.tipsSimple("连麦失败，小程序未授权摄像头或麦克风。"),this.sendAudienceHangUp(),this.handleAudienceHangUp()),this.logInfo("onLiveError, code:"+JSON.stringify(e))},onLiveNetStatus:function(e){e.detail.info},audiencePushUrlObserver:function(t,a){if(t)try{Date.now();this.data.pusherContext=wx.createLivePusherContext(),this.logInfo("audiencePushUrlObserver:",t);var i=this;setTimeout((function(){i.data.pusherContext?i.data.pusherContext.startPreview({success:function(e){i.logInfo("连麦观众pusher startPreview成功"),i.data.pusherContext.start({success:function(e){i.logInfo("连麦观众pusher成功start")},fail:function(e){o.a.tipsSimple("连麦失败"),i.sendAudienceHangUp(),i.handleAudienceHangUp(),i.logInfo("连麦观众pusher失败start",e)}})},fail:function(e){o.a.tipsSimple("连麦失败"),i.sendAudienceHangUp(),i.handleAudienceHangUp(),i.logInfo("连麦观众pusher startPreview失败",e)}}):(i.sendAudienceHangUp(),i.handleAudienceHangUp(),i.logInfo("连麦观众pusher createLivePusherContext失败",e))}),200)}catch(e){this.logInfo("audiencePushUrlObserver catch error",e)}else this.logInfo("audiencePushUrlObserver no url, stop pusher"),null!=this.data.pusherContext&&(this.data.pusherContext.stop(),this.data.pusherContext=null)},onMicTagTap:function(){this.data.triggerMigTagTap||this.storeData.micPanelMode===s.a.MIC_PLAYER_MODE.CONNECTING&&(this.data.triggerMigTagTap=!0,this.storeSetData({showMicPanel:!this.storeData.showMicPanel}),this.data.triggerMigTagTap=!1)},sendRecoverLinkMic:function(){var e=this;this.sendViewerRecoverLinkMic(this.storeData.linkMicType,this.storeData.playUrlForPusher).then((function(t){e.setMicTagPosition(),wx.vibrateLong(),e.logInfo("rtc url for player:"+e.storeData.realTimePlayUrl),-1==e.storeData.livePlayUrl.indexOf("rtmp://")&&e.storeData.livePlayUrl&&(e.logInfo("保存非实时流",e.storeData.livePlayUrl),c.a.setDelayPlayUrl(e.storeData.livePlayUrl)),e.storeSetData({showMicPanel:!0,playerMode:"RTC",livePlayUrl:e.storeData.realTimePlayUrl,minCache:.2,maxCache:.3,startLinkMicTimer:!0}),e.logInfo("恢复连麦 sendViewerRecoverLinkMic succ",t)})).catch((function(t){o.a.tipsSimple("连麦失败"),e.logInfo("恢复连麦 sendViewerRecoverLinkMic fail",t)}))}}})},78:function(e,t,a){e.exports=a(396)}},entries:[[78,0,1,5,7,2,3,4,6,8,19]]}]); 
 			}); 	require("wxlive-components/mic-tag/mic-tag.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/notice-toptips/notice-toptips.js';global.__wxRouteBegin = true; 	define("wxlive-components/notice-toptips/notice-toptips.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/10.js"),{ids:[74],modules:{452:function(t,e,o){"use strict";o.r(e);var i=o(0),s=o(1),n=o(5);Component({behaviors:[n.a],data:{componentName:"noticeToptips",noticeInfo:{}},detached:function(){clearTimeout(this._timer)},methods:{onStoreDataReady:function(){var t=this,e=this.storeData.noticeInfo,o=1e3*Math.max(0,e.end_time-this.liveManager.getServerTime());this._timer=setTimeout((function(){t.storeSetData({showNoticeToptips:!1})}),o)},close:function(){var t=this.storeData.noticeInfo;if(2==t.type){var e=this.storeData.cacheCloseNoticeMsgIdList||[];e.push(this.storeData.noticeInfo.msg_id),this.storeSetData({cacheCloseNoticeMsgIdList:e,showNoticeToptips:!1})}else if(1==t.type){var o=this.storeData.officeNoticeMsgIdList||[];o.push(this.storeData.noticeInfo.msg_id),this.storeSetData({officeNoticeMsgIdList:o,showNoticeToptips:!1})}},navigateToMiniProgramSucc:function(){},navigateToMiniProgramFail:function(){},navigateToUrl:function(){var t=this.storeData.noticeInfo,e=t.jump_type,o=t.jump_url;t.jump_appid;e==i.a.ACTIVITY_JUMP_TYPE.H5&&s.a.openUrl({url:o,success:function(){},fail:function(){}})}}})},85:function(t,e,o){t.exports=o(452)}},entries:[[85,0,1,5,7,2,3,4,6,8,10]]}]); 
 			}); 	require("wxlive-components/notice-toptips/notice-toptips.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/operate-paster/operate-paster.js';global.__wxRouteBegin = true; 	define("wxlive-components/operate-paster/operate-paster.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/13.js"),{ids:[75],modules:{372:function(t,e,a){"use strict";a.r(e);var i=a(0),o=a(1),r=a(2),n=a(5),s=a(32);Component({behaviors:[n.a],properties:{},data:{componentName:"operatePaster",activityInfo:{},jumpExtraData:{},isClearScreen:!1},observers:{},methods:{onStoreDataReady:function(){var t=this;this.storeData.activityInfo&&this.storeData.activityInfo.is_animation&&this.createOperatePasterAnimation((function(e){t.logInfo("init paster res",e),e?t.playOperatePasterAnimation():setTimeout((function(){t.createOperatePasterAnimation((function(e){t.logInfo("init paster delay res",e),e&&t.playOperatePasterAnimation()}))}),800)}))},createOperatePasterAnimation:function(t){var e=this;if(this.storeData?this.storeData.isSupportAnimation:r.a.isSupportAnimation()){var a=new s.default;this.createSelectorQuery().select("#operate-paster__canvas").fields({size:!0,node:!0},(function(i){if(i&&i.node){var o=i.node,r=o.getContext("2d"),n=wx.getSystemInfoSync().pixelRatio;o.width=i.width*n,o.height=i.height*n,a.setup(o);var s=a.loadAnimation({loop:!1,autoplay:!1,renderer:"canvas",path:e.data.activityInfo.cdn_url,rendererSettings:{context:r}});e.operatePasterAnimation=s,t&&t(!0)}})).exec()}},playOperatePasterAnimation:function(){this.data.isClearScreen||(this.storeData?this.storeData.isSupportAnimation:r.a.isSupportAnimation())&&this.operatePasterAnimation&&this.operatePasterAnimation.play()},clickOperatePaster:function(){var t=this.storeData,e=t.isClearScreen,a=t.screenType;if(!e&&"horizontal"!==a){var r=this.data.activityInfo.jump_type,n=this.data.activityInfo.jump_appid+"_"+this.data.activityInfo.jump_url;this.data.activityInfo.jump_type===i.a.ACTIVITY_JUMP_TYPE.H5&&o.a.openUrl({url:this.data.activityInfo.jump_url,success:function(){this.addReportMMData({actionType:3,subActionType:17,reserves:1,pasterLink:n})},fail:function(){this.addReportMMData({actionType:3,subActionType:17,reserves:2,pasterLink:n})}}),this.addReportMMData({actionType:4,subActionType:36,reserves:r+1})}},navigateToMiniProgramSucc:function(){var t=this.data.activityInfo,e=t.jump_appid,a=t.jump_url;this.addReportMMData({actionType:3,subActionType:17,reserves:1,pasterLink:"".concat(e,"_").concat(a)})},navigateToMiniProgramFail:function(){var t=this.data.activityInfo,e=t.jump_appid,a=t.jump_url;this.addReportMMData({actionType:3,subActionType:17,reserves:2,pasterLink:"".concat(e,"_").concat(a)})}}})},75:function(t,e,a){t.exports=a(372)}},entries:[[75,0,1,5,7,2,3,4,6,8,13]]}]); 
 			}); 	require("wxlive-components/operate-paster/operate-paster.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/page-live-player/page-live-player.js';global.__wxRouteBegin = true; 	define("wxlive-components/page-live-player/page-live-player.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/10.js"),require("../../_commons/11.js"),require("../../_commons/15.js"),require("../../_commons/19.js"),require("../../_commons/26.js"),{ids:[76],modules:{149:function(e,t,i){"use strict";i.r(t);var a=i(7),o=i.n(a),n=i(0),s=i(1),r=i(24),c=i(5),h=i(21),l=i(12),_=i(3),I=i(2);function d(e,t){var i=Object.keys(e);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);t&&(a=a.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),i.push.apply(i,a)}return i}function p(e){for(var t=1;t<arguments.length;t++){var i=null!=arguments[t]?arguments[t]:{};t%2?d(Object(i),!0).forEach((function(t){o()(e,t,i[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(i)):d(Object(i)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(i,t))}))}return e}Component({behaviors:[r.a,c.a,h.a],data:{componentName:"pageLivePlayer",curLiveStatusCode:"",allLiveStatusCode:n.a.LIVE_STATUS,isPriorPlayerPerpare:!0,pictureInPictureMode:["push","pop"],closePictureInPicturePop:!1,closePictureInPictureMode:!1,livePlayUrl:"",showLivePlayer:!0,isLivePlaying:!1,isM3u8:!1,roomImg:"",showRoomImg:!1,showLoading:!1,isPushStream:!1,screenType:"",waterMarkBottom:0,screenVerticalHeight:0,uiScreenWithWatermarkGap:0,showHorizontalBtn:!1,isClearScreen:!1,rtxName:"",isGovernment:!1,isNetworkDisconnection:!1,playingLayerStyle:"",playerTips:"",hidePlayerGuide:!1,isPCFullScreen:!1,_isFirstGetNetworkType:!0,_pictureInPictureEnterLivePlay:!0,_onEnterBackground:!1,isHorizontalPC:!1,playerMode:"live",minCache:1,maxCache:3,showMicPanel:!1,micPanelMode:n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,linkMicType:0,linkMicScore:0,linkMicLastTimer:null,micTagTop:-1,micTagLeft:-1,linkMicConfirmTimer:null,curOpenid:"",lastSwitchBitrateTime:0,hasGetSubAnchors:!1,isRoomLinkMicBan:!1,anchorOpenLinkMic:!1,coverFuzzy:!1,hangUpLinkMicCountTime:0,hasHandleLinkMicInfo:!1,scaleRate:1,translateX:0,translateY:0,videoWidthScale:0,videoHeightScale:0,videoWidth:0,videoHeight:0,useContain:!1,transformDuration:!1},created:function(){this._isNetworkDisconnection=!1},attached:function(){this.logInfo("page-live-player attached")},detached:function(){this.logInfo("page-live-player detached"),this.clear()},ready:function(){this.logInfo("page-live-player ready"),this.linkMicInit(!0)},pageLifetimes:{show:function(){var e=this;this.onNetworkStatusChange(),this._isFeedsType=!(this.storeData.type!==n.a.SCENE_TYPE.RECOMMEND&&this.storeData.type!==n.a.SCENE_TYPE.FOLLOW&&this.storeData.type!==n.a.SCENE_TYPE.ACTIVITY),this.data._pictureInPictureEnterLivePlay=!0,this.data._onEnterBackground=!1,this.isNavigateBackFromMiniProgram()&&(this.logInfo("pageLifetimes show 跳至仿原生/小程序再返回时需要重新创建live-player"),this._notPfReport=1,this._notPfReportMsg="跳至仿原生/小程序再返回时",this.storeSetData({showLivePlayer:!1},(function(){e.storeSetData({showLivePlayer:!0})}))),this.storeSetData({pictureInPictureMode:["push","pop"],isHideLotteryOper:!1}),this.logInfo("page-live-player show"),this.linkMicInit(!0)},hide:function(){this.logInfo("page-live-player hide"),this.clear(),s.a.offNetworkStatusChange()}},methods:{clear:function(){this.data._pictureInPictureEnterLivePlay=!1,this.data._onEnterBackground=!0,this.resetLinkMic(!0,!1)},linkMicInit:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(l.a.containMsgCallback(this.data._onNewMsg)||(this.data._onNewMsg=this.handleLinkMicC2CMsg.bind(this),l.a.onNewMsg(this.data._onNewMsg)),this.storeData.hasSkipFirstLinkMicBarrages=!1,this.data.hasHandleLinkMicInfo=!1,I.a.isPC())this.logInfo("pc, not init websocket");else if(this.storeData.anchorOpenLinkMic)if(this.storeData.isRoomLinkMicBan)this.logInfo("运营人员关闭连麦，不初始化websocket");else if(I.a.isDevTools())this.logInfo("开发者工具不连websocket");else if(this.storeData.curOpenid){if(this.storeData.isTestWebSocket&&(this.logInfo("连麦，初始化websocket 2"),l.a.init(p(p({},this.getReqBase()),{},{openId:this.storeData.curOpenid})),l.a.setLogFunction(this.logInfo.bind(this)),this.checkUserNameVerify()),e&&this.storeData.micPanelMode!=n.a.MIC_PLAYER_MODE.APPLYING)this.storeSetData({micPanelMode:n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE});else if(e&&this.storeData.micPanelMode==n.a.MIC_PLAYER_MODE.APPLYING){var t=this.storeData,i=t.nickname,a=t.avatarUrl,o=t.curOpenid,s=t.linkMicScore,r=t.linkMicType;_.a.requestLinkMic(p(p({},this.getReqBase()),{},{linkMicType:r,score:s,extra:JSON.stringify({nickname:i,avatar:a,openid:o})}))}}else this.logInfo("无openid，不连websocket");else this.logInfo("主播未开启连麦开关，不初始化websocket")},onBeforeDataReady:function(){this.performanceData=this.liveManager&&this.liveManager.performanceData||{}},onStoreDataReady:function(){s.a.checkWeChatVersion(),wx.setKeepScreenOn({keepScreenOn:!0}),this.reCountSize(),this.createLivePlayerContext()},wifiTipsFlagObserver:function(e){""!==e&&(this._staticInfoReady=!0,this.logInfo("wifiTipsFlagObserver wifiTipsFlag _staticInfoReadyAction",this.storeData.wifiTipsFlag,this._staticInfoReadyAction),this._staticInfoReadyAction&&(this.checkUserNetwork(),this._staticInfoReadyAction=!1))},preloadWebview:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:200;setTimeout((function(){e.storeData.isAndroid&&"function"==typeof wx.preloadWebview&&(console.warn(">>>preloadNextWebview function not exists or is not android",e.storeData.isAndroid,"function"==typeof wx.preloadWebview),console.warn(">>>preloadNextWebview start preload next webview"),wx.preloadWebview({complete:function(e){console.warn(">>>preloadNextWebview res",JSON.stringify(e))}}))}),t)},curLiveStatusCodeObserver:function(e){var t=this.storeData&&this.storeData.type||0,i=this.storeData&&this.storeData.tips||"",a=!(t!==n.a.SCENE_TYPE.RECOMMEND&&t!==n.a.SCENE_TYPE.FOLLOW&&t!==n.a.SCENE_TYPE.ACTIVITY);e===n.a.LIVE_STATUS.LIVE?this._staticInfoReady?this.checkUserNetwork():a?this._staticInfoReadyAction=!0:this.checkUserNetwork():e&&(this.storeSetData({showLivePlayer:!1}),this.preloadWebview(1e3)),e===n.a.LIVE_STATUS.PAUSE||e===n.a.LIVE_STATUS.ERROR?(this._isLiveStatusError=!0,this.stopLivePlayerContext(),this.logInfo("直播暂停或错误，重置连麦"),this.resetLinkMic(!1)):this._isLiveStatusError&&(this._isLiveStatusError=!1,this.playLivePlayerContext(),this.linkMicInit()),e===n.a.LIVE_STATUS.END&&this.resetLinkMic();var o=i||n.a.LIVE_STATUS_WORDING.FORBID,s=e===n.a.LIVE_STATUS.FORBID?o:n.a.LIVE_STATUS_WORDING[e]||i||"";e!==n.a.LIVE_STATUS.LIVE?this.storeSetData({pictureInPictureMode:"",showLoading:!1,isLivePlaying:!1,showRoomImg:!0,playerTips:s,showMicPanel:!1}):this.storeSetData({pictureInPictureMode:["push","pop"],playerTips:s})},livePlayUrlObserver:function(e,t){t&&(this._isAlreadyGet2007=!1,this.logInfo("切换url",e,t))},exitPictureInPictureModeObserver:function(e){this.logInfo("exitPictureInPictureModeObserver",e),e&&this.storeSetData({pictureInPictureMode:""})},isPCRequestFullScreenObserver:function(e){var t=this;this.logInfo("isPCRequestFullScreenObserver",e),e&&this.livePlayerContext&&this.livePlayerContext.requestFullScreen({direction:0,success:function(){setTimeout((function(){t.storeSetData({isPCFullScreen:!0})}),100)},fail:function(){s.a.tipsSimple("全屏失败，请重试")}})},screenTypeObserver:function(){this.reCountSize()},checkUserNetwork:function(){var e=this;wx.getNetworkType({success:function(t){e.logInfo("checkUserNetwork",t);var i=t.networkType||null;if(e.storeData.networkType=i,"none"!==i&&i){if("wifi"===i)return e.storeSetData({showLivePlayer:!0}),void e.linkMicInit();if(e.linkMicInit(),e.storeData.isConfirmUse4G)return;if(this._notPfReport=1,this._notPfReportMsg="isConfirmUse4G",e.storeSetData({showLivePlayer:!1}),e.logInfo("_this.storeData.wifiTipsFlag get",e.storeData.wifiTipsFlag,"_this._isFeedsType get",e._isFeedsType),e._isFeedsType&&0===e.storeData.wifiTipsFlag)return void e.storeSetData({showLivePlayer:!0},!0);s.a.tipsConfirm({title:"流量提醒",content:"你目前处于非WiFi环境，是否继续观看？",onConfirm:function(){e.storeData.isConfirmUse4G=1,e.storeSetData({showLivePlayer:!0},!0),e._isFeedsType&&_.a.setWxaliveStorage(e.getReqBase()).then((function(t){e.logInfo("setWxaliveStorage success",t)})).catch((function(t){e.logInfo("setWxaliveStorage error",t)}))},onCancel:function(){s.a.navigateBack(),e.storeSetData({showLivePlayer:!1,showLoading:!1,playerTips:"无法使用网络"})}})}else this._notPfReport=1,this._notPfReportMsg="无法连接到网络",e.storeSetData({playerTips:"无法连接到网络，请确认网络连接后重试"}),e.resetLinkMic()},fail:function(t){this.logError("checkUserNetwork fail",t),e._isNetworkDisconnection=!1}})},onNetworkStatusChange:function(){var e=this,t=this;wx.onNetworkStatusChange((function(i){if(e.logInfo("onNetworkStatusChange res",i,t.data),!t.data._onEnterBackground){var a=i.isConnected,o=i.networkType||"";t.storeData.networkType=o,a&&"none"!==o?(t._isNetworkDisconnection&&t.storeData.curLiveStatusCode===n.a.LIVE_STATUS.LIVE&&(e.logInfo("onNetworkStatusChange play API"),t.playLivePlayerContext()),"wifi"!==o&&t.data.isLivePlaying&&s.a.tipsSimple("当前处于非WiFi环境，请注意流量消耗"),t._isNetworkDisconnection=!1,t.linkMicInit()):(t._isNetworkDisconnection=!0,t.storeSetData({showRoomImg:!0,isLivePlaying:!1,playerTips:"无法连接到网络，请确认网络连接后重试"}),t.resetLinkMic(),e.logInfo("onNetworkStatusChange 断了",t.data))}}))},isNavigateBackFromMiniProgram:function(){var e=wx.getEnterOptionsSync&&wx.getEnterOptionsSync().referrerInfo&&wx.getEnterOptionsSync().referrerInfo.appId,t=wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene;return!(!e||1038!==t)},createLivePlayerContext:function(){this._isRegisterPictureInPictureEvent||(this._isRegisterPictureInPictureEvent=!0,this.livePlayerContext=wx.createLivePlayerContext("live-player-context",this))},playLivePlayerContext:function(){this.logInfo("playLivePlayerContext",Date.now()),this.livePlayerContext&&this.livePlayerContext.play();var e=this;clearTimeout(this.isLivePlayingTimer),this.isLivePlayingTimer=setTimeout((function(){e.data.isLivePlaying||e.storeSetData({showLivePlayer:!1},(function(){e.storeSetData({showLivePlayer:!0})}))}),5e3)},stopLivePlayerContext:function(){this.logInfo("stopLivePlayerContext 手动触发 stop ",Date.now()),this.livePlayerContext&&this.livePlayerContext.stop()},onEnterPictureInPicture:function(e){this.logInfo("onEnterPictureInPicture",e),this.storeSetData({isInPictureInPicture:!0}),this.addReportMMData({actionType:1,subActionType:1,reserves:Date.now(),livePlayStatus:"start"}),wx.setStorageSync("enterPictureInPictureRoomId",this.storeData.roomId),wx.setStorageSync("isEnterPictureInPicture-".concat(this.storeData.roomAppid,"-").concat(this.storeData.roomId),!0),this.reportWatchTimeIncrement("start")},onLeavePictureInPicture:function(e){this.logInfo("onLeavePictureInPicture",e),this.storeSetData({isInPictureInPicture:!1}),this.addReportMMData({actionType:1,subActionType:1,reserves:Date.now(),livePlayStatus:"end"}),this.addReportMMData({actionType:6,subActionType:2,reserves:1}),this.reportWatchTimeIncrement("end"),wx.setStorageSync("isEnterPictureInPicture-".concat(this.storeData.roomAppid,"-").concat(this.storeData.roomId),!1)},handleRecordVideoCatonTime:function(e){if(!(e<=0)){this.logSetAnalyze({videoCaton:e}),this.reportPerformance("VIDEO_CATON",e),this.addReportMMData({actionType:5,subActionType:1,videoCaton:e});var t=this.videoCatonTimeList||[];if(t.push(Date.now()),t.length===n.a.PLAY_SHARPNESS_SWITCH.VIDEO_CATON_COUNT_LIMIT||e>=1e3*n.a.PLAY_SHARPNESS_SWITCH.VIDEO_CATON_TIME_LIMIT){if(t[t.length-1]-t[0]<=1e3*n.a.PLAY_SHARPNESS_SWITCH.VIDEO_PLAY_TIME||e>=1e3*n.a.PLAY_SHARPNESS_SWITCH.VIDEO_CATON_TIME_LIMIT){this.storeSetData({lastSwitchBitrateTime:Date.now()/1e3}),this.videoCatonTimeList=[];var i=Math.min(this.storeData.bitrateLevel+1,n.a.BITRATE_LEVEL);return void(i!==this.storeData.bitrateLevel&&(this.logInfo("[bitrateLevel] 调整",{new:i,old:this.storeData.bitrateLevel}),this.storeSetData({bitrateLevel:i})))}t.shift()}this.videoCatonTimeList=t}},tipsObserver:function(e){var t=this.storeData.curLiveStatusCode,i=e||n.a.LIVE_STATUS_WORDING.FORBID,a=t===n.a.LIVE_STATUS.FORBID?i:n.a.LIVE_STATUS_WORDING[t]||e||"";this.storeSetData({playerTips:a})},onLivePlayerStateChange:function(e){var t=this;if(this.logInfoNoConsole("onLivePlayerStateChange",e.detail),!this._isLiveStatusError){var i=this.storeData||{},a=i.curLiveStatusCode,o=i.tips,r=i.isOnShare,c=o||n.a.LIVE_STATUS_WORDING.FORBID,h=a===n.a.LIVE_STATUS.FORBID?c:n.a.LIVE_STATUS_WORDING[a]||o||"",l=+e.detail.code;if(this._isNetworkDisconnection=-2301===l,this._maskPlayerCost(l),2007===l)this._isAlreadyGet2007?this.data.playerTips||this.storeSetData({showLoading:!0}):this._isAlreadyGet2007=!0;else if(2004===l||2026===l)this.storeSetData({showLoading:!1,showRoomImg:!1,isLivePlaying:!0,playerTips:h},(function(){t._maskPlayerCost("player_img"),t.liveManager&&t.liveManager.cancelPriorPlayerPerpare("player2007"),t.preloadWebview()})),this.reportPerformance("LIVE_PLAYER_INIT_SUCC",1);else if(-2301===l)this.storeSetData({showLoading:!1,showRoomImg:!0,showHorizontalBtn:!1,isLivePlaying:!1,playerTips:h||"直播加载失败，请稍候重试"},!0),this.reportPerformance("LIVE_PLAYER_ERROR",1),clearTimeout(this.restartLivePlayerContext),this.restartLivePlayerContext=setTimeout((function(){t.playLivePlayerContext()}),3e4);else if(2104===l)this.storeSetData({showLoading:!1,playerTips:h}),s.a.tipsSimple("当前网络较差");else if(2105===l){var _=e.detail.message,I=+_.substring(10,_.length-2);this.handleRecordVideoCatonTime(I)}else 2101===l||2102===l?(this.logInfo("当前视频帧解码失败",l),this.reportPerformance("LIVE_PLAYER_DECODE_ERROR",1),this.addReportMMData({actionType:5,subActionType:9,reserves:1})):-2304===l||"启动软解"===e.detail.message?(this.logInfo("当前视频帧解码失败",l),this.logSetAnalyze({error:"当前视频帧解码失败"}),this.storeSetData({livePlayUrl:this.storeData.livePlay264Url}),this.reportPerformance("LIVE_PLAYER_H265_DECODE_NOT_SUPPORT",1),this.addReportMMData({actionType:5,subActionType:9,reserves:2})):6e3===l&&((r||this.isNavigateBackFromMiniProgram())&&this.storeSetData({showLoading:!1,showRoomImg:!0,topToast:""}),this.storeSetDataNoSync({isOnShare:!1}),this.reportPerformance("LIVE_PLAYER_ERROR",1))}},onLivePlayerNetStatus:function(e){var t=e.detail.info;if(t){this.logInfoNoConsole("onLivePlayerNetStatus",t),this.logSetAnalyze(t);var i=+t.videoWidth,a=+t.videoHeight,o=+t.videoBitrate,n=+t.audioBitrate,s=+t.videoFPS,r=+t.netSpeed,c=Math.abs(+t.netJitter);this.getScreenVerticalHeight(i,a),this.reportPerformance("VIDEO_BITRATE",o),this.reportPerformance("AUDIO_BITRATE",n),this.reportPerformance("VIDEO_FPS",s),this.reportPerformance("NET_SPEED",r),this.reportPerformance("NET_JITTER",c),r>0&&r<300&&this.reportPerformance("SLOW_SPEED",r),this.addReportMMData({actionType:5,subActionType:2,videoFPS:s,netJitter:c,netSpeed:r}),this.liveManager&&this.liveManager.scaleLivePlayer(i,a)}},onLivePlayerFullScreenChange:function(e){var t=e.detail.fullScreen;this.logInfo("onLivePlayerFullScreenChange",t),t||this.storeSetData({isPCRequestFullScreen:!1,isPCFullScreen:!1})},onExitLivePlayerFullScreen:function(e){this.logInfo("onExitLivePlayerFullScreen",e),this.storeSetData({isPCRequestFullScreen:!1,isPCFullScreen:!1}),this.livePlayerContext&&this.livePlayerContext.exitFullScreen()},onLivePlayerError:function(e){var t=e.detail&&e.detail.errMsg||"";this.logError("onLivePlayerError",e),t.toLowerCase().includes("no permission")?(t.includes("onLivePlayerEvent")||t.includes("onXWebLivePlayerEvent")?this.storeSetData({showLoading:!1,showRoomImg:!1}):this.storeSetData({showLoading:!1,showRoomImg:!0,isLivePlaying:!1}),this.logSetAnalyze({noPermission:t})):this.storeSetData({showLoading:!1,showRoomImg:!0,isLivePlaying:!1}),this.reportPerformance("LIVE_PLAYER_INIT_ERROR",1)},onLivePlayerRenderError:function(e){this.logWarn("onLivePlayerRenderError",e),this.logSetAnalyze("onLivePlayerRenderError",e)},onVideoLoadedMetaData:function(e){this.logInfo("onVideoLoadedMetaData",e);var t=+e.detail.width,i=+e.detail.height;this.getScreenVerticalHeight(t,i);var a=this.data.curLiveStatusCode;this._isNetworkDisconnection=!1,this.storeSetData({showLoading:!1,showRoomImg:!1,isLivePlaying:!0,playerTips:n.a.LIVE_STATUS_WORDING[a]||""})},onVideoTimeUpdate:function(e){this.storeSetData({showLoading:!1})},onVideoWaiting:function(e){this.logInfo("onVideoWaiting",e),this.storeSetData({showLoading:!0})},onVideoError:function(e){this.logError("onVideoError",e)},_reportPlayerCost:function(){var e=this;if(this.performanceData&&0!==Object.keys(this.performanceData).length&&!this._notPfReport&&!this.performanceData.has_leave){this._notPfReport=1;var t=wx.getSystemInfoSync()||{},i={};["language","wifiEnabled","version","system","pixelRatio","model","brand","platform","SDKVersion","devicePixelRatio"].forEach((function(e){i[e]=t[e]})),this.logWarnNoConsole("基础信息",I.a.pluginVersion,i),this.logWarnNoConsole("播放器相关数据 ",JSON.stringify(this.performanceData)),this.logWarnNoConsole("播放地址",this.data.livePlayUrl);var a={};[["COST_BEFORE_GET_URL","simpleRequst_start","manager_start"],["COST_GET_URL","simpleRequst_end","simpleRequst_start"],["COST_SET_URL","seturl_end","simpleRequst_end"],["COST_PLAYER_CREAT","player_2007","seturl_end"],["COST_PLAYER_LINK","player_2001","player_2007"],["COST_PLAYER_RENDER","player_2004","player_2001"],["COST_DEL_IMG","player_img","player_2004"],["COST_PLAY_TOTAL","player_img","manager_start"]].forEach((function(t){var i=(e.performanceData[t[1]]||0)-(e.performanceData[t[2]]||0);i=i>=0?i:0,e.logWarnNoConsole(t[0]+":"+i),e.reportPerformance(t[0],i,"pluginVersion"),a[t[0]]=i})),this.logWarnNoConsole("IS_PRIOR_PLAYER:",this.performanceData.isPriorPlayer?1:2),console.warn("[preloadNextPageView costResult]",JSON.stringify(a)),this.addReportMMData({actionType:5,subActionType:6,reserves:a.COST_PLAY_TOTAL||0,reserves1:a.COST_GET_URL||0,reserves2:a.COST_SET_URL||0,reserves3:a.COST_PLAYER_CREAT||0,reserves4:a.COST_PLAYER_LINK||0,reserves5:a.COST_PLAYER_RENDER||0,reserves6:a.COST_DEL_IMG||0,reserves7:this.performanceData.isPriorPlayer?1:2})}},_maskPlayerCost:function(e){!this.performanceData||0===Object.keys(this.performanceData).length||this.performanceData.not_report||this._notPfReport||(-2301!==e&&2104!==e&&2105!==e&&2101!=e&&2102!==e?2001!==e||this.performanceData.player_2001?2007!==e||this.performanceData.player_2007?2004!==e||this.performanceData.player_2004?"player_img"!==e||this.performanceData.player_img||(this.performanceData.player_img=Date.now(),console.warn("[preloadNextPageView player_img]"),this._reportPlayerCost()):(this.performanceData.player_2004=Date.now(),console.warn("[preloadNextPageView player_2004]")):(this.performanceData.player_2007=Date.now(),console.warn("[preloadNextPageView player_2007]")):(this.performanceData.player_2001=Date.now(),console.warn("[preloadNextPageView player_2001]")):this._notPfReport=1)},resetLinkMic:function(){var e=this,t=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],i=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];this.storeData&&this.storeData.micPanelMode==n.a.MIC_PLAYER_MODE.APPLYING&&_.a.cancelLinkMicRequest(p({},this.getReqBase())),this.sendLinkMicViewerLeave(),this.storeData&&(clearInterval(this.storeData.linkMicConfirmTimer),clearInterval(this.storeData.linkMicLastTimer)),this.storeSetData&&this.storeSetData({showMicPanel:!1,showOthersMicTag:!1,startLinkMicTimer:!1,hasSendRecoverRequest:!1,hasRecoverToInviting:!1,micTagTop:-1,micTagLeft:-1,videoWidthScale:0,videoHeightScale:0}),setTimeout((function(){e.storeSetData&&e.storeSetData({playerMode:"live",audiencePushUrl:"",minCache:1,maxCache:3,translateX:0,translateY:0})}),0),i&&this.storeSetData&&this.storeSetData({micPanelMode:n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE}),I.a.getDelayPlayUrl()&&this.storeSetData&&this.storeSetData({livePlayUrl:I.a.getDelayPlayUrl()}),t&&this.data._onNewMsg&&(l.a.offNewMsg(this.data._onNewMsg),this.data._onNewMsg=null)},roomDynamicInfoObserver:function(e){this.handleLinkMicInfo(e)},handleLinkMicInfo:function(e){var t=this;if(this.storeData.isLinkMicOpen){var i=e.linkmic_info;if(i){if(!i.linkmic_person)return;if(!l.a.isWebSocketOpen()&&!I.a.isPC()&&!I.a.isDevTools()&&this.storeData.anchorOpenLinkMic&&!this.storeData.isRoomLinkMicBan){this.logInfo("连麦，初始化websocket 3， 连上后再立即处理轮询的连麦信息"),l.a.init(p(p({},this.getReqBase()),{},{openId:this.storeData.curOpenid})),l.a.setLogFunction(this.logInfo.bind(this)),this.checkUserNameVerify();var a=this.handleLinkMicInfo.bind(this,e);return void l.a.bindSocketOpenCallbacks(a)}this.logInfo("handleLinkMicInfo",i);var o=i.linkmic_person.filter((function(e){return e.msg_person.role_type==n.a.LINK_MIC_ROLE_TYPE.VIEWERS})),s=i.linkmic_person.filter((function(e){return e.msg_person.role_type==n.a.LINK_MIC_ROLE_TYPE.ANCHOR}));s.length>0&&(s=s[0]),o.forEach((function(e){switch(e.linkmic_state){case n.a.LINK_MIC_STATE.LINKMIC_UNOPEN:t.hideOthersMicTag(e);break;case n.a.LINK_MIC_STATE.LINKMIC_INVITE:t.recoverLinkMicStateToInviting(s,e,n.a.LINK_MIC_TYPE.VIDEO);break;case n.a.LINK_MIC_STATE.LINKMIC_VOICE_INVITE:t.recoverLinkMicStateToInviting(s,e,n.a.LINK_MIC_TYPE.AUDIO);break;case n.a.LINK_MIC_STATE.LINKMIC_OPEN:t.recoverLinkMicStateToConnecting(n.a.LINK_MIC_TYPE.VIDEO,e,s);break;case n.a.LINK_MIC_STATE.LINKMIC_VOICE_OPEN:t.recoverLinkMicStateToConnecting(n.a.LINK_MIC_TYPE.AUDIO,e,s)}})),this.data.hasHandleLinkMicInfo=!0}}else this.logInfo("后台关闭连麦，不处理轮询的连麦信息")},recoverLinkMicStateToInviting:function(e,t,i){if(t.msg_person.openid==this.storeData.curOpenid)if(I.a.isPC())this.logInfo("pc, not recover to inviting");else if(this.storeData.curLiveStatusCode==n.a.LIVE_STATUS.LIVE){if(!this.data.hasHandleLinkMicInfo&&[n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,n.a.MIC_PLAYER_MODE.APPLYING].indexOf(this.storeData.micPanelMode)>-1&&e&&e.msg_person&&e.msg_person.openid&&!this.storeData.hasRecoverToInviting){if(!l.a.isWebSocketOpen())return void this.logInfo("未连wss，不发恢复到邀请中请求");this.storeSetData({hasRecoverToInviting:!0,linkMicType:i,anchorOpenid:e.msg_person.openid,anchorNickname:e.msg_person.nickname,anchorAvatar:e.msg_person.headpic}),this.sendRecoverToInvitingRequest(),this.logInfo("询问主播能否直接恢复到邀请中")}}else this.logInfo("不是直播中，不恢复到邀请中",this.storeData.curLiveStatusCode);else this.logInfo("恢复到邀请中的不是自己， viewer:",t.msg_person.openid,"cur:",this.storeData.curOpenid)},recoverLinkMicStateToConnecting:function(e,t,i){var a=this.storeData.micPanelMode;if(a!=n.a.MIC_PLAYER_MODE.INVITING&&a!=n.a.MIC_PLAYER_MODE.CONNECTING)if(this.storeData.curLiveStatusCode==n.a.LIVE_STATUS.LIVE)if(t.msg_person.openid==this.storeData.curOpenid){if(this.data.hasHandleLinkMicInfo)return;if(this.storeData.hasSendRecoverRequest)return void this.logInfo("已发送过恢复连麦请求，不发了");if(I.a.isPC())return void this.logInfo("pc, not recover to connecting");if(!i.msg_person.openid)return void this.logInfo("recoverLinkMicStateToConnecting openid null, ignore");var o=1==t.close_mic;if([n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,n.a.MIC_PLAYER_MODE.APPLYING].indexOf(a)>-1){if(!l.a.isWebSocketOpen())return void this.logInfo("未连wss，不发恢复到连麦中请求");this.storeSetData({anchorOpenid:i.msg_person.openid,linkMicType:e,micBan:o,hasSendRecoverRequest:!0,nickname:t.msg_person.nickname,avatarUrl:t.msg_person.headpic,anchorNickname:i.msg_person.nickname,anchorAvatar:i.msg_person.headpic}),this.logInfo("连麦 询问主播能否恢复"),this.data.recoverGetAudiencePushUrl=!1,this.sendRecoverRequest()}}else if(e==n.a.LINK_MIC_TYPE.AUDIO)this.storeData.showOthersMicTag&&t.msg_person.openid==this.storeData.othersOpenid||(this.setMicTagPosition(!0),this.storeSetData({showOthersMicTag:!0,othersAvatarUrl:t.msg_person.headpic,othersNickname:t.msg_person.nickname,othersOpenid:t.msg_person.openid}));else{this.storeData.showOthersMicTag&&this.storeSetData({showOthersMicTag:!1,othersAvatarUrl:t.msg_person.headpic,othersNickname:t.msg_person.nickname,othersOpenid:t.msg_person.openid,micTagTop:-1});var s=i.msg_person.extra_info;if(this.logInfo("extraInfo: ".concat(s)),s)try{var r=s=JSON.parse(s),c=r.anchorWidth,h=r.anchorHeight,_=r.viewerX,d=(r.viewerY,r.viewerWidth),p=(r.viewerHeight,wx.getSystemInfoSync()),u=p.windowWidth,f=p.windowHeight;if(u>f){var g=f;f=u,u=g}if(0==f||0==h||0==this.storeData.scaleRate)return void this.logInfo("contain 0, windowHeight: ".concat(f,", anchorHeight: ").concat(h,", scaleRate: ").concat(this.storeData.scaleRate));var P=u/f;if(P<c/h&&1!=this.storeData.scaleRate){var m=f/h,v=0,M=Math.abs(Math.floor((c*m-u)/2));_+d/2<c/2?(v=(v=Math.round((c*m-u)/2+12-_*m))>M?M:v,this.logInfo("translate live player, offset:".concat(v,", window: ").concat(u," * ").concat(f,", maxOffset: ").concat(M,", scaleRate: ").concat(m)),v>0?this.storeData.translateX!=v&&this.setLivePlayerTranslate(Math.round(v/this.storeData.scaleRate),0):0!=this.storeData.translateX&&this.setLivePlayerTranslate(0,0)):(v=(v=Math.round(d*m+_*m-((c*m-u)/2+u-12)))>M?M:v,this.logInfo("translate live player, offset:".concat(v,", window: ").concat(u," * ").concat(f,", maxOffset: ").concat(M,", scaleRate: ").concat(m)),v>0?this.storeData.translateX!=-v&&this.setLivePlayerTranslate(-Math.round(v/this.storeData.scaleRate),0):0!=this.storeData.translateX&&this.setLivePlayerTranslate(0,0))}else this.logInfo("更宽, whRate: ".concat(P,", scaleRate: ").concat(this.storeData.scaleRate))}catch(e){this.logInfo("连麦轮询读取extra_info，catch error，",e)}}else this.logInfo("不是直播中，不恢复连麦",this.storeData.curLiveStatusCode)},startLinkMicTimerObserver:function(e,t){e&&!t&&this.startLinkMicTimer()},startLinkMicTimer:function(){var e=this;clearInterval(this.storeData.linkMicLastTimer),this.storeData.linkMicLastTimer=null,clearInterval(this.storeData.linkMicConfirmTimer),this.storeData.linkMicConfirmTimer=null,this.storeData.linkMicLastTimer=setInterval((function(){var t=e.storeData.linkMicLastTime+1;e.storeSetData({linkMicLastTime:t,linkMicLastTimeFormat:I.a.formatDurationAndHideHourIfHourZero(t)})}),1e3),this.storeSetData({linkMicLastTimer:this.storeData.linkMicLastTimer})},handleLinkMicC2CMsg:function(e){if(this.logInfo("handle linkmic msg ",e),this.storeData.isLinkMicOpen)if(l.a.isWebSocketOpen())try{var t=e.body&&e.body.roomAppid||"",i=e.body&&e.body.roomId||"";if(this.storeData.roomAppid!=t||this.storeData.roomId!=i)return void this.logInfo("ignore linkmic msg, cur roomAppid, roomId:",this.storeData.roomAppid,this.storeData.roomId,", msg roomAppid, roomId:",t,i);var a=e.body&&e.body.deputy_number||[];if(e.msg_type===n.a.C2C_MSG_TYPE.LINKMIC)switch(e.msg_sub_type){case n.a.C2C_MSG_SUB_TYPE.ANCHOR_INVITION:this.handleAnchorInvition(e.send_person,a,n.a.LINK_MIC_TYPE.VIDEO);break;case n.a.C2C_MSG_SUB_TYPE.ANCHOR_VOICE_INVITION:this.handleAnchorInvition(e.send_person,a,n.a.LINK_MIC_TYPE.AUDIO);break;case n.a.C2C_MSG_SUB_TYPE.ANCHOR_HANGUP:this.handleAnchorHangUp();break;case n.a.C2C_MSG_SUB_TYPE.ANCHOR_CANCEL:this.handleAnchorCancelInvition();break;case n.a.C2C_MSG_SUB_TYPE.ANCHOR_BANMIC:this.handleAnchorBanMic();break;case n.a.C2C_MSG_SUB_TYPE.ANCHOR_OPENMIC:this.handleAnchorOpenMic();break;case n.a.C2C_MSG_SUB_TYPE.ANCHOR_VOICE_RECOVER:this.handleAnchorRecover(e.send_person,a,n.a.LINK_MIC_TYPE.AUDIO);break;case n.a.C2C_MSG_SUB_TYPE.ANCHOR_RECOVER:this.handleAnchorRecover(e.send_person,a,n.a.LINK_MIC_TYPE.VIDEO);break;case n.a.C2C_MSG_SUB_TYPE.VIEWER_CAN_NOT_RECOVER:this.handleAnchorRejectRecover();break;case n.a.C2C_MSG_SUB_TYPE.VIEWER_CAN_RECOVER:this.handleAutoRecoverOk(a,e.body&&e.body.linkTime||0);break;case n.a.C2C_MSG_SUB_TYPE.SUBANCHORS_RESP:break;case n.a.C2C_MSG_SUB_TYPE.IS_CATON_REQ:this.handleIsCatonReq();break;case n.a.C2C_MSG_SUB_TYPE.ANCHOR_CLOSE_LINK_MIC:s.a.tipsSimple("主播已关闭连麦"),clearInterval(this.storeData.linkMicConfirmTimer),this.storeData.linkMicConfirmTimer=null,this.storeSetData({micPanelMode:n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,audiencePushUrl:"",showMicPanel:!1}),this.handleAnchorHangUp(!1);break;case n.a.C2C_MSG_SUB_TYPE.IS_VERIFIED_REQ:this.isVerifiedResponse();break;case n.a.C2C_MSG_SUB_TYPE.CAN_RECOVER_TO_INVTING:this.handleCanAutoRecoverToInviting();break;case n.a.C2C_MSG_SUB_TYPE.CAN_NOT_RECOVER_TO_INVTING:this.handleCanNotAutoRecoverToInviting()}}catch(t){console.error("handle c2c msg error, err:",t,", msg:",e),this.logInfo("handle c2c msg error, err:",t,", msg:",e)}else this.logInfo("websocket未连上，不处理");else this.logInfo("后台关闭连麦，不处理c2c信息,storeData:",this.storeData)},handleAnchorInvition:function(e,t,i){var a=this,o=arguments.length>3&&void 0!==arguments[3]&&arguments[3];this.storeData||(this.logInfo("handleAnchorInvition no store data!!!!!"),this.storeData=this.liveManager&&this.liveManager.store.data),this.storeData.micPanelMode!=n.a.MIC_PLAYER_MODE.INVITING?(this.storeData.micPanelMode,n.a.MIC_PLAYER_MODE.CONNECTING,e.openid?(this.data.authFail=!1,this.storeData.avatarUrl&&this.storeData.nickname||this.liveManager.getUserInfo().then((function(e){var t=e.avatarBig||e.avatar,i=e.nickname;t||(a.logInfo("小程序未授权用户信息"),s.a.tipsSimple("小程序未授权，无法连麦。"),a.data.authFail=!0,a.hangUpWhenInvition()),a.storeSetData({avatarUrl:t,nickname:i})})).catch((function(e){a.logInfo("catch error. 小程序未授权用户信息"),a.data.authFail=!0,s.a.tipsSimple("小程序未授权，无法连麦。"),a.hangUpWhenInvition()})),this.isAuthCameraAndMic().then((function(r){if("need-auth"==r)wx.showModal({title:"",content:"连麦需要授权使用你的摄像头、麦克风",cancelText:"取消",confirmText:"前往设置",success:function(r){r.confirm?wx.openSetting({success:function(r){var c=r.miniprogramAuthSetting?r.miniprogramAuthSetting:r.authSetting?r.authSetting:{},h=c["scope.camera"],l=c["scope.record"];h&&l?(s.a.tipsSimple("授权成功"),a.storeData.micPanelMode==n.a.MIC_PLAYER_MODE.INVITING?a._handleAnchorInvition(e,t,i,o):(a.logInfo("授权回来状态不是邀请中"),s.a.tipsSimple("已自动拒绝连麦邀请"))):(s.a.tipsSimple("小程序未授权，无法连麦。"),a.logInfo("小程序未授权摄像头或麦克风"),a.data.authFail=!0,a.hangUpWhenInvition())},fail:function(e){s.a.tipsSimple("系统接口失败，请稍后重试。"),a.data.authFail=!0,resolve("fail"),a.hangUpWhenInvition()}}):(s.a.tipsSimple("收到连麦邀请，小程序未授权，无法连麦。"),a.logInfo("小程序未授权摄像头或麦克风"),a.data.authFail=!0,a.hangUpWhenInvition())}});else if("ok"==r){if(a.data.authFail)return;a._handleAnchorInvition(e,t,i,o)}else s.a.tipsSimple("系统发生异常，请稍后重试。"),a.hangUpWhenInvition()}))):this.logInfo("handleAnchorInvition openid null, ignore")):this.logInfo("recv anchor invition, but in mode:"+this.storeData.micPanelMode+", ignore")},handleAnchorCancelInvition:function(){var e=this;[n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,n.a.MIC_PLAYER_MODE.APPLYING].indexOf(this.storeData.micPanelMode)>-1?this.logInfo("recv anchor cancel invition, but in mode:"+this.storeData.micPanelMode+", ignore"):(s.a.tipsSimple("主播已取消连麦邀请"),this.storeData.micPanelMode==n.a.MIC_PLAYER_MODE.INVITING?(this.logInfo("handleAnchorCancelInvition， 取消邀请，3s后回到选择界面"),this.storeSetData({audiencePushUrl:"",anchorCancelInvition:!0,canAccept:!1}),setTimeout((function(){e.storeData.micPanelMode==n.a.MIC_PLAYER_MODE.INVITING&&e.storeSetData({micPanelMode:n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,showMicPanel:!1})}),3e3),clearInterval(this.storeData.linkMicConfirmTimer),this.storeData.linkMicConfirmTimer=null):(this.logInfo("handleAnchorCancelInvition， 观众已点击同意，直接挂断"),this.handleAudienceHangUp()))},_handleAnchorInvition:function(e,t,i,a){var o=this;this.storeSetData({confirmLeftTime:n.a.ANCHOR_INVITION_TIMEROUT,micPanelMode:n.a.MIC_PLAYER_MODE.INVITING,anchorOpenid:e.openid,subAnchors:t,linkMicType:i,linkMicRecover:a,anchorCancelInvition:!1,canAccept:!1,anchorNickname:e.nickname,anchorAvatar:e.headpic,hasRecoverToInviting:!1}),clearInterval(this.storeData.linkMicConfirmTimer),this.storeData.linkMicConfirmTimer=null,this.storeData.linkMicConfirmTimer=setInterval((function(){o.storeData.confirmLeftTime-1<=0?(o.hangUpWhenInvition(),o.logInfo("超时，自动拒绝主播连麦邀请"),s.a.tipsSimple("已自动拒绝连麦邀请")):o.storeSetData({confirmLeftTime:o.storeData.confirmLeftTime-1})}),1e3),this.storeSetData({linkMicConfirmTimer:this.storeData.linkMicConfirmTimer}),this.getPushUrlAndStartPush(3)},getPushUrlAndStartPush:function(e){var t=this;_.a.getAudiencePushUrl(this.getReqBase()).then((function(e){t.logInfo("getAudiencePushUrl succ",e.upload_url),t.storeSetData({audiencePushUrl:e.upload_url,audiencePushEnableCamera:t.storeData.linkMicType==n.a.LINK_MIC_TYPE.VIDEO,audiencePushEnableMic:!0,micBan:!1,playUrlForPusher:e.play_url_list[0],needConfirm:!0})})).catch((function(e){t.logInfo("getAudiencePushUrl err",e),s.a.tipsSimple("连麦失败"),clearInterval(t.storeData.linkMicConfirmTimer),t.storeData.linkMicConfirmTimer=null,t.storeSetData({micPanelMode:n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE}),t.sendRejectAnchorInvition().then((function(e){t.logInfo("拿不到推流地址 sendRejectAnchorInvition succ")})).catch((function(e){t.logInfo("拿不到推流地址 sendRejectAnchorInvition fail",e)}))}))},handleAnchorRecover:function(e,t,i){this.logInfo("主播请求恢复连麦"),this.handleAnchorInvition(e,t,i,!0)},handleAutoRecoverOk:function(e,t){var i=this;this.logInfo("连麦 主播说可自动重连"),this.data.recoverGetAudiencePushUrl||(this.data.recoverGetAudiencePushUrl=!0,_.a.getAudiencePushUrl(this.getReqBase()).then((function(a){i.logInfo("recoverLinkMicStateToConnecting getAudiencePushUrl succ",a.upload_url),i.storeSetData({audiencePushUrl:a.upload_url,audiencePushEnableCamera:i.storeData.linkMicType==n.a.LINK_MIC_TYPE.VIDEO,audiencePushEnableMic:!0,playUrlForPusher:a.play_url_list[0],showOthersMicTag:!1,needConfirm:!1,subAnchors:e,micPanelMode:n.a.MIC_PLAYER_MODE.CONNECTING,showMicPanel:!1,linkMicLastTime:t+2,linkMicLastTimeFormat:I.a.formatDurationAndHideHourIfHourZero(t+2)})})).catch((function(e){i.logInfo("recoverLinkMicStateToConnecting getAudiencePushUrl err",e),s.a.tipsSimple("连麦失败"),i.sendAudienceHangUp().then((function(e){i.logInfo("recoverLinkMicStateToConnecting sendAudienceHangUp succ")})).catch((function(e){i.logInfo("recoverLinkMicStateToConnecting sendAudienceHangUp fail",e)})),i.storeSetData({micPanelMode:n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,showMicPanel:!1})})))},handleAnchorRejectRecover:function(){this.logInfo("连麦 主播拒绝自动重连")},handleIsCatonReq:function(){var e=this.storeData.isCaton;this.responseCaton(e),this.logInfo("告知主播是否卡顿: ",e)},lastSwitchBitrateTimeObserver:function(e){e&&this.storeData.MIC_PLAYER_MODE==n.a.MIC_PLAYER_MODE.CONNECTING&&(this.sendCaton(),this.logInfo("发生卡顿，告知主播 "))},hideOthersMicTag:function(e){e.msg_person&&e.msg_person.openid==this.storeData.othersOpenid&&this.storeSetData({showOthersMicTag:!1,othersAvatarUrl:"",othersNickname:"",othersOpenid:""})},isRoomLinkMicBanObserver:function(e,t){if(e&&!t){switch(this.logInfo("运营禁止连麦， 当前连麦状态:",this.storeData.micPanelMode),this.storeData.micPanelMode){case n.a.MIC_PLAYER_MODE.CONNECTING:this.sendAudienceHangUp(),this.handleAudienceHangUp();break;case n.a.MIC_PLAYER_MODE.INVITING:this.sendRejectAnchorInvition();break;case n.a.MIC_PLAYER_MODE.APPLYING:_.a.cancelLinkMicRequest(p({},this.getReqBase()))}this.storeSetData({showMicPanel:!1,micPanelMode:n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE})}},anchorOpenLinkMicObserver:function(e,t){if(!e&&t){switch(this.logInfo("主播关闭连麦， 当前连麦状态:",this.storeData.micPanelMode),this.storeData.micPanelMode){case n.a.MIC_PLAYER_MODE.CONNECTING:this.sendAudienceHangUp(),this.handleAudienceHangUp();break;case n.a.MIC_PLAYER_MODE.INVITING:this.sendRejectAnchorInvition();break;case n.a.MIC_PLAYER_MODE.APPLYING:_.a.cancelLinkMicRequest(p({},this.getReqBase()))}this.storeData.micPanelMode==n.a.MIC_PLAYER_MODE.APPLYING&&s.a.tipsSimple("主播已关闭连麦"),this.storeSetData({showMicPanel:!1,micPanelMode:n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE})}},handleCanAutoRecoverToInviting:function(){this.handleAnchorInvition({openid:this.storeData.anchorOpenid,nickname:this.storeData.anchorNickname,headpic:this.storeData.anchorAvatar},[],this.storeData.linkMicType,!0),this.logInfo("主播说可直接恢复到连麦邀请中")},handleCanNotAutoRecoverToInviting:function(){this.logInfo("主播说不可直接恢复到连麦邀请中")},sendLinkMicViewerLeave:function(){this.storeData&&this.storeData.micPanelMode==n.a.MIC_PLAYER_MODE.CONNECTING&&this.sendViewerLeave()},setLivePlayerTranslate:function(e,t){var i=this;this.storeSetData({translateX:e,translateY:t,transformDuration:!0},(function(){setTimeout((function(){i.storeSetData({transformDuration:!1})}),2e3)}))}}})},47:function(e,t,i){e.exports=i(149)}},entries:[[47,0,1,5,7,2,3,4,6,8,10,11,15,19,26]]}]); 
 			}); 	require("wxlive-components/page-live-player/page-live-player.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/page-live-record/page-live-record.js';global.__wxRouteBegin = true; 	define("wxlive-components/page-live-record/page-live-record.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/10.js"),require("../../_commons/11.js"),require("../../_commons/15.js"),require("../../_commons/26.js"),require("../../_commons/28.js"),{ids:[77],modules:{189:function(e,t,o){"use strict";o.r(t);var i=o(7),s=o.n(i),r=o(0),a=o(3),d=o(1),n=o(2),c=o(11),l=o(5),h=o(24),u=o(33);function g(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,i)}return o}function m(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?g(Object(o),!0).forEach((function(t){s()(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):g(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}Component({behaviors:[h.a,l.a,u.a],data:{componentName:"pageLiveRecord",showRoomImg:!1,recordUrl:"",pluginVersion:"",recordMpStartTime:0,playGoodsRecordId:0,goodsVideoList:[],showVideoDotList:!1,showRecord:!1,curLiveStatusCode:"",goodsList:[],goodsRecordFrom:0,showBacktoLiveIcon:!1,showRecordListIcon:!1,playingLayerStyle:"",_showHorizontalButton:!1,_goodsExplainEnd:!1,_androidGoodsExplainEnd:!1,_closePictureInPictureMode:!1},lifetimes:{attached:function(){this.createVideoContext(),n.a.compareVersion(this.storeData.pluginVersion,"1.2.4")>0&&this.storeSetData({_showHorizontalButton:!0})},detached:function(){this.storeSetData({showVideoLoading:!0,playGoodsRecordId:0})}},pageLifetimes:{show:function(){this.storeSetData({pictureInPictureMode:["push","pop"]})}},methods:{onStoreDataReady:function(){this.reCountSize(),this.storeSetData({isPlayVideo:!0,pictureInPictureMode:["push","pop"]}),this.setData({_closePictureInPictureMode:this.data.closePictureInPictureMode})},playGoodsRecordIdObserver:function(e){var t=this.storeData.goodsVideoList.filter((function(t){return t.goods_id==e}))[0];t&&this.storeSetData({process:0,isPlayVideo:!0,recordUrl:t.goods_describe_video_info.url||"",showVideoLoading:t.goods_describe_video_info.url!==this.data.replayUrl,recordMpStartTime:t.goods_describe_video_info.start_time_stamp,recordCommentList:[],recordMsgIdMap:{},recordCacheCommentList:[]}),this.setData({_goodsExplainEnd:!1,_androidGoodsExplainEnd:!1}),this.logInfo("[打点] playGoodsRecordIdObserver",e)},goodsVideoListObserver:function(e){var t=this;if(e&&e.length){var o=this.storeData,i=o.playGoodsRecordId,s=o.curLiveStatusCode,a=o.goodsList,n=!e.find((function(e){return e.goods_describe_video_info.goods_id===i})),c=a.find((function(e){return e.goods_id===i}));n&&(c?d.a.tipsSimple("讲解视频已被删除"):d.a.tipsSimple("商品已下架"),setTimeout((function(){t.data.goodsRecordFrom===r.a.LIVE_STATUS.LIVE&&s===r.a.LIVE_STATUS.REPLAY?t.storeSetData({showRecord:!1,showVideoDotList:!1,curLiveStatusCode:r.a.LIVE_STATUS.END}):s===r.a.LIVE_STATUS.REPLAY?t.storeSetData({showReplay:!0,showRecord:!1,showVideoDotList:!1}):t.storeSetData({showRecord:!1,showVideoDotList:!1})}),2e3))}},exitPictureInPictureModeObserver:function(e){this.logInfo("exitPictureInPictureModeObserver",e),e&&this.storeSetData({pictureInPictureMode:""})},isPCRequestFullScreenObserver:function(e){this.logInfo("isPCRequestFullScreenObserver",e),e&&(this.recordVideoContext&&this.recordVideoContext.requestFullScreen({direction:0}),this.storeSetData({isPCFullScreen:!0}))},navigateBackEnd:function(e){var t=this;this.storeSetData({showReplay:!1,curLiveStatusCode:r.a.LIVE_STATUS.END}),d.a.tipsGotIt({title:e,onConfirm:function(){t._triggerCloseReplayModal=!1}})},getReplayInfo:function(e,t){var o=this;console.warn("getReplayInfo times",e,t),a.a.getHistoryMsg(m(m({},this.getReqBase()),{},{content:{start_time:e,end_time:t,count:100,msg_type:r.a.MESSAGE_TYPE.MESSAGE_TYPE_COMMENT_TEXT}})).then((function(e){o.logInfo("getHistoryMsg succ",e);var t=e&&e.list||[];t.length>0&&o.storeSetData({recordCommentList:t})})).catch((function(e){o.logError("getHistoryMsg fail",e)}))},createVideoContext:function(){this.recordVideoContext=wx.createVideoContext("recordId",this)},handleVideoControl:function(e){this.recordVideoContext||this.createVideoContext(),console.warn("handleVideoControl ctx",this.recordVideoContext),console.warn("handleVideoControl ctx.pause",this.recordVideoContext.pause),e?(this.storeSetData({isPlayVideo:!0}),this.setData({_closePictureInPictureMode:this.data.closePictureInPictureMode}),this.recordVideoContext&&this.recordVideoContext.play()):(this.storeSetData({isPlayVideo:!1}),this.recordVideoContext&&this.recordVideoContext.pause())},bindHandleVideoControl:function(e){var t=this;if(this.logInfo("[打点] bindHandleVideoControl",e),e.detail.handleVideoControl&&this.handleVideoControl(e.detail.handleVideoControl.value),e.detail.handleVideoProcessChange){var o=e.detail.handleVideoProcessChange.value,i=o;o>=this.data.durationSec?(this.recordVideoContext&&this.recordVideoContext.seek(i),this.setData({_goodsExplainEnd:!0}),c.a.isAndroid()&&setTimeout((function(){t.storeSetData({showVideoWaiting:!1})}),1e3)):(this.recordVideoContext&&this.recordVideoContext.seek(i,"inaccurate"),this.setData({_goodsExplainEnd:!1})),this.storeSetData({isHandleVideoProcessChanging:!1})}e.detail.isHandleVideoProcessChanging&&this.storeSetData({isHandleVideoProcessChanging:!0}),e.detail.showVideoDotList&&this.storeSetData({showVideoDotList:e.detail.showVideoDotList.value},!0),e.detail.backtoLive&&e.detail.backtoLive.value&&(this.storeSetData({showRecord:!1}),this.addReportMMData({actionType:4,subActionType:43,goodsId:this.data.playGoodsRecordId,instructionTime:this.data._videoCurTime})),e.detail.switchGoodsRecord&&(this.storeSetData({process:0,isPlayVideo:!0,playGoodsRecordId:e.detail.switchGoodsRecord.value}),this.setData({_goodsExplainEnd:e.detail.goodsExplainEnd.value,_closePictureInPictureMode:this.data.closePictureInPictureMode}),this.addReportMMData({actionType:4,subActionType:42,reserves:e.detail.reserves.value,goodsId:e.detail.switchGoodsRecord.value,instructionTime:this.data._videoCurTime}))},onVideoLoadedMetaData:function(e){this.logInfo("[打点] onVideoLoadedMetaData",e.detail);var t=+e.detail.width,o=+e.detail.height;this.getScreenVerticalHeight(t,o);var i=+e.detail.duration;this.storeSetData({disabled:!1,showVideoWaiting:!1,showVideoLoading:!1,duration:n.a.formatDuration(Math.ceil(i)),durationSec:i,_maxDuration:this.getMaxDurationForProgress(i)})},onSeekComplete:function(e){if(this.logInfo("[打点] onSeekComplete",e.detail),c.a.isAndroid()){var t=e.detail.position/1e3;this.storeSetData({showVideoWaiting:!1,showVideoLoading:!1,isHandleVideoProcessChanging:!1,time:n.a.formatDuration(Math.ceil(t))}),this.setData({_goodsExplainEnd:t>=this.data.durationSec}),this.data._androidGoodsExplainEnd&&!this.data.isPlayVideo&&this.recordVideoContext&&this.recordVideoContext.pause(),this.storeData.isPlayVideo||this.recordVideoContext&&this.recordVideoContext.pause()}},onVideoTimeUpdate:function(e){var t=this.data,o=t.isHandleVideoProcessChanging,i=t._videoCurTime,s=Math.ceil(+e.detail.currentTime);this.data._videoCurTimeSeconds=s,o?(this.storeSetData({showVideoWaiting:!1}),this.data._handleProcess||this.storeSetData({time:n.a.formatDuration(s)})):(this.storeSetData({showVideoWaiting:!1}),this.data._handleProcess||this.storeSetData({process:s,time:n.a.formatDuration(s)})),this.data._handleProcess||this.storeSetData({time:n.a.formatDuration(s)});var r=this.data.recordMpStartTime;Math.abs(i-s)>5&&(i>s&&this.storeSetData({recordCommentList:[],recordMsgIdMap:{},recordCacheCommentList:[]}),this.getReplayInfo(0,r+s+5+1),this.data._videoCurTime=s)},onVideoEnded:function(e){this.logInfo("[打点] onVideoEnded",e.detail),this.storeSetData({isPlayVideo:!1,time:n.a.formatDuration(Math.ceil(this.data.durationSec))}),this.setData({_goodsExplainEnd:!0,_androidGoodsExplainEnd:!0,_closePictureInPictureMode:!0})},onVideoFullScreenChange:function(e){var t=e.detail.fullScreen;this.logInfo("onVideoFullScreenChange",t),t||this.storeSetData({isPCRequestFullScreen:!1,isPCFullScreen:!1})},onExitVideoFullScreen:function(e){this.logInfo("onExitVideoFullScreen",e),this.storeSetData({isPCRequestFullScreen:!1,isPCFullScreen:!1}),this.recordVideoContext&&this.recordVideoContext.exitFullScreen()}}})},52:function(e,t,o){e.exports=o(189)}},entries:[[52,0,1,5,7,2,3,4,6,8,10,11,15,26,28]]}]); 
 			}); 	require("wxlive-components/page-live-record/page-live-record.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/page-live-replay/page-live-replay.js';global.__wxRouteBegin = true; 	define("wxlive-components/page-live-replay/page-live-replay.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/10.js"),require("../../_commons/11.js"),require("../../_commons/15.js"),require("../../_commons/26.js"),require("../../_commons/28.js"),{ids:[78],modules:{157:function(e,t,i){"use strict";i.r(t);var o=i(7),a=i.n(o),r=i(0),s=i(3),n=i(1),l=i(2),d=i(24),c=i(33),h=i(5);function u(e,t){var i=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),i.push.apply(i,o)}return i}function p(e){for(var t=1;t<arguments.length;t++){var i=null!=arguments[t]?arguments[t]:{};t%2?u(Object(i),!0).forEach((function(t){a()(e,t,i[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(i)):u(Object(i)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(i,t))}))}return e}Component({behaviors:[d.a,h.a,c.a],data:{componentName:"pageLiveReplay",curReplayUrlList:[],replayUrlList:[],replayUrl:"",replayOffsetList:[],liveStatusErrorList:[],mpStartTime:0,playingLayerStyle:""},lifetimes:{attached:function(){this.createVideoContext()},detached:function(){this.storeSetData({showVideoLoading:!0})}},pageLifetimes:{show:function(){this.storeSetData({helpRankPanelShow:!1,helpRulePanelShow:!1,pictureInPictureMode:["push","pop"]})}},methods:{onStoreDataReady:function(){this.getLiveInfo(),this.reCountSize(),this.storeSetData({helpRankPanelShow:!1,helpRulePanelShow:!1,pictureInPictureMode:["push","pop"]})},wifiTipsFlagObserver:function(e){var t=this;this.storeSetData({isPlayVideo:!1},(function(){""!==e&&t.checkUserNetwork()}))},checkUserNetwork:function(){var e=this,t=!(this.storeData.type!==r.a.SCENE_TYPE.RECOMMEND&&this.storeData.type!==r.a.SCENE_TYPE.FOLLOW&&this.storeData.type!==r.a.SCENE_TYPE.ACTIVITY);wx.getNetworkType({success:function(i){e.logInfo("checkUserNetwork in replay",i);var o=i.networkType||null;(e.storeData.networkType=o,"wifi"!==o)?e.storeData.isConfirmUse4G||t&&0===e.storeData.wifiTipsFlag?e.handleVideoControl(!0):e.tipsConfirmShow||(e.tipsConfirmShow=!0,n.a.tipsConfirm({title:"流量提醒",content:"你目前处于非WiFi环境，是否继续观看？",onConfirm:function(){e.storeData.isConfirmUse4G=1,e.tipsConfirmShow=!1,e.handleVideoControl(!0),t&&s.a.setWxaliveStorage(e.getReqBase()).then((function(t){e.logInfo("setWxaliveStorage success in replay",t)})).catch((function(t){e.logInfo("setWxaliveStorage error in replay",t)}))},onCancel:function(){e.tipsConfirmShow=!1,n.a.navigateBack(),e.storeSetData({showVideoLoading:!1,showVideoWaiting:!1}),e.setData({isPlayVideo:!1})}})):e.handleVideoControl(!0)},fail:function(e){this.logError("checkUserNetwork fail in replay",e)}})},replayUrlListObserver:function(e){this.storeSetData({curReplayUrlList:e.concat(),replayUrl:e[0]||""})},exitPictureInPictureModeObserver:function(e){this.logInfo("exitPictureInPictureModeObserver",e),e&&this.storeSetData({pictureInPictureMode:""})},isPCRequestFullScreenObserver:function(e){this.logInfo("isPCRequestFullScreenObserver",e),e&&(this.replayVideoContext&&this.replayVideoContext.requestFullScreen({direction:0}),this.storeSetData({isPCFullScreen:!0}))},navigateBackEnd:function(e){var t=this;this.storeSetData({showReplay:!1,curLiveStatusCode:r.a.LIVE_STATUS.END}),n.a.tipsGotIt({title:e,onConfirm:function(){t._triggerCloseReplayModal=!1}})},getReplayInfo:function(e,t){var i=this;s.a.getHistoryMsg(p(p({},this.getReqBase()),{},{content:{start_time:e,end_time:t,count:100,msg_type:r.a.MESSAGE_TYPE.MESSAGE_TYPE_COMMENT_TEXT}})).then((function(e){i.logInfo("getHistoryMsg succ",e);var t=i.data.mpStartTime,o=e&&e.list||[];o=o.filter((function(e){return e.timestamp>=t})),i.data.liveStatusErrorList.forEach((function(e){o=o.filter((function(t){return!(t.timestamp>=e.startTime&&t.timestamp<=e.endTime)}))})),o.length>0&&i.storeSetData({historyCommentList:o})})).catch((function(e){i.logError("getHistoryMsg fail",e)}))},getLiveInfo:function(){var e=this;s.a.getLiveInfo(this.getReqBase()).then((function(t){e.logInfo("getLiveInfo succ",t);var i=t.status_series.filter((function(e){return e.pre_status!==e.target_status&&(e.pre_status===r.a.LIVE_STATUS.LIVE||e.target_status===r.a.LIVE_STATUS.LIVE)})),o=[],a=e.data.mpStartTime||t.start_time,s=0;i.forEach((function(e,t){if(e.pre_status===r.a.LIVE_STATUS.LIVE&&e.target_status!==r.a.LIVE_STATUS.LIVE&&i[t+1]&&i[t+2]&&i[t+1].target_status!==r.a.LIVE_STATUS.END){var n=i[t+1].update_time-i[t].update_time;s+=n;var l=i[t+1].update_time-a-s,d=i[t+2].update_time-a-s;o.push({replayStartTime:a+s,videoStartTime:l,videoEndTime:d})}}));var n=[],l=t.status_series;l.forEach((function(e,t){(e.pre_status===r.a.LIVE_STATUS.LIVE&&e.target_status!==r.a.LIVE_STATUS.LIVE||e.pre_status!==r.a.LIVE_STATUS.LIVE&&e.target_status!==r.a.LIVE_STATUS.LIVE)&&l[t+1]&&n.push({startTime:e.update_time,endTime:l[t+1].update_time})})),e.storeSetData({mpStartTime:a,replayOffsetList:o,liveStatusErrorList:n})})).catch((function(t){e.logError("getLiveInfo err",t)}))},createVideoContext:function(){this.replayVideoContext=wx.createVideoContext("playerId",this),this.storeData.goodsRecordFrom===r.a.LIVE_STATUS.REPLAY&&this.storeData.g_replayVideoCurrentTime>0&&this.replayVideoContext&&this.replayVideoContext.seek(this.storeData.g_replayVideoCurrentTime)},handleVideoControl:function(e){this.replayVideoContext||this.createVideoContext(),e?(this.storeSetData({isPlayVideo:!0}),this.replayVideoContext&&this.replayVideoContext.play()):(this.storeSetData({isPlayVideo:!1}),this.replayVideoContext&&this.replayVideoContext.pause())},bindHandleVideoControl:function(e){if(this.logInfo("[回放] bindHandleVideoControl",e),e.detail.handleVideoControl&&(console.log("e.detail.handleVideoControl: ",e.detail.handleVideoControl),e.detail.handleVideoControl.value?this.checkUserNetwork():this.handleVideoControl(e.detail.handleVideoControl.value)),e.detail.handleVideoProcessChange){var t=e.detail.handleVideoProcessChange.value,i=t;t===this.data.durationSec?this.replayVideoContext&&this.replayVideoContext.seek(i):this.replayVideoContext&&this.replayVideoContext.seek(i,"inaccurate"),this.storeSetData({isHandleVideoProcessChanging:!1})}e.detail.isHandleVideoProcessChanging&&this.storeSetData({isHandleVideoProcessChanging:!0})},onVideoLoadedMetaData:function(e){this.logInfo("[回放] onVideoLoadedMetaData",e.detail);var t=+e.detail.width,i=+e.detail.height;this.getScreenVerticalHeight(t,i);var o=+e.detail.duration;this.storeSetData({showVideoLoading:!1}),this.storeSetData({disabled:!1,duration:l.a.formatDuration(Math.ceil(o)),durationSec:o,_maxDuration:this.getMaxDurationForProgress(o)})},onVideoSeekComplete:function(e){if(console.log("onVideoSeekComplete: ",e.detail),this.logInfo("[回放] onSeekComplete",e.detail),l.a.isAndroid()){var t=e.detail.position/1e3;this.setData({showVideoWaiting:!1,showVideoLoading:!1,_goodsExplainEnd:!1,isHandleVideoProcessChanging:!1,time:l.a.formatDuration(Math.ceil(t))}),this.storeData.isPlayVideo||this.replayVideoContext&&this.replayVideoContext.pause()}},onVideoTimeUpdate:function(e){var t=this.data,i=t.isHandleVideoProcessChanging,o=t._videoCurTime,a=t.replayOffsetList,r=t.mpStartTime,s=Math.ceil(+e.detail.currentTime);this.data._videoCurTimeSeconds=s,this.storeData.g_replayVideoCurrentTime=s,i?(this.storeSetData({showVideoWaiting:!1}),this.data._handleProcess||this.storeSetData({time:l.a.formatDuration(s)})):(this.storeSetData({showVideoWaiting:!1}),this.data._handleProcess||this.storeSetData({process:s,time:l.a.formatDuration(s)})),this.data._handleProcess||this.storeSetData({time:l.a.formatDuration(s)});var n=a.find((function(e){return s>=e.videoStartTime&&s<=e.videoEndTime})),d=n&&n.replayStartTime||r;s!==o&&s>0&&s%5==0&&(o>s||Math.abs(o-s)>5?(o>s&&this.storeSetData({curCommentList:[],allCommentList:[],historyCommentList:[],newNotifyCount:0,isScrollCommentToBottom:!0,msgIdMap:{}}),this.getReplayInfo(0,d+s+5+1)):this.getReplayInfo(d+s,d+s+5+1),this.data._videoCurTime=s)},onVideoEnded:function(e){this.logInfo("onVideoEnded",e),this.data.curReplayUrlList.shift();var t=this.data.curReplayUrlList;t.length>0?(this.logInfo("[回放] 当前播放",t[0]),this.storeSetData({replayUrl:t[0]})):(this.logInfo("[回放] 回放结束"),this.storeSetData({showReplay:!1,curLiveStatusCode:r.a.LIVE_STATUS.END}))},onVideoFullScreenChange:function(e){var t=e.detail.fullScreen;this.logInfo("onVideoFullScreenChange",t),t||this.storeSetData({isPCRequestFullScreen:!1,isPCFullScreen:!1})},onExitVideoFullScreen:function(e){this.logInfo("onExitVideoFullScreen",e),this.storeSetData({isPCRequestFullScreen:!1,isPCFullScreen:!1}),this.replayVideoContext&&this.replayVideoContext.exitFullScreen()}}})},48:function(e,t,i){e.exports=i(157)}},entries:[[48,0,1,5,7,2,3,4,6,8,10,11,15,26,28]]}]); 
 			}); 	require("wxlive-components/page-live-replay/page-live-replay.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/person-operation/person-operation.js';global.__wxRouteBegin = true; 	define("wxlive-components/person-operation/person-operation.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),require("../../_commons/11.js"),require("../../_commons/13.js"),require("../../_commons/23.js"),{ids:[79],modules:{204:function(t,e,i){"use strict";i.r(e);var o=i(7),n=i.n(o),a=i(0),r=i(3),s=i(2),c=i(1),l=i(5),h=i(25);function m(t,e){var i=Object.keys(t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(t);e&&(o=o.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),i.push.apply(i,o)}return i}function p(t){for(var e=1;e<arguments.length;e++){var i=null!=arguments[e]?arguments[e]:{};e%2?m(Object(i),!0).forEach((function(e){n()(t,e,i[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(i)):m(Object(i)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(i,e))}))}return t}var u=i(32),d="https://res.wx.qq.com/wxaliveplayer/htdocs",S=["".concat(d,"/buy530a94.json"),"".concat(d,"/cheer530a94.json"),"".concat(d,"/heart530a94.json"),"".concat(d,"/like530a94.json"),"".concat(d,"/praise530a94.json"),"".concat(d,"/sixsixsix530a94.json"),"".concat(d,"/witty530a94.json"),"".concat(d,"/wow530a94.json")],f=["".concat(d,"/cheer530a94.json"),"".concat(d,"/heart530a94.json"),"".concat(d,"/like530a94.json"),"".concat(d,"/praise530a94.json"),"".concat(d,"/sixsixsix530a94.json"),"".concat(d,"/witty530a94.json"),"".concat(d,"/wow530a94.json")],y=["".concat(d,"/storeDivergency530a95.json"),"".concat(d,"/storePackUp530a95.json")];Component({behaviors:[l.a,h.a],data:{componentName:"personOperation",isWxaMode:!1,isBgMetting:!1,showLikeIcon:!1,showCommentIcon:!1,showSettingIcon:!1,showForbidIcon:!1,showMoreIcon:!1,showStoreIcon:!1,showPushComment:!1,screenType:"",isBgMeeting:!1,isAuthored:!1,likeTotalWording:0,showOperationPanel:!1,isUserBan:!1,isRoomCommentBan:!1,isGlobalCommentBan:!1,isPC:!1,isIpad:!1,watchPvTotal:0,likeTotal:0,likeObserverTimes:0,showStoreList:!1,showVideoDotList:!1,showRecord:!1,isClearScreen:!1,hideShare:!1,isBgMeeting:!1,isHideLiveRoom:!1,showEmojiInput:!1,goodsPush:!1,couponPush:!1,isShareAppMessageForFakeNative:!1,isShowSharePanel:!0,likeAnimationIndex:0,likeAnimationSyncIndex:0,zoomclass:!1,showBacktoLiveIcon:!1,showRecordListIcon:!1},lifetimes:{ready:function(){this.uiGetStorePosition(this.data.screenType)},detached:function(){this.clearAnimation(),clearTimeout(this._setLikeTimer),clearTimeout(this._animationTimer),clearInterval(this._storeAnimationTimer)}},pageLifetimes:{show:function(){var t=this;this.storeData.isNavigateToExtRoom&&setTimeout((function(){t.clearAnimation(),t.initAnimation()}),100)}},methods:{showCommentIconObserver:function(){this.uiGetStorePosition(this.data.screenType)},showMoreIconObserver:function(){this.uiGetStorePosition(this.data.screenType)},screenTypeObserver:function(){this.uiGetStorePosition(this.data.screenType)},curLiveStatusCodeObserver:function(){this.clearAnimation()},likeChangeCountObserver:function(t){var e=this.storeData,i=e.isLowPhone,o=e.isGrayLikeAnimationSync,n=e.curLiveStatusCode;!i&&o&&n!==a.a.LIVE_STATUS.REPLAY&&(this.data.likeObserverTimes++,t>0&&this.data.likeObserverTimes>1&&(t=Math.min(t,50),this._randomUpper=Math.floor(5e3/t),this._preRandom=this._randomUpper,this.renderAnimationRandom(t)))},isRenderStorePackupObserver:function(t){t&&this.storeData.curLiveStatusCode!==a.a.LIVE_STATUS.REPLAY&&this.storePackup()},onStoreDataReady:function(){var t=this;setTimeout((function(){t.initAnimation()}),100)},initAnimation:function(){var t=this;this.likeContext&&!this.storeData.isNavigateToExtRoom||this.createLikeAnimation(),this.likeContextSync&&!this.storeData.isNavigateToExtRoom||this.createLikeAnimationSync(),this.storeData.curLiveStatusCode!==a.a.LIVE_STATUS.REPLAY&&(this.storeContext&&!this.storeData.isNavigateToExtRoom||this.createStoreAnimation(),setTimeout((function(){t.storeDivergency()}),2e3),clearInterval(this._storeAnimationTimer),this._storeAnimationTimer=setInterval((function(){t.storeDivergency()}),4e4))},clearAnimation:function(){this.likeContext=null,this.likeContextSync=null,this.storeContext=null},randomFrom:function(t,e){return Math.floor(Math.random()*(e-t+1)+t)},renderAnimationRandom:function(t){var e=this,i=Math.random()*this._randomUpper;this.renderTimeout(i,t).then((function(t){t>0&&e.renderAnimationRandom(t)}))},renderTimeout:function(t,e){var i=this;return clearTimeout(this._animationTimer),new Promise((function(o,n){i._animationTimer=setTimeout((function(){i.likeContext?(i.likeContext.save(),i.renderLikeAnimationSync(),i.likeContext.restore()):i.createLikeAnimationSync(),i._preRandom=t,o(e-1)}),i._randomUpper-i._preRandom+t)}))},createLikeAnimation:function(){if(this.storeData?this.storeData.isSupportAnimation:s.a.isSupportAnimation()){var t=this,e=new u.default;this.createSelectorQuery().select("#person-operation__player__like-canvas").fields({size:!0,node:!0},(function(i){if(i&&i.node){var o=i.node,n=o.getContext("2d"),a=wx.getSystemInfoSync().pixelRatio;o.width=i.width*a,o.height=i.height*a;try{e.setup(o)}catch(e){return void(t.logError&&t.logError("likeLottie setup likeCanvas",e))}var r=t.storeData.systemInfo||wx.getSystemInfoSync()||{},c=("android"===r.platform||"ios"===r.platform)&&s.a.compareVersion(r.version,"7.0.12")>=0;(t.data.showStoreIcon?S:f).forEach((function(t){e.loadAnimation({loop:!1,autoplay:!1,renderer:"canvas",path:t,clearAnimation:!0,setPreLoad:!0,setGlobalAlphaError:c,rendererSettings:{context:n}})})),t.likeLottie=e,t.likeContext=n}else t.logError&&t.logError("createLikeAnimation res.node === null",i)})).exec()}},createLikeAnimationSync:function(){if(this.storeData?this.storeData.isSupportAnimation:s.a.isSupportAnimation()){var t=this,e=new u.default;this.createSelectorQuery().select("#person-operation__player__like__sync-canvas").fields({size:!0,node:!0},(function(i){if(i&&i.node){var o=i.node,n=o.getContext("2d"),a=wx.getSystemInfoSync().pixelRatio;o.width=i.width*a,o.height=i.height*a;try{e.setup(o)}catch(e){return void(t.logError&&t.logError("likeLottieSync setup likeCanvasSync",e))}var r=t.storeData.systemInfo||wx.getSystemInfoSync()||{},c=("android"===r.platform||"ios"===r.platform)&&s.a.compareVersion(r.version,"7.0.12")>=0;(t.data.showStoreIcon?S:f).forEach((function(t){e.loadAnimation({loop:!1,autoplay:!1,renderer:"canvas",path:t,clearAnimation:!0,setPreLoad:!0,setGlobalAlphaError:c,rendererSettings:{context:n}})})),t.likeLottieSync=e,t.likeContextSync=n}else t.logError&&t.logError("createLikeAnimationSync res.node === null",i)})).exec()}},createStoreAnimation:function(){var t=this;if(this.storeData?this.storeData.isSupportAnimation:s.a.isSupportAnimation()){var e=this,i=new u.default;this.createSelectorQuery().select("#person-operation__player__store-canvas").fields({size:!0,node:!0},(function(o){if(o&&o.node){var n=o.node,a=n.getContext("2d"),r=wx.getSystemInfoSync().pixelRatio;n.width=o.width*r,n.height=o.height*r,i.setup(n);var c=t.storeData.systemInfo||wx.getSystemInfoSync()||{},l=("android"===c.platform||"ios"===c.platform)&&s.a.compareVersion(c.version,"7.0.12")>=0;y.forEach((function(t){i.loadAnimation({loop:!1,autoplay:!1,renderer:"canvas",path:t,clearAnimation:!0,setPreLoad:!0,setGlobalAlphaError:l,rendererSettings:{context:a}})})),e.storeLottie=i,e.storeContext=a}else e.logError&&e.logError("createStoreAnimation res.node === null",o)})).exec()}},renderLikeAnimation:function(){var t=this;if((this.storeData?this.storeData.isSupportAnimation:s.a.isSupportAnimation())&&this.likeLottie&&this.likeContext&&!this.likeAnimation){var e=this.storeData.systemInfo||wx.getSystemInfoSync()||{},i=("android"===e.platform||"ios"===e.platform)&&s.a.compareVersion(e.version,"7.0.12")>=0,o=this.data.showStoreIcon?S:f;this.likeAnimation=this.likeLottie.loadAnimation({loop:!1,autoplay:!0,renderer:"canvas",path:o[this.data.likeAnimationIndex%o.length],clearAnimation:!0,setGlobalAlphaError:i,rendererSettings:{context:this.likeContext}}),wx.vibrateShort({type:"heavy"}),this.setData({zoomclass:!0}),setTimeout((function(){t.setData({zoomclass:!1})}),200),this.data.likeAnimationIndex+=1;var n=!0;this.likeAnimation.onEnterFrame=function(e){e&&e.currentTime/e.totalTime>=.1&&n&&(t.likeAnimation=null,n=!1)},this.likeAnimation.onComplete=function(e){var i=+e.fps;t.logInfo("点赞动画fps",i),t.reportPerformance("LOTTIE_LIKE_ANIMATION_FPS",Math.round(i)),t.addReportMMData({actionType:5,subActionType:5,lottieFPS:Math.round(i)})}}},renderLikeAnimationSync:function(){var t=this;if((this.storeData?this.storeData.isSupportAnimation:s.a.isSupportAnimation())&&this.likeLottieSync&&this.likeContextSync&&!this.likeAnimationSync){var e=this.storeData.systemInfo||wx.getSystemInfoSync()||{},i=("android"===e.platform||"ios"===e.platform)&&s.a.compareVersion(e.version,"7.0.12")>=0,o=this.data.showStoreIcon?S:f;this.likeAnimationSync=this.likeLottieSync.loadAnimation({loop:!1,autoplay:!0,renderer:"canvas",path:o[this.data.likeAnimationSyncIndex%o.length],clearAnimation:!0,setGlobalAlphaError:i,rendererSettings:{context:this.likeContextSync}}),this.data.likeAnimationSyncIndex+=1;var n=!0;this.likeAnimationSync.onEnterFrame=function(e){e&&e.currentTime/e.totalTime>=.1&&n&&(t.likeAnimationSync=null,n=!1)},this.likeAnimationSync.onComplete=function(e){var i=+e.fps;t.logInfo("点赞动画fps",i),t.reportPerformance("LOTTIE_LIKE_ANIMATION_FPS",Math.round(i)),t.addReportMMData({actionType:5,subActionType:5,lottieFPS:Math.round(i)})}}},renderStoreDivergencyAnimation:function(){var t=this;if((this.storeData?this.storeData.isSupportAnimation:s.a.isSupportAnimation())&&!this.isPlayingStoreAnimation){var e=this.storeData.systemInfo||wx.getSystemInfoSync()||{},i=("android"===e.platform||"ios"===e.platform)&&s.a.compareVersion(e.version,"7.0.12")>=0;if(this.storeLottie&&this.storeContext)this.isPlayingStoreAnimation=!0,this.storeLottie.loadAnimation({loop:!1,autoplay:!0,renderer:"canvas",path:y[0],clearAnimation:!0,setGlobalAlphaError:i,rendererSettings:{context:this.storeContext}}).onComplete=function(){t.isPlayingStoreAnimation=!1}}},renderStorePackupAnimation:function(){var t=this;if((this.storeData?this.storeData.isSupportAnimation:s.a.isSupportAnimation())&&!this.isPlayingStoreAnimation){var e=this.storeData.systemInfo||wx.getSystemInfoSync()||{},i=("android"===e.platform||"ios"===e.platform)&&s.a.compareVersion(e.version,"7.0.12")>=0;if(this.storeLottie&&this.storeContext)this.isPlayingStoreAnimation=!0,this.storeLottie.loadAnimation({loop:!1,autoplay:!0,renderer:"canvas",path:y[1],clearAnimation:!0,setGlobalAlphaError:i,rendererSettings:{context:this.storeContext}}).onComplete=function(){t.isPlayingStoreAnimation=!1}}},storeDivergency:function(){this.storeContext?this.renderStoreDivergencyAnimation():this.createStoreAnimation()},storePackup:function(){var t=this;clearInterval(this._storeAnimationTimer),this._storeAnimationTimer=setInterval((function(){t.storeDivergency()}),4e4),this.storeContext?this.renderStorePackupAnimation():this.createStoreAnimation(),this.storeSetData({isRenderStorePackup:!1})},handleLike:function(t){var e=this;this.logInfo("handleLike",t||0),this.likeContext?(this.likeContext.save(),this.renderLikeAnimation(),this.likeContext.restore()):this.createLikeAnimation();var i=this.storeData,o=this.storeData.lotteryPush||{},n=i.likeTotal+1;this.storeSetData({likeTotal:n,likeNew:i.likeNew+1,linkMicScore:i.linkMicScore+1}),wx.setStorage({key:"wxlive_"+this.storeData.roomAppid+"_"+this.storeData.roomId+"#",data:JSON.stringify({recordTime:Date.now(),info:{likeTotal:n}})});var s=this.getReqBase();if(t){var c={actionType:3,subActionType:1,count:i.likeNew};this.addReportMMData(c),r.a.setLike(p(p({},s),{},{content:{like_cnt:i.likeNew,lottery_id:o.id},report_data:this.getReportData(c)})).then((function(t){e.storeSetData({likeNew:0,lotteryPush:p(p({},o),{},{isParticipate:!0})})}))}else clearTimeout(this._setLikeTimer),this._setLikeTimer=setTimeout((function(){var t={actionType:3,subActionType:1,count:i.likeNew};e.addReportMMData(t),r.a.setLike(p(p({},s),{},{content:{like_cnt:i.likeNew},report_data:e.getReportData(t)})).then((function(t){i.likeNew=0,e.storeSetData({likeNew:0})}))}),a.a.LIKE_GATHER_REQUEST_TIME)},clickLike:function(){var t=this;if(this.logInfo("clickLike"),!this.storeData.isClearScreen){var e=this.storeData.lotteryPush||{};e.hasOwnProperty("participate_type")&&+e.participate_type===a.a.LOTTERY_PARTIPATE_TYPE.LOTTERY_LIKE&&!e.isParticipate?this.liveManager.getUserInfo().then((function(i){t.handleLike(e.id)})).catch((function(e){e&&"not support"===e.errMsg||c.a.tipsSimple("授权异常，无法参与抽奖"),t.logError("[抽奖] 授权失败，无法参与点赞抽奖",e)})):this.handleLike(null)}},clickComment:function(){var t=this;this.logInfo("clickComment"),"horizontal"===this.data.screenType&&this.storeSetData({showStorePanel:!1});var e=this.storeData,i=e.isClearScreen,o=e.isRoomCommentBan,n=e.isGlobalCommentBan,r=e.isRoomCommentClose,s=e.pluginScene,l=e.isScrollCommentToBottom;if(s===a.a.SHARE_FRIENDS_SCENE)return this.logInfo("clickComment 请前往小程序使用完整服务",s),void c.a.tipsSimple("请前往小程序使用完整服务");if(!i){if(r)c.a.tipsSimple(a.a.BAN_COMMENT_WORDING.COMMENT_CLOSE);else if(o)c.a.tipsSimple(a.a.BAN_COMMENT_WORDING.ROOM_BANED);else if(n)c.a.tipsSimple(a.a.BAN_COMMENT_WORDING.GLOBAL_BANED);else{if(this._innerTryGetUser)return;this._innerGetIng=1,this.liveManager.getUserInfo().then((function(){t._innerGetIng=0,t.logInfo("clickComment 展开键盘"),t.storeSetData({showPushComment:!0}),l&&setTimeout((function(){t.logInfo("clickComment 滚动到评论底部"),t.storeSetData({commentScrollIntoView:t.storeData.curCommentList&&t.storeData.curCommentList.length||0,newNotifyCount:0})}),500)})).catch((function(e){t._innerGetIng=0,!e||e.errMsg,t.logInfo("clickComment getUserInfo error",e)}))}this.addReportMMData({actionType:4,subActionType:5,reserves:1})}},clickStore:function(){this.logInfo("clickStore"),this.storeData.isClearScreen||(this.addReportMMData({actionType:4,subActionType:13}),this.addReportMMData({actionType:4,subActionType:14}),this.storeSetData({showStorePanel:!0}))},clickSetting:function(){this.triggerEvent("setting",{})},openSharePanel:function(){if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==a.a.SHARE_FRIENDS_SCENE){var t=this.storeData,e=t.isClearScreen,i=t.curOpenid,o=t.lotteryPush,n=t.lotteryTeamMembers,s=t.isLotteryOpen,l=this.data.isShowSharePanel;if(!e&&l){var h=o&&2===o.participate_type&&n.find((function(t){return t.openid===i}))&&!s;r.a.sharePromise=r.a.getShareImgUrl(p(p({},this.getReqBase()),{},{content:{pv:this.data.watchPvTotal,like:this.data.likeTotal,is_team:h?1:0}})),this.storeSetData({showSharePanel:!0})}}else c.a.tipsSimple("请前往小程序使用完整服务")},clickOperationMore:function(){this.storeData.isClearScreen||this.storeSetData({showOperationPanel:!0})},onClickShareAppMessageForFakeNative:function(t){this.storeData.isClearScreen||this.liveManager.onClickShareAppMessageForFakeNative(t)},backtoLive:function(){this.storeSetData({showRecord:!1})},clickShowVideoDotList:function(){this.storeSetData({showVideoDotList:!0},!0)}}})},54:function(t,e,i){t.exports=i(204)}},entries:[[54,0,1,5,7,2,3,4,6,8,9,11,13,23]]}]); 
 			}); 	require("wxlive-components/person-operation/person-operation.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/profile-card/profile-card.js';global.__wxRouteBegin = true; 	define("wxlive-components/profile-card/profile-card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),require("../../_commons/13.js"),require("../../_commons/29.js"),{ids:[80],modules:{53:function(e,t,o){e.exports=o(589)},589:function(e,t,o){"use strict";o.r(t);var n=o(7),i=o.n(n),a=o(16),r=o.n(a),s=o(17),h=o.n(s),l=o(32),d=wx.getSystemInfoSync()||{},m=function(){function e(t){var o=this,n=t.eleTag,i=t.path,a=t.width,s=t.height,h=t.that,m=t.loop,c=t.autoplay,p=t.onDOMLoaded;r()(this,e);var u=new l.default;this.path=i,h.createSelectorQuery().select(n).fields({size:!0,node:!0},(function(e){e&&e.node||(o.fail=!0),console.log(n,", lottieLib createSelectorQuery res",e);var t=e.node,r=t.getContext("2d"),h=wx.getSystemInfoSync().pixelRatio;t.width=a||e.width*h,t.height=s||e.height*h,u.setup(t);var l=d.platform,f=d.version,y=void 0===f?"":f;y=y.split("."),o.animation=u.loadAnimation({loop:m,autoplay:c,renderer:"canvas",path:i,clearAnimation:!0,setPreLoad:!0,setGlobalAlphaError:("android"===l||"ios"===l)&&7012==+"".concat(y[0]).concat(y[1]).concat(y[2]),rendererSettings:{context:r}}),p&&(o.animation.onDOMLoaded=p),o.lottie=u,o.context=r,o.needStop&&o.stop(),o.needPlay&&o.play(),o.needRender&&o.render(o.needRenderLoop,o.needRenderAutoplay),o.needPlaySegments&&o.playSegments(o.playSegmentsOpt||{})})).exec()}return h()(e,[{key:"play",value:function(){this.fail||(this.animation?(this.stop(),this.animation.play(),this.needPlay=!1):this.needPlay=!0)}},{key:"playSegments",value:function(e){var t=e.duration,o=void 0===t?6:t,n=e.endFrame,i=void 0===n?0:n,a=e.startFrame,r=void 0===a?0:a;this.fail||(this.animation?(this.animation.playSegments([[r,i||this.animation.totalFrames,{duration:o}]],!0),this.needPlaySegments=!1):(this.needPlaySegments=!0,this.playSegmentsOpt={duration:o,endFrame:i,startFrame:r}))}},{key:"stop",value:function(){this.fail||(this.animation?(this.animation.stop(),this.needStop=!1):this.needStop=!0)}},{key:"render",value:function(e,t){if(!this.fail){if(!this.animation)return this.needRender=!0,this.needRenderLoop=e,void(this.needRenderAutoplay=t);var o=d.platform,n=d.version,i=void 0===n?"":n;i=i.split(".");var a=this.path,r=this.lottie,s=this.context;r&&s&&(this.animation=r.loadAnimation({loop:e,autoplay:t,renderer:"canvas",path:a,clearAnimation:!0,setGlobalAlphaError:("android"===o||"ios"===o)&&7012==+"".concat(i[0]).concat(i[1]).concat(i[2]),rendererSettings:{context:s}}))}}}]),e}(),c=o(5),p=o(34),u=o(3);function f(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),o.push.apply(o,n)}return o}function y(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?f(Object(o),!0).forEach((function(t){i()(e,t,o[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):f(Object(o)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))}))}return e}Component({behaviors:[c.a,p.a],properties:{},data:{componentName:"profileCard",curLiveStatusCode:"",weappImg:"",weappName:"",isSubscribe:!1,isAttention:!1,watchPvTotalWording:0,liveStatusWording:"",isBgMeeting:!1,showFollowV2:!1,isGovernment:!1,unreadAnimation:null,hasExtLiveRoom:!1},lifetimes:{attached:function(){this.loadInitData()}},methods:{loadInitData:function(){var e=this;u.a.getLiveCardDetail(y({},this.getReqBase())).then((function(t){e.storeSetData({profileExtRoomList:t.rooms||[]},(function(){e.storeData.hasExtLiveRoom&&e.playRedDotAnimation()}))}))},onOpenModel:function(){var e=this,t=this.storeData,o=t.showPushComment,n=t.showStorePanel,i=t.showForbidUserList,a=t.showLotteryOper;if(o||n||i||a)return this.logInfo("关闭其他弹窗",{showPushComment:o,showStorePanel:n,showForbidUserList:i,showLotteryOper:a}),void this.storeSetData({showPushComment:!1,showStorePanel:!1,showForbidUserList:!1,showLotteryOper:!1});this.logInfo("打开profileModel"),this.addReportMMData({actionType:4,subActionType:48}),u.a.getLiveCardDetail(y({},this.getReqBase())).then((function(t){e.storeSetData({profileExtRoomList:t.rooms||[]})})),this.storeSetData({showProfileModal:!0})},playRedDotAnimation:function(){var e=this;this.unreadAnimation&&this.unreadAnimation.stop(),this.unreadAnimation=new m({eleTag:"#navigation__unread__canvas",path:"https://res.wx.qq.com/wxaliveplayer/htdocs/redDot530ac6.json",width:10,height:10,that:this,loop:!1,onDOMLoaded:function(t){e.unreadAnimation.playSegments({duration:6})}})},stopRedDotAnimation:function(){this.unreadAnimation&&(this.unreadAnimation.stop(),this.unreadAnimation=null)}}})}},entries:[[53,0,1,5,7,2,3,4,6,8,9,13,29]]}]); 
 			}); 	require("wxlive-components/profile-card/profile-card.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/profile-modal/profile-modal.js';global.__wxRouteBegin = true; 	define("wxlive-components/profile-modal/profile-modal.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),require("../../_commons/10.js"),require("../../_commons/14.js"),require("../../_commons/29.js"),{ids:[81],modules:{229:function(o,e,t){"use strict";t.r(e);var i=t(5),r=t(34);Component({behaviors:[i.a,r.a],properties:{isShow:{type:Boolean,default:!1}},data:{componentName:"profileModal",from:"",weappName:"",weappImg:"",roomTitle:"",watchCntWording:0,anchorName:"",showFollowV2:!1,isAttention:!1,isSubscribe:"",screenType:"-1",isPushStream:!1,isPC:!1,dataIsShow:!1,profileExtRoomList:[],_tmpClosePictureInPictureMode:!1,isNavigateToExtRoom:!1},observers:{isShow:function(){this.setData({dataIsShow:this.data.isShow})}},pageLifetimes:{show:function(){if(this.data.isNavigateToExtRoom){var o=this.data._tmpClosePictureInPictureMode;this.storeSetData({closePictureInPictureMode:o,isNavigateToExtRoom:!1})}},hide:function(){}},methods:{onStoreDataReady:function(){},onClose:function(){var o=this;this.setData({dataIsShow:!1}),setTimeout((function(){o.storeSetData({showProfileModal:!1})}),200)},onReportRoom:function(){this.storeSetData({pictureInPictureMode:"",isForbidReportEnter:!0}),this.addReportMMData({actionType:4,subActionType:1}),wx.navigateTo({url:(this.storeData.urlPathPrefix||"/")+"wxlive-components/ext-player/complaint-room/complaint-room",fail:function(o){_this.logError("wx.navigateTo complaint_room fail",o)}})},onExtRoomClick:function(o){var e=this,t=o.currentTarget.dataset.roomid;this.storeSetData({_tmpClosePictureInPictureMode:this.storeData.closePictureInPictureMode,closePictureInPictureMode:!0,isNavigateToExtRoom:!0},(function(){var o="".concat(e.getShareArgs(),"&close_picture_in_picture_pop=1&replay_navigate_back=1").replace(/room_id=\d+\&/,"room_id=".concat(t,"&"));console.log("goto new room share args is",o);var i=e;e.addReportMMData({actionType:4,subActionType:49}),setTimeout((function(){wx.navigateTo({url:"".concat(e.storeData.urlPathPrefix||"/","pages/live-player-plugin?").concat(o),success:function(o){},fail:function(e){i.logError("navigate fail, ".concat(e)),e.errMsg&&e.errMsg.indexOf("page limit exceeded")>-1&&wx.redirectTo({url:"".concat(i.storeData.urlPathPrefix||"/","pages/live-player-plugin?").concat(o)})}})}),100)}))}}})},57:function(o,e,t){o.exports=t(229)}},entries:[[57,0,1,5,7,2,3,4,6,8,9,10,14,29]]}]); 
 			}); 	require("wxlive-components/profile-modal/profile-modal.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/push-comment/push-comment.js';global.__wxRouteBegin = true; 	define("wxlive-components/push-comment/push-comment.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/10.js"),require("../../_commons/21.js"),{ids:[82],modules:{261:function(t,e,o){"use strict";o.r(e);var i=o(7),s=o.n(i),a=o(11),n=o(3),r=o(1),m=o(0),h=o(5),c=o(18);function u(t,e){var o=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);e&&(i=i.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),o.push.apply(o,i)}return o}function p(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?u(Object(o),!0).forEach((function(e){s()(t,e,o[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):u(Object(o)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))}))}return t}var l=wx.getSystemInfoSync();Component({behaviors:[h.a],properties:{maxlength:{type:Number},placeholder:{type:String,value:""}},data:{componentName:"pushComment",keyboardHeight:0,isSendDisabled:!0,curWriteCommentContent:"",showPushComment:!1,screenType:"",isWindows:!1,isMac:!1,isPC:"mac"===l.platform||"windows"===l.platform,isIos:a.a.isIos(),showEmojiInput:!1,inputType:"normal",isSendDisabled:!0,isShow:!1,cursorIndex:0,isInsertEmoji:!1,showEmojiHistory:!1,emojiSource:"https://res.wx.qq.com/a/fed_upload/54e326b0-d77f-444f-9dbb-86ab6801eff1/emojiTotal.png",_switInputing:!1,_tmpWriteCommentContent:"",_switchTimer:null},lifetimes:{attached:function(){this.setData({cursorIndex:this.storeData.cursorIndex}),this.inputAttach(),this._keyboardHeight=0},detached:function(){this.storeSetData({curWriteCommentContent:this.data._tmpWriteCommentContent})}},methods:{inputAttach:function(){var t=this;setTimeout((function(){t.setData({isShow:!0})}),200)},onStoreDataReady:function(){this.storeSetData({_tmpWriteCommentContent:this.storeData.curWriteCommentContent})},onInput:function(t){var e=t.detail.cursor,o=t.detail.value,i=this.data._tmpWriteCommentContent||"",s="",a=e,n="",r=0;if(o.length<i.length&&(s=i.slice(e,e+i.length-o.length)),"]"===s)for(var m=a-1;m>-1;m--){if("["===o.charAt(m)){n=i.slice(m,a+1),r=m;break}}n&&c.EmojiData.some((function(t){return t.cn===n}))&&(o=o.slice(0,r)+o.slice(a,o.length),e=r),this.storeSetData({cursorIndex:e,curWriteCommentContent:o,_tmpWriteCommentContent:o,isSendDisabled:!o||!o.length})},onKeyboardHeightChange:function(t){this.storeData.isAndroid?this._keyboardHeight=t.detail.height>0?t.detail.height:Math.max(this._keyboardHeight,t.detail.height):this._keyboardHeight=t.detail.height>0?t.detail.height:this._keyboardHeight,this.storeSetData({keyboardHeight:this._keyboardHeight})},onFocus:function(t){var e=this.storeData.curWriteCommentContent;this._keyboardHeight=Math.max(this._keyboardHeight,t.detail.height),this.storeSetData({inputType:"normal",showEmojiInput:!1,keyboardHeight:this._keyboardHeight,isSendDisabled:!e||!e.length})},onBlur:function(t){var e=this,o=t.detail.cursor;this.storeSetData({cursorIndex:o}),this.data._switInputing||(this.storeData.isDevTools||this.storeData.isMac||this.storeData.isPC?setTimeout((function(){e.data._switInputing||(e.storeSetData({keyboardHeight:0}),e.onClose())}),200):this.onClose())},onClose:function(){!1!==this.storeData.showPushComment&&((this.storeData.isDevTools||this.storeData.isMac||this.storeData.isWindows)&&this.storeSetData({keyboardHeight:0}),this.storeSetData({showPushComment:!1,showEmojiInput:!1,isShow:!1}))},onConfirmInput:function(){var t=this;this.addReportMMData({actionType:4,subActionType:5,reserves:3});var e=this.data._tmpWriteCommentContent&&this.data._tmpWriteCommentContent.trim();this.storeData.isCommentBan||this.storeData.isGlobalCommentBan||this.storeData.isCommentClose?this.storeData.isUserBan?r.a.tipsSimple(m.a.BAN_COMMENT_WORDING.USER_BANED):this.storeData.isCommentBan?r.a.tipsSimple(m.a.BAN_COMMENT_WORDING.ROOM_BANED):this.storeData.isGlobalCommentBan?r.a.tipsSimple(m.a.BAN_COMMENT_WORDING.GLOBAL_BANED):this.storeData.isCommentClose&&r.a.tipsSimple(m.a.BAN_COMMENT_WORDING.COMMENT_CLOSE):e?this.liveManager.getUserInfo().then((function(o){t.storeSetData({isSendDisabled:!0,cursorIndex:0,curWriteCommentContent:"",_tmpWriteCommentContent:""}),t.pushComment(e,o)})).catch((function(e){console.log("comment err: ",e),e&&"not support"===e.errMsg||r.a.tipsSimple("授权异常，无法发送评论"),t.logError("onConfirmInput error",e)})):/^\s/.test(this.data._tmpWriteCommentContent)||/^\r/.test(this.data._tmpWriteCommentContent)||/^\n/.test(this.data._tmpWriteCommentContent)?r.a.tipsSimple("不能发送空白消息"):(console.log("this.data._tmpWriteCommentContent: ",this.data._tmpWriteCommentContent),r.a.tipsSimple("还没有输入评论哦"))},pushComment:function(t,e){var o=this,i=this.pushCommentTimeList||[];if(i.push(Date.now()),i.length===m.a.COMMENT.PUSH_COMMENT_HIT_FREQ_LIMIT){if(i[i.length-1]-i[0]<6e4)return r.a.tipsSimple("操作太过频繁，请1分钟后再试"),void i.shift();i.shift()}this.pushCommentTimeList=i;var s=!1,a=this.storeData.lotteryPush||{};a.participate_type===m.a.LOTTERY_PARTIPATE_TYPE.LOTTERY_COMMENT&&(s=!0);var h=this.storeData.userRoleType||3,c={avatar:e.avatar,nickname:h===m.a.USER_TYPE.ROOM_HELPER?this.storeData.roomHelperNickname:e.nickname,openid:e.openid,id:"".concat(e.openid,"_").concat(Date.now()),content:t,lottery_id:s?a.id:0,role:{role_type:h,role_nickname:this.storeData.roomHelperNickname},disable_auto_reply:this.storeData.disableAutoReply?1:0},u={actionType:3,subActionType:2,commentContent:t};this.addReportMMData(u),console.warn("发送了评论req",c),n.a.pushComment(p(p({},this.getReqBase()),{},{content:c,report_data:this.getReportData(u)})).then((function(t){if(t.auto_reply){console.warn("发送了评论resp",t.auto_reply);var e=t.auto_reply&&t.auto_reply.content||"";e&&o.storeSetData({isShowAutoReplySettingBtn:!0,autoReply:e,autoReplyType:"comments"})}c.msgId=t.msg_id,o.storeSetData({pushComment:c,linkMicScore:o.storeData.linkMicScore+1}),s&&o.storeSetData({lotteryPush:p(p({},a),{},{isParticipate:!0})})})).catch((function(t){var i=t&&(+t.ret||+t.err_code)||t.errMsg&&+t.errMsg.split(":")[2];i===m.a.COMMENT_ERROR_CODE.ERR_COMMENT_PUSH?r.a.tipsSimple("写评论失败"):i===m.a.COMMENT_ERROR_CODE.ERR_COMMENT_HIT_KEYWORD_INTERCEPT?(o.storeSetData({pushComment:{avatar:e.avatar,nickname:h===m.a.USER_TYPE.ROOM_HELPER?o.storeData.roomHelperNickname:e.nickname,content:"******",role:c.role,msgId:Date.now()}}),o.storeSetData({curWriteCommentContent:"",_tmpWriteCommentContent:""},!0)):i===m.a.COMMENT_ERROR_CODE.ERR_COMMENT_HIT_FREQ_LIMIT?r.a.tipsSimple("操作太过频繁，请1分钟后再试"):i!==m.a.COMMENT_ERROR_CODE.ERR_COMMENT_IS_BAN&&i!==m.a.COMMENT_ERROR_CODE.ERR_COMMENT_HIT_KEYWORD_BUSINESS_INTERCEPT&&i!==m.a.COMMENT_ERROR_CODE.ERR_COMMENT_HIT_COMMENT_DISCARD||(s&&o.storeSetData({lotteryPush:p(p({},a),{},{isParticipate:!0})}),o.storeSetData({pushComment:p(p({},c),{},{msgId:Date.now()})}))}))},showPushCommentObserver:function(t){t&&this.addReportMMData({actionType:4,subActionType:5,reserves:2})},switInputType:function(){var t=this;if(!this.data._switInputing){this.data._switInputing=!0,this.data.showEmojiInput?setTimeout((function(){t.storeSetData({showEmojiInput:!1})}),500):this.storeSetData({showEmojiInput:!0}),this.data._switchTimer=setTimeout((function(){t.data._switInputing=!1}),500);var e="normal"===this.data.inputType?"emoji":"normal",o=this.data.showEmojiHistory?[,,,]:wx.getStorageSync("wxlive_player_emoji_history")||[];(this.storeData.isDevTools||this.storeData.isMac||this.storeData.isWindows)&&this.storeSetData({keyboardHeight:375}),this.data._switInputReady=!1,this.storeSetData({inputType:e,showEmojiHistory:o.length>0})}},insertEmoji:function(t){var e=this.data,o=e.curWriteCommentContent,i=e.cursorIndex,s=t.detail.emotionName,a=o.slice(0,i)+s+o.slice(i);a.length<=this.data.maxlength&&this.storeSetData({isInsertEmoji:!0,curWriteCommentContent:a,_tmpWriteCommentContent:a,isSendDisabled:!a,cursorIndex:i+s.length})},deleteEmoji:function(){var t,e=this.data,o=e.curWriteCommentContent,i=e.cursorIndex,s=o.slice(i-1,i),a=1;"]"===s&&function(){for(var t="",e=i-1;e>-1;e--){if("["===o.charAt(e)){(t=o.slice(e,i))&&c.EmojiData.some((function(e){return e.cn===t}))&&(a=t.length);break}}}(),t=o.slice(0,i-a)+o.slice(i,o.length),console.log("deleteEmoji cursorIndex cursorIndex   -----\x3e ",i),i=i-a>0?i-a:0,this.storeSetData({cursorIndex:i,curWriteCommentContent:t,isSendDisabled:!t})}}})},61:function(t,e,o){t.exports=o(261)}},entries:[[61,0,1,5,7,2,3,4,6,8,10,21]]}]); 
 			}); 	require("wxlive-components/push-comment/push-comment.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/setting-more/setting-more.js';global.__wxRouteBegin = true; 	define("wxlive-components/setting-more/setting-more.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),require("../../_commons/11.js"),require("../../_commons/12.js"),require("../../_commons/14.js"),require("../../_commons/19.js"),{ids:[83],modules:{388:function(e,t,o){"use strict";o.r(t);var s=o(5),i=o(15),n=o(0),a=o(1),r=o(21);Component({behaviors:[s.a,i.a,r.a],properties:{isShow:{type:Boolean,default:!1}},data:{componentName:"settingMore",anchorOpenLinkMic:!0,isRoomLinkMicBan:!1,curLiveStatusCode:0,dataIsShow:!1,screenType:"",hideKf:!1,showForbidIcon:!1,showLinkMicIcon:!1,isNameVerify:-1,showRecord:!1,isShowAutoReplySettingBtn:!1},observers:{isShow:function(){this.setData({dataIsShow:this.data.isShow})}},methods:{curLiveStatusCodeObserver:function(e){var t=this.storeData.showRecord;(e===n.a.LIVE_STATUS.END&&!t||e===n.a.LIVE_STATUS.FORBID)&&this.onCloseMask()},onCloseMask:function(){var e=this;this.setData({dataIsShow:!1},(function(){e.liveManager.setData({showOperationPanel:!1})}))},clickForbidList:function(){this.logInfo("clickForbidList"),(wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==n.a.SHARE_FRIENDS_SCENE?this.storeData.isClearScreen||this.storeSetData({showForbidUserList:!0,showOperationPanel:!1}):a.a.tipsSimple("请前往小程序使用完整服务")},clickEnterContact:function(){var e=this;if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==n.a.SHARE_FRIENDS_SCENE){var t=this.storeData,o=t.roomTitle,s=t.roomImg,i=t.curOpenid,r=t.curLiveStatusCode,c=t.roomId,p=t.roomAppid,m=t.customParams,u=t.openShareTicket,S=t.closePictureInPictureMode,h="";h=r===n.a.LIVE_STATUS.NOT_START?"即将直播：".concat(o):r===n.a.LIVE_STATUS.END||r===n.a.LIVE_STATUS.REPLAY?o:"正在直播：".concat(o);var l="plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin?room_id=".concat(c,"&room_appid=").concat(p,"&type=17&share_openid=").concat(i,"&custom_params=").concat(m,"&close_picture_in_picture_mode=").concat(S?1:0,"&open_share_ticket=").concat(u);a.a.enterContact({appId:this.storeData.roomAppid,showMessageCard:!0,sendMessageTitle:h,sendMessageImg:s,sendMessagePath:l}).then((function(t){e.addReportMMData({actionType:4,subActionType:40}),console.log("enterContact res",t)})).catch((function(t){"string"==typeof t&&t.includes("not support")||e.logError("onEnterContact API error",t)}))}else a.a.tipsSimple("请前往小程序使用完整服务")},clickAutoReplySetting:function(){this.logInfo("clickAutoReplySetting"),this.storeSetData({isShowAutoReplySettingPanel:!0}),this.onCloseMask()},onClickMic:function(){var e=this;(wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==n.a.SHARE_FRIENDS_SCENE?this.data.isRoomLinkMicBan?a.a.tipsSimple("因涉嫌违规，当前直播间无法连麦。"):this.isAuthCameraAndMic().then((function(t){"need-auth"==t?wx.showModal({title:"",content:"连麦需要授权使用你的摄像头、麦克风",cancelText:"取消",confirmText:"前往设置",success:function(t){t.confirm&&wx.openSetting({success:function(t){var o=t.miniprogramAuthSetting?t.miniprogramAuthSetting:t.authSetting?t.authSetting:{},s=o["scope.camera"],i=o["scope.record"];s&&i?(a.a.tipsSimple("授权成功"),e.storeSetData({showMicPanel:!0,showOperationPanel:!1})):a.a.tipsSimple("未打开摄像头或麦克风权限")},fail:function(e){a.a.tipsSimple("系统接口失败，请稍后重试"),resolve("fail")}})}}):"ok"==t?(e.setData({dataIsShow:!1},(function(){e.liveManager.setData({showOperationPanel:!1})})),setTimeout((function(){e.storeSetData({showMicPanel:!0})}),200)):a.a.tipsSimple("系统发生异常，请稍后重试")})):a.a.tipsSimple("请前往小程序使用完整服务")}}})},77:function(e,t,o){e.exports=o(388)}},entries:[[77,0,1,5,7,2,3,4,6,8,9,11,12,14,19]]}]); 
 			}); 	require("wxlive-components/setting-more/setting-more.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/share-panel/share-panel.js';global.__wxRouteBegin = true; 	define("wxlive-components/share-panel/share-panel.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),require("../../_commons/12.js"),require("../../_commons/14.js"),{ids:[84],modules:{444:function(e,t,r){"use strict";r.r(t);var o=r(7),a=r.n(o),n=r(0),s=r(3),i=r(1),l=r(2),c=r(11),h=r(5),u=r(15);function p(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),r.push.apply(r,o)}return r}function m(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?p(Object(r),!0).forEach((function(t){a()(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):p(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}))}return e}Component({behaviors:[h.a,u.a],properties:{isShow:{type:Boolean,value:!1}},data:{componentName:"sharePanel",showSharePanel:!1,showShareFriends:!1,posterCreateing:!1,posterCreateOver:!1,showShareImageMenu:!1,posterCreateFail:!1,posterUrl:"",screenType:"",roomId:"",roomAppid:"",pluginAppid:"wx2b03c6e691cd7370",curOpenid:"",shareOpenid:"",customParams:"",openShareTicket:"",closePictureInPictureMode:!1,dataIsShow:!1,_isSupportShareImage:!1,imageContainerHeight:"460px",imageContainerTop:"50%",imageContainerTransformY:"-60%"},lifetimes:{attached:function(){this.uiCount();var e=!!wx.showShareImageMenu;this.setData({_isSupportShareImage:e})}},methods:{roomStaticInfoObserver:function(e){var t=!+e.share_friends;l.a.compareVersion(this.storeData.systemInfo.SDKVersion,"2.11.3")>=0&&!t&&this.setData({showShareFriends:!0})},showSharePanelObserver:function(){this.setData({dataIsShow:this.storeData.showSharePanel})},getWxmlClientRect:function(e){var t=this;return new Promise((function(r,o){t.createSelectorQuery().select("#".concat(e)).boundingClientRect((function(e){r(e)})).exec()}))},uiCount:function(){var e=c.a.getScreenHeight();"vertical"===this.storeData.screenType?this.setData({minPanelHeight:3*e/10-38,normalPanelHeight:300}):this.setData({minPanelHeight:e/2,normalPanelHeight:e-34})},sharePoster:function(){var e=this;this.logInfo("[分享] sharePoster");var t=(new Date).getTime();this.setData({showShareImageMenu:!1,posterCreateFail:!1,posterCreateing:!0});var r=this.storeData,o=r.roomId,a=r.roomAppid,l=r.pluginAppid,c=r.curLiveStatusCode,h=r.helpRankStatus,u=r.helpRankLeftTime,p=r.helpRankIsAllowStaff,g=this.getShareArgs();1===h&&u&&u>0&&(c===n.a.LIVE_STATUS.LIVE||c===n.a.LIVE_STATUS.PAUSE||c===n.a.LIVE_STATUS.ERROR)&&(p?(s.a.reportRank(m({},this.getReqBase())).then((function(t){e.logInfo("分享海报 Request.reportRank res: ",t)})).catch((function(t){e.logError("分享海报 Request.reportRank err: ",t)})),this.liveManager.getUserInfo().then((function(t){g=e.getShareArgs(t)}))):s.a.getUserRole(m({},this.getReqBase())).then((function(t){e.logInfo("分享海报 获取用户角色 succ",t),t&&t.role_list&&0===t.role_list.length?(e.storeSetData({isAudienceRole:!0}),s.a.reportRank(m({},e.getReqBase())).then((function(t){e.logInfo("分享海报 Request.reportRank res: ",t)})).catch((function(t){e.logError("分享海报 Request.reportRank err: ",t)})),e.liveManager.getUserInfo().then((function(t){g=e.getShareArgs(t)}))):(e.storeSetData({isAudienceRole:!1}),i.a.tipsSimple("工作人员分享行为不计入助力榜，且无法为他人助力"))}))),s.a.getPosterUrl({roomId:o,pluginAppid:l,content:{args:g,use_qrcode:!0,room_appid:a,room_id:o}}).then((function(r){e.logInfo("[分享] sharePoster succeed",r);var o=e,a=e.data._isSupportShareImage,n=r.poster_url.replace("http:","https:");e.reportPerformance("GET_POSTER_URL_COST",(new Date).getTime()-t,"pluginVersion"),a?(e.setData({posterUrl:n,posterCreateing:!1,posterCreateOver:!1,showShareImageMenu:!0}),wx.downloadFile({url:n,success:function(e){o.setData({showShareImageMenu:!0,posterCreateing:!1}),wx.showShareImageMenu({path:e.tempFilePath,success:function(){o.closeSharePanel()},fail:function(e){o.closeSharePanel(),o.logInfo("wx.showShareImageMenu fail: ",e)}})},fail:function(e){o.closeSharePanel(),this.logInfo("[生成海报失败]",e),i.a.tipsSimple("生成海报失败")}})):(e.setData({posterUrl:n,posterCreateing:!1,posterCreateOver:!0}),e.getWxmlClientRect("poster").then((function(t){var r=t.height,o=e.data.screenType,a=wx.getSystemInfoSync().windowHeight;if("horizontal"===o){var n=a-r-0<460;e.setData({ableScroll:n,imageContainerHeight:a-r-0+"px",imageContainerTop:"4px",imageContainerTransformY:"0"})}else{var s=a-r-0-88,i=s>460?460:s,l=i<460,c=s>460?88+(s-460)/2:a-r-0-i;e.setData({ableScroll:l,imageContainerHeight:i+"px",imageContainerTop:c+"px",imageContainerTransformY:"0"})}})))})).catch((function(t){e.logInfo("[分享] sharePoster err"),e.setData({posterCreateing:!1,posterCreateFail:!0})}))},savePoster:function(){var e=this.data.posterUrl;this.addReportMMData({actionType:4,subActionType:50}),this.logInfo("[分享] savePoster",e);var t=this;wx.downloadFile({url:e,success:function(e){console.log(e),wx.saveImageToPhotosAlbum({filePath:e.tempFilePath,success:function(){i.a.tipsSimple("保存成功")},fail:function(e){"saveImageToPhotosAlbum:fail auth deny"===e.errMsg||"saveImageToPhotosAlbum:fail authorize no response"===e.errMsg?(t.logInfo("[分享海报保存权失败]"),i.a.tipsSimple("保存失败, 无权限")):i.a.tipsSimple("保存失败")}})},fail:function(e){this.logInfo("[分享海报保存失败]",e),i.a.tipsSimple("保存失败")}})},closeSharePanel:function(){var e=this;this.logInfo("[分享] closeSharePanel"),this.setData({dataIsShow:!1}),setTimeout((function(){e.storeSetData({showSharePanel:!1})}),200)},delayCloseSharePanel:function(){this.logInfo("[分享后] closeSharePanel"),this.storeSetData({showSharePanel:!1})}}})},84:function(e,t,r){e.exports=r(444)}},entries:[[84,0,1,5,7,2,3,4,6,8,9,12,14]]}]); 
 			}); 	require("wxlive-components/share-panel/share-panel.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/store-list/store-list.js';global.__wxRouteBegin = true; 	define("wxlive-components/store-list/store-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),require("../../_commons/10.js"),require("../../_commons/11.js"),require("../../_commons/12.js"),{ids:[85],modules:{221:function(o,t,e){"use strict";e.r(t);var i=e(7),s=e.n(i),n=e(0),r=e(3),a=e(2),c=e(1),u=e(5),d=e(15);function l(o,t){var e=Object.keys(o);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(o);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(o,t).enumerable}))),e.push.apply(e,i)}return e}function h(o){for(var t=1;t<arguments.length;t++){var e=null!=arguments[t]?arguments[t]:{};t%2?l(Object(e),!0).forEach((function(t){s()(o,t,e[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(o,Object.getOwnPropertyDescriptors(e)):l(Object(e)).forEach((function(t){Object.defineProperty(o,t,Object.getOwnPropertyDescriptor(e,t))}))}return o}Component({behaviors:[u.a,d.a],data:{isShow:!1,componentName:"storePanel",waterMarkBottom:"",curLiveStatusCode:"",allLiveStatusCode:[],showStorePanel:!1,storePanelStatus:n.a.STORE_LIST_STATUS.LOADING,uiStoreListHeight:0,goodsList:[],goodsHotList:[],goodsVideoList:[],couponList:[],showRecord:!1,showMoreCouponBtn:!1,openMoreCouponBtn:!1,showGetCouponTips:!1,isHideStorePanelInEnd:!0,screenHeight:0,newHeight:0,screenType:"",emptyListHeight:"",uiHalfScreenHeight:0,goodsLikeList:{},goodsRecordFrom:0,micPanelMode:n.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,uiPlatform:""},liveStore:{observers:{roomDynamicInfo:function(o){try{this.handleGoodsList(o),this.handleCouponList(o),this.storeSetData({storePanelStatus:n.a.STORE_LIST_STATUS.NORMAL})}catch(o){this.logError("[货架] roomDynamicInfoObserver logic error",o),this.reportPerformance("LOGIC_ERROR",1,"pluginVersion")}},screenType:function(){try{var o=this.liveManager.data.waterMarkBottom,t=o?o-25-14:0;this.storeSetData({emptyListHeight:a.a.getScreenHeight()-t-39-30})}catch(o){this.logError("[货架] screenType logic error",o)}},showStorePanel:function(o){o&&(this._reportExposureCoupon(),this._reportExposureGoods())}}},lifetimes:{attached:function(){this.uiPlatform()},detached:function(){clearInterval(this.seckillCountdownTimer)}},methods:{uiPlatform:function(){var o=wx.getSystemInfoSync().platform;this.setData({uiPlatform:o})},onStoreDataReady:function(){this.storeSetData({screenHeight:a.a.getScreenHeight(),uiHalfScreenHeight:3*this.storeData.windowHeight/5}),this.setData({newHeight:.5073*a.a.getScreenHeight()});var o=this.getReqBase(),t=this;wx.getStorage({key:"likeListCache-".concat(o.roomAppid,"-").concat(o.roomId),success:function(o){t.storeSetData({goodsLikeList:o.data})}})},clickLike:a.a.throttle((function(o){var t=this;if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==n.a.SHARE_FRIENDS_SCENE){var e=o.currentTarget.dataset,i=e.id,s=e.like;this.logInfo("[clickLike]",s,i);var u=this.data,d=u.goodsLikeList,l=u.goodsList;if(!d[i]){var p=this.getReqBase(),g=h({},p);"number"==typeof i?g.goods_id=i:g.goods_id_str=i,wx.vibrateShort({type:"heavy"}),r.a.goodsLike(g).then((function(){})).catch((function(o){t.logInfo("[clickLike] err",o),c.a.tipsSimple("点赞失败")})),l=l.map((function(o){var t=o.goods_id===i?(o.localLike||0)+1:o.localLike;return o.goods_id===i&&(d[i]=t),h(h({},o),{},{localLike:t,like:o.goods_id===i?a.a.likeFormatNumber((o.localLike||0)+1):o.like,isClickLike:o.isClickLike?o.isClickLike:o.goods_id===i})})),this.storeSetData({goodsList:l,goodsLikeList:d}),wx.setStorageSync("likeListCache-".concat(p.roomAppid,"-").concat(p.roomId),d)}}else c.a.tipsSimple("请前往小程序使用完整服务")}),500),hotClickLike:a.a.throttle((function(o){var t=this;if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==n.a.SHARE_FRIENDS_SCENE){var e=o.currentTarget.dataset,i=e.id,s=e.like;this.logInfo("[hotClickLike]",s,i);var u=this.data,d=u.goodsLikeList,l=u.goodsList,p=u.goodsHotList;if(!d[i]){var g=this.getReqBase(),S=h({},g);"number"==typeof i?S.goods_id=i:S.goods_id_str=i,wx.vibrateShort({type:"heavy"}),r.a.goodsLike(S).then((function(){})).catch((function(o){t.logInfo("[hotClickLike] err",o)})),l=l.map((function(o){var t=o.goods_id===i?(o.localLike||0)+1:o.localLike;return o.goods_id===i&&(d[i]=t),h(h({},o),{},{localLike:t,like:o.goods_id===i?a.a.likeFormatNumber((o.localLike||0)+1):o.like,isClickLike:o.isClickLike?o.isClickLike:o.goods_id===i})})),p=p.map((function(o){var t=o.goods_id===i?(o.localLike||0)+1:o.localLike;return o.goods_id===i&&(d[i]=t),h(h({},o),{},{localLike:t,like:o.goods_id===i?a.a.likeFormatNumber((o.localLike||0)+1):o.like,isClickLike:o.isClickLike?o.isClickLike:o.goods_id===i})})),this.storeSetData({goodsList:l,goodsHotList:p,goodsLikeList:d}),wx.setStorageSync("likeListCache-".concat(g.roomAppid,"-").concat(g.roomId),d)}}else c.a.tipsSimple("请前往小程序使用完整服务")}),500),goodsRecord:function(o){if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==n.a.SHARE_FRIENDS_SCENE)if(this.data.micPanelMode!==n.a.MIC_PLAYER_MODE.CONNECTING){var t=o.currentTarget.dataset.id;this.storeSetData({showRecord:!0,showReplay:!1,curCommentList:[],playGoodsRecordId:t,showStorePanel:!1,goodsRecordFrom:this.data.curLiveStatusCode}),this.addReportMMData({actionType:4,subActionType:41,goodsId:t}),this.logInfo("[goodsRecord]",t)}else c.a.tipsSimple("与主播连麦中，暂不支持观看商品讲解");else c.a.tipsSimple("请前往小程序使用完整服务")},handleCouponList:function(o){var t=o.coupons&&o.coupons.coupons||[],e=this.storeData.couponList,i={};e.forEach((function(o){void 0!==o.isGetCouponSucc&&(i[o.coupon_id]=o)})),t.forEach((function(o){var t=i[o.coupon_id];t&&(o.isGetCouponSucc=t.isGetCouponSucc)})),t=t.filter((function(o){return o.is_given||void 0!==o.isGetCouponSucc||o.status===n.a.COUPON_STATUS.STATUS_ON_SALE})),(t=this._sortCoupon(t)).length&&this.logInfo("[优惠券] 展示",t),this.storeSetData({couponList:t,showMoreCouponBtn:t.length>1,showGetCouponTips:t.filter((function(o){return o.is_given||o.isGetCouponSucc})).length>0})},_sortCoupon:function(o){var t=[];return o.forEach((function(o){0===o.is_given&&t.push(o)})),o.forEach((function(o){1===o.is_given&&t.push(o)})),t},onClickMoreCoupon:function(){this.addReportMMData({actionType:4,subActionType:this.data.openMoreCouponBtn?34:33}),this.storeSetData({openMoreCouponBtn:!this.data.openMoreCouponBtn},!0)},onGetCoupon:function(o){if((wx.getEnterOptionsSync&&wx.getEnterOptionsSync().scene||-1)!==n.a.SHARE_FRIENDS_SCENE){var t=o.currentTarget.dataset.index,e=this.data.couponList[t]||null;e&&e.coupon_id&&(this.logInfo("[领取优惠券][store-list]",{index:t,coupon:e}),this.handleClickCoupon(e,"list"))}else c.a.tipsSimple("请前往小程序使用完整服务")},onClickViewGoods:function(o){var t=o.currentTarget.dataset.index,e=this.data.goodsList[t];e&&(this.logInfo("onClickViewGoods",{index:t,goods:e}),this.handleViewGoods(e,"list"))},onCloseStore:function(){var o=this;this.setData({isShow:!1}),"horizontal"===this.data.screenType?setTimeout((function(){o.storeSetData({showStorePanel:!1})}),400):setTimeout((function(){o.storeSetData({showStorePanel:!1})}),200)},showStorePanelObserver:function(o){this.setData({isShow:this.storeData.showStorePanel}),o&&(this._reportExposureCoupon(),this._reportExposureGoods())},_reportExposureCoupon:function(){var o=this.storeData.curLiveStatusCode,t=o===n.a.LIVE_STATUS.END||o===n.a.LIVE_STATUS.REPLAY?2:3,e=[];this.storeData.couponList.forEach((function(o){e.push(o.coupon_id)}));var i=e.join(":#:");this.addReportMMData({actionType:4,subActionType:31,reserves:t,couponId:i})},_reportExposureGoods:function(){var o=this.storeData,t=o.curLiveStatusCode,e=o.goodsList,i=t===n.a.LIVE_STATUS.END||t===n.a.LIVE_STATUS.REPLAY?2:3,s=[],r=[];e.forEach((function(o){s.push(String(o.goods_id_str||o.goods_id)),r.push(o.name)}));for(var a=0,c=e.length;a<c;a+=100){var u=s.slice(a,a+100).join(":#:"),d=s.slice(a,a+100).join(":#:");this.addReportMMData({actionType:4,subActionType:15,reserves:i,goodsId:u,goodsName:d})}}}})},56:function(o,t,e){o.exports=e(221)}},entries:[[56,0,1,5,7,2,3,4,6,8,9,10,11,12]]}]); 
 			}); 	require("wxlive-components/store-list/store-list.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/subscribe-card/subscribe-card.js';global.__wxRouteBegin = true; 	define("wxlive-components/subscribe-card/subscribe-card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/10.js"),require("../../_commons/17.js"),{ids:[86],modules:{284:function(e,o,i){"use strict";i.r(o);var r=i(5),s=i(22);Component({behaviors:[r.a,s.a],data:{componentName:"subscribeCard",roomTitle:"",isSubscribe:!1,countdownTimeContent:"",roomStartTime:0,isGovernment:!1},lifetimes:{attached:function(){},detached:function(){clearTimeout(this.timer)}},methods:{onUnsubscribe:function(){this.previewUnsubscribe()},onSubscribe:function(){this.previewSubscribe()},roomStartTimeObserver:function(e){if(e){var o=this.liveManager.getServerTime();o>=e?this.storeSetData({countdownTimeContent:""}):this.startPreviewCountdownTime(Math.ceil(e-o))}}}})},64:function(e,o,i){e.exports=i(284)}},entries:[[64,0,1,5,7,2,3,4,6,8,10,17]]}]); 
 			}); 	require("wxlive-components/subscribe-card/subscribe-card.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/top-player/top-player.js';global.__wxRouteBegin = true; 	define("wxlive-components/top-player/top-player.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),{ids:[87],modules:{364:function(e,t,o){"use strict";o.r(t);var a=o(5),i=o(0),s=o(2),r=o(1);Component({behaviors:[a.a],options:{multipleSlots:!0,addGlobalClass:!0},properties:{back:{type:Boolean,value:!0},loading:{type:Boolean,value:!1},show:{type:Boolean,value:!0,observer:"_showChange"}},data:{componentName:"topPanel",displayStyle:"",isBgMeeting:!1,isClearScreen:!1,animated:!0,navigationBtn:"",screenType:"",isIos:!1,innerWidth:"",innerPaddingRight:"",statusBarHeight:0,hideShare:!1,isShareFriendsScene:!1,isHideLiveRoom:!1,playGoodsRecordId:0,goodsRecordFrom:0,watchPvTotal:0,likeTotal:0},pageLifetimes:{show:function(){this.getPaddingTop(),setTimeout(this.getPaddingTop.bind(this),600)},resize:function(e){this.getPaddingTop(),setTimeout(this.getPaddingTop.bind(this),600)}},methods:{onStoreDataReady:function(){this.getPaddingTop(),setTimeout(this.getPaddingTop.bind(this),600)},screenTypeObserver:function(){this.getPaddingTop(),setTimeout(this.getPaddingTop.bind(this),600)},getPaddingTop:function(){try{var e=!!wx.getMenuButtonBoundingClientRect;this.getPaddingTopUseAPI(),e||(this.storeSetData({isSupportBounding:!1,innerWidth:"",innerPaddingRight:""}),this.getPaddingTopUseStatusBar())}catch(e){this.storeSetData({isSupportBounding:!1}),this.getPaddingTopUseStatusBar()}},onTapBar:function(){this.storeData.isClearScreen&&this.storeSetData({isClearScreen:!1})},getPaddingTopUseStatusBar:function(){var e=this,t=wx.getSystemInfoSync(),o=this.storeData,a=o.screenType,i=o.isIos,s=null;s="horizontal"!==a||i?"horizontal"!==a?t.statusBarHeight-1:"horizontal"===a&&i&&0!==t.statusBarHeight?t.statusBarHeight-6:0:0,this.storeSetData({isSupportBounding:!1,innerWidth:"",innerPaddingRight:""});var r=this.createSelectorQuery().select("#watermarkId");r?r&&r.fields({rect:!0,size:!0},(function(t){var o=t&&t.bottom;e.storeSetData({statusBarHeight:s,waterMarkBottom:o||s+44+24})})).exec():this.storeSetData({statusBarHeight:s,waterMarkBottom:s+44+24})},getPaddingTopUseAPI:function(e){var t,o=this,a=wx.getSystemInfoSync(),i=wx.getMenuButtonBoundingClientRect();if(i){t=i.top-(42-i.height)/2,this.setData({isSupportBounding:!0,innerWidth:"width:"+i.left+"px",innerPaddingRight:"padding-right:"+(a.windowWidth-i.left)+"px",statusBarHeight:t});var s=this.createSelectorQuery().select("#watermarkId");s&&s.fields({rect:!0,size:!0},(function(e){var t=e&&e.bottom;o.storeSetData({waterMarkBottom:t})})).exec()}},_showChange:function(e){var t="";t=this.data.animated?"opacity: "+(e?"1":"0")+";-webkit-transition:opacity 0.5s;transition:opacity 0.5s;":"display: "+(e?"":"none"),this.setData({displayStyle:t})},onGobackHome:function(){var e=this.storeData,t=e.homePage,o=e.roomId,a=e.curOpenid,i=e.shareOpenId,s=e.customParams;if(!t)return this.logError("onGobackHome no homePage",{roomId:o}),void r.a.tipsSimple("异常错误，无法跳转首页");var n=[];"/"!==t[0]&&n.push("/"),n.push(t),"?"!==t[t.length-1]&&(t.includes("?")?n.push("&"):n.push("?")),n.push("room_id=".concat(o,"&openid=").concat(a,"&custom_params=").concat(s)),i&&n.push("&share_openid=".concat(i));var h=n.join("");this.logInfo("[onGobackHome] ",{curHomePage:h,homePage:t}),r.a.reLaunch(h)},onBack:function(){var e=this,t=this.storeData,o=t.isPushStream,a=t.screenType,s=t.showReplay,r=t.curLiveStatusCode,n=t.showPushComment,h=t.showStorePanel,d=t.showRecord,c=t.closePictureInPictureMode,u=t.showGobackHome;if(this.logInfo("[onBack] 点击",{isPushStream:o,screenType:a,showReplay:s,curLiveStatusCode:r,showStorePanel:h,closePictureInPictureMode:c,showGobackHome:u}),h)this.storeSetData({showStorePanel:!1});else if(n)this.storeSetData({showPushComment:!1});else if(!s||("horizontal"===a?setTimeout((function(){e.liveManager.setPageOrientation("portrait")}),60):this.storeSetData({showReplay:!1,curLiveStatusCode:i.a.LIVE_STATUS.END,isClearScreen:!1}),this.storeData.replayNavigateBack)){if(d)return this.data.goodsRecordFrom===i.a.LIVE_STATUS.LIVE&&r===i.a.LIVE_STATUS.REPLAY?this.storeSetData({showRecord:!1,showVideoDotList:!1,curLiveStatusCode:i.a.LIVE_STATUS.END}):r===i.a.LIVE_STATUS.END&&o&&"horizontal"===a?(this.storeSetData({showRecord:!1,showVideoDotList:!1},(function(){console.log("执行了回调")})),setTimeout((function(){e.liveManager.setPageOrientation("portrait")}),60)):r===i.a.LIVE_STATUS.REPLAY?this.storeSetData({showReplay:!0,showRecord:!1,showVideoDotList:!1}):this.storeSetData({showRecord:!1,showVideoDotList:!1}),void this.liveManager.addReportMMData({actionType:4,subActionType:43,goodsId:this.data.playGoodsRecordId});if(o&&"horizontal"===a)return this.logInfo("[onBack] setPageOrientation portrait"),this.liveManager.setPageOrientation("portrait"),this.liveManager.addReportMMData({actionType:4,subActionType:37,reserves:2}),void this.storeSetData({isClearScreen:!1});c||this.liveManager.addReportMMData({actionType:6,subActionType:1,reserves:u?3:2}),wx.navigateBack({delta:1})}},hideShareObserver:function(e,t){var o=e!==t;o&&(this.logInfo("hide share menu",{needUpdateShare:o,hideShare:e}),e?wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}):wx.showShareMenu({withShareTicket:!!this.storeData.openShareTicket,menus:["shareAppMessage","shareTimeline"]}))},roomStaticInfoObserver:function(e){var t=!+e.share_friends;s.a.compareVersion(this.storeData.systemInfo.SDKVersion,"2.11.3")>=0&&t&&(this.logInfo("hide share friends",t),wx.hideShareMenu({menus:["shareTimeline"]}))}}})},74:function(e,t,o){e.exports=o(364)}},entries:[[74,0,1,5,7,2,3,4,6,8]]}]); 
 			}); 	require("wxlive-components/top-player/top-player.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/video-control/video-control.js';global.__wxRouteBegin = true; 	define("wxlive-components/video-control/video-control.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),{ids:[88],modules:{165:function(e,o,t){"use strict";t.r(o);var a=t(0),i=t(2),s=t(5);Component({behaviors:[s.a],properties:{from:{type:String,value:""},time:{type:String,value:"00:00:00"},duration:{type:String,value:"00:00:00"},process:{type:Number,value:0},screenType:{type:String,value:"vertical"},durationSec:{type:Number,value:0},buffered:{type:Number,value:0},disabled:{type:Boolean,value:!0},showRecord:{type:Boolean,value:!1},goodsVideoList:{type:Array,value:[]},goodsExplainEnd:{type:Boolean,value:!1},playGoodsRecordId:{type:Number,value:0},curLiveStatusCode:{type:Number,value:102},showVideoDotList:{type:Boolean,value:!1},showRecord:{type:Boolean,value:!1},isPlayVideo:{type:Boolean,value:!1},isClearScreen:{type:Boolean,value:!1},showBacktoLiveIcon:{type:Boolean,value:!1},showRecordListIcon:{type:Boolean,value:!1}},data:{componentName:"videoControl",isHandleVideoProcessChanging:!1,processChangingTime:"00:00",playStateClass:"video-control__button__pause",allLiveStatusCode:a.a.LIVE_STATUS},observers:{goodsExplainEnd:function(e){!e||this.data.curLiveStatusCode!==this.data.allLiveStatusCode.REPLAY&&this.data.curLiveStatusCode!==this.data.allLiveStatusCode.END||this.triggerEvent("handlevideocontrol",{showVideoDotList:{value:!0}}),e?this.setData({playStateClass:"video-control__button__replay"}):e||this.data.isPlayVideo||this.setData({playStateClass:"video-control__button__play"})},isPlayVideo:function(e){e?this.setData({playStateClass:"video-control__button__pause"}):this.setData({playStateClass:"video-control__button__play"})}},liveStore:{observers:{}},methods:{handleVideoControl:function(){var e=!this.data.isPlayVideo;e?this.setData({playStateClass:"video-control__button__pause"}):this.setData({playStateClass:"video-control__button__play"}),this.data.goodsExplainEnd&&this.setData({goodsExplainEnd:!1}),this.triggerEvent("handlevideocontrol",{handleVideoControl:{value:e}})},handleVideoProcessChange:function(e){this.setData({isHandleVideoProcessChanging:!1}),this.triggerEvent("handlevideocontrol",{handleVideoProcessChange:{value:e.detail.value}})},handleVideoProcessChanging:function(e){this.setData({isHandleVideoProcessChanging:!0,processChangingTime:i.a.formatDuration(Math.ceil(e.detail.value))}),this.triggerEvent("handlevideocontrol",{isHandleVideoProcessChanging:{value:!0}})},bindswitchvideo:function(e){var o=e.detail,t=o.goods_id,a=o.goodsExplainEnd,i=void 0!==a&&a,s=o.reserves;this.triggerEvent("handlevideocontrol",{reserves:{value:s},switchPlayState:{value:!1},switchGoodsRecord:{value:t},goodsExplainEnd:{value:i}})},clickShowVideoDotList:function(){this.triggerEvent("handlevideocontrol",{showVideoDotList:{value:!0}})},backtoLive:function(){this.triggerEvent("handlevideocontrol",{backtoLive:{value:!0},showVideoDotList:{value:!1}})},closeVideoDotList:function(){this.triggerEvent("handlevideocontrol",{showVideoDotList:{value:!1}})},bindcustomevent:function(e){"delVideoDot"==e.detail.action&&this.triggerEvent("customevent",{action:"delVideoDot",id:e.detail.id},{bubbles:!0}),"showVideoDotList"==e.detail.action&&this.triggerEvent("handlevideocontrol",{showVideoDotList:{value:e.detail.value}})}}})},49:function(e,o,t){e.exports=t(165)}},entries:[[49,0,1,5,7,2,3,4,6,8,9]]}]); 
 			}); 	require("wxlive-components/video-control/video-control.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/video-dot-card/video-dot-card.js';global.__wxRouteBegin = true; 	define("wxlive-components/video-dot-card/video-dot-card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/9.js"),require("../../_commons/10.js"),{ids:[89],modules:{181:function(e,t,o){"use strict";o.r(t),Component({properties:{from:{type:String,value:"player"},status:{type:String,value:"normal"},goodsInfo:{type:Object,value:{}},goodsIndex:{type:Number,value:0}},data:{},lifetimes:{},methods:{clickDeleteVideoDot:function(e){var t=e.currentTarget.dataset.id;this.triggerEvent("customevent",{action:"delVideoDot",id:t},{bubbles:!0})}}})},51:function(e,t,o){e.exports=o(181)}},entries:[[51,0,9,10]]}]); 
 			}); 	require("wxlive-components/video-dot-card/video-dot-card.js");
 		global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/video-dot-list/video-dot-list.js';global.__wxRouteBegin = true; 	define("wxlive-components/video-dot-list/video-dot-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../_commons/0.js")([require("../../_commons/1.js"),require("../../_commons/5.js"),require("../../_commons/7.js"),require("../../_commons/2.js"),require("../../_commons/3.js"),require("../../_commons/4.js"),require("../../_commons/6.js"),require("../../_commons/8.js"),require("../../_commons/9.js"),require("../../_commons/12.js"),{ids:[90],modules:{173:function(e,o,t){"use strict";t.r(o);var s=t(1),i=t(5),r=t(15),n=s.a.getSystemInfoSync();Component({behaviors:[i.a,r.a],properties:{from:{type:String,value:"player"},goodsVideoList:{type:Array,value:[]},goodsExplainEnd:{type:Boolean,value:!1},playGoodsRecordId:{type:Number,value:0}},data:{currentIndex:99999,leftDistance:0,playGoodsRecordId:0,videoDotList:[{},{},{},{},{}]},observers:{playGoodsRecordId:function(e){var o=this;this.data.goodsVideoList.forEach((function(t,s){t.goods_id==e&&o.setData({currentIndex:s})}))},goodsVideoList:function(e){var o=this;e.forEach((function(e,t){e.goods_id===o.data.playGoodsRecordId&&o.setData({currentIndex:t})}))},currentIndex:function(e){var o=n.windowWidth,t=0;e>0&&(t=12+100*e-(o/2-120)),this.setData({leftDistance:t})}},methods:{selectDot:function(e){var o=e.currentTarget.dataset,t=o.index,s=o.info;t!==this.data.currentIndex&&(this.setData({currentIndex:t}),this.triggerEvent("switchvideo",{goods_id:s.goods_id,reserves:1}))},playNext:function(){var e=this.data,o=e.currentIndex,t=e.goodsVideoList;this.setData({currentIndex:o+1});var s=t[o+1].goods_id;this.triggerEvent("switchvideo",{reserves:2,goods_id:s,goodsExplainEnd:!1})},bindcustomevent:function(e){"delVideoDot"==e.detail.action&&this.triggerEvent("customevent",{action:"delVideoDot",id:e.detail.id},{bubbles:!0})},closeVideoDotList:function(){this.triggerEvent("customevent",{action:"showVideoDotList",value:!1})}}})},50:function(e,o,t){e.exports=t(173)}},entries:[[50,0,1,5,7,2,3,4,6,8,9,12]]}]); 
 			}); 	require("wxlive-components/video-dot-list/video-dot-list.js");
 		global.__wxRoute = '__plugin__/wx2b03c6e691cd7370/pages/live-player-plugin';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin.js';	define("pages/live-player-plugin.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../_commons/0.js")([require("../_commons/1.js"),require("../_commons/5.js"),require("../_commons/7.js"),require("../_commons/2.js"),require("../_commons/3.js"),require("../_commons/4.js"),require("../_commons/6.js"),require("../_commons/8.js"),require("../_commons/9.js"),require("../_commons/10.js"),require("../_commons/11.js"),require("../_commons/15.js"),require("../_commons/20.js"),require("../_commons/27.js"),{ids:[43],modules:{45:function(e,t,n){e.exports=n(588)},588:function(e,t,n){"use strict";n.r(t);var i={wifi:"1","2g":"2","3g":"3","4g":"4","5g":"5",other:"6"},a={ios:"1",android:"2",windows:"3",mac:"4",other:"-1"};function o(e){var t=e&&e.liveConfig||{},n=e&&e.data||{},i=n.systemInfo||{},a=e&&e.getServerTime()||Date.now(),o=wx.getEnterOptionsSync&&wx.getEnterOptionsSync().query.gdt_vid||"",r=wx.getEnterOptionsSync&&wx.getEnterOptionsSync().query.weixinadinfo||"",s=0;r&&(s=r.split(".")[0]);return{roomId:n.roomId,roomAppid:n.roomAppid,livePlayId:n.livePlayId||"",liveState:n.curLiveStatusCode||"",networkType:n.networkType||"",scene:n.type||"",verticalScreen:"horizontal"===n.screenType?2:1,sessionId:n.type===t.SCENE_TYPE.RECOMMEND||n.type===t.SCENE_TYPE.ACTIVITY?n.session_id:"",activityId:n.type===t.SCENE_TYPE.RECOMMEND||n.type===t.SCENE_TYPE.ACTIVITY?n.activity_id:"",refreshNum:n.type===t.SCENE_TYPE.RECOMMEND||n.type===t.SCENE_TYPE.ACTIVITY?n.refresh_num:"",aid:s,gdtVid:o,liveType:1,count:1,timestamp2:a,rtxName:n.rtxName||"",platform:i.platform,model:i.model,version:i.version,brand:i.brand,language:i.language,pluginVersion:n.pluginVersion,pluginScene:n.pluginScene,rankOpenid:n.rankOpenid}}function r(e){return{logid:s,items:[{type:"string",value:""},{type:"int32",value:"0"},{type:"int32",value:"".concat(i[e.networkType]||0)},{type:"int32",value:"0"},{type:"int32",value:"".concat(e.roomId||0)},{type:"int32",value:"".concat(e.liveType||1)},{type:"int32",value:"".concat(e.liveState||102)},{type:"int32",value:"0"},{type:"int32",value:"0"},{type:"int32",value:"0"},{type:"int32",value:"0"},{type:"int32",value:"0"},{type:"int32",value:"".concat(e.subActionType||"")},{type:"int32",value:"".concat(e.reserves||"")},{type:"int32",value:"".concat(e.reserves1||"0")},{type:"int32",value:"".concat(e.reserves2||"0")},{type:"string",value:"".concat(e.model||"")},{type:"int32",value:"".concat(e.count||1)},{type:"int32",value:"0"},{type:"int32",value:"".concat(e.timestamp2||"")},{type:"int32",value:"".concat(e.actionType||"")},{type:"int32",value:"0"},{type:"string",value:"".concat(e.goodsId||"")},{type:"string",value:"".concat(e.roomAppid)},{type:"string",value:"".concat(e.livePlayId||"")},{type:"int32",value:"".concat(a[e.platform]||0)},{type:"string",value:"".concat(e.version||"")},{type:"string",value:"".concat(e.brand||"")},{type:"string",value:"".concat(e.language||"")},{type:"string",value:"".concat(e.pluginVersion||"")},{type:"string",value:"".concat(e.livePlayStatus||"")},{type:"string",value:"wx2b03c6e691cd7370"},{type:"int32",value:"".concat(e.scene||0)},{type:"string",value:""},{type:"int32",value:"".concat(e.lotteryId||"")},{type:"int32",value:"".concat(e.pluginScene||0)},{type:"int32",value:"".concat(e.videoCaton||"")},{type:"int32",value:"".concat(e.videoFPS||"")},{type:"int32",value:"".concat(e.netJitter||"")},{type:"int32",value:"".concat(e.netSpeed||"")},{type:"int32",value:"".concat(e.lottieFPS||"")},{type:"int32",value:"0"},{type:"int32",value:"0"},{type:"int32",value:"0"},{type:"int32",value:"".concat(e.verticalScreen||1)},{type:"int32",value:"".concat(e.isAssitant||1)},{type:"string",value:"".concat(e.commentContent||1)},{type:"int32",value:"".concat(e.blacklistUin||"0")},{type:"int32",value:"".concat(e.couponId||"")},{type:"string",value:"".concat(e.goodsName||"")},{type:"int32",value:"".concat(e.pictureInPicture||1)},{type:"string",value:"".concat(e.rtxName||"")},{type:"string",value:"".concat(e.cookies||"")},{type:"string",value:"".concat(e.pasterLink||"")},{type:"string",value:"".concat(e.reserves3||"")},{type:"string",value:"".concat(e.reserves4||"")},{type:"string",value:"".concat(e.reserves5||"")},{type:"string",value:"".concat(e.sessionId||"")},{type:"int32",value:"".concat(e.activityId||0)},{type:"int32",value:"".concat(e.refreshNum||0)},{type:"int32",value:"".concat(e.shareChannel||0)},{type:"string",value:"".concat(e.reserves6||0)},{type:"string",value:"".concat(e.instructionTime||"")},{type:"string",value:"".concat(e.reserves7||"")},{type:"int32",value:"0"},{type:"int32",value:"".concat(e.watchTime||0)},{type:"int64",value:"".concat(e.aid||0)},{type:"string",value:"".concat(e.gdtVid||"")},{type:"int32",value:"".concat(e.lotteryParticipateType||"")},{type:"string",value:"".concat(e.rankOpenid||"")}]}}var s="18391";var c={LOG_APPID:"wx2b03c6e691cd7370",LOG_PATH_NAME:"sdk/live-player-plugin",MP_PERFORMANCE_ID:{VIDEO_BITRATE:101005,AUDIO_BITRATE:101006,VIDEO_FPS:101007,NET_SPEED:101008,NET_JITTER:101009,HAS_NET_JITTER:101011,VIDEO_CATON:101012,SLOW_SPEED:101013,SETDATA_TIME:102010,LOTTIE_LIKE_ANIMATION_FPS:102090,LIVE_PLAYER_INIT_SUCC:102017,LIVE_PLAYER_INIT_ERROR:102018,LIVE_PLAYER_DECODE_ERROR:102019,LIVE_PLAYER_H265_DECODE_NOT_SUPPORT:102070,LIVE_PLAYER_ERROR:102020,STATICINFO_COST:101021,DYNAMICINFO_COST:101022,SETDATA_TWO:102025,SETDATA_ONE:102026,SIMPLESTATICINFO_COST:101028,PAGE_ONREADY:102071,SETDATA_TOTAL_COST:102083,SETDATA_TOTAL_OVER_500:102084,SETDATA_COMMENTS_COST:102085,SETDATA_COMMENTS_SCROLL_COST:102086,REQUEST_SUCC_COST:101048,REQUEST_SUCC_QUEUE_CNT:101034,REQUEST_FAIL_COST:101035,REQUEST_FAIL_QUEUE_CNT:101036,REQUEST_SUCC_FIRST_COST:101049,REQUEST_FAIL_FIRST_COST:101050,REQUEST_FIRST_NOT_SIMPLE:101051,CUSTOM_PARAMS_LEN:102037,COST_BEFORE_GET_URL:102073,COST_GET_URL:101074,COST_SET_URL:102075,COST_PLAYER_CREAT:102076,COST_PLAYER_LINK:101077,COST_PLAYER_RENDER:102078,COST_DEL_IMG:102079,COST_PLAY_TOTAL:102080,ANIMATION_JSON_REQUEST_SUCC:101056,ANIMATION_JSON_REQUEST_FAIL:101057,HIT_BOTTOM_TACTICS:102081,LOGIC_ERROR:102082,GET_POSTER_URL_COST:101087,GET_SHARE_IMG_URL:101088},MMDATA_LOGID:s,getMmdataConfig:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{actionType:"",subActionType:"",reserves:"",reserves1:"",reserves2:"",reserves3:"",reserves4:"",reserves5:"",reserves6:"",reserves7:"",goodsId:"",goodsName:"",pluginAppid:"",livePlayStatus:"",blacklistUin:"",lotteryId:"",couponId:"",videoCaton:"",videoFPS:"",netJitter:"",netSpeed:"",lottieFPS:"",pictureInPicture:"",isAssitant:"2",cookies:"",pasterLink:"",shareChannel:"",instructionTime:"",watchTime:"",lotteryParticipateType:""},t=arguments.length>1?arguments[1]:void 0,n=o(t);return r(e=Object.assign(n,e))}},l=n(12),u=n(1),p=n(2),v=n(0),_=n(5),T=n(36),d=u.a.getCurAppid()||"wx40f8626ddf43d362";Component({behaviors:[_.a],options:{styleIsolation:"page-apply-shared"},properties:{room_id:Number,type:Number,share_openid:String,custom_params:String,close_picture_in_picture_mode:Number,close_picture_in_picture_pop:Number,open_share_ticket:Number,preview:Number,session_id:String,activity_id:Number,refresh_num:Number,record_url:String,play_goods_record_id:Number,replay_navigate_back:Number,lottery_id:Number,lottery_team_id:Number,rank_openid:String,rank_nickname:String,rank_avatar:String},data:{componentName:"livePlayerPlugin",live:{systemInfo:{},curLiveStatusCode:"",isPlayVideo:!1,isPriorPlayerPerpare:!0,allLiveStatusCode:{},isHideLiveRoom:!1,isBgMeeting:!1,roomErrorWording:"",showReplay:!1,showRecord:!1,showPushComment:!1,showStorePanel:!1,showVideoDotList:!1,screenType:"",isPushStream:!1,showVideoLoading:!0,couponPush:null,goodsPush:null,showAttentionGuide:!1,showForbidUserList:!1,showMoreIcon:!1,showOperationPanel:!1,showProfileModal:!1,showLotteryIcon:!1,showLotteryOper:!1,showLowVersionFillPhone:!1,hideComment:!1,hideNudge:!1,hideStore:!1,isClearScreen:!1,isClearScreenWithPageOrientation:!1,windowHeight:0,windowWidth:0,waterMarkBottom:0,pageContainerClass:"",pageCommentAreaClass:"",pageStoreAreaClass:"",pageCommentAreaStyle:"",isHideRoomBodyContainer:!1,isShareFriendsScene:!1,activityInfo:{},isGovernment:!1,micPanelMode:v.a.MIC_PLAYER_MODE.CHOOSE_LINK_MIC_TYPE,linkMicType:0,micTagTop:-1,micTagLeft:-1,showSharePanel:!1,showNoticeToptips:!1,showMicPanel:!1,showOthersMicTag:!1,confirmLeftTime:60,linkMicType:v.a.LINK_MIC_TYPE.VIDEO,commentTop:300,touchStartX:0,touchStartY:0,showAdvanceDetail:!1,previewType:0,previewAuditStatus:1,isPreviewFullScreen:!1,helpRankStatus:0}},methods:{onLoad:function(e){var t=wx.getEnterOptionsSync&&wx.getEnterOptionsSync()||{},n=t.path&&t.path.includes("/pages/live-player-plugin")?t.scene||-1:0,i=this.data.room_id;this.liveManager=Object(T.a)({pageThis:this,data:{roomId:i,roomAppid:d,isWxaMode:!1,from:"player",isAutoReplay:!0,urlPathPrefix:"plugin-private://wx2b03c6e691cd7370/",pluginScene:n},componentIDMap:null,userConfig:c}),this.liveManager.onLoad(e)},onShow:function(e){this.liveManager.onShow(),this.uiHackSafeBottom()},onUnload:function(){l.a.close(),this.liveManager.onUnload()},onHide:function(){l.a.close(),this.liveManager.onHide()},onReady:function(){this.liveManager.onReady()},onPageObserver:function(e){p.a.onPageObserver(e,this)},uiHackSafeBottom:function(){var e=wx.getSystemInfoSync();e.screenHeight-e.safeArea.bottom==0?this.setData({uiIsHasSafeBottom:!1}):this.setData({uiIsHasSafeBottom:!0})},pageSetData:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;p.a.pageSetData(e,t||null,this)},onShareAppMessage:function(e){var t=this;if(p.a.compareVersion(this.data.live.systemInfo.SDKVersion,"2.12.0")>-1)return new Promise((function(n){t.liveManager.onShareAppMessage(e).then((function(e){var t=e.title,i=e.params,a=e.imageUrl;n({title:t,path:"plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin?"+i,imageUrl:a})}))}));var n=this.liveManager.onShareAppMessage(e);return{title:n.title,path:"plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin?"+n.params,imageUrl:n.imageUrl}},onShareTimeline:function(e){return this.liveManager.onShareTimeline(e)},mvTouchEnd:function(e){if(this.liveManager.data.micPanelMode==v.a.MIC_PLAYER_MODE.CONNECTING&&this.liveManager.data.linkMicType==v.a.LINK_MIC_TYPE.VIDEO&&e.changedTouches&&e.changedTouches[0]){var t=e.changedTouches[0],n=t.clientX,i=t.clientY;if(i==this.data.live.touchStartY&&n==this.data.live.touchStartX)return;n-=80,i-=60,this.liveManager.setData({micTagTop:Math.round(i)>0?Math.round(i):0,micTagLeft:Math.round(n)>0?Math.round(n):0})}},mvTouchStart:function(e){if(e.changedTouches&&e.changedTouches[0]){var t=e.changedTouches[0],n=t.clientX,i=t.clientY;this.data.live.touchStartX=n,this.data.live.touchStartY=i}}}})}},entries:[[45,0,1,5,7,2,3,4,6,8,9,10,11,15,20,27]]}]); 
 			}); 
	require("pages/live-player-plugin.js");
 		global.__wxRoute = '__plugin__/wx2b03c6e691cd7370/wxlive-components/ext-player/address-preview/address-preview';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/address-preview/address-preview.js';	define("wxlive-components/ext-player/address-preview/address-preview.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../../_commons/0.js")([require("../../../_commons/1.js"),require("../../../_commons/2.js"),require("../../../_commons/9.js"),{ids:[56],modules:{531:function(e,s,o){"use strict";o.r(s);var i=o(1);Component({options:{styleIsolation:"page-apply-shared"},properties:{livePlayerOptions:String},data:{address:"",district:"",phone:"",postcode:"",receive_name:"",showAddressPreview:!0,isWxaMode:!1},methods:{onLoad:function(){var e=JSON.parse(decodeURIComponent(this.data.livePlayerOptions));this.setData({weapp_name:e.weapp_name,address:e.address,district:e.district,phone:e.phone,postcode:e.postcode,receive_name:e.receive_name,isWxaMode:e.isWxaMode,canModify:e.canModify,tips:e.tips})},onModify:function(){if(this.data.canModify){var e=this,s=this.data.isWxaMode?"chooseAddress":"chooseAddressForPlugin";i.a[s]().then((function(s){e.setData(s),e.getOpenerEventChannel().emit("acceptDataFromAddressPreviewPage",s)})).catch((function(e){console.error("选择收货地址 fail",e)}))}}}})},95:function(e,s,o){e.exports=o(531)}},entries:[[95,0,1,2,9]]}]); 
 			}); 
	require("wxlive-components/ext-player/address-preview/address-preview.js");
 		global.__wxRoute = '__plugin__/wx2b03c6e691cd7370/wxlive-components/ext-player/complaint-comment/complaint-comment';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/complaint-comment/complaint-comment.js';	define("wxlive-components/ext-player/complaint-comment/complaint-comment.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../../_commons/0.js")([require("../../../_commons/1.js"),require("../../../_commons/5.js"),require("../../../_commons/7.js"),require("../../../_commons/2.js"),require("../../../_commons/3.js"),require("../../../_commons/4.js"),require("../../../_commons/6.js"),require("../../../_commons/9.js"),{ids:[57],modules:{547:function(e,t,a){"use strict";a.r(t);var n=a(11),i=a(3);Component({options:{styleIsolation:"page-apply-shared"},properties:{livePlayerOptions:String},data:{pageStatus:"write",uiPagePaddingTop:0,reportCommentAvatar:"",reportCommentNickname:"",reportCommentContent:"",curOpenid:"",disabledSubmitBtn:!0,selectValue:"",reportItems:[{type:"低俗色情",value:"value0",checked:!1},{type:"有害信息",value:"value1",checked:!1},{type:"垃圾营销",value:"value2",checked:!1},{type:"侵犯人身权益",value:"value3",checked:!1},{type:"其它",value:"value4",checked:!1}]},methods:{onLoad:function(){n.a.setNavFontColor("#f7f7f7"),this.initPageData()},_findLiveManager:function(){for(var e=getCurrentPages(),t=e.length;t>=0;){if(e[t]&&e[t].liveManager)return e[t].liveManager;t-=1}return null},initPageData:function(){if(this.liveManager=this._findLiveManager(),this.liveManager){var e=this.liveManager.data.operateCommentInfo,t=this.liveManager.data.userInfo;t.openid&&(t.openid=this.liveManager.data.curOpenid);var a=this.liveManager.statusBarHeight||wx.getSystemInfoSync()&&wx.getSystemInfoSync().statusBarHeight;this.setData({reportCommentAvatar:e.avatar,reportCommentNickname:e.nickname,reportCommentContent:e.content,curOpenid:t.openid,curNickename:t.nickname||"",statusBarHeight:a}),this.liveManager.setData({showCommentActionSheet:!1})}else console.error("[complaint-room] liveManager null",pageList)},onSelect:function(e){this.setData({disabledSubmitBtn:!1,selectValue:e.detail.value})},onSubmit:function(){var e=this;if(!this.data.disabledSubmitBtn){var t="",a=this.data.selectValue;this.data.reportItems.forEach((function(e){a===e.value&&(t=e.type)}));this.liveManager.addReportMMData();var n=this.liveManager.getReqBase();n.content={report:{commentNickname:this.data.reportCommentNickname,commentContent:this.data.reportCommentContent,reportOpenid:this.data.curOpenid,reportNickname:this.data.curNickename,reportType:t}},n.report_data=this.liveManager.getReportData({actionType:3,subActionType:10}),i.a.reportComment(n).then((function(t){e.setData({pageStatus:"done"})})).catch((function(e){wxapi.tipsSimple("投诉失败")}))}},onClose:function(){wx.navigateBack({delta:1})}}})},97:function(e,t,a){e.exports=a(547)}},entries:[[97,0,1,5,7,2,3,4,6,9]]}]); 
 			}); 
	require("wxlive-components/ext-player/complaint-comment/complaint-comment.js");
 		global.__wxRoute = '__plugin__/wx2b03c6e691cd7370/wxlive-components/ext-player/complaint-room/complaint-room';global.__wxRouteBegin = true; 	global.__wxAppCurrentFile__ = 'plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/complaint-room/complaint-room.js';	define("wxlive-components/ext-player/complaint-room/complaint-room.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			"use strict";			
var globalThis=this,self=this;module.exports=require("../../../_commons/0.js")([require("../../../_commons/1.js"),require("../../../_commons/5.js"),require("../../../_commons/7.js"),require("../../../_commons/2.js"),require("../../../_commons/3.js"),require("../../../_commons/4.js"),require("../../../_commons/6.js"),require("../../../_commons/9.js"),{ids:[58],modules:{102:function(e,t,a){e.exports=a(585)},585:function(e,t,a){"use strict";a.r(t);var r=a(7),o=a.n(r),n=a(11),i=a(3),s=a(2);function p(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,r)}return a}function c(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?p(Object(a),!0).forEach((function(t){o()(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):p(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}Component({options:{styleIsolation:"page-apply-shared"},properties:{livePlayerOptions:String},data:{pageStatus:"choice",reportItems:[{type:"低俗色情",value:"value0",checked:!1},{type:"非法政治",value:"value1",checked:!1},{type:"出售假冒禁售商品",value:"value2",checked:!1},{type:"引导线下或其他平台交易",value:"value3",checked:!1},{type:"侵权盗播",value:"value4",checked:!1},{type:"长期空镜或换人直播",value:"value5",checked:!1},{type:"其它",value:"value6",checked:!1}],roomImg:"",roomTitle:"",roomDateRange:"",weappName:"",reportContent:"",mpName:"",uiPagePaddingTop:0,statusBarHeight:0},methods:{onLoad:function(e){n.a.setNavFontColor("#f7f7f7"),this.initPageData(e)},onShow:function(){},_findLiveManager:function(){for(var e=getCurrentPages(),t=e.length;t>=0;){if(e[t]&&e[t].liveManager)return e[t].liveManager;t-=1}return null},initPageData:function(e){var t=this.data.reportItems;if(this.liveManager=this._findLiveManager(),this.liveManager&&this.liveManager.data){e.mpName&&(t=[{type:"诱导关注",value:"value",checked:!1}].concat(t));var a=this.liveManager.data,r=s.a.formatDate(a.roomStartTime).substr(5)+"-"+s.a.formatDate(a.roomEndTime).substr(12),o=a.statusBarHeight||wx.getSystemInfoSync()&&wx.getSystemInfoSync().statusBarHeight;this.setData({roomImg:a.roomImg,roomTitle:a.roomTitle,roomDateRange:r,weappName:a.weappName,statusBarHeight:o,mpName:e.mpName,reportItems:t,reportOpenid:a.curOpenid,reportNickname:a.userInfo&&a.userInfo.nickname||""}),this.liveManager.setData({showProfileModal:!1})}else console.error("[complaint-room] liveManager null",pageList)},onSelectType:function(e){var t="",a=e.detail.value;this.data.reportItems.forEach((function(e){a===e.value&&(t=e.type)})),this.setData({pageStatus:"write",reportType:t})},onInput:function(e){var t=e.detail.value;this.setData({reportContent:t||""})},onSubmit:function(){var e=this;if(this.data.reportContent&&0!==this.data.reportContent.length){var t=this.liveManager.getReqBase(),a={actionType:3,subActionType:9};this.liveManager.addReportMMData(a),i.a.reportRoom(c(c({},t),{},{content:{reportContent:this.data.reportContent,reportType:this.data.reportType,reportOpenid:this.data.reportOpenid,reportNickname:this.data.reportNickname},report_data:this.liveManager.getReportData(a)})).then((function(t){e.setData({pageStatus:"done"})})).catch((function(e){}))}},onClose:function(){wx.navigateBack({delta:1})}}})}},entries:[[102,0,1,5,7,2,3,4,6,9]]}]); 
 			}); 
	require("wxlive-components/ext-player/complaint-room/complaint-room.js");
 	
				global.publishDomainComponents({
			"plugin://wx2b03c6e691cd7370/subscribe":"plugin-private://wx2b03c6e691cd7370/components/subscribe/subscribe","plugin://wx2b03c6e691cd7370/pendant":"plugin-private://wx2b03c6e691cd7370/components/pendant/pendant","plugin://wx2b03c6e691cd7370/live-player-plugin":"plugin-private://wx2b03c6e691cd7370/pages/live-player-plugin","plugin://wx2b03c6e691cd7370/address-preview":"plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/address-preview/address-preview","plugin://wx2b03c6e691cd7370/complaint-comment":"plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/complaint-comment/complaint-comment","plugin://wx2b03c6e691cd7370/complaint-room":"plugin-private://wx2b03c6e691cd7370/wxlive-components/ext-player/complaint-room/complaint-room"
	})
				module.exports = function() {
		return require('main.js')
	}
			});
	requirePlugin("plugin://wx2b03c6e691cd7370");

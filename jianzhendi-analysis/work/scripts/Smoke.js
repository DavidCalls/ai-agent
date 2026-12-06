// module: Smoke
// uuid: ac1b4kCV7pOYJ1nKU2axfUw
// label: Smoke
// deps: ../../../core/component/BaseUI":"BaseUI, ../../../core/manager/PoolMgr":"PoolMgr
{cc._RF.push(t,"ac1b4kCV7pOYJ1nKU2axfUw","Smoke"),Object.defineProperty(a,"__esModule",{value:!0});var n=e("../../../core/component/BaseUI"),o=e("../../../core/manager/PoolMgr"),i=cc._decorator,c=i.ccclass,s=(i.property,function(e){function t(){return null!==e&&e.apply(this,arguments)||this}return __extends(t,e),t.prototype.start=function(){},t.prototype.setData=function(){this.node.opacity=255},t.prototype.update=function(e){this.node.opacity-=400*e,this.node.opacity<=0&&o.default.Instance().put("smoke",this.node)},__decorate([c],t)}(n.default));a.default=s,cc._RF.pop()}
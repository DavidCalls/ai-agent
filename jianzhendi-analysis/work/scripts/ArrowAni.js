// module: ArrowAni
// uuid: ba33aDuOTRF1qlo+UUPu7IM
// label: ArrowAni
// deps: ../../core/component/BaseUI":"BaseUI
{cc._RF.push(t,"ba33aDuOTRF1qlo+UUPu7IM","ArrowAni"),Object.defineProperty(a,"__esModule",{value:!0});var n=e("../../core/component/BaseUI"),o=cc._decorator,i=o.ccclass,c=(o.property,function(e){function t(){return null!==e&&e.apply(this,arguments)||this}return __extends(t,e),t.prototype.start=function(){var e=this,t=0;this.node.runAction(cc.sequence(cc.callFunc((function(){var a=++t%3;e.node.children[0].opacity=0==a?255:100,e.node.children[1].opacity=1==a?255:100,e.node.children[2].opacity=2==a?255:100})),cc.delayTime(.2)).repeatForever())},__decorate([i],t)}(n.default));a.default=c,cc._RF.pop()}
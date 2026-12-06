// module: Decorate
// uuid: b77a0SQsohF57Bogmbtn43g
// label: Decorate
// deps: ../../core/utils/Utils":"Utils
{cc._RF.push(t,"b77a0SQsohF57Bogmbtn43g","Decorate"),Object.defineProperty(a,"__esModule",{value:!0});var n=e("../../core/utils/Utils"),o=cc._decorator,i=o.ccclass,c=(o.property,function(e){function t(){return null!==e&&e.apply(this,arguments)||this}return __extends(t,e),t.prototype.start=function(){var e=this.node.rotation;this.node.runAction(cc.sequence(cc.delayTime(n.default.getRandom(0,3)),cc.rotateTo(.8,e+5),cc.rotateTo(.8,e-5),cc.rotateTo(.8,e)).repeatForever())},__decorate([i],t)}(cc.Component));a.default=c,cc._RF.pop()}
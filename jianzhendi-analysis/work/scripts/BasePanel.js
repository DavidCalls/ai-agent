// module: BasePanel
// uuid: 36722vab1dKEYirnsMfSdnR
// label: BasePanel
// deps: ../common/GameConst":"GameConst, ../manager/WindowManager":"WindowManager, ./BaseUI":"BaseUI
{cc._RF.push(t,"36722vab1dKEYirnsMfSdnR","BasePanel"),Object.defineProperty(a,"__esModule",{value:!0});var n=e("../common/GameConst"),o=e("../manager/WindowManager"),i=function(e){function t(){var t=null!==e&&e.apply(this,arguments)||this;return t.layer=n.default.WIN_LAYER.POPUP,t.winType=n.default.WIN_TYPE.NORMAL,t.destroyAfterClose=!1,t}return __extends(t,e),t.prototype.show=function(){},t.prototype.close=function(){o.default.ins.removeWin(this.node.name)},t.prototype.onBtnClicked=function(e){switch(e.target.name){case"btn_close":this.close()}},t}(e("./BaseUI").default);a.default=i,cc._RF.pop()}
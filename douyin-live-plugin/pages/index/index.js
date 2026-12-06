const NAMES={idle:'待机律动',dance:'节拍全开',funny:'快乐失控',gift:'高光时刻'};
Page({
  data:{busy:false,status:'等待开场',channel:'尚未订阅',threshold:100,duration:6000,durationIndex:1,
    durationLabels:['4 秒','6 秒','10 秒','15 秒'],real:{messages:0,likes:0,gifts:0,comments:0},
    current:'待机律动',source:'',queue:0,progress:0,previews:0,error:'',details:false,lastRaw:'',displayArea:'',welcomeName:'小龙人'},
  onReady(){this.start();},
  start(){
    if(this.data.busy) return;
    this.setData({busy:true,error:'',status:'正在连接舞台'});
    const fail=error=>{this.setData({busy:false,status:'开场失败',error:error.errMsg||JSON.stringify(error)});};
    tt.getLiveRoomCardInfo({success:info=>{
      const width=info.liveCardMaxWidth,height=info.liveCardMaxHeight;
      this.setData({displayArea:width+' × '+height});
      tt.createLiveCard({url:'/live-card/card',width,height,
        success:result=>{
          this.card=result.cardContext;
          this.card.resizeStage(width,height);
          this.card.configure({threshold:this.data.threshold,duration:this.data.duration});
          this.card.bindPanel(state=>this.setData({
            channel:state.channel,real:state.real,queue:state.queue,progress:state.progress,
            current:NAMES[state.current]||'待机律动',source:state.source,
            previews:state.previews,lastRaw:state.lastRaw,status:state.real.messages?'已收到直播事件':'等待真实互动'
          }));
          if(this.pendingPreview){this.card.preview(this.pendingPreview);this.pendingPreview=null;}
        },fail});
    },fail});
  },
  preview(e){
    const kind=e.currentTarget.dataset.kind;
    if(this.card) this.card.preview(kind);
    else{this.pendingPreview=kind;this.start();}
  },
  changeThreshold(e){
    const threshold=Number(e.detail.value);this.setData({threshold,progress:0});
    if(this.card)this.card.configure({threshold});
  },
  changeDuration(e){
    const durationIndex=Number(e.detail.value),duration=[4000,6000,10000,15000][durationIndex];
    this.setData({durationIndex,duration});if(this.card)this.card.configure({duration});
  },
  clearEffects(){if(this.card)this.card.clearEffects();},
  toggleDetails(){this.setData({details:!this.data.details});},
  changeWelcomeName(e){this.setData({welcomeName:e.detail.value});},
  previewWelcome(){if(this.card)this.card.previewWelcome(this.data.welcomeName);else this.setData({error:'请先开启互动舞台，再预览欢迎文字。'});},
  stop(){
    if(this.card)this.card.stopListening();
    tt.exitMiniProgram({isFullExit:true,fail:error=>this.setData({error:error.errMsg||'退出失败'})});
  }
});

const { StageEngine } = require('../shared/stage-engine');
const { StageRenderer } = require('../shared/stage-renderer');
const CLIPS = require('../assets/clips');
const MESSAGE_TYPES = ['live_comment', 'live_like', 'live_gift'];
let stopPrevious = null;
Card({
  created() {
    if (stopPrevious) stopPrevious();
    this.engine = new StageEngine();
    this.canvas = this.getCanvas();
    // Match the card ratio at 2x resolution to keep lettering crisp.
    this.canvas.width = 720;
    this.canvas.height = 855;
    this.renderer = new StageRenderer(this.canvas);
    this.loadingClips = {};
    this.active = true;
    this.channel = '正在订阅';
    stopPrevious = () => { this.active = false; clearTimeout(this.timer); };
    const receive = payload => {
      if (!this.active) return;
      this.engine.ingest(payload);
      this.notify();
    };
    tt.onReceiveLiveInteractPluginMessage(receive);
    tt.subscribeLiveInteractPluginMessage({
      messageType: MESSAGE_TYPES,
      success: () => {this.channel = '通道已订阅'; this.notify();},
      fail: error => {this.channel = '订阅失败：' + (error.errMsg || JSON.stringify(error)); this.notify();}
    });
    let lastNotify = 0;
    const frame = () => {
      if (!this.active) return;
      const now = Date.now();
      this.engine.tick(now);
      if(this.engine.state.current)this.loadClip(this.engine.state.current.kind);
      this.renderer.render(now, this.engine.state, this.engine.config);
      if (now-lastNotify > 500) {this.notify(); lastNotify=now;}
      this.timer = setTimeout(frame, 33);
    };
    frame();
  },
  bindPanel(callback) {this.listener = callback;this.notify();},
  resizeStage(width,height) {
    this.canvas.width=Math.round(width*2);
    this.canvas.height=Math.round(height*2);
  },
  loadClip(kind) {
    const clip=CLIPS[kind];
    if(!clip||!Array.isArray(clip.frames)||!clip.frames.length||this.loadingClips[kind])return;
    this.loadingClips[kind]=true;
    if(typeof tt.createImage!=='function'){this.materialStatus='当前客户端不支持素材图像加载';this.notify();return;}
    Promise.all(clip.frames.map(src=>new Promise((resolve,reject)=>{
      const image=tt.createImage();image.onload=()=>resolve(image);image.onerror=reject;image.src=src;
    }))).then(images=>{if(this.active){this.renderer.setFrames(kind,images,clip.fps||12);this.materialStatus='跳舞素材已就绪';this.notify();}})
      .catch(()=>{this.materialStatus='素材加载失败，暂用内置动画';this.notify();});
  },
  notify() {
    if (this.listener) this.listener({
      channel:this.channel, real:this.engine.state.real,
      queue:this.engine.state.queue.length, progress:this.engine.state.progress,
      current:this.engine.state.current ? this.engine.state.current.kind : 'idle',
      source:this.engine.state.current ? this.engine.state.current.source : '',
      previews:this.engine.state.previews,materialStatus:this.materialStatus||'内置角色动画',
      lastRaw:this.engine.state.lastMessage ? JSON.stringify(this.engine.state.lastMessage).slice(0,6000) : ''
    });
  },
  configure(options) {this.engine.configure(options); this.notify();},
  preview(kind) {this.engine.preview(kind); this.notify();},
  previewWelcome(nickname) {this.engine.enter({userId:'manual-'+Date.now(),nickname},'preview');},
  clearEffects() {this.engine.clear(); this.notify();},
  stopListening() {
    this.active = false;
    clearTimeout(this.timer);
    this.engine.clear();
    tt.unsubscribeLiveInteractPluginMessage({messageType:MESSAGE_TYPES,
      success:()=>{this.channel='已停止';this.notify();},
      fail:error=>{this.channel='取消订阅失败：'+error.errMsg;this.notify();}
    });
  }
});

(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LiveStage = factory();
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const EFFECTS = {
    dance: {title:'节拍全开',subtitle:'DANCE MODE',color:'#d8fb73'},
    funny: {title:'快乐失控',subtitle:'GOOD VIBES ONLY',color:'#ff885c'},
    gift: {title:'高光时刻',subtitle:'A LITTLE GIFT. A BIG SHOW.',color:'#d5b4ff'}
  };
  class StageEngine {
    constructor(options) {
      this.config = {threshold:100,duration:6000};
      this.state = {real:{messages:0,likes:0,gifts:0,comments:0},progress:0,current:null,queue:[],history:[],previews:0,connection:'waiting'};
      this.seen = new Set();
      this.welcomeSeen = new Map();
      this.configure(options || {});
    }
    configure(options) {
      const next = Object.assign({},this.config,options);
      if (!Number.isInteger(next.threshold) || next.threshold < 1 || next.threshold > 100000) throw new RangeError('点赞门槛应为 1—100000 的整数');
      if (!Number.isInteger(next.duration) || next.duration < 2000 || next.duration > 30000) throw new RangeError('播放时长应为 2—30 秒');
      this.config = next;
      this.state.progress = this.state.progress % next.threshold;
    }
    ingest(payload, now = Date.now()) {
      const list = Array.isArray(payload) ? payload : [payload];
      for (const item of list) {
        if (!item || typeof item !== 'object' || typeof item.msg_id !== 'string' || !item.msg_id) continue;
        if (this.seen.has(item.msg_id)) continue;
        const positive = n => Number.isSafeInteger(n) && n > 0 && n <= 1000000;
        let kind;
        if (positive(item.gift_num)) kind = 'gift';
        else if (positive(item.like_num)) kind = 'like';
        else if (typeof item.content === 'string') kind = 'comment';
        else continue;
        this.seen.add(item.msg_id);
        // Keep a bounded recent-ID cache. Replays older than 10,000 IDs may be accepted.
        if (this.seen.size > 10000) this.seen.delete(this.seen.values().next().value);
        this.state.real.messages++;
        this.state.connection = 'receiving';
        this.state.lastMessage = item;
        const who = String(item.nickname || '直播间观众').slice(0,30);
        if (kind === 'gift') {
          this.state.real.gifts += item.gift_num;
          this.enqueue('gift','live',who + ' 送来礼物 ×' + item.gift_num,now);
        } else if (kind === 'like') {
          this.state.real.likes += item.like_num;
          const total = this.state.progress + item.like_num;
          const crossed = Math.floor(total / this.config.threshold);
          this.state.progress = total % this.config.threshold;
          if (crossed) this.enqueue('dance','live','点赞达标 ×' + crossed,now);
        } else {
          this.state.real.comments++;
          if (item.content.trim() === '整活') this.enqueue('funny','live',who + ' 点播整活',now);
        }
      }
    }
    // Normalized entry contract. Connect only after the official entry permission
    // and actual payload schema are verified; never infer entries from comments.
    enter(user,source,now = Date.now()) {
      if(!user||!user.userId||!['live','preview'].includes(source))return null;
      const key=source+':'+user.userId;
      const last=this.welcomeSeen.get(key);
      if(last!==undefined&&now-last<30000)return null;
      this.welcomeSeen.set(key,now);
      if(this.welcomeSeen.size>2000)this.welcomeSeen.delete(this.welcomeSeen.keys().next().value);
      const name=Array.from(String(user.nickname||'朋友').replace(/[\u0000-\u001f\u007f]/g,'').trim()).slice(0,16).join('')||'朋友';
      const welcome={text:'欢迎 '+name+' 老板进入直播间',source,startedAt:now,expiresAt:now+6000};
      this.state.welcome=welcome;
      return welcome;
    }
    preview(kind, now = Date.now()) {
      if (!EFFECTS[kind]) return;
      this.state.previews++;
      this.enqueue(kind,'preview','主播手动试播',now);
    }
    enqueue(kind,source,label,now) {
      const effect = {kind,source,label,repeats:1,duration:this.config.duration};
      if (!this.state.current) this.play(effect,now);
      else {
        const last = this.state.queue[this.state.queue.length-1];
        if (last && last.kind === kind && last.source === source) {last.repeats++;last.label=label;}
        else this.state.queue.push(effect);
      }
    }
    play(effect,now) {
      this.state.current = Object.assign({},effect,{startedAt:now});
      this.state.history.unshift({kind:effect.kind,source:effect.source,label:effect.label,time:now});
      this.state.history = this.state.history.slice(0,8);
    }
    tick(now = Date.now()) {
      if (this.state.current && now-this.state.current.startedAt >= this.state.current.duration) {
        this.state.current = null;
        if (this.state.queue.length) this.play(this.state.queue.shift(),now);
      }
      return this.state;
    }
    clear() {this.state.current = null;this.state.queue = [];}
  }
  return {StageEngine,EFFECTS};
}));

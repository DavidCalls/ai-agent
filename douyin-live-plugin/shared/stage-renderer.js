(function(root,factory){
  if(typeof module==='object'&&module.exports) module.exports=factory();
  else root.StageVisual=factory();
}(typeof globalThis!=='undefined'?globalThis:this,function(){
  const C={lime:'#d8fb73',orange:'#ff885c',cream:'#f4f0e7',ink:'#10120f'};
  function box(ctx,x,y,w,h,r,color){
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);
    ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();
    ctx.fillStyle=color;ctx.fill();
  }
  function text(ctx,str,x,y,size,color,weight){ctx.font=(weight||'500')+' '+size+'px sans-serif';ctx.fillStyle=color;ctx.fillText(str,x,y);}
  function ellipse(ctx,x,y,rx,ry,color){ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);ctx.beginPath();ctx.arc(0,0,1,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.restore();}
  function limb(ctx,a,b,color,size){ctx.strokeStyle=color;ctx.lineWidth=size;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}
  class StageRenderer {
    constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.clips={};}
    setFrames(kind,images,fps){this.clips[kind]={images,fps};}
    render(time,state,config){
      const ctx=this.ctx,w=this.canvas.width,h=this.canvas.height;
      ctx.clearRect(0,0,w,h);ctx.fillStyle='#141712';ctx.fillRect(0,0,w,h);
      const current=state.current;
      const clip=current&&this.clips[current.kind];
      if(clip&&clip.images.length){
        const index=Math.floor(Math.max(0,time-current.startedAt)*clip.fps/1000)%clip.images.length;
        const image=clip.images[index];
        const iw=image.naturalWidth||image.width,ih=image.naturalHeight||image.height;
        const cover=Math.max(w/iw,h/ih);
        ctx.drawImage(image,(w-iw*cover)/2,(h-ih*cover)/2,iw*cover,ih*cover);
        const shade=ctx.createLinearGradient(0,h*.7,0,h);shade.addColorStop(0,'rgba(0,0,0,0)');shade.addColorStop(1,'rgba(0,0,0,.8)');ctx.fillStyle=shade;ctx.fillRect(0,h*.7,w,h*.3);
        text(ctx,current.source==='live'?'真实互动触发':'手动素材试播',w*.04,h*.91,Math.max(14,w*.025),C.lime);
        text(ctx,current.label,w*.04,h*.95,Math.max(12,w*.02),C.cream);
        this.drawWelcome(time,state);return;
      }
      const scale=Math.min(w/640,h/760),margin=(w/scale-640)/2,extra=h/scale-760;
      ctx.save();ctx.translate((w-640*scale)/2,0);ctx.scale(scale,scale);
      const kind=current?current.kind:'idle',t=time/1000;
      const accent=kind==='funny'?C.orange:kind==='gift'?'#d5b4ff':C.lime;
      const ambient=ctx.createRadialGradient(320,360+extra/2,5,320,360+extra/2,Math.max(440,(760+extra)/2));ambient.addColorStop(0,'#39442b');ambient.addColorStop(.6,'#1e2419');ambient.addColorStop(1,'#131610');ctx.fillStyle=ambient;ctx.fillRect(-margin,0,640+margin*2,760+extra);
      // Quiet technical grid, receding floor and moving beams.
      ctx.strokeStyle='rgba(225,240,200,.055)';ctx.lineWidth=1;
      for(let x=-margin;x<=640+margin;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,760+extra);ctx.stroke();}
      for(let y=0;y<=760+extra;y+=40){ctx.beginPath();ctx.moveTo(-margin,y);ctx.lineTo(640+margin,y);ctx.stroke();}
      for(let side=0;side<2;side++){
        const x=side?590:50,tip=320+Math.sin(t*.55+side*2)*150;
        const beam=ctx.createLinearGradient(x,0,tip,590);beam.addColorStop(0,'rgba(216,251,115,.16)');beam.addColorStop(1,'rgba(216,251,115,0)');
        ctx.beginPath();ctx.moveTo(x-12,0);ctx.lineTo(tip-140,590);ctx.lineTo(tip+140,590);ctx.lineTo(x+12,0);ctx.closePath();ctx.fillStyle=beam;ctx.fill();
      }
      box(ctx,24,22,108,28,14,'rgba(216,251,115,.12)');ellipse(ctx,38,36,3,3,accent);text(ctx,'STAGE / 01',48,40,12,C.lime,'700');
      text(ctx,current?(current.source==='live'?'直播互动':'手动效果预览'):'等待直播互动',460,40,12,'#bac5ac');
      text(ctx,'THE FLOOR',24,103,47,C.cream,'900');text(ctx,'IS YOURS.',24,151,47,C.cream,'900');
      text(ctx,'每一次互动，都值得一个高光。',26,181,14,'#a2af97');
      ctx.save();ctx.translate(0,extra/2);
      // Halo and concentric podium.
      ctx.strokeStyle=accent;ctx.globalAlpha=.15;ctx.lineWidth=1;ctx.beginPath();ctx.arc(320,360,164,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1;
      text(ctx,'✦',87,310+Math.sin(t)*9,24,accent);text(ctx,'+',524,231+Math.cos(t)*12,26,'#747f65');
      ellipse(ctx,320,558,235,54,'rgba(0,0,0,.3)');ellipse(ctx,320,535,223,55,'#343d29');ellipse(ctx,320,525,223,51,'#58673c');ellipse(ctx,320,521,217,46,'#20281a');
      ctx.strokeStyle=accent;ctx.globalAlpha=.65;ctx.lineWidth=2;ctx.save();ctx.translate(320,521);ctx.scale(1,.22);ctx.beginPath();ctx.arc(0,0,212,0,Math.PI*2);ctx.stroke();ctx.restore();ctx.globalAlpha=1;
      ellipse(ctx,320,519,103,16,'rgba(0,0,0,.45)');
      this.robot(ctx,t,kind);
      if(current){
        for(let i=0;i<24;i++){
          const a=i*2.399+t*.3,r=170+((i*29+t*42)%115);const x=320+Math.cos(a)*r,y=330+Math.sin(a)*r*.72;
          ctx.save();ctx.translate(x,y);ctx.rotate(a+t);ctx.globalAlpha=.3+Math.sin(t*2+i)*.2;
          ctx.fillStyle=i%3===0?C.orange:accent;ctx.fillRect(-2,-5,4,10);ctx.restore();
        }
      }
      if(kind==='funny'){
        ctx.save();ctx.translate(460,289);ctx.rotate(.16);box(ctx,-35,-28,108,48,12,C.orange);text(ctx,'HA! HA!',-24,4,23,C.ink,'900');ctx.restore();
      }
      if(kind==='gift'){
        ctx.save();ctx.translate(153,275+Math.sin(t*3)*10);ctx.rotate(-.15);box(ctx,-28,-18,56,48,8,'#c7a0f2');box(ctx,-32,-25,64,16,5,'#e7d3ff');box(ctx,-4,-25,8,55,2,C.cream);ctx.restore();
      }
      ctx.restore();ctx.save();ctx.translate(0,extra);
      const title=kind==='dance'?'节 拍 全 开':kind==='funny'?'快 乐 失 控':kind==='gift'?'高 光 时 刻':'随 时 准 备，惊 艳 全 场';
      text(ctx,title,26,620,kind==='idle'?23:29,C.cream,'800');
      text(ctx,current?current.label:'礼物点亮舞台 · 点赞解锁舞步 · 评论「整活」',27,650,14,'#b3bea6');
      box(ctx,26,680,588,52,14,'rgba(255,255,255,.035)');
      const progress=current?Math.max(0,1-(time-current.startedAt)/current.duration):state.progress/config.threshold;
      text(ctx,current?'NOW PLAYING':'NEXT HIGHLIGHT',40,702,10,'#a2af97','700');
      text(ctx,current?(current.source==='live'?'真实互动触发':'手动试播 · 非直播事件'):'点赞进度 '+state.progress+' / '+config.threshold,40,720,12,C.cream);
      box(ctx,294,703,300,5,2,'#414837');box(ctx,294,703,Math.max(1,300*Math.min(1,progress)),5,2,accent);
      ctx.restore();ctx.restore();this.drawWelcome(time,state);
    }
    drawWelcome(time,state){
      const welcome=state.welcome;if(!welcome||time>welcome.expiresAt)return;
      const ctx=this.ctx,w=this.canvas.width,h=this.canvas.height;
      const font=Math.max(14,w*.035),x=w*.05,y=h>w*1.2?h*.73:h*.025,height=font*3;
      ctx.save();box(ctx,x,y,w*.9,height,font*.45,'rgba(17,25,12,.94)');
      text(ctx,welcome.source==='preview'?'欢迎语试听 · 非真实进房':'欢迎来到直播间',x+font*.7,y+font,Math.max(10,font*.6),C.lime);
      ctx.font='600 '+font+'px sans-serif';ctx.fillStyle=C.cream;
      ctx.fillText(welcome.text,x+font*.7,y+font*2.15,w*.9-font*1.4);ctx.restore();
    }
    robot(ctx,t,kind){
      const playing=kind!=='idle',speed=kind==='funny'?7:5,beat=Math.sin(t*speed),sway=playing?beat*12:Math.sin(t*1.5)*3;
      ctx.save();ctx.translate(320+sway,404+(playing?Math.abs(beat)*-13:Math.sin(t*2)*3));ctx.rotate(playing?beat*.09:0);
      // Jointed feet and matte orange soles.
      limb(ctx,[-35,35],[-49+(playing?beat*12:0),102],'#606d43',27);limb(ctx,[35,35],[49-(playing?beat*12:0),102],'#606d43',27);
      box(ctx,-87+(playing?beat*12:0),91,64,27,12,'#f28450');box(ctx,23-(playing?beat*12:0),91,64,27,12,'#f28450');
      box(ctx,-85+(playing?beat*12:0),110,62,7,3,'#623e2d');box(ctx,25-(playing?beat*12:0),110,62,7,3,'#623e2d');
      const armY=playing?-30-Math.sin(t*speed)*38:19;
      limb(ctx,[-48,-26],[-85,armY],'#a2c65d',25);limb(ctx,[48,-26],[85,playing?-30+Math.sin(t*speed)*38:19],'#a2c65d',25);
      ellipse(ctx,-87,armY,17,19,'#d8fb73');ellipse(ctx,87,playing?-30+Math.sin(t*speed)*38:19,17,19,'#d8fb73');
      const body=ctx.createLinearGradient(-52,-55,50,65);body.addColorStop(0,'#ebffad');body.addColorStop(.45,'#b6d65e');body.addColorStop(1,'#78933c');box(ctx,-54,-58,108,122,30,body);
      box(ctx,-35,-27,70,49,15,'#263126');text(ctx,'01',-20,8,30,'#d8fb73','900');ellipse(ctx,0,43,5,5,'#efffbc');
      // Oversized head, neck collar, ears and antenna.
      box(ctx,-32,-73,64,20,8,'#3f5030');limb(ctx,[0,-163],[0,-188],'#7a9650',7);ellipse(ctx,0,-193,10,10,C.orange);
      box(ctx,-90,-135,24,45,11,'#748e46');box(ctx,66,-135,24,45,11,'#748e46');
      const head=ctx.createLinearGradient(-75,-165,70,-60);head.addColorStop(0,'#f1ffc5');head.addColorStop(.3,'#d8fb73');head.addColorStop(1,'#91b948');box(ctx,-77,-164,154,109,34,head);
      box(ctx,-68,-155,136,13,7,'rgba(255,255,255,.25)');box(ctx,-63,-140,126,63,23,'#17231c');box(ctx,-57,-135,114,16,8,'rgba(255,255,255,.04)');
      ctx.save();ctx.translate(0,kind==='funny'?Math.sin(t*9)*3:0);
      if(kind==='funny'){
        limb(ctx,[-37,-110],[-25,-116],C.lime,5);limb(ctx,[-25,-116],[-13,-110],C.lime,5);limb(ctx,[13,-110],[25,-116],C.lime,5);limb(ctx,[25,-116],[37,-110],C.lime,5);
        ctx.beginPath();ctx.arc(0,-104,14,0,Math.PI);ctx.fillStyle=C.orange;ctx.fill();
      }else{
        const blink=Math.sin(t*.7)> .996;box(ctx,-39,-121,21,blink?3:22,9,C.lime);box(ctx,18,-121,21,blink?3:22,9,C.lime);
        ctx.strokeStyle='#98bc70';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-103,9,.2,Math.PI-.2);ctx.stroke();
      }
      ctx.restore();ellipse(ctx,-57,-70,4,4,'#657c3c');ellipse(ctx,57,-70,4,4,'#657c3c');
      ctx.restore();
    }
  }
  return {StageRenderer};
}));

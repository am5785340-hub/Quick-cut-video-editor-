const video=document.getElementById("video");
const empty=document.getElementById("emptyState");
const input=document.getElementById("fileInput");
const status=document.getElementById("status");
const playBtn=document.getElementById("playBtn");
const speed=document.getElementById("speed");
const volume=document.getElementById("volume");
const start=document.getElementById("start");
const end=document.getElementById("end");

input.addEventListener("change",()=>{
  const file=input.files[0];
  if(!file)return;
  video.src=URL.createObjectURL(file);
  video.style.display="block";
  empty.style.display="none";
  status.textContent=`Loaded: ${file.name}`;
  video.onloadedmetadata=()=>{
    start.value=0;
    end.value=video.duration.toFixed(1);
  };
});

playBtn.addEventListener("click",()=>{
  if(video.paused){video.play();playBtn.textContent="❚❚ Pause"}
  else{video.pause();playBtn.textContent="▶ Play"}
});
video.addEventListener("ended",()=>playBtn.textContent="▶ Play");
speed.addEventListener("change",()=>video.playbackRate=Number(speed.value));
volume.addEventListener("input",()=>video.volume=Number(volume.value));

document.querySelectorAll("[data-filter]").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll("[data-filter]").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    video.style.filter=btn.dataset.filter==="none"?"none":btn.dataset.filter;
  });
});

document.getElementById("previewTrim").addEventListener("click",()=>{
  const s=Math.max(0,Number(start.value)||0);
  const e=Number(end.value)||video.duration;
  if(!video.src){status.textContent="Upload a video first.";return}
  if(e<=s){status.textContent="End time must be greater than start time.";return}
  video.currentTime=s;
  video.play();
  const stop=()=>{
    if(video.currentTime>=e){
      video.pause();
      video.removeEventListener("timeupdate",stop);
      playBtn.textContent="▶ Play";
    }
  };
  video.addEventListener("timeupdate",stop);
});

document.getElementById("exportBtn").addEventListener("click",()=>{
  alert("This starter version previews editing in the browser. Real MP4 export requires a video-processing engine such as FFmpeg.");
});
(function(){
var D=window.ELAKA_DATA||[],C=window.ELAKA_CONFIG||{},cat="",$=function(i){return document.getElementById(i)};
var CATS=[["পর্যটন",1],["ইতিহাস ও ঐতিহ্য",1],["হাসপাতাল ও জরুরি সেবা",1],["সরকারি অফিস",1],["যাতায়াত",1],["শিক্ষা",1],["হোটেল ও থাকার জায়গা",1],["বাজার, ব্যবসা ও খাবার",1]];
function esc(s){var d=document.createElement("div");d.textContent=s==null?"":s;return d.innerHTML}
function safeUrl(u){return /^https?:\/\//.test(u)?u:"#"}
function drawCats(){var h="";CATS.forEach(function(c){h+='<div class="cat '+(c[1]?(cat===c[0]?"on":""):"off")+'" data-c="'+(c[1]?esc(c[0]):"")+'">'+esc(c[0])+(c[1]?"":"<small>শীঘ্রই আসছে</small>")+"</div>"});$("cats").innerHTML=h}
function drawUp(){var s={};D.forEach(function(p){s[p.upazila]=1});var h='<option value="">সব উপজেলা</option>';Object.keys(s).forEach(function(k){h+="<option>"+esc(k)+"</option>"});$("up").innerHTML=h}
function draw(){var q=$("q").value.trim(),u=$("up").value,out="";
var L=D.filter(function(p){return(!cat||p.cat===cat)&&(!u||p.upazila===u)&&(!$("ok").checked||p.status!=="যাচাই বাকি")&&(!q||(p.name+" "+p.cat+" "+p.place+" "+p.upazila+" "+p.desc.replace(/যাচাই/g,"")).indexOf(q)>-1)});
L.forEach(function(p){
var map="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(p.name+" পঞ্চগড়");
var src=p.src.map(function(s){return'<a href="'+esc(safeUrl(s.u))+'" target="_blank" rel="noopener">'+esc(s.t)+"</a>"}).join(" • ");
out+='<div class="card">'+ph(p)+'<h3>'+esc(p.name)+'</h3><div class="meta">'+esc(p.upazila)+" • "+esc(p.cat)+'</div><p>'+esc(p.desc)+'</p>'+
'<span class="tag'+(p.status==="যাচাই বাকি"?" warn":"")+'">'+esc(p.status)+'</span><span class="tag">যাচাই: '+esc(p.verified)+'</span>'+
'<details><summary>বিস্তারিত ও উৎস</summary><p><b>অবস্থান:</b> '+esc(p.place)+'</p><p><b>ফোন:</b> '+(p.phone?'<a href="tel:'+esc(p.phone.replace(/[^0-9+]/g,''))+'">'+esc(p.phone)+'</a>':"যাচাই বাকি")+'</p><p><b>উৎস:</b> '+src+'</p></details>'+
'<a class="btn" href="'+esc(map)+'" target="_blank" rel="noopener">মানচিত্রে দেখুন</a><button class="btn fix" data-n="'+esc(p.name)+'" style="width:auto">ভুল জানান</button></div>'});
$("home").style.display=(q||cat||u||$("ok").checked)?"none":"block";$("cnt").textContent=L.length+"টি তথ্য পাওয়া গেছে";$("list").innerHTML=out||'<div class="card">কিছু পাওয়া যায়নি। অন্য শব্দে খুঁজুন।</div>'}
var EM={"পর্যটন":"🏞️","ইতিহাস ও ঐতিহ্য":"🏛️","হাসপাতাল ও জরুরি সেবা":"🏥","সরকারি অফিস":"🏢","যাতায়াত":"🚆","শিক্ষা":"🎓","হোটেল ও থাকার জায়গা":"🛏️"};
function ph(p){return'<div class="ph">'+(p.img&&/^(https?:\/\/|images\/)/.test(p.img)?'<img loading="lazy" alt="'+esc(p.name)+'" src="'+esc(p.img)+'">':(EM[p.cat]||"📍"))+"</div>"}
function chips(ids,el){var h="";ids.forEach(function(i){D.forEach(function(p){if(p.id===i)h+='<div class="chip" data-q="'+esc(p.name)+'"><div class="ph">'+(EM[p.cat]||"📍")+"</div><b>"+esc(p.name)+"</b></div>"})});$(el).innerHTML=h}
var m=new Date().getMonth(),winter=(m>=10||m<=1);
chips(winter?["kanchenjunga","tulip","tetulia-dakbangla","homestay"]:["tea","kazi","karatoya-bridge","muktanchal"],"season");
chips(["tetulia-dakbangla","banglabandha","bhitorgor","rocks","muktanchal","kazi"],"pop");
document.addEventListener("click",function(e){var ch=e.target.closest(".chip");if(ch){$("q").value=ch.dataset.q;draw();$("list").scrollIntoView({behavior:"smooth"});return}var c=e.target.closest(".cat");if(c&&c.dataset.c!==""){cat=(cat===c.dataset.c)?"":c.dataset.c;drawCats();draw()}
var f=e.target.closest(".fix");if(f){msg("তথ্য সংশোধন: "+f.dataset.n+"\nসঠিক তথ্য: \nউৎস/প্রমাণ: ")}});
function msg(t){var m=$("msg");m.textContent="";try{navigator.clipboard.writeText(t)}catch(x){}
$("fixbox").style.display="block";$("fixtext").value=t;$("fixtext").scrollIntoView({behavior:"smooth"})}
$("copy").onclick=function(){var t=$("fixtext");t.select();try{document.execCommand("copy")}catch(x){}
$("msg").textContent=C.fbPage?"কপি হয়েছে। এখন পেজে মেসেজ করে পেস্ট করুন।":"কপি হয়েছে। (ফেসবুক পেজের লিংক এখনো যোগ হয়নি)";
if(C.fbPage&&/^https?:\/\//.test(C.fbPage))window.open(C.fbPage,"_blank")};
if("serviceWorker" in navigator){try{navigator.serviceWorker.register("sw.js").catch(function(){})}catch(x){}}
$("q").oninput=draw;$("up").onchange=draw;$("ok").onchange=draw;drawCats();drawUp();draw();
})();

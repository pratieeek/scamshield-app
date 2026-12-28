(function(){
"use strict";
var examples=[
"PayPal: Your account has been limited. Verify your identity within 24 hours at paypa1-secure-login.example or your account will be closed.",
"Dear customer, your bank account will be frozen today. Complete KYC immediately and share the OTP sent to your phone to avoid suspension.",
"Your parcel could not be delivered. Pay a small redelivery fee now at parcel-track-fee.example to reschedule delivery.",
"Congratulations, you are selected for a remote job, no interview needed. Pay a refundable deposit for equipment before joining.",
"Bank alert: Rs 500 was debited from your account. If this was not you, call the number on the back of your card. Never share your OTP with anyone.",
"Hi, this is your boss. I am in a meeting and need you to buy gift cards urgently and send me the codes. Please do not tell the team yet.",
"Hi Mum, it is me. This is my new number, my phone broke. I need to pay a bill today, can you transfer the money to this account please?"
];
var rules=[
[/\botp\b|one[- ]time (code|password)|verification code/i,22,"Asks for a code","Real banks and companies never ask you to share an OTP or verification code."],
[/kyc|account (will be )?(frozen|blocked|suspended|closed|limited)|verify your identity/i,20,"Account threat","Freeze/block threats push you to act before you can think or check."],
[/within 24 hours|immediately|today|urgent|act now|expires/i,12,"Urgency pressure","A tight deadline is a classic pressure trick."],
[/https?:\/\/|www\.|[a-z0-9-]+\.(example|top|xyz|click|online|site|info)\b/i,16,"Link in the message","Do not open it. Go to the official app or type the real website yourself."],
[/paypa1|paypai|g00gle|micros0ft|amaz0n|secure-login|verify-|-verify/i,22,"Look-alike name or link","The name or address imitates a real brand with small changes."],
[/pay|fee|deposit|refundable|gift card|scan (the|this) qr|upi/i,16,"Money request","Fees, deposits and gift-card payments are common scam endings."],
[/no interview|selected for|remote job|work from home/i,12,"Too-easy job offer","Real employers interview you and never charge you to start."],
[/parcel|delivery|redelivery|customs/i,10,"Delivery story","Parcel and customs messages are a very common scam script."],
[/do not tell|keep (this|it) secret|confidential/i,16,"Secrecy pressure","Being told to hide it from family or colleagues is a red flag."],
[/guaranteed returns|double your|private (trading|investment) group/i,20,"Guaranteed profit","No real investment can guarantee returns."],
[/new number|phone (broke|is broken|got damaged)|changed my number/i,18,"New-number story","Scammers pretend to be family on a new number so you cannot verify who they are. Call the old number first."],
[/gift cards?|send me the codes|scratch card/i,14,"Gift-card payment","No real boss or company asks to be paid in gift cards or codes."]
];
var senders=["support@paypa1-secure.example","+91 90000 00000","Parcel Alerts","HR Team","Your bank alerts","boss.personal@gmail.com","+91 90000 00001"];
var text=document.getElementById("demo-text"),sender=document.getElementById("demo-sender"),
expected=document.getElementById("demo-expected"),known=document.getElementById("demo-known"),
check=document.getElementById("demo-check"),
count=document.getElementById("demo-count"),empty=document.getElementById("demo-empty"),
result=document.getElementById("demo-result"),scoreEl=document.getElementById("demo-score"),
bandEl=document.getElementById("demo-band"),bar=document.getElementById("demo-bar"),
meter=document.getElementById("demo-meter"),flagsEl=document.getElementById("demo-flags"),
nextEl=document.getElementById("demo-next"),lastSummary="";
function refresh(){count.textContent=text.value.length+" / 2000";check.disabled=!text.value.trim();}
text.addEventListener("input",refresh);
document.querySelectorAll("[data-example]").forEach(function(b){
 b.addEventListener("click",function(){
  document.querySelectorAll("[data-example]").forEach(function(x){x.setAttribute("aria-pressed","false");});
  b.setAttribute("aria-pressed","true");text.value=examples[+b.dataset.example];
  sender.value=senders[+b.dataset.example];
  var normal=+b.dataset.example===4;
  expected.value=normal?"yes":"no";known.value=normal?"yes":"no";
  refresh();run();
 });
});
document.getElementById("demo-clear").addEventListener("click",function(){
 text.value="";sender.value="";expected.value="no";known.value="no";refresh();result.hidden=true;empty.hidden=false;
 document.querySelectorAll("[data-example]").forEach(function(x){x.setAttribute("aria-pressed","false");});
 text.focus();
});
function band(score){
 if(score>=65)return["High risk","#d9534f","Do not click, reply or pay. Contact the company through its official app or a number you already trust, and warn family about this message."];
 if(score>=40)return["Risky","#e07b39","Do not click or pay yet. Verify through the official app or website you type yourself — never through this message."];
 if(score>=18)return["Some warning signs","#d9a441","Slow down. Check who really sent it and verify through an official channel before acting."];
 return["No strong signals found","#2ea36b","No strong signals in this demo — that is never a guarantee. Still never share an OTP, PIN or CVV with anyone."];
}
function run(){
 var value=text.value.trim();if(!value)return;
 var score=0,found=[];
 rules.forEach(function(r){if(r[0].test(value)){score+=r[1];found.push(r);}});
 if(/never share your otp/i.test(value)){score=Math.max(0,score-22);found=found.filter(function(r){return r[2]!=="Asks for a code";});}
 var senderValue=sender.value.trim().toLowerCase();
 if(/(paypal|bank|amazon|microsoft|apple|netflix|boss|ceo|manager)/.test(senderValue)&&/@(gmail|yahoo|hotmail|outlook|live|icloud|protonmail|proton|rediffmail|aol)\.[a-z.]+$/.test(senderValue)){
  score+=18;found.push([null,18,"Sender uses a free email address","A real company or boss would not normally write from a personal free-mail address about money or accounts."]);
 }else if(/paypa1|paypai|g00gle|micros0ft|amaz0n|secure-login|verify-/.test(senderValue)){
  score+=18;found.push([null,18,"Sender address imitates a real brand","The sender name or domain has small changes from the real company."]);
 }
 if(found.length&&expected.value==="no"&&known.value==="no"){
  score+=14;found.push([null,14,"Unknown and unexpected","You do not know the sender and were not expecting this — that combination deserves extra caution."]);
 }else if(found.length&&(expected.value==="no"||known.value==="no")){
  score+=7;found.push([null,7,"Sender context adds caution","Either the sender is unknown or the message was unexpected. Verify through a channel you already trust."]);
 }else if(known.value==="yes"&&expected.value==="yes"&&score>0){
  score=score>=40?Math.max(18,score-8):Math.max(0,score-8);
  found.push([null,0,"Known and expected sender","That lowers the score a little, but it never erases real red flags — accounts can be taken over."]);
 }
 score=Math.min(100,score);
 var b=band(score);
 empty.hidden=true;result.hidden=false;
 scoreEl.textContent=score;bandEl.textContent=b[0]+" · demo score";
 bar.style.width=score+"%";bar.style.background=b[1];
 meter.setAttribute("aria-valuenow",score);
 flagsEl.textContent="";
 if(!found.length){
  var li=document.createElement("li");li.textContent="No common scam patterns matched in this simplified demo.";
  flagsEl.appendChild(li);
 }else found.forEach(function(r){
  var li=document.createElement("li"),strong=document.createElement("b");
  strong.textContent=r[2]+". ";li.appendChild(strong);
  li.appendChild(document.createTextNode(r[3]));flagsEl.appendChild(li);
 });
 nextEl.textContent="";var nb=document.createElement("b");nb.textContent="Safe next step: ";
 nextEl.appendChild(nb);nextEl.appendChild(document.createTextNode(b[2]));
 lastSummary="ScamShield demo: "+score+"/100 ("+b[0]+"). Safe next step: "+b[2];
}
check.addEventListener("click",run);
[sender,expected,known].forEach(function(el){el.addEventListener("change",function(){if(text.value.trim())run();});});
text.addEventListener("keydown",function(e){if((e.ctrlKey||e.metaKey)&&e.key==="Enter")run();});
document.getElementById("demo-copy").addEventListener("click",function(){
 var done=document.getElementById("demo-copied");
 function ok(){done.textContent="Copied.";}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(lastSummary).then(ok,function(){done.textContent="Copy failed — select the text manually.";});}
 else done.textContent="Copy is not available in this browser.";
});
document.querySelectorAll(".copy-btn").forEach(function(b){
 b.addEventListener("click",function(){
  if(navigator.clipboard&&navigator.clipboard.writeText){
   navigator.clipboard.writeText(b.dataset.copy).then(function(){b.textContent="Copied";setTimeout(function(){b.textContent="Copy";},1600);});
  }
 });
});
var ua=navigator.userAgent||"",platform="";
if(/iPhone|iPad|iPod/i.test(ua))platform="ios";
else if(/Android/i.test(ua))platform="android";
else if(/Windows/i.test(ua))platform="windows";
else if(/Macintosh|Mac OS X/i.test(ua))platform="mac";
else if(/Linux/i.test(ua))platform="linux";
if(platform){var card=document.querySelector('[data-platform="'+platform+'"]');if(card)card.classList.add("recommended");
 if(platform==="windows"||platform==="mac"||platform==="linux"){var bc=document.querySelector('[data-platform="browser"]');if(bc)bc.classList.add("recommended");}}
var themeBtn=document.getElementById("theme-toggle"),textBtn=document.getElementById("text-toggle");
function applyDisplay(){
 var light=false,large=false;
 try{light=localStorage.getItem("scamshield-theme")==="light";large=localStorage.getItem("scamshield-large")==="1";}catch(e){}
 document.documentElement.setAttribute("data-theme",light?"light":"dark");
 document.documentElement.classList.toggle("large",large);
 themeBtn.setAttribute("aria-pressed",light?"true":"false");themeBtn.textContent=light?"Dark":"Light";
 textBtn.setAttribute("aria-pressed",large?"true":"false");
}
themeBtn.addEventListener("click",function(){
 var light=document.documentElement.getAttribute("data-theme")!=="light";
 try{localStorage.setItem("scamshield-theme",light?"light":"dark");}catch(e){}
 applyDisplay();
});
textBtn.addEventListener("click",function(){
 var large=!document.documentElement.classList.contains("large");
 try{localStorage.setItem("scamshield-large",large?"1":"0");}catch(e){}
 applyDisplay();
});
applyDisplay();
var copyLink=document.getElementById("copy-link");
if(copyLink)copyLink.addEventListener("click",function(){
 var done=document.getElementById("copy-link-done");
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText("https://pratieeek.github.io/scamshield-app/").then(function(){done.textContent="Link copied.";},function(){done.textContent="Copy failed — the link is pratieeek.github.io/scamshield-app";});
 }else done.textContent="The link is pratieeek.github.io/scamshield-app";
});
var thanksBox=document.getElementById("download-thanks"),
thanksTitle=document.getElementById("thanks-title"),
thanksSubtitle=document.getElementById("thanks-subtitle"),
thanksSteps=document.getElementById("thanks-steps"),
thanksRetry=document.getElementById("thanks-retry");
function installSteps(href){
 if(/guard.*android.*\.apk/i.test(href))return[
  ["Open the downloaded APK and tap Install.","Android may ask to allow installs from your browser, and Play Protect may warn because the build is debug-signed — only continue for this official download."],
  ["Open ScamShield and tap Allow notification access.","Turn ON ScamShield in the list, then allow ScamShield notifications if asked."],
  ["Test it safely.","Send yourself a scam-like test message from another phone, or wait for a real one: a quiet warning appears in the notification tab — no sound, no vibration."],
  ["Safe messages stay silent.","Normal OTP and bank alerts should not warn. If one does, report it from the support section below."]];
 if(/guard-.*\.zip/i.test(href))return[
  ["Unzip the downloaded file.","Keep the unzipped folder — the browser loads Guard from it."],
  ["Chrome/Edge: open chrome://extensions (Edge: edge://extensions), turn on Developer mode, tap Load unpacked, choose the folder.","Firefox: open about:debugging, This Firefox, Load Temporary Add-on, choose manifest.json in the folder."],
  ["Pin the ScamShield icon to the toolbar.","The toolbar popup is the trusted check — a web page can fake a banner, it cannot fake the popup."],
  ["Hover a risky link to see the warning.","Safe sites stay silent; high-risk clicks pause with a Go back (safe) button."]];
 if(/windows.*\.exe/i.test(href))return[
  ["Open the downloaded setup file.","It is the ScamShield installer for Windows."],
  ["If SmartScreen appears, choose More info, then Run anyway.","Only do this because you downloaded it from this official page."],
  ["Follow the installer, then open ScamShield.","Do one practice check with a suspicious-message example before you need it for real."],
  ["Turn on Family mode if it is for a parent or grandparent.","Teach them one habit: paste the message into ScamShield before clicking."]];
 if(/macos.*\.dmg/i.test(href))return[
  ["Open the downloaded disk image.","Drag ScamShield into the Applications folder."],
  ["First launch: right-click ScamShield and choose Open.","This is needed because the build is not yet code-signed. Only continue if it came from this official page."],
  ["Do one practice check.","Paste a suspicious-message example so the result screen feels familiar."],
  ["Turn on Family mode if it is for a parent or grandparent.","Simple words and big steps make it easier to use under pressure."]];
 if(/android.*\.apk/i.test(href))return[
  ["Open the downloaded APK file.","Android may ask you to allow installs from your browser — allow it only for this official download."],
  ["Tap Install, then open ScamShield.","No account is needed and checking works offline."],
  ["Do one practice check.","Paste a suspicious SMS or WhatsApp message example before you need it for real."],
  ["Turn on Family mode if it is for a parent or grandparent.","Show them how to paste a message before clicking any link."]];
 if(/\.AppImage/i.test(href))return[
  ["Open the downloaded AppImage.","If it does not start, right-click it, open Properties, and allow executing it as a program."],
  ["Do one practice check.","Paste a suspicious-message example so the result screen feels familiar."],
  ["Turn on Family mode if it is for a parent or grandparent.","Simple words and big steps make it easier to use under pressure."]];
 if(/\.deb/i.test(href))return[
  ["Open the downloaded .deb package.","Install it with your software installer, then open ScamShield from your applications."],
  ["Do one practice check.","Paste a suspicious-message example so the result screen feels familiar."],
  ["Turn on Family mode if it is for a parent or grandparent.","Simple words and big steps make it easier to use under pressure."]];
 return[
  ["Open the downloaded file.","Follow the user guide for your platform if you are unsure."],
  ["Only install files from this official page.","Never install ScamShield from a link someone sent you."],
  ["Do one practice check.","Paste a suspicious-message example so the result screen feels familiar."]];
}
document.querySelectorAll('a[href*="/releases/download/"]').forEach(function(link){
 if(/SHA256SUMS/i.test(link.href))return;
 link.addEventListener("click",function(){
  var card=link.closest(".dl-card"),
  platform=card?card.querySelector("h3").textContent.trim():"ScamShield",
  choice=link.textContent.trim();
  thanksTitle.textContent="Thank you for downloading ScamShield";
  thanksSubtitle.textContent="Your "+platform+" download ("+choice+") should start in a moment. While it finishes, here is what to do next.";
  thanksRetry.href=link.href;
  thanksSteps.textContent="";
  installSteps(link.href).forEach(function(step){
   var li=document.createElement("li"),strong=document.createElement("strong");
   strong.textContent=step[0]+" ";
   li.appendChild(strong);
   li.appendChild(document.createTextNode(step[1]));
   thanksSteps.appendChild(li);
  });
  thanksBox.hidden=false;
  window.setTimeout(function(){
   thanksBox.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"nearest"});
  },250);
 });
});
document.getElementById("thanks-close").addEventListener("click",function(){
 thanksBox.hidden=true;
});
refresh();
})();

/* downloads counter: real GitHub release asset counts, checksums excluded */
(function(){
"use strict";
var el=document.getElementById("dl-count"),src=document.getElementById("dl-src");
if(!el)return;
var KEY="ss-dl-count",TTL=6*60*60*1000;
function validCount(n){return typeof n==="number"&&isFinite(n)&&n>=0&&n<=10000000&&Math.floor(n)===n;}
function show(n,when,cached){
  el.textContent=n.toLocaleString("en-IN");
  src.textContent="Real count from GitHub Releases (all versions, checksum file excluded; includes test downloads, not unique users)"+(cached?", cached ":" , updated ")+when+".";
}
try{
  var c=JSON.parse(localStorage.getItem(KEY)||"null");
  if(c&&validCount(c.n)&&typeof c.t==="number"&&c.t<=Date.now()&&Date.now()-c.t<TTL){show(c.n,new Date(c.t).toLocaleString(),true);return;}
}catch(e){}
var ctl=("AbortController" in window)?new AbortController():null;
if(ctl)setTimeout(function(){ctl.abort();},8000);
fetch("https://api.github.com/repos/pratieeek/scamshield-app/releases?per_page=100",{headers:{"Accept":"application/vnd.github+json"},referrerPolicy:"no-referrer",credentials:"omit",signal:ctl?ctl.signal:undefined})
.then(function(r){if(!r.ok)throw new Error(r.status);return r.json();})
.then(function(rels){
  if(!Array.isArray(rels))throw new Error("shape");
  var total=0;
  rels.forEach(function(rel){(rel.assets||[]).forEach(function(a){
    if(a&&validCount(a.download_count)&&!/SHA256/i.test(a.name||""))total+=a.download_count;
  });});
  try{localStorage.setItem(KEY,JSON.stringify({n:total,t:Date.now()}));}catch(e){}
  show(total,new Date().toLocaleString(),false);
})
.catch(function(){
  try{var c2=JSON.parse(localStorage.getItem(KEY)||"null");
    if(c2&&validCount(c2.n)&&typeof c2.t==="number"&&c2.t<=Date.now()){show(c2.n,new Date(c2.t).toLocaleString(),true);return;}}catch(e){}
  el.textContent="—";
  src.textContent="Live count unavailable right now — see the official GitHub release page for downloads.";
});
})();

/* write a review: validated, secret-scanned, sent via the visitor's email app */
(function(){
"use strict";
var form=document.getElementById("review-form");if(!form)return;
var nameEl=document.getElementById("rv-name"),platEl=document.getElementById("rv-platform"),
textEl=document.getElementById("rv-text"),consentEl=document.getElementById("rv-consent"),
hpEl=document.getElementById("rv-website"),msg=document.getElementById("rv-msg"),
countEl=document.getElementById("rv-count"),stars=0,openedAt=Date.now();
var starBtns=Array.prototype.slice.call(document.querySelectorAll("#rv-stars button"));
function paintStars(){starBtns.forEach(function(b){var v=Number(b.dataset.star);b.setAttribute("aria-checked",String(v===stars));b.classList.toggle("on",v<=stars);b.tabIndex=(stars?v===stars:v===1)?0:-1;});}
paintStars();
starBtns.forEach(function(b){b.addEventListener("keydown",function(e){
  var v=Number(b.dataset.star),n=null;
  if(e.key==="ArrowRight"||e.key==="ArrowUp")n=Math.min(5,v+1);
  else if(e.key==="ArrowLeft"||e.key==="ArrowDown")n=Math.max(1,v-1);
  else if(e.key==="Home")n=1;else if(e.key==="End")n=5;
  if(n!==null){e.preventDefault();stars=n;paintStars();starBtns[n-1].focus();}
});});
starBtns.forEach(function(b){b.addEventListener("click",function(){stars=Number(b.dataset.star);paintStars();});});
textEl.addEventListener("input",function(){countEl.textContent=textEl.value.length+" / 1200";});
function fail(t,el){msg.className="form-msg err";msg.textContent=t;if(el){el.setAttribute("aria-invalid","true");el.focus();}}
function ok(t){msg.className="form-msg ok";msg.textContent=t;}
function normDigits(t){
  return t.replace(/[٠-٩۰-۹०-९০-৯０-９]/g,function(ch){
    var c=ch.charCodeAt(0);
    var bases=[0x660,0x6F0,0x966,0x9E6,0xFF10];
    for(var i=0;i<bases.length;i++){var d=c-bases[i];if(d>=0&&d<=9)return String(d);}
    return ch;
  });
}
var secretPatterns=[
  /\b(?:\d[ -]?){12,19}\b/,                       /* card / Aadhaar-like grouped number */
  /\b\d{9,}\b/,                                   /* account / phone-length digit run */
  /(?:\+?\d[\s-]?){9,12}\d/,                     /* phone-like sequence */
  /\b(password|passwd|pwd|passcode|pin|cvv|otp|one[- ]time code)\b[^.\n]{0,20}\b\d{3,}\b/i,
  /\b(seed phrase|recovery phrase|private key|mnemonic)\b/i,
  /\b\d{4,6}\b(?=[^.\n]{0,30}\b(otp|code|pin)\b)/i,
  /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/,  /* email address */
  /\b[\w.+-]+\s*(?:\[at\]|\(at\)|\sat\s)\s*[\w-]+\s*(?:\[dot\]|\(dot\)|\sdot\s|\.)\s*(?:com|in|net|org|io)\b/i,
  /\b[\w.-]+@(?:okaxis|okhdfcbank|okicici|oksbi|okbizaxis|paytm|ybl|upi|axl|ibl|sbi)\b/i
];
function looksSecret(raw){
  var t=normDigits(raw);
  for(var i=0;i<secretPatterns.length;i++)if(secretPatterns[i].test(t))return true;
  /* spaced single digits near a secret word: "otp 4 8 2 9" */
  var spaced=t.match(/(?:\b\d\b[ .-]?){4,}/g);
  if(spaced){for(var j=0;j<spaced.length;j++){
    var idx=t.indexOf(spaced[j]);
    var around=t.slice(Math.max(0,idx-40),idx+spaced[j].length+40);
    if(/\b(otp|pin|cvv|code|password|passcode)\b/i.test(around))return true;
  }}
  /* labelled password with a non-word token: "password hunter2" */
  var m=t.match(/\b(?:password|passcode|pwd)\b\s*(?:is|:|=)?\s*([A-Za-z0-9!@#$%^&*._-]{4,})/i);
  if(m&&!/^(was|were|asked|asking|reset|change|changed|manager|field|box|protection|protected|sharing|shared|never|please|entry|input|screen|prompt|warning|theft|leak|leaked|scam|fraud|check|checker|visible|hidden|correct|wrong|incorrect|forgot|forgotten|recovery|security|strong|weak|safe|safety|policy|policies)$/i.test(m[1]))return true;
  return false;
}
function build(forCopy){
  if(hpEl.value){fail("Something looks automated about this submission. Please clear the form and try again.");return null;}
  if(Date.now()-openedAt<3000){fail("Please take a few seconds to write your review, then send.");return null;}
  var last=0,lastHash="";try{last=Number(localStorage.getItem("ss-review-last")||0);lastHash=localStorage.getItem("ss-review-hash")||"";}catch(e){}
  var draftHash=String((nameEl.value+platEl.value+stars+textEl.value).length)+":"+(nameEl.value+platEl.value+stars+textEl.value).split("").reduce(function(a,c){return (a*31+c.charCodeAt(0))>>>0;},7);
  if(Date.now()-last<60000&&!(forCopy&&draftHash===lastHash)){fail("You sent a review less than a minute ago. Please wait a little before sending another — or use Copy for the same review if your email app did not open.");return null;}
  var name=nameEl.value.replace(/[\r\n<>]/g," ").trim().slice(0,60);
  var platform=platEl.value, text=textEl.value.trim();
  if(!stars){fail("Please choose a star rating.",starBtns[0]);return null;}
  if(!platform){fail("Please choose your platform.",platEl);return null;}
  if(text.length<20){fail("Please write a little more (at least 20 characters) so the review is useful.",textEl);return null;}
  if(looksSecret(text)||looksSecret(name)){
    fail("Your review looks like it contains a secret or personal detail (code, card, password, phone or email). Please remove it — never share those with anyone, including me.",textEl);return null;
  }
  return {name:name,platform:platform,text:text,consent:consentEl.checked,hash:draftHash};
}
function body(r){
  return "ScamShield review\n\nRating: "+stars+" / 5\nPlatform: "+r.platform+
    "\nName for publication: "+(r.name||"(anonymous)")+
    "\nConsent to publish after moderation: "+(r.consent?"yes":"no — private feedback only")+"\n\nReview:\n"+r.text+"\n";
}
function markSent(r){try{localStorage.setItem("ss-review-last",String(Date.now()));if(r)localStorage.setItem("ss-review-hash",r.hash);}catch(e){}}
form.addEventListener("submit",function(ev){
  ev.preventDefault();
  var r=build();if(!r)return;
  markSent(r);
  var href="mailto:prateekrai607+scamshield@gmail.com?subject="+
    encodeURIComponent("ScamShield review ("+stars+"/5, "+r.platform+")")+
    "&body="+encodeURIComponent(body(r));
  ok("Opening your email app with the review pre-filled. Press send there to submit it — thank you!");
  window.location.href=href;
});
document.getElementById("rv-copy").addEventListener("click",function(){
  var r=build(true);if(!r)return;
  var text=body(r);
  function done(){markSent(r);ok("Review copied. Paste it into an email to prateekrai607+scamshield@gmail.com to submit.");}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done,function(){fail("Copy failed — select the review text and copy it manually.");});
  }else{fail("Copy is not available in this browser — select the review text and copy it manually.");}
});
})();

/* Guard demo tabs: click + arrow-key navigation */
(function(){
  var tabs=Array.prototype.slice.call(document.querySelectorAll('.tab[data-tab]'));
  function select(tab,focus){
    tabs.forEach(function(t){var on=t===tab;t.classList.toggle('active',on);
      t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;});
    document.querySelectorAll('.tab-panel').forEach(function(p){
      p.hidden=p.id!==tab.dataset.tab;
      if(p.hidden){var v=p.querySelector('video');if(v)v.pause();}});
    if(focus)tab.focus();
  }
  tabs.forEach(function(tab,i){
    tab.addEventListener('click',function(){select(tab,false);});
    tab.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowRight')n=(i+1)%tabs.length;
      else if(e.key==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;
      else if(e.key==='Home')n=0;
      else if(e.key==='End')n=tabs.length-1;
      if(n!==null){e.preventDefault();select(tabs[n],true);}
    });
  });
})();
/* Clickjacking: GitHub Pages cannot send frame headers, so break out of frames.
   If framing is blocked by the embedder, hide the page instead of showing a
   clickable copy inside someone else's page. */
if(window.top!==window.self){
  try{window.top.location.replace(window.self.location.href);}
  catch(e){document.documentElement.style.display='none';}
}

// v2.0 update banner: show once, remember dismissal on this device only.
(function(){try{var b=document.getElementById('update-banner');if(!b)return;
if(localStorage.getItem('scamshield-site-update-dismissed')==='2.0.1')return;
b.hidden=false;var d=document.getElementById('update-banner-dismiss');
if(d)d.addEventListener('click',function(){b.hidden=true;
try{localStorage.setItem('scamshield-site-update-dismissed','2.0.1');}catch(e){}});}catch(e){}})();

/* website visits: GoatCounter public total, no cookies/personal data */
(function(){var el=document.getElementById("visit-count");if(!el)return;
fetch("https://scamshield.goatcounter.com/counter/TOTAL.json",{credentials:"omit",referrerPolicy:"no-referrer"})
.then(function(r){return r.ok?r.json():null}).then(function(d){
if(d&&d.count!=null){var n=parseInt(String(d.count).replace(/[^0-9]/g,""),10);
if(!isNaN(n))el.textContent=n.toLocaleString("en-IN");}}).catch(function(){});})();

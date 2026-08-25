const data=[
{p:"HD-P104",s:"Pagi",m:"HD-A1",start:"06:45",end:"10:45",st:"Selesai",n:"Terapi selesai sesuai target"},
{p:"HD-P107",s:"Pagi",m:"HD-A2",start:"07:00",end:"11:00",st:"Berlangsung",n:"Monitoring tekanan darah berkala"},
{p:"HD-P111",s:"Pagi",m:"HD-B2",start:"07:15",end:"11:15",st:"Terlambat",n:"Kedatangan mundur 30 menit"},
{p:"HD-P113",s:"Pagi",m:"HD-C1",start:"07:00",end:"11:00",st:"Selesai",n:"Akses selesai tanpa kendala"},
{p:"HD-P118",s:"Pagi",m:"HD-C2",start:"07:30",end:"11:30",st:"Menunggu",n:"Menunggu pemeriksaan pra-HD"},
{p:"HD-P121",s:"Pagi",m:"HD-B1",start:"07:00",end:"11:00",st:"Batal",n:"Dialihkan karena mesin maintenance"},
{p:"HD-P126",s:"Pagi",m:"HD-A1",start:"11:00",end:"15:00",st:"Terjadwal",n:"Konfirmasi perpindahan sesi"},
{p:"HD-P129",s:"Pagi",m:"HD-A2",start:"11:00",end:"15:00",st:"Terjadwal",n:"Menunggu slot sebelumnya"},
{p:"HD-P136",s:"Siang",m:"HD-A1",start:"12:15",end:"16:15",st:"Terjadwal",n:"Datang 15 menit sebelum sesi"},
{p:"HD-P140",s:"Siang",m:"HD-A2",start:"12:15",end:"16:15",st:"Terjadwal",n:"Slot reguler sesi siang"},
{p:"HD-P143",s:"Siang",m:"HD-B1",start:"12:00",end:"16:00",st:"Terjadwal",n:"Menunggu mesin kembali siap"},
{p:"HD-P147",s:"Siang",m:"HD-B2",start:"12:30",end:"16:30",st:"Menunggu",n:"Belum dipanggil ke ruang HD"},
{p:"HD-P151",s:"Siang",m:"HD-C1",start:"12:15",end:"16:15",st:"Berlangsung",n:"Sesi berjalan, observasi rutin"},
{p:"HD-P155",s:"Siang",m:"HD-C2",start:"12:00",end:"16:00",st:"Terlambat",n:"Belum hadir 20 menit"},
{p:"HD-P159",s:"Siang",m:"HD-A1",start:"12:15",end:"16:15",st:"Batal",n:"Pembatalan dikonfirmasi"},
{p:"HD-P162",s:"Siang",m:"HD-A2",start:"16:30",end:"20:30",st:"Terjadwal",n:"Slot tambahan sore"},
{p:"HD-P166",s:"Siang",m:"HD-B2",start:"16:30",end:"20:30",st:"Terjadwal",n:"Prioritas sesuai daftar tunggu"},
{p:"HD-P171",s:"Siang",m:"HD-C1",start:"16:30",end:"20:30",st:"Terjadwal",n:"Administrasi sudah diverifikasi"}
];
const machineData=[
["HD-A1","Aktif","3 jadwal",80],["HD-A2","Aktif","4 jadwal",92],["HD-B1","Maintenance","1 jadwal",25],
["HD-B2","Aktif","4 jadwal",85],["HD-C1","Aktif","3 jadwal",72],["HD-C2","Aktif","2 jadwal",55]
];
const $=x=>document.getElementById(x);
$("date").textContent=new Intl.DateTimeFormat("id-ID",{day:"2-digit",month:"short",year:"numeric"}).format(new Date());

[...new Set(data.map(x=>x.m))].forEach(m=>{let o=document.createElement("option");o.textContent=m;$("machine").appendChild(o)});

let currentSession="Semua";
function render(){
 let st=$("status").value,m=$("machine").value,q=$("search").value.toUpperCase();
 let list=data.filter(x=>(currentSession==="Semua"||x.s===currentSession)&&(st==="Semua"||x.st===st)&&(m==="Semua"||x.m===m)&&x.p.includes(q));
 $("rows").innerHTML=list.map(x=>`<tr><td>${x.p}</td><td><span class="session ${x.s.toLowerCase()}">${x.s}</span></td><td><b>${x.m}</b></td><td>${x.start}</td><td>${x.end}</td><td><span class="badge ${x.st}">${x.st}</span></td><td>${x.n}</td></tr>`).join("")||`<tr><td colspan="7" style="text-align:center;padding:25px">Tidak ada data sesuai filter.</td></tr>`;
 $("total").textContent=data.length;
 $("done").textContent=data.filter(x=>x.st==="Selesai").length;
 $("ongoing").textContent=data.filter(x=>x.st==="Berlangsung").length;
 $("attention").textContent=data.filter(x=>["Terlambat","Menunggu"].includes(x.st)).length;
 let pagi=data.filter(x=>x.s==="Pagi").length,siang=data.filter(x=>x.s==="Siang").length;
 $("pagiN").textContent=pagi;$("siangN").textContent=siang;$("pagiPct").textContent=Math.round(pagi/data.length*100)+"%";
}
function renderMachines(){
 $("machines").innerHTML=machineData.map(x=>`<div class="machine-row"><div class="machine-line"><b>${x[0]}</b><span class="${x[1]==="Aktif"?"active-machine":"maintenance"}">${x[1]}</span></div><div class="machine-note">${x[2]}</div><div class="load"><i style="width:${x[3]}%"></i></div></div>`).join("");
}
function renderWarnings(){
 $("warnings").innerHTML=`<div class="warning-item"><div class="warning-icon">!</div><div><b>HD-B1 sedang maintenance</b><span>Perhatikan jadwal yang menggunakan mesin tersebut.</span></div></div><div class="warning-item"><div class="warning-icon">!</div><div><b>2 pasien terlambat</b><span>Pastikan petugas menindaklanjuti kedatangan.</span></div></div><div class="warning-item"><div class="warning-icon">!</div><div><b>2 jadwal batal</b><span>Pastikan slot pengganti terdokumentasi.</span></div></div>`;
}
$("status").onchange=render;$("machine").onchange=render;$("search").oninput=render;
$("reset").onclick=()=>{$("status").value="Semua";$("machine").value="Semua";$("search").value="";currentSession="Semua";document.querySelectorAll(".quick").forEach(x=>x.classList.remove("active"));document.querySelector(".quick").classList.add("active");render()};
document.querySelectorAll(".quick").forEach(b=>b.onclick=()=>{currentSession=b.dataset.session;document.querySelectorAll(".quick").forEach(x=>x.classList.remove("active"));b.classList.add("active");render()});
render();renderMachines();renderWarnings();

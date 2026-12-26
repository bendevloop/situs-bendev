(function(){
  "use strict";
  var tahun=document.getElementById("tahun");
  if(tahun){tahun.textContent=new Date().getFullYear();}

  // Tutup menu HP sesudah tautan diklik
  var cek=document.getElementById("menu-buka");
  if(cek){
    document.querySelectorAll("nav.menu a").forEach(function(a){
      a.addEventListener("click",function(){cek.checked=false;});
    });
  }

  // Formulir chat WhatsApp: membuka WhatsApp dengan pesan terisi,
  // tanpa server dan tanpa menyimpan data pengunjung.
  var form=document.getElementById("form-wa");
  if(form){
    form.addEventListener("submit",function(e){
      e.preventDefault();
      var nama=document.getElementById("wa-nama").value.trim();
      var topik=document.getElementById("wa-topik").value;
      var pesan=document.getElementById("wa-pesan").value.trim();
      var teks="Halo BenDev, saya "+(nama||"pengunjung situs")+".\n"
        +"Topik: "+topik+"\n\n"+pesan;
      window.open("https://wa.me/6283135335733?text="+encodeURIComponent(teks),
        "_blank","noopener");
    });
  }


  // Tombol layanan mengisi topik formulir otomatis
  document.querySelectorAll("[data-topik]").forEach(function(a){
    a.addEventListener("click",function(){
      var pilih=document.getElementById("wa-topik");
      if(pilih){pilih.value=a.getAttribute("data-topik");}
    });
  });

  // Tombol WhatsApp melayang yang bisa ditutup
  var melayang=document.getElementById("wa-melayang");
  if(melayang){
    try{
      if(sessionStorage.getItem("wa-melayang-tutup")==="1"){
        melayang.classList.add("sembunyi");
      }
    }catch(err){}
    var tutup=document.getElementById("wa-melayang-tutup");
    if(tutup){
      tutup.addEventListener("click",function(){
        melayang.classList.add("sembunyi");
        try{sessionStorage.setItem("wa-melayang-tutup","1");}catch(err){}
      });
    }
  }
})();
